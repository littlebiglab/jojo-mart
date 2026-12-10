# Catalog and browser storage

The app fetches the published Products and Categories CSVs together. The read-only [Products feed](https://docs.google.com/spreadsheets/d/e/2PACX-1vTprtyaVMD2X6rklgrSPubnADRpytoS_25UZWgWLLHK7CrM2Ok9X6-bmdM6pfdN27oIFQp0J7FUvoEv/pub?gid=533524573&single=true&output=csv) uses tab ID `533524573`. The [Categories feed](https://docs.google.com/spreadsheets/d/e/2PACX-1vTprtyaVMD2X6rklgrSPubnADRpytoS_25UZWgWLLHK7CrM2Ok9X6-bmdM6pfdN27oIFQp0J7FUvoEv/pub?gid=180007&single=true&output=csv) uses `180007`.

- **Products leading columns in order** — Barcode, English Name, Chinese Name, Category, Price (SGD), Emoji, Active. Preserve barcodes as text, including leading zeros. Barcode and English name are required. Prices must be positive, at most S$999, and expressible in whole cents. Barcode duplicates reject the feed. Active values must be TRUE or FALSE. The optional Image column is found by header name. The published Products feed also contains Sort Order, which the current product parser does not use.
- **Categories leading columns in order** — Category ID, English Name, Chinese Name, Emoji, Image, Sort Order, Active. IDs are normalized to lowercase and must be unique. Both names are required. Active values must be TRUE or FALSE. A blank sort order is placed near the end using the default value 999999.
- **Visibility and assets** — Active products must reference a known category and appear only in active categories. Use relative paths under `photos/` or `categories/` with exact filename casing. Emoji are displayed if an image is missing or emoji mode is selected.
- **Sync** — Startup, return to the visible app, manual sync, and Next customer can initiate sync. Both feeds must fetch and parse successfully before replacement. Sync checks that no sale is in progress. The bundled fallback contains 40 products and nine categories.

| Browser key | Purpose |
| --- | --- |
| `jojo-math-v13` | Voice, photo mode, and learning settings. |
| `jojo-catalog-v18` | Combined product/category cache tied to the configured product feed. |
| `jojo-sheet-cache-v12` | Older product-only cache read at startup. |
| `jojo-products-v1` and `jojo-mart-v11-migrated` | Older local catalog and migration marker. |
| `jojo-sheet-config-v12` | Declared in source. Current endpoints come from hard-coded configuration. |

Keep the production origin and browser data intact. Admin's JSON export includes the catalog and excludes settings and sale state. The app has no JSON import. See [release notes](release.md) for the Phase 2A captures and [testing](testing.md) for synthetic fixtures.

## Historical catalog decisions

Google Sheets is the operational source of truth. Parents can reorder product rows directly. The Products feed still publishes Sort Order, which the app ignores. Categories retain numeric Sort Order. Prefer deactivation to permanent deletion.

S$1–S$3 is the catalog convention for age-appropriate maths. All 66 captured rows were within the range. The parser supports valid prices up to S$999.

The Phase 2A capture confirms inactive Steak, three active bell pepper variants, and separate red and green chilli items. See the [spelling discrepancy](discrepancies.md) and [image standard](design-system.md#product-image-standard). Preserve existing paths and barcodes.
