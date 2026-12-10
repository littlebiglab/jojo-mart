# Design decisions

The decisions below were confirmed in the owner's Phase 2B transfer. Reasons are recorded where the handoff supplied them. See [product specification](product-spec.md) for current source evidence and [discrepancies](discrepancies.md) for unresolved differences.

| Historical decision to preserve | Alternative set aside and rationale |
| --- | --- |
| Use a digital supermarket with physical role-play toys. | Commercial POS optimisation and purely screen-based play fall outside the educational role-play goal. Preserve meaningful practice steps. |
| Require category selection when browsing, then highlight an add and return after the current delay. | An all-products view would remove repeated classification practice. The delay was tuned for the shopping experience. |
| Use physical Products row order. Keep numeric ordering for Categories. | Mandatory product Sort Order became inconvenient as the catalog grew. Parents can rearrange rows directly. |
| Keep catalog prices generally S$1–S$3 and allow deactivation. | Small prices support early maths. Deactivation preserves catalog records for later use. |
| Keep both cart addition options off by default and offer ranges of 5, 10, and 20. | Arithmetic practice should remain optional during pretend transactions. |
| Narrate addition equations at 0.75×. Speak the first cash amount on its own. | The original equation speed was too fast for the child. The first payment needs no equation. |
| Keep dots unnumbered and leave room for independent cash calculations. | The previous “Need more” prompt was removed because announcing or displaying the answer can replace calculation practice. Review the current visible shortfall separately. |
| Keep pretend membership, keypad and voice feedback before the bag step. | Real account registration and storage of customer data fall outside the role-play purpose. |
| Use Earth for the no-bag choice and thank the child for that choice. | Earth replaced the leaf icon. The interaction teaches environmental awareness through an ordinary purchase. |
| Keep enlarged Cash and Card icons, the simulated card animation, and a distinct item-count highlight. | Large payment symbols support recognition. A separate count colour distinguishes quantity from the payment total. |
| Use Settings as the entry label and put Admin behind it. Keep the voice preview and avoid routine page-entry sounds. | Settings replaced “Grown-ups”. A previous page-entry sound was removed. Prompts and beeps should support the current action. |
| Use realistic photography with true transparency for future product assets. | White-background images were rejected. Use the [image standard](design-system.md#product-image-standard). |
| Keep the bilingual receipt, printing, and Next customer reset and sync. | Transaction history and analytics require separate approval. |

**Open questions.** Blank membership and unrestricted Admin remain observed behaviour. Their future treatment requires an owner decision. The [parking lot](parking-lot.md) tracks these alongside technical concerns.
