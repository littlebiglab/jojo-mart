# JoJo Mart development rules

- Preserve existing functionality unless the project owner explicitly approves a behavior change.
- Prioritize iPad landscape usability and maintain the bilingual English and Chinese experience.
- Preserve the existing Google Sheets data contracts, including tab IDs, required columns, category IDs, barcode text, and image paths.
- Preserve compatibility with production browser storage. Verify older stored data and existing preferences before changing storage keys or formats.
- Isolate test data and preferences from production. Automated tests must use synthetic fixtures, a fresh browser context, and a loopback-only request allowlist. Treat external navigation, popups, and requests as test failures.
- Keep changes small and reviewable. Run regression tests before release and record any checks that remain outstanding.
- Maintain the project documentation and changelog when behavior, data contracts, or operations change.
- Obtain the owner's approval before deploying to production, including any push that triggers GitHub Pages. Obtain approval before making production catalog or Pages configuration changes.
- Obtain approval before introducing a framework, a dependency without a demonstrated need, or a major architectural change.

- Follow the [product specification](docs/product-spec.md) and [design decisions](docs/design-decisions.md). Confirm educational intent before changing a learning step or treating observed behaviour as a defect.
- Preserve Products row sequence and apply the [image standard](docs/design-system.md#product-image-standard) to new or approved replacement assets.
- Follow the confirmed [learning and checkout decisions](docs/design-decisions.md#phase-3-product-owner-decisions) and run the [browser regression suite](docs/testing.md) before release review.
