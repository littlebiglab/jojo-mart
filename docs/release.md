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

## Publish and recover

**Request → Implement → Basic testing → Approval → Commit and Push**

Use Git to keep a known-good version. After a few [functional checks](testing.md), review the change with the owner and wait for approval before committing and pushing to the Pages source. Check the live URL after GitHub Pages publishes it. A routine change can use the current branch and does not require a pull request.

If a change needs to be undone, agree on the rollback, then use Git to revert the relevant commit and push the revert to the Pages source. The local `v1.8.2` tag identifies the original known-good app. The catalog is published separately from Google Sheets, so check its revision separately if a problem involves products or categories. Keep production catalog snapshots outside the repository.
