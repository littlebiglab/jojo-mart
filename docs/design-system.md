# Design system

The values below describe the current source. Product guidance comes from the Phase 2B handoff. See [design decisions](design-decisions.md).

| Area | Observed implementation |
| --- | --- |
| Layout | Header above a two-pane shopping view with catalog on the left and cart on the right. At widths of 700 CSS pixels or less, they stack. The category grid uses three columns above that breakpoint and two at narrower widths. The settings dialog and checkout have separate layouts. |
| Color | The main background is `#eef3ef`. Primary green is `#176447`, dark text is `#183d30`, muted text is `#61776a`, and panels are generally white. Pale green appears in secondary controls and item feedback. |
| Typography | System font stack with a 16 px body base. The header uses a 26 px title. Chinese copy often appears on a second line using the `.zh` style. Totals, tap targets, and checkout prompts use larger type. |
| Components | Rounded buttons and panels, category and product cards, inline status messages, quantity controls, payment tiles, keypad, and receipt table. Primary actions use a green fill. Disabled controls reduce opacity. |
| Images | Catalog photo tiles use contained images. Category and product emoji serve as fallbacks. The tracked PNG icon is used in the header and Apple touch metadata. |
| Interaction | The product tile briefly highlights after an add. Checkout uses separate screens and clear return controls. Prompts can be spoken and some actions beep. Print CSS hides shopping and checkout controls for the receipt. |

Use [the current source](../index.html) and the iPad baseline for visual comparison.

## Confirmed visual decisions

Prioritise iPad landscape, large touch targets, recognisable photos, consistent icons, readable bilingual text, and clear spacing and hierarchy. Preserve branding. Long labels must remain inside category and product cards. Earlier category-card overflow belongs in [regression checks](testing.md#phase-2b-regression-checks).

| Component | Verified source values |
| --- | --- |
| Shopping layout | Maximum width 1440 px with 14 px gap and outer padding. Above the 700 px breakpoint the track weights are 1.65:1 with a 285 px minimum cart column. |
| Category card | Padding 12 px by 8 px, gap 6 px, intrinsic rows, text wrapping and 1.25 label line height. Cover or emoji height is `clamp(76px, 14vh, 140px)`. |
| Product card | Minimum height 166 px, padding 9 px by 5 px, 77 px image slot. |
| Item count | Background `#e3effb`, text `#23476b`, 10 px radius, 10 px by 12 px padding, 26 px count. |
| Payment | Buttons have a 170 px minimum height. Cash and Card icons use `clamp(62px, 10vw, 100px)`. A globe marks no bag and the simulated card animates. In the V1.8.3 candidate, learning mode removes the shortfall from the existing summary when underpaid. |
| Settings | Language buttons have an 88 px minimum height. Admin opens from Settings in the same dialog. |

## Product image standard

Use realistic commercial photography for new or approved replacement assets. Deliver square PNGs with true alpha transparency, targeting 512 × 512 px. Use one product type, centred horizontally and vertically and occupying approximately 80% of the canvas. Keep scale and padding consistent. Use natural colours and realistic textures, soft studio lighting, and clean edges.

Exclude white backgrounds and outlines, background shadows, text, logos, branding, watermarks, cartoons, and illustrations. Match the filename stem to the supplied English product name and use the exact case and path in Sheets. Keep category covers visually consistent. Preserve existing assets and references. Current library conformance was outside the audit.

## V1.9.0 checkout options

Membership, bag, and payment choices share a light-green background (`#E3EEE7`) and dark text (`#183D30`). The inline SVGs share a 96 × 96 viewBox and rounded strokes. Icon outlines use `#176447`, the negative cross uses `#A94442`, and soft fills use `#C8DFCF` and `#A2C5B0`. The membership confirmation uses a circular check, and the blank number field retains its line height.

## V1.10.0 parental PIN

The PIN panel uses the existing rounded keypad, a green inline lock illustration, four masked indicators, and a fixed message area so feedback does not move the keypad or submit button. PIN entry has no narration. Standard Settings retains the existing language controls and Test Voice.
