# Parking lot

The items below record observations from the takeover. Product choices and implementation changes require owner confirmation. The [Phase 3 decisions](design-decisions.md#phase-3-product-owner-decisions) close the earlier membership, Admin and cash questions.

| Topic | Observation or question |
| --- | --- |
| CSV validation and failure | Malformed rows can reject a full refresh. A valid header with no visible rows can produce an empty shop. Product image path errors or missing files fall back to emoji. Decide which conditions should be reported or allowed. |
| Sync and storage | Fetch has no app-level timeout. Cache and settings write failures can be silent. Review failure feedback, cache recovery, and older browser storage compatibility together. |
| Offline behavior | There are bundled and cached catalogs, with no service worker. Verify startup behavior under network loss on the target iPad. |
| Backup and release | JSON export has no built-in import and omits preferences. Code and published Sheets can change independently. Confirm durable capture retention and rollback ownership. |
| Maintainability | Markup, styles, and behavior share densely formatted lines in one HTML file. The commit history uses generic upload messages and had no tracked test suite at takeover. Establish regression evidence before considering structural changes. |
| Device and assets | Verify focus, voice, printing, scrolling, and home-screen behavior on the actual iPad. Measure initial image load on the target device before considering image changes. |

## Future ideas awaiting approval

- Transaction history and sales analytics require separate product discussion.
- JoJo Kitchen, JoJo Café, JoJo Bakery, JoJo Studio, and JoJo Lab are potential separate projects outside JoJo Mart.
