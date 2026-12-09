"""Regression: documented Jia/Ji futou anchors cover every day of the 60-cycle."""
import importlib.util
import json
import subprocess
import sys
from types import SimpleNamespace
from pathlib import Path
import unittest

STEMS = "甲乙丙丁戊己庚辛壬癸"
BRANCHES = "子丑寅卯辰巳午未申酉戌亥"
# Independent branch-class oracle from the received Yuan/Shi-family rule:
# 子午卯酉 upper; 寅申巳亥 middle; 辰戌丑未 lower. Do not copy FUTOU_MAP.
BRANCH_YUAN = {branch: yuan for yuan, group in enumerate(["子午卯酉", "寅申巳亥", "辰戌丑未"]) for branch in group}
CYCLE = [STEMS[i % 10] + BRANCHES[i % 12] for i in range(60)]

def check_module(module_path):
    spec = importlib.util.spec_from_file_location("qimen_futou_regression", module_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    expected = {i: BRANCH_YUAN[label[1]] for i, label in enumerate(CYCLE) if label[0] in "甲己"}
    assert mod.FUTOU_MAP == expected, (str(module_path), mod.FUTOU_MAP, expected)
    checks = 1
    for anchor, yuan in expected.items():
        for offset in range(5):
            day = (anchor + offset) % 60
            for wrap in (-120, -60, 0, 60, 120):
                assert mod.determine_yuan(day + wrap) == yuan, (str(module_path), CYCLE[day], yuan)
                checks += 1
            for term, numbers, yang in [("冬至", [1, 7, 4], True), ("夏至", [9, 3, 6], False)]:
                result = mod.get_jushu(term, day)
                assert result["yuan"] == ["上元", "中元", "下元"][yuan]
                assert result["ju_num"] == numbers[yuan] and result["is_yang"] is yang
                assert mod.determine_ju_num(term, yuan) == (numbers[yuan], yang)
                checks += 3
    return checks

def check_precise_calendar_index(module_path):
    spec = importlib.util.spec_from_file_location("qimen_precise_calendar_regression", module_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    def no_approx(*args):
        raise AssertionError("Precise path must derive its index from its own day pillar")
    mod.day_ganzhi_approx = no_approx
    mod._find_current_jieqi_sxtwl = lambda *args: "雨水"
    for expected in range(60):
        gz = SimpleNamespace(tg=expected % 10, dz=expected % 12)
        day = SimpleNamespace(getYearGZ=lambda *args: gz, getMonthGZ=lambda: gz, getDayGZ=lambda: gz)
        mod.sxtwl = SimpleNamespace(fromSolar=lambda *args: day, getShiGz=lambda *args: gz)
        result = mod.calc_sizhu_sxtwl(2026, 2, 24, 10)
        assert result["day_idx_60"] == expected, (module_path, expected, result)
        assert result["day_gan"] + result["day_zhi"] == CYCLE[result["day_idx_60"]]
    return 120

def check_approximate_calendar_reference(module_path):
    spec = importlib.util.spec_from_file_location("qimen_reference_regression", module_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    # Known date fixtures independently confirmed with the packaged LunarTS calendar.
    cases = [(2024, 2, 4, "戊戌"), (2024, 2, 29, "癸亥"), (2024, 3, 1, "甲子"),
             (2026, 2, 24, "己巳"), (2026, 3, 16, "己丑"),
             (2026, 3, 26, "己亥"), (2026, 4, 15, "己未")]
    for y, m, d, expected in cases:
        gan, zhi, idx = mod.day_ganzhi_approx(y, m, d)
        assert gan + zhi == expected, (module_path, y, m, d, expected, gan + zhi)
        assert CYCLE[idx] == expected
    return 14

class FutouRegression(unittest.TestCase):
    def test_real_engine_ji_si_yushui_middle_six(self):
        repo = Path(__file__).resolve().parents[1]
        # Synthetic calendar request for 2026-02-24 10:00 (己巳, 雨水).
        request = {"question": "合成符头回归", "qimenLocalTime": {
            "year": 2026, "month": 2, "day": 24, "hour": 10, "minute": 0},
            "calendar": {"year_gan": "丙", "year_zhi": "午", "month_gan": "庚",
                "month_zhi": "寅", "day_gan": "己", "day_zhi": "巳",
                "hour_gan": "己", "hour_zhi": "巳", "day_idx_60": 5,
                "current_jieqi": "雨水"}}
        for root in [repo, repo / "skill"]:
            with self.subTest(root=str(root)):
                result = subprocess.run([sys.executable, "-B", str(root / "scripts/qimen_core/bridge.py")],
                    input=json.dumps(request, ensure_ascii=False).encode("utf-8"),
                    capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stderr.decode("utf-8", "replace"))
                pan = json.loads(result.stdout)["pan"]
                self.assertEqual(pan["sizhu"]["日柱"], "己巳")
                jushu = pan["jushu"]
                self.assertEqual(jushu["节气"], "雨水")
                self.assertEqual(jushu["元"], "中元")
                self.assertEqual(jushu["局数"], 6)
                self.assertEqual(jushu["阴阳遁"], "阳遁")

    def test_engine_requires_calibrated_data_and_preserves_validation(self):
        repo = Path(__file__).resolve().parents[1]
        # Each engine import runs in a fresh interpreter so stdlib calendar cannot
        # shadow qimen_core/calendar.py. Block sxtwl to prove no native dependency.
        code = """
import sys
import unittest
sys.path.insert(0, sys.argv[1])
sys.modules["sxtwl"] = None
from engine import QimenEngine
import engine

def no_legacy(*args, **kwargs):
    raise AssertionError("Unverified legacy calendar must never be invoked")
engine.calendar.calc_sizhu = no_legacy
check = unittest.TestCase()
qimen = QimenEngine()
with check.assertRaisesRegex(ValueError, r"calendar_data.*qimen[.]cjs"):
    qimen.paipan(2026, 2, 24, 10)
with check.assertRaisesRegex(ValueError, r"calendar_data.*qimen[.]cjs"):
    qimen.paipan(2026, 2, 24, 10, calendar_data=None)
with check.assertRaisesRegex(ValueError, "日历数据缺少字段"):
    qimen.paipan(2026, 2, 24, 10, calendar_data={})
for field in ("day_idx_60", "current_jieqi"):
    cal = dict.fromkeys(("year_gan", "year_zhi", "month_gan", "month_zhi",
        "day_gan", "day_zhi", "hour_gan", "hour_zhi", "day_idx_60", "current_jieqi"))
    del cal[field]
    with check.assertRaisesRegex(ValueError, "日历数据缺少字段: " + field):
        qimen.paipan(2026, 2, 24, 10, calendar_data=cal)
valid_cal = {"year_gan": "丙", "year_zhi": "午", "month_gan": "庚", "month_zhi": "寅",
    "day_gan": "己", "day_zhi": "巳", "hour_gan": "己", "hour_zhi": "巳",
    "day_idx_60": 5, "current_jieqi": "雨水"}
def no_board(*args, **kwargs):
    raise AssertionError("Invalid calendar data must be rejected before board calculation")
original_get_jushu = engine.jieqi_module.get_jushu
engine.jieqi_module.get_jushu = no_board
for cal in ([], list(valid_cal), "calendar", 5, True):
    with check.assertRaisesRegex(ValueError, "calendar_data.*dict"):
        qimen.paipan(2026, 2, 24, 10, calendar_data=cal)
for term in ("未知节气", "", None, [], {}):
    with check.assertRaisesRegex(ValueError, "节气"):
        qimen.paipan(2026, 2, 24, 10, calendar_data={**valid_cal, "current_jieqi": term})
for idx in (True, False, 5.0, "5", -1, 60, None, []):
    with check.assertRaisesRegex(ValueError, "day_idx_60"):
        qimen.paipan(2026, 2, 24, 10, calendar_data={**valid_cal, "day_idx_60": idx})
for changes in ({"day_idx_60": 6}, {"day_gan": "甲", "day_zhi": "子"}):
    with check.assertRaisesRegex(ValueError, "day_idx_60.*日柱"):
        qimen.paipan(2026, 2, 24, 10, calendar_data={**valid_cal, **changes})
for pillar in ("year", "month", "day", "hour"):
    for gan, zhi in (("甲", "丑"), ("未知", "子"), (None, "子"), ("甲", [])):
        with check.assertRaisesRegex(ValueError, "干支"):
            qimen.paipan(2026, 2, 24, 10, calendar_data={**valid_cal,
                pillar + "_gan": gan, pillar + "_zhi": zhi})
engine.jieqi_module.get_jushu = original_get_jushu
for values in ((2026, 2, 30, 10, 0), (2026, 13, 24, 10, 0),
               (2026, 2, 24, 24, 0), (2026, 2, 24, 10, 60),
               (2026, 2, 24, -1, 0), (2026, 2, 24, 10, -1)):
    for cal in (None, {}):
        with check.assertRaises(ValueError) as error:
            qimen.paipan(*values, calendar_data=cal)
        check.assertNotIn("calendar_data", str(error.exception))
        check.assertNotIn("日历数据", str(error.exception))
"""
        for root in [repo, repo / "skill"]:
            with self.subTest(root=str(root)):
                result = subprocess.run([sys.executable, "-I", "-B", "-c", code,
                    str(root / "scripts/qimen_core")], capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stderr.decode("utf-8", "replace"))

    def test_precise_solar_term_search_without_terms_rejects(self):
        repo = Path(__file__).resolve().parents[1]
        for root in [repo, repo / "skill"]:
            with self.subTest(root=str(root)):
                spec = importlib.util.spec_from_file_location("qimen_empty_solar_provider",
                    root / "scripts/qimen_core/calendar.py")
                mod = importlib.util.module_from_spec(spec)
                spec.loader.exec_module(mod)
                scanned = []
                empty_day = SimpleNamespace(hasJieQi=lambda: False)
                def scan(direction, offset):
                    scanned.append((direction, offset))
                    return empty_day
                solar_day = SimpleNamespace(after=lambda offset: scan("after", offset),
                    before=lambda offset: scan("before", offset))
                with self.assertRaisesRegex(RuntimeError, "节气.*未找到"):
                    mod._find_current_jieqi_sxtwl(solar_day, 2026, 2, 24, 10)
                self.assertEqual(scanned, [("after", i) for i in range(21)] +
                    [("before", i) for i in range(1, 31)])

    def test_precise_calendar_day_index_matches_own_pillar(self):
        repo = Path(__file__).resolve().parents[1]
        for root in [repo, repo / "skill"]:
            with self.subTest(root=str(root)):
                check_precise_calendar_index(root / "scripts/qimen_core/calendar.py")

    def test_fallback_reference_and_leap_day(self):
        repo = Path(__file__).resolve().parents[1]
        for root in [repo, repo / "skill"]:
            with self.subTest(root=str(root)):
                check_approximate_calendar_reference(root / "scripts/qimen_core/calendar.py")

    def test_missing_or_failed_precise_calendar_never_falls_back(self):
        repo = Path(__file__).resolve().parents[1]
        for root in [repo, repo / "skill"]:
            with self.subTest(root=str(root)):
                spec = importlib.util.spec_from_file_location("qimen_no_silent_fallback", root / "scripts/qimen_core/calendar.py")
                mod = importlib.util.module_from_spec(spec)
                spec.loader.exec_module(mod)
                mod.calc_sizhu_approx = lambda *args: self.fail("Approximate board must not be returned")
                mod._sxtwl_available = False
                with self.assertRaisesRegex(RuntimeError, "准确历法"):
                    mod.calc_sizhu(2026, 2, 24, 10)
                mod._sxtwl_available = True
                expected = {"day_idx_60": 5, "current_jieqi": "雨水"}
                mod.calc_sizhu_sxtwl = lambda *args: expected
                self.assertIs(mod.calc_sizhu(2026, 2, 24, 10), expected)
                def failed_precise(*args):
                    raise ValueError("Synthetic precise-provider failure")
                mod.calc_sizhu_sxtwl = failed_precise
                with self.assertRaisesRegex(ValueError, "precise-provider"):
                    mod.calc_sizhu(2026, 2, 24, 10)

    def test_repository_and_skill_mirror(self):
        repo = Path(__file__).resolve().parents[1]
        for root in [repo, repo / "skill"]:
            with self.subTest(root=str(root)):
                check_module(root / "scripts/qimen_core/jieqi.py")

if __name__ == "__main__":
    unittest.main()
