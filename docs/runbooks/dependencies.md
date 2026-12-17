# Add or update a dependency

1. Prefer no new dependency. The game is meant to have none at runtime.
2. Check the package's license against `license-policy.json` before installing.
3. `npm install --save-exact <pkg>` (add `--save-dev` for tools).
4. `npm run sbom` to regenerate `sbom.cdx.json`.
5. `npm run check`, then commit `package.json`, `package-lock.json` and `sbom.cdx.json`
   together.

## Dependabot pull requests

Dependabot opens pull requests here for two reasons: a known vulnerability with a fix, as
soon as it is found, and routine updates to the npm tools and GitHub Actions, once a month
(`.github/dependabot.yml`).

Dependabot does not regenerate `sbom.cdx.json`, so its npm pull requests fail the `sbom`
check. To fix one:

1. Open an issue for it, as for any change.
2. `gh pr checkout <number>`, then `npm ci`.
3. `npm run sbom`, then `npm run check`.
4. Commit `sbom.cdx.json` and push. Dependabot stops updating the pull request after that.
5. Add `Closes #<issue>` to the description. The owner reviews and merges.

If an alert appears and Dependabot cannot open a pull request for it, open an issue and
follow the steps at the top of this page.
