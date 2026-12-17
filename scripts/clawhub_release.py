"""Read-only publication preflight; explicit, main-only release through pinned official CLI."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import build_opener, HTTPRedirectHandler, Request

OWNER = "william22820785-cmyk"
SLUG = "skill"  # Existing listing: the folder name, not the frontmatter slug.
REGISTRY = "https://clawhub.ai"
CLI_REF = "9c83c20fef4c816d526ba56eb85542298716ee94"
VERSION = re.compile(r"(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)")


class GuardError(Exception):
    pass


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def package_version(folder):
    text = (Path(folder) / "SKILL.md").read_text(encoding="utf-8-sig")
    lines = text.splitlines()
    if not lines or lines[0] != "---" or "---" not in lines[1:]:
        raise GuardError("SKILL.md frontmatter is missing")
    front = lines[1:lines.index("---", 1)]
    values = [line.split(":", 1)[1].strip().strip("\"'") for line in front if line.startswith("version:")]
    if len(values) != 1 or not VERSION.fullmatch(values[0]):
        raise GuardError("Exactly one stable x.y.z package version is required")
    return values[0]


def api(token):
    opener = build_opener(NoRedirect())

    def read(route, missing=None):
        request = Request(REGISTRY + "/api/v1/" + route, headers={
            "Authorization": "Bearer " + token,
            "Cache-Control": "no-cache", "User-Agent": "Laoshifu-publication-guard",
        })
        try:
            with opener.open(request, timeout=30) as response:
                raw = response.read(1000001)
        except HTTPError as error:
            with error:
                if error.code == 404 and missing and error.read(1000).decode("utf-8", errors="replace").strip() == missing:
                    return None
                raise GuardError("Registry check failed (HTTP %s); upload is disabled" % error.code) from None
        except (URLError, TimeoutError, OSError):
            raise GuardError("Registry connection failed; upload is disabled") from None
        try:
            value = json.loads(raw)
        except (ValueError, UnicodeError):
            raise GuardError("Invalid registry response; upload is disabled") from None
        if len(raw) > 1000000 or not isinstance(value, dict):
            raise GuardError("Unexpected registry response; upload is disabled")
        return value
    return read


def preflight(folder, requested, read):
    local = package_version(folder)
    target = requested or local
    if not VERSION.fullmatch(target):
        raise GuardError("Target version must be stable x.y.z")
    identity = read("whoami")
    if identity.get("user", {}).get("handle") != OWNER:
        raise GuardError("Token owner does not match the configured publisher")
    query = "?" + urlencode({"ownerHandle": OWNER})
    listing = read("skills/" + SLUG + query)
    if listing.get("owner", {}).get("handle") != OWNER or listing.get("skill", {}).get("slug") != SLUG:
        raise GuardError("Existing listing identity could not be verified")
    display_name = listing.get("skill", {}).get("displayName")
    if not isinstance(display_name, str) or not display_name.strip():
        raise GuardError("Existing listing name could not be verified")
    latest = listing.get("latestVersion", {}).get("version")
    if not isinstance(latest, str) or not VERSION.fullmatch(latest):
        raise GuardError("Latest public version could not be verified")
    base = "skills/" + SLUG + "/versions/" + target
    publication = read(base + "/publication" + query, missing="Publication status not found")
    public = read(base + query, missing="Version not found")
    result = {"owner": OWNER, "slug": SLUG, "displayName": display_name, "version": target, "packageVersion": local,
              "latestPublicVersion": latest, "canPublish": False}
    if publication is not None:
        value = publication.get("publication")
        if not isinstance(value, dict) or value.get("version") != target or not isinstance(value.get("stage"), str):
            raise GuardError("Publication identity or stage is unknown; upload is disabled")
        result.update(state=value["stage"], checks=value.get("checks"), retrying=value.get("retrying"),
                      message="An attempt already exists; no upload. Failed or pending checks need platform recovery.")
    elif public is not None:
        if public.get("version", {}).get("version") != target:
            raise GuardError("Public version identity mismatch; upload is disabled")
        result.update(state="existing_public_version", message="Version already exists; no upload. This is not a new safety verdict.")
    elif listing.get("moderation", {}).get("isMalwareBlocked") is not False:
        result.update(state="moderation_unverified", message="Listing moderation cannot be cleared by this workflow.")
    elif target != local:
        result.update(state="metadata_mismatch", message="Requested version differs from SKILL.md; no upload or automatic increment.")
    elif tuple(map(int, target.split("."))) <= tuple(map(int, latest.split("."))):
        result.update(state="not_newer", message="Target must be newer than public latest; no upload.")
    else:
        result.update(state="not_submitted", canPublish=True, message="No existing version or attempt found. Eligible only for an explicit main-branch release.")
    return result


def publish(folder, requested, read, cli, token, env=os.environ, runner=subprocess.run):
    # Re-read immediately before publishing; do not rely only on the earlier job's output.
    if not requested:
        raise GuardError("An explicit target version is required for publishing")
    result = preflight(folder, requested, read)
    if not result["canPublish"]:
        return result
    if env.get("GITHUB_EVENT_NAME") != "workflow_dispatch" or env.get("GITHUB_REF") != "refs/heads/main":
        raise GuardError("Publishing requires a manual dispatch on main")
    sha = env.get("GITHUB_SHA", "")
    if not re.fullmatch(r"[a-f0-9]{40}", sha) or env.get("GITHUB_REPOSITORY") != OWNER + "/laoshifu":
        raise GuardError("Release source identity is not verified")
    actual = runner(["git", "-C", str(cli), "rev-parse", "HEAD"], capture_output=True, text=True, check=True).stdout.strip()
    if actual != CLI_REF:
        raise GuardError("CLI source is not the reviewed pinned revision")
    with tempfile.TemporaryDirectory(prefix="clawhub-release-", dir=env.get("RUNNER_TEMP")) as temp:
        config = Path(temp) / "config.json"
        config.write_text(json.dumps({"registry": REGISTRY, "token": token}), encoding="utf-8")
        config.chmod(0o600)
        child_env = {k: v for k, v in env.items() if k not in ("CLAWHUB_TOKEN", "GITHUB_TOKEN", "GH_TOKEN")}
        child_env["CLAWHUB_CONFIG_PATH"] = str(config)
        command = ["bun", str(Path(cli).resolve() / "packages/clawhub/src/cli.ts"),
                   "--registry", REGISTRY, "--site", REGISTRY, "skill", "publish", str(folder),
                   "--owner", OWNER, "--slug", SLUG, "--name", result["displayName"],
                   "--version", result["version"], "--json",
                   "--source-repo", env["GITHUB_REPOSITORY"], "--source-commit", sha,
                   "--source-ref", env["GITHUB_REF"], "--source-path", "skill"]
        try:
            response = runner(command, env=child_env, capture_output=True, text=True, timeout=600)
        except (OSError, subprocess.TimeoutExpired):
            raise GuardError("CLI outcome is uncertain; inspect publication status before any retry") from None
        if response.returncode:
            raise GuardError("CLI did not confirm submission; inspect publication status before any retry")
        try:
            value = json.loads(response.stdout)
        except ValueError:
            raise GuardError("CLI result is unreadable; inspect publication status before any retry") from None
        if value.get("version") != result["version"] or value.get("slug") != SLUG:
            raise GuardError("CLI result identity mismatch; inspect publication status")
        status = value.get("status")
        if status not in ("submitted", "pending-publication", "published", "unchanged"):
            raise GuardError("CLI publication outcome is unknown; inspect publication status")
        result.update(state=status, canPublish=False,
                      message="Submission returned by CLI: " + status + ". Pending or submitted does not mean public or scan-approved.")
    return result


def report(result):
    print(json.dumps(result, ensure_ascii=True, indent=2))
    if os.environ.get("GITHUB_OUTPUT"):
        with Path(os.environ["GITHUB_OUTPUT"]).open("a", encoding="utf-8") as stream:
            stream.write("can_publish=" + str(result["canPublish"]).lower() + "\n")
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with Path(os.environ["GITHUB_STEP_SUMMARY"]).open("a", encoding="utf-8") as stream:
            stream.write("## ClawHub publication status\n\n```json\n" + json.dumps(result, ensure_ascii=True, indent=2) + "\n```\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--version", default="")
    parser.add_argument("--publish", action="store_true")
    parser.add_argument("--cli", default=".clawhub-cli")
    args = parser.parse_args()
    token = os.environ.get("CLAWHUB_TOKEN", "").strip()
    if not token:
        raise GuardError("Missing publisher token; upload is disabled")
    read = api(token)
    result = publish("skill", args.version, read, args.cli, token) if args.publish else preflight("skill", args.version, read)
    report(result)


if __name__ == "__main__":
    try:
        main()
    except GuardError as error:
        report({"state": "check_failed", "canPublish": False, "message": str(error)})
        raise SystemExit(1)
