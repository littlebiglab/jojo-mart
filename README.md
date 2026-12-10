# JoJo Mart 玖号小铺

JoJo Mart is a bilingual supermarket role-play app for young children, primarily using an iPad in landscape alongside physical supermarket toys. GitHub Pages serves the static app. Published Google Sheets CSVs supply the product and category catalog.

The production baseline is V1.8.2. V1.8.3 is a local release candidate. See [release and rollback](docs/release.md).

## Run locally

With Node.js available, run this from the repository root:

```powershell
node dev/serve.mjs
```

Open [the local app](http://127.0.0.1:4173/) in a dedicated test browser profile. The server uses synthetic catalog fixtures and loopback storage. Stop it with Ctrl+C. If port 4173 is busy, set `JOJO_DEV_PORT` before starting and use the corresponding port in the URL.

For a typical change, follow **Request → Implement → Basic testing → Approval → Commit and Push**. Use the [short functional checklist](docs/testing.md) and keep routine changes on the current branch when convenient.

## Repository map

- `index.html` contains the markup, styles, and app logic.
- `photos/` and `categories/` contain catalog images. `icon.png` and `icon.svg` are the tracked brand assets.
- `dev/` contains the local fixture server and synthetic CSVs.

## Project guides

- [Development rules](AGENTS.md) and [changelog](CHANGELOG.md)
- [Product specification](docs/product-spec.md), [design system and image standard](docs/design-system.md), and [design decisions](docs/design-decisions.md)
- [Catalog and storage](docs/catalog.md), [testing](docs/testing.md), and [release and production baseline](docs/release.md)
- [Discrepancy report](docs/discrepancies.md), [roadmap](docs/roadmap.md) and [parking lot](docs/parking-lot.md)
