# Contributing to bentoUI

Thanks for helping make bentoUI better. Every kind of contribution is welcome: bug reports, new component recipes, support for more stacks, new audit checks, screenshots and docs fixes.

## Ground rules

- **Visual only.** bentoUI never changes an app's routes, permissions, API calls, data or logic. Contributions to the skill must keep that promise.
- **Satoshi stays.** It is part of the theme. New rules must work with Satoshi's weights (400, 500, 700).
- **Real values, not vibes.** Recipes should give exact class strings, sizes and tokens, ideally taken from working code.
- **No third-party code or logos you don't have the right to share.** Screenshots must use demo data only.

## How to contribute

1. **Open an issue first** for anything bigger than a typo, so we can agree on the approach.
2. Fork the repo and create a branch: `git checkout -b feat/short-name`.
3. Make your change. Where it goes:
   - Checklist rules: `skills/bentoui/references/bento-rules.md`
   - Shell, type, colour, breakpoints: `skills/bentoui/references/standards-shell.md`
   - Component recipes: `skills/bentoui/references/standards-components.md`
   - Tokens: `skills/bentoui/assets/bento-tokens.css`
   - The JSON prompt: `prompts/bento-ui-prompt.json`, then copy it to `skills/bentoui/references/bento-prompt-v2.json`
   - Loop and audit: `skills/bentoui/scripts/`
4. Run the checks locally:
   ```bash
   claude plugin validate .
   python3 -m json.tool prompts/bento-ui-prompt.json > /dev/null
   python3 -m py_compile skills/bentoui/scripts/pages.py
   node --check skills/bentoui/scripts/audit.js
   ```
5. Commit with a clear message and open a pull request using the template.

## Adding screenshots

Use seeded demo data, 2x scale, WebP at quality around 82, and put them in `docs/screenshots/`. Never include real customer data, emails, phone numbers or credentials.

## Reporting a security issue

Please don't open a public issue. Email the maintainer through the contact on [his GitHub profile](https://github.com/HasnainMuavia1) instead.

## Code of conduct

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## How changes land

`main` is protected. Nobody pushes to it directly, maintainers included.

1. Fork the repo, or create a branch if you are a collaborator: `git checkout -b fix/short-name`.
2. Make the change. If it affects the skill, update `CHANGELOG.md` and bump the version in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`.
3. Open a pull request against `main`. The template asks what changed and how you checked it.
4. CI must pass (`validate` and `CodeQL`), every review thread must be resolved, and a code owner must approve. New pushes dismiss earlier approvals.
5. A maintainer squash-merges. The branch is deleted automatically.

Security problems go through private reporting, not issues: see [SECURITY.md](SECURITY.md).
