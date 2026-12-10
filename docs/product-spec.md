# Product specification

This reference incorporates the owner's Phase 2B knowledge transfer and the V1.8.3 candidate, compared to the production baseline at `bb62626`. [Design decisions](design-decisions.md) records the rationale, [design system](design-system.md) the visual details, and [discrepancies](discrepancies.md) the review items.

## Identity and purpose

**Confirmed historical decisions.** JoJo Mart (玖号小铺), subtitled 今天想买点什么？, is educational supermarket role-play for preschool children. It was initially designed for the owner's three-year-old son and prioritises iPad landscape. It pairs physical supermarket toys with a flexible digital catalog and checkout. Prioritise child independence, engagement, and learning through ordinary shopping decisions. The product scope is pretend play and simulated transactions.

**Verified implementation.** The source displays the name and subtitle. The Phase 2A baseline verified GitHub Pages hosting and published Google Sheets catalog feeds. The source carries a V1.8.2 CSS comment and the Git checkout has no version tag. The local tag `v1.8.2` preserves the production baseline. V1.8.3 is the unreleased candidate. See [release baseline](release.md).

**Future ideas awaiting approval.** JoJo Kitchen, JoJo Café, JoJo Bakery, JoJo Studio and JoJo Lab are separate potential projects. Transaction history or sales analytics requires a separate product discussion.

## Educational objectives

**Confirmed historical decisions.** Use pretend play to practise recognition of products and objects, classification, numbers and counting, basic addition and subtraction, money and transaction concepts, bilingual vocabulary, listening and comprehension, social interaction and communication, logical thinking, sequencing, environmental awareness, and independent decision-making. Integrate practice into realistic scenarios. Let parents adjust difficulty and keep arithmetic optional in ordinary play. Use recognisable photos, clear touch targets, concise copy, and relevant visual and spoken feedback.

## Requirements and current behaviour

| Area | Confirmed historical decision | Verified current implementation |
| --- | --- | --- |
| Classification and browse | Start from categories for tap-based shopping. Provide bilingual category and product names, category covers, search, tap-to-add, barcode input, feedback, and return after feedback. Preserve the approved timing. | Category-local search matches English, Chinese, or code. A tap highlights the item and returns in two seconds. A known barcode adds the item and returns immediately. Unknown codes have visual and spoken feedback. |
| Catalog | Parents maintain Products and Categories in Sheets. Keep the publication contract, row ordering for products, and reversible activation. S$1–S$3 is a catalog convention. | Live Products retain row order after filtering. Categories use numeric ordering. Active products in active categories are visible. See [catalog](catalog.md) for the validated contract and snapshot. |
| Cart | Show products, quantities, prices, line totals, item count and total due. Distinguish item count visually and keep last-added feedback, quantity controls, and clear. | The cart provides each item and highlights item count in blue above the total and Pay action. |
| Cart arithmetic | Let parents toggle equation display and narration independently. Both default off. Keep learning ranges 5, 10, and 20 and slow addition equations to 0.75×. | Both toggles default off. Whole-dollar additions within the selected range are eligible. Equation speech uses 0.75× and product narration uses normal speed. |
| Cash arithmetic | Practise small denominations, progressive addition, unnumbered dots, exact payment, and optional change. Speak the first amount on its own. Avoid automatically revealing the shortfall. | Eligible whole-dollar totals use S$1, S$2, and S$5 buttons, unnumbered dots, and optional change practice. In V1.8.3, the learning shortfall is hidden visually and in narration while payable and paid amounts stay visible. All learning exercise narration uses 0.75×. Ordinary cash still displays the shortfall. |
| Checkout sequence | Cart → membership question and optional entry → bag → payment choice → payment simulation → receipt → Next customer. Keep spoken guidance and supported back actions. | The sequence and back controls are present. Payment method can be changed before completion. |
| Pretend membership | Ask and speak the question and answer, support numeric keypad and spoken digits, then confirm. Use pretend numbers and avoid customer accounts or a persistent membership database. | Yes and no paths speak feedback. On-screen and physical digit input speak digits. At least one digit is required, and leading zeros are accepted. Empty confirmation stays on the entry screen and gives bilingual feedback. Successful confirmation clears the digits. The receipt includes membership status when added. |
| Bag choice | Give two narrated choices before payment. Charge S$1 for a bag and provide positive environmental feedback with Earth for the no-bag option. | The no-bag choice uses 🌍 and spoken thanks. The bag choice adds S$1 to the total. |
| Simulated payment | Provide cash and card without financial processing. Keep enlarged method icons and the animated simulated card tap. | Both methods are simulations. The payment icons use responsive sizing and the card animates on its tap screen. |
| Receipt and reset | Keep the bilingual printable receipt, transaction details, calculations, and sync after Next customer. | Receipt includes date, reference, items, optional bag and membership status, total, method, paid amount, and change. Next customer clears the sale and requests catalog sync. |
| Voice and sound | Support parent-selectable English and Mandarin, voice preview, prompts for shopping and checkout, scanner feedback, and slower math equations. Keep routine page entry free of a standalone sound effect. | Browser speech selects device voices. Product adds beep, including scans. Voice preview and checkout prompts are wired. Source startup has no standalone sound call. |
| Parent settings | Label the entry Settings, and keep advanced options in Admin. Include voice, preview, imagery, Sheets links, sync and export, addition preferences, learning range, cash dots and change practice. | The two levels and controls are present. Admin access is intentionally unrestricted. Preferences use browser storage. |

**Historical intent requiring device verification.** Confirm listening pace and pronunciation on the iPad in both languages, physical scanner behaviour, visual containment, and support for independent play. Source verifies wiring and CSS values. The child-facing result needs the device baseline.

**Approved and covered by browser tests.** See [PD-001 through PD-005](design-decisions.md#phase-3-product-owner-decisions) and [testing](testing.md). British English display names are verified against the Phase 2A capture. Physical-device checks remain pending.
