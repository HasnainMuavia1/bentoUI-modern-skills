# Security policy

## Supported versions

Only the latest release on `main` gets fixes. Check `CHANGELOG.md` for the current version.

## Reporting a vulnerability

Please **do not open a public issue** for a security problem.

Report it privately through GitHub: **Security → Report a vulnerability** on this repository
(private vulnerability reporting is enabled). Include:

- what is affected (a script in `skills/bentoui/scripts/`, an asset, the plugin manifest, a workflow);
- steps to reproduce, and what an attacker could do with it;
- any suggested fix.

You will get an answer within 7 days. Once a fix is released, the advisory is published with credit, unless you ask to stay anonymous.

## What is in scope

- `scripts/pages.py` and `scripts/audit.js`: they run on contributors' machines and in a browser page.
- `.github/workflows/*`: CI must never get write tokens or secrets from pull requests.
- Assets and logos: no tracking pixels, remote scripts or embedded executables.

## Rules for contributors

- Never commit credentials, tokens, `.env` files or real customer data. Secret scanning and push protection are on and will block the push.
- Screenshots use neutral sample data only: no real company names, people or figures.
- New scripts use only the standard library (Python) or no dependencies (browser JS). Adding a dependency needs a maintainer's approval in the pull request.
- Third-party GitHub Actions are pinned to a full commit SHA.
