# ClawHub release procedure

The listing remains `@william22820785-cmyk/skill`. Changing frontmatter `slug` does not rename this existing listing.

- Pull requests run the publication guard tests without publisher credentials.
- Pushes to main run tests and read publication status. They never upload files.
- Use **Actions → Publish to ClawHub → Run workflow → main** for status inspection or an explicit release. `publish` defaults to false.
- To inspect the retained failed submission, enter `version=4.4.11` and leave `publish=false`. `checks_failed` means scanning failed, not a safety rejection, successful publication, or a queued retry.
- For a future release, review the exact `skill/` package, update its top-level `SKILL.md` version, and supply that same stable `x.y.z` version with `publish=true`. Only a new version with no existing public version or publication attempt is eligible.
- The guard checks the authenticated owner and existing listing, then both the owner-only publication status and public version endpoints. Errors, ambiguous missing responses, owner mismatch, malformed responses, and existing attempts all prevent upload. It repeats this check immediately before submission.
- The official CLI source is pinned to a reviewed commit and receives explicit `--slug` and `--version`. It cannot silently derive the next version from public latest. Required registry scans remain in force.
- CLI credentials are written to a temporary private config and cleaned up. Pending/submitted output is reported as such; it is not called public or safe. Uncertain outcomes are never automatically retried.

## Retained 4.4.11 attempt

The accepted 110-file 4.4.11 remediation artifact is tracked in openclaw/clawhub#5253. Later repository-driven runs attempted a different 135-file package and hit `Version 4.4.11 already exists`. Do not treat the repository tree as the accepted frozen artifact or increment a version just to bypass its failed checks. Staff must diagnose/recover the retained attempt, or provide an actionable reason before a replacement is considered.

Changing this workflow does not resubmit, replace, approve, or recover that artifact. It does not modify runtime skill behavior or market metadata. The current repository package metadata is older than the accepted remediation artifact; this change deliberately does not synchronize those packages.
