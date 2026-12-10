# Testing JoJo Mart

## Local fixture mode

Run `node dev/serve.mjs` from the repository root and open [127.0.0.1:4173](http://127.0.0.1:4173/) in a dedicated test profile. Restart with a fresh profile or clear only this loopback origin to test first use. Keep a separate reusable test profile for migration and persistence checks.

The dependency-free server binds only to loopback. It inserts a fixture adapter in the served response while reading the existing `index.html` from disk. The adapter sends the two catalog requests to `dev/fixtures/`, disables the live Sheets buttons' outbound windows, and rejects other external fetches. The response policy also blocks external resource loads and form submissions. Local settings and cache writes stay on the loopback origin. Use the physical iPad to check the verified live baseline read-only. A separate LAN or staging setup for iPad fixture testing requires its own isolation design.

## Rules for future browser automation

- Start the fixture server and fail setup unless the exact loopback origin and fixture catalog are confirmed.
- Launch a fresh browser context or temporary profile with no signed-in accounts, imported storage, or connection to an existing browser session. Disable service workers in the automation context so the request allowlist covers network activity.
- Register a context-wide default-deny network allowlist before navigation. Permit only the configured loopback origin. Fail on external requests, top-level navigations, or popups. Keep this guard in addition to the fixture server's browser policy.
- Use only synthetic CSVs and pretend membership numbers. Put settings and legacy storage fixtures in the isolated context. Route downloads and print checks to local test output.
- Simulate network and catalog failures by intercepting loopback fixture responses. Avoid running automation against production. Perform any live catalog capture separately using direct read-only GETs.

## Regression checklist

| Area | Checks |
| --- | --- |
| Launch and catalog | Fresh launch, successful dual-feed sync, visible sync status, expected category order, inactive product and category filtering, missing-image emoji fallback, and settings-driven emoji mode. |
| Browsing and scanner | Category and back navigation, search in both languages and by barcode, exact scan with leading zeroes, unknown scan, scanner focus after cart changes, and delayed return after a tile tap. |
| Cart | Add, increment, decrement, remove, clear, item count and totals, last item feedback, empty-cart Pay state, and cart equation and speech options. |
| Membership and bag | Yes and no paths, keypad and keyboard, clear and delete, empty confirmation with bilingual feedback, back behavior, receipt membership marker without digits, and S$0 or S$1 bag charge. |
| Card | Choose, switch payment method, tap, verify receipt, and prevent duplicate completion. |
| Cash | Exact amount, underpayment, overpayment, denominations, undo and clear, visual dots, subtraction practice and undo, manual decimal cash, and a total above the selected range. |
| Receipt and next customer | Line amounts, totals, bag charge, change, print preview, next customer reset, and catalog sync after the sale. |
| Resilience and persistence | Reject invalid headers and duplicate IDs or barcodes, preserve last good catalog on a failed feed, check bundled fallback with a clean profile, keep catalog stable during a sale, and verify preference and legacy-storage compatibility after reload. |
| Physical iPad | Landscape browsing and checkout, English and Mandarin voice, scanner input and focus, touch scrolling, receipt printing, and home-screen launch if used. Record device, iPadOS version, launch mode, and scanner model. |

For release evidence, record the commit, catalog or fixture version, test environment, results, and any unverified cases.

## Phase 2B regression checks

- Confirm category-first browsing, bilingual names and covers, the add highlight and two-second return, and the separate scanner behaviour. Use conflicting synthetic Product Sort Order values to verify physical row order. Verify category order and active flags independently.
- On the iPad in landscape, check long bilingual labels stay inside cards. Confirm the item-count highlight, large Cash and Card icons, Earth for no bag, animated simulated card, app icon, and Settings label.
- In a fresh test profile, confirm both cart equation options default off. Test independent toggles and ranges 5, 10, and 20. Check 0.75× equation speech and listen to English and Mandarin on-device.
- In cash practice, check the first amount is spoken independently, successive additions form a slowed equation, and dots are unnumbered. Test exact pay and optional change. Check that the numeric shortfall stays hidden and unspoken in learning mode and remains visible in ordinary cash. Request 0.75× speech for exercise totals, the first cash amount, subsequent equations and change practice.
- Check the membership question, both answer prompts, spoken keypad and keyboard digits, confirmation, clearing, and no phone number on the receipt. Check empty confirmation, deletion back to empty, valid single and multiple digits, leading zeros and an ignored non-digit. Check bag guidance and environmental thanks, scan feedback, voice preview, and startup without a standalone sound effect.
- Check receipt printing, Next customer reset, and requests for both test feeds. For approved new images, verify the [image standard](design-system.md#product-image-standard), including true alpha transparency and exact filenames.

## Automated V1.8.2 baseline

Run `npm.cmd ci`, `npx.cmd playwright install chromium`, then `npm.cmd test` on Windows. Playwright starts the fixture server on loopback with a fresh browser context per test. The suite denies external requests, WebSockets and popups, uses synthetic CSVs and stubs speech synthesis.

On 11 December 2026, all nine tests passed in Chromium against the unchanged V1.8.2 application at `bb62626`. The baseline explicitly reproduced the visible learning shortfall, normal-speed first cash amount and change feedback, and accepting blank membership. No unrelated failures were observed. The 1180 × 820 touch viewport checks geometry and styles. Safari on a physical iPad, spoken playback, hardware scan input and printing still require device checks.

## Physical iPad acceptance for V1.8.3

- Record iPad model, iPadOS, Safari or home-screen launch mode and scanner model. Use an isolated test origin and profile or device to protect production preferences. The fixture server binds to loopback, so any cross-device preview needs a separately approved isolated preview setup.
- In landscape, open category cards with long bilingual names, check scrolling and touch targets, and scan a barcode with a leading zero.
- In English and Mandarin, listen to ordinary membership and product prompts, then enable cart equation narration and compare it with the first cash amount, progressive additions and change-practice feedback.
- At S$5 due and S$2 received, confirm the learning shortfall is neither shown nor spoken. Check underpayment, exact payment, change practice, and a transaction above the learning range with the numeric balance visible.
- Try blank membership, one digit, a leading zero, deletion to empty and non-member checkout. Check speech and clear feedback, then finish with bag/card and cash. Check receipt print preview, Next customer and preference persistence on the test origin.

## Automated V1.8.3 candidate result

On 11 December 2026, all 11 Playwright Chromium tests passed. Coverage includes PD-001 and PD-002 in English and Mandarin, PD-004 validation and normal checkout, PD-005 direct Admin access, and synthetic rendering of the PD-003 spellings. The suite also covers catalog order and caching, cart and checkout interactions, preference persistence and landscape geometry. It captures the cash learning and membership validation screens under ignored `test-results/`. The speech mock checks text, language and requested rate. It does not exercise actual voice playback or hardware.
