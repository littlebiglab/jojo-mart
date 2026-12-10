# Parking lot

The items below record observations from the takeover. Product choices and implementation changes require owner confirmation.

| Topic | Observation or question |
| --- | --- |
| Membership entry | The pretend-number screen accepts empty input and confirms membership. Confirm whether the current behavior is intentional. |
| Admin access | Admin is reachable from Settings without a PIN. Its local controls and export are available to anyone using the app. Source links open Google Sheets, where access depends on the browser's account and sharing settings. Confirm the intended adult and child access. |
| Learning flow | Whole-dollar totals within the selected range use learning mode. Other totals take the manual cash path. Review the visible shortfall and narration scope in the [discrepancy report](discrepancies.md). |
| CSV validation and failure | Malformed rows can reject a full refresh. A valid header with no visible rows can produce an empty shop. Product image path errors or missing files fall back to emoji. Decide which conditions should be reported or allowed. |
| Sync and storage | Fetch has no app-level timeout. Cache and settings write failures can be silent. Review failure feedback, cache recovery, and older browser storage compatibility together. |
| Offline behavior | There are bundled and cached catalogs, with no service worker. Verify startup behavior under network loss on the target iPad. |
| Backup and release | JSON export has no built-in import and omits preferences. Code and published Sheets can change independently. Confirm durable capture retention and rollback ownership. |
| Maintainability | Markup, styles, and behavior share densely formatted lines in one HTML file. The commit history uses generic upload messages and had no tracked test suite at takeover. Establish regression evidence before considering structural changes. |
| Device and assets | Verify focus, voice, printing, scrolling, and home-screen behavior on the actual iPad. Measure initial image load on the target device before considering image changes. |

## Future ideas awaiting approval

- Transaction history and sales analytics require separate product discussion.
- JoJo Kitchen, JoJo Café, JoJo Bakery, JoJo Studio, and JoJo Lab are potential separate projects outside JoJo Mart.
