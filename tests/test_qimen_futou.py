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
                result = subprocess.run([sys.executable, str(root / "scripts/qimen_core/bridge.py")],
                    input=json.dumps(request, ensure_ascii=False).encode("utf-8"),
                    capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stderr.decode("utf-8", "replace"))
                jushu = json.loads(result.stdout)["pan"]["jushu"]
                self.assertEqual(jushu["元"], "中元")
                self.assertEqual(jushu["局数"], 6)
                self.assertEqual(jushu["阴阳遁"], "阳遁")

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
