import importlib.util
import io
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch
from urllib.error import HTTPError, URLError

spec = importlib.util.spec_from_file_location("release_guard", Path(__file__).resolve().parents[1] / "scripts/clawhub_release.py")
guard = importlib.util.module_from_spec(spec)
spec.loader.exec_module(guard)


class ReleaseGuardTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.folder = Path(self.temp.name) / "skill"
        self.folder.mkdir()
        self.metadata("4.4.12")
        self.publication = None
        self.public = None
        self.identity = guard.OWNER
        self.listing = {"owner": {"handle": guard.OWNER}, "skill": {"slug": "skill", "displayName": "老师傅算命测事"},
                        "latestVersion": {"version": "4.4.10"}, "moderation": {"isMalwareBlocked": False}}
        self.calls = []
        self.env = {"GITHUB_EVENT_NAME": "workflow_dispatch", "GITHUB_REF": "refs/heads/main",
                    "GITHUB_SHA": "a" * 40, "GITHUB_REPOSITORY": guard.OWNER + "/laoshifu",
                    "RUNNER_TEMP": self.temp.name}

    def metadata(self, version):
        (self.folder / "SKILL.md").write_text('---\nname: laoshifu\nslug: laoshifu\nversion: "' + version + '"\nmetadata:\n  version: "9.9.9"\n---\n', encoding="utf-8")

    def read(self, route, missing=None):
        self.calls.append(route)
        if route == "whoami": return {"user": {"handle": self.identity}}
        if "/publication?" in route: return self.publication
        if "/versions/" in route: return self.public
        return self.listing

    def check(self, requested="4.4.12"):
        return guard.preflight(self.folder, requested, self.read)

    def test_new_version_is_only_eligible_not_automatically_published(self):
        result = self.check()
        self.assertTrue(result["canPublish"])
        self.assertEqual(result["state"], "not_submitted")
        self.assertTrue(all("ownerHandle=" + guard.OWNER in call for call in self.calls[1:]))

    def test_all_existing_attempt_stages_block_even_with_public_404(self):
        for stage in ("checks_failed", "pending_checks", "published", "blocked", "rejected", "unknown_new_state"):
            with self.subTest(stage=stage):
                self.publication = {"publication": {"version": "4.4.12", "stage": stage, "checks": {"clawscan": "failed"}, "retrying": False}}
                result = self.check()
                self.assertFalse(result["canPublish"])
                self.assertEqual(result["state"], stage)

    def test_public_version_is_not_resubmitted_or_called_safety_approved(self):
        self.public = {"version": {"version": "4.4.12"}}
        result = self.check()
        self.assertFalse(result["canPublish"])
        self.assertIn("not a new safety verdict", result["message"])

    def test_explicit_failed_version_can_be_inspected_despite_older_local_metadata(self):
        self.metadata("4.4.10")
        self.publication = {"publication": {"version": "4.4.11", "stage": "checks_failed"}}
        result = self.check("4.4.11")
        self.assertEqual(result["state"], "checks_failed")
        self.assertEqual(result["packageVersion"], "4.4.10")

    def test_no_automatic_version_increment_or_frontmatter_slug_migration(self):
        self.assertEqual(self.check("4.4.13")["state"], "metadata_mismatch")
        self.metadata("4.4.9")
        self.assertEqual(self.check("4.4.9")["state"], "not_newer")
        self.assertEqual(guard.SLUG, "skill")

    def test_wrong_owner_moderation_and_unknown_version_fail_closed(self):
        self.identity = "someone-else"
        with self.assertRaises(guard.GuardError): self.check()
        self.identity = guard.OWNER
        self.listing["owner"]["handle"] = "someone-else"
        with self.assertRaises(guard.GuardError): self.check()
        self.listing["owner"]["handle"] = guard.OWNER
        self.listing["moderation"] = {}
        self.assertFalse(self.check()["canPublish"])
        self.listing["latestVersion"] = {}
        with self.assertRaises(guard.GuardError): self.check()

    def test_duplicate_invalid_and_injected_versions_are_rejected(self):
        for version in ("4.4.12;echo hello", "4.4.12\nversion: 4.4.13", "04.4.12", "latest"):
            with self.subTest(version=version):
                with self.assertRaises(guard.GuardError): self.check(version)
        (self.folder / "SKILL.md").write_text("---\nversion: 4.4.12\nversion: 4.4.13\n---\n")
        with self.assertRaises(guard.GuardError): self.check()

    def test_existing_attempt_and_race_never_invoke_cli(self):
        self.assertTrue(self.check()["canPublish"])
        self.publication = {"publication": {"version": "4.4.12", "stage": "pending_checks"}}
        with patch.object(guard.subprocess, "run", side_effect=AssertionError("must not run")) as run:
            result = guard.publish(self.folder, "4.4.12", self.read, ".clawhub-cli", "secret", self.env, run)
            self.assertFalse(result["canPublish"])
            run.assert_not_called()

    def test_publish_requires_explicit_version_manual_event_main_and_source_identity(self):
        for changes, version in (({}, ""), ({"GITHUB_EVENT_NAME": "push"}, "4.4.12"),
                                 ({"GITHUB_REF": "refs/heads/feature"}, "4.4.12"),
                                 ({"GITHUB_REPOSITORY": "other/repo"}, "4.4.12")):
            with self.subTest(changes=changes):
                with self.assertRaises(guard.GuardError):
                    guard.publish(self.folder, version, self.read, ".clawhub-cli", "secret", {**self.env, **changes})

    def test_publisher_uses_exact_version_reviewed_cli_and_ephemeral_secret(self):
        commands = []
        configs = []
        def run(command, **kwargs):
            commands.append(command)
            if command[0] == "git":
                return subprocess.CompletedProcess(command, 0, guard.CLI_REF + "\n")
            config = Path(kwargs["env"]["CLAWHUB_CONFIG_PATH"])
            configs.append(config)
            self.assertEqual(json.loads(config.read_text())["token"], "private-token")
            self.assertNotIn("CLAWHUB_TOKEN", kwargs["env"])
            self.assertNotIn("private-token", " ".join(command))
            return subprocess.CompletedProcess(command, 0, json.dumps({"slug": "skill", "version": "4.4.12", "status": "pending-publication"}))
        result = guard.publish(self.folder, "4.4.12", self.read, ".clawhub-cli", "private-token", self.env, run)
        self.assertEqual(result["state"], "pending-publication")
        command = commands[-1]
        self.assertEqual(command[command.index("--version") + 1], "4.4.12")
        self.assertEqual(command[command.index("--slug") + 1], "skill")
        self.assertEqual(command[command.index("--name") + 1], "老师傅算命测事")
        self.assertFalse(configs[0].exists())

    def test_uncertain_cli_result_is_not_retried(self):
        calls = []
        def run(command, **kwargs):
            calls.append(command)
            if command[0] == "git": return subprocess.CompletedProcess(command, 0, guard.CLI_REF)
            raise subprocess.TimeoutExpired(command, 600)
        with self.assertRaisesRegex(guard.GuardError, "uncertain"):
            guard.publish(self.folder, "4.4.12", self.read, ".clawhub-cli", "secret", self.env, run)
        self.assertEqual(len(calls), 2)

    def test_bad_identity_and_malformed_publication_do_not_enable_release(self):
        self.publication = {"publication": {"version": "4.4.11", "stage": "checks_failed"}}
        with self.assertRaises(guard.GuardError): self.check()
        self.publication = {"publication": {"version": "4.4.12"}}
        with self.assertRaises(guard.GuardError): self.check()

    def test_http_errors_timeouts_and_redirects_never_become_missing_version(self):
        for code in (401, 403, 429, 500, 302, 404):
            error = HTTPError("https://clawhub.ai/", code, "error", {}, io.BytesIO(b"Not found"))
            with self.subTest(code=code), patch.object(guard, "build_opener") as create:
                create.return_value.open.side_effect = error
                with self.assertRaises(guard.GuardError): guard.api("private-token")("anything", missing="Version not found")
        with patch.object(guard, "build_opener") as create:
            create.return_value.open.side_effect = URLError("private-token")
            with self.assertRaisesRegex(guard.GuardError, "connection failed") as raised:
                guard.api("private-token")("anything")
            self.assertNotIn("private-token", str(raised.exception))
        self.assertIsNone(guard.NoRedirect().redirect_request(None, None, 302, None, {}, "https://other.invalid"))

    def test_only_documented_missing_response_counts_as_absent(self):
        with patch.object(guard, "build_opener") as create:
            create.return_value.open.side_effect = HTTPError("https://clawhub.ai/", 404, "missing", {}, io.BytesIO(b"Version not found"))
            self.assertIsNone(guard.api("secret")("anything", missing="Version not found"))


if __name__ == "__main__":
    unittest.main()
