# Releases and production baseline

## Verified on 11 December 2026, Singapore time

| Check | Result |
| --- | --- |
| Remote Git and local baseline | Remote HEAD points to `main`. Remote `main`, local HEAD, and local `origin/main` resolve to `bb626260f86beebe1373c4d09297094061106ca9`. [Commit](https://github.com/littlebiglab/jojo-mart/commit/bb626260f86beebe1373c4d09297094061106ca9) |
| Production URL | The public URL responded and was also reported by the successful deployment. [JoJo Mart](https://littlebiglab.github.io/jojo-mart/) |
| Pages deployment | GitHub deployment `8354188958` reported success for the same SHA on `main`. GitHub's dynamically generated Pages build and deployment run succeeded. The served HTML matches the committed `index.html` exactly. [Build and deployment run](https://github.com/littlebiglab/jojo-mart/actions/runs/47868251784) |
| Pages settings | The public Pages settings API returned HTTP 404. The deployed branch is verified through the run. Confirm the configured source, publishing folder, and custom domain in the repository Settings UI. [Pages settings](https://github.com/littlebiglab/jojo-mart/settings/pages) |

## Published catalog captures

The two public CSVs were downloaded as raw responses around 00:22 Singapore time and kept outside the tracked project. Use the recorded SHA-256 values to identify those exact captures.

| Capture | Tab | Data rows | SHA-256 |
| --- | --- | ---: | --- |
| `jojo-products-2026-12-11.csv` | Products `533524573` | 66 | `176c553603947cc256de876fe4f6b67233771350d07600d6eec1818564251f25` |
| `jojo-categories-2026-12-11.csv` | Categories `180007` | 10 | `63c3ddfa74feb415bce329a672d284a22a666f12d2c61c2ab5f007ee888e2012` |

The committed app parsers accepted the captured pair and returned 65 visible products across nine active categories. All nonempty paths returned by the parsers matched files in the checkout. The Git SHA identifies the HTML and image tree. The CSV hashes identify the catalog observed separately at capture time. A new sheet publish can affect the live app before the next code deployment. These captures do not establish what a particular device had cached.

## Release workflow

1. Work from a small branch. Review the diff and check the application locally using synthetic fixtures.
2. Run the regression checklist and check the iPad paths relevant to the change. Record the Git SHA and the catalog version or planned sheet changes. Coordinate image availability with catalog rows referencing new filenames.
3. Obtain owner approval before merging or pushing a change that can deploy Pages, updating production Sheets, or changing hosted settings. Follow the approved sequence for any coordinated release.
4. Verify the successful deployment SHA and URL. Check the public feeds and representative assets with read-only requests. Use an isolated browser for the post-release smoke check and record any physical iPad checks.
5. For rollback, identify whether the code, catalog, or both changed. Under owner approval, restore the prior known-good code via the regular Git release path and restore the relevant Sheet revisions if needed. Verify the new deployed SHA and published CSVs independently.

## Owner verification

- Confirm the configured Pages source, folder, and any custom domain.
- Confirm the exact production iPad launch URL, iPadOS and launch mode, scanner model and suffix, and preferred settings. Record settings without clearing browser data.
- Confirm Sheet ownership, authorized editors, who can restore versions, and where the team should keep durable catalog captures.

## V1.8.3 candidate release and rollback

The local `v1.8.2` tag points to the original Pages baseline `bb62626`. V1.8.3 is an unreleased local candidate. Production catalog captures stay outside the repository. The release introduces no intended catalog or asset changes.

1. Run the Chromium suite, then complete the [iPad acceptance checks](testing.md#physical-ipad-acceptance-for-v183). Record the candidate SHA and the tested device and browser.
2. Review the tracked tree for public exposure. The confirmed repository layout serves the root app. Until the configured Pages source is confirmed, assume Markdown, synthetic CSVs, developer scripts, test source and npm metadata could be accessible or rendered by Pages if included in a published tree. Keep credentials, production snapshots and machine-specific data outside that tree. Decide on any publishing exclusions before approval.
3. Obtain explicit owner release approval before any push or deployment. Verify the deployed SHA, smoke-test the live app with test-only actions, and verify the published catalog remains compatible.
4. If the code causes a regression, obtain approval and revert the V1.8.3 implementation on the publishing branch, or restore the approved V1.8.2 app content from `v1.8.2` in a regular rollback commit. Verify the resulting Pages revision and compare the published app. Verify the CSVs independently. Preserve browser storage and restore any catalog revision only if the catalog changed and the owner approves.
