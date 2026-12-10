# Discrepancy report

Compared the owner's Phase 2B transfer with `index.html` at `bb62626` and the dated Phase 2A catalog captures. No changes were made to resolve these findings.

| Finding | Historical intent and verified evidence | Review needed |
| --- | --- | --- |
| Visible learning-mode shortfall | The handoff records removal of the previous “Need more” prompt and asks to avoid giving the answer automatically. The current cash summary still shows “Still need 还需要” and the numeric balance when underpaid, including in learning mode. The separate learning hint is hidden for underpayment, and the audio does not announce the remaining amount in that case. See [cash summary logic](../index.html#L67). | Decide which visible aids to retain in learning mode. Manual cash has its own remaining-amount feedback. |
| Scope of slower speech | Cart addition equations and multi-part cash equations explicitly use 0.75×. The first cash amount is spoken at 1×, and the change-practice feedback uses the default 1×. The handoff also broadly asks for math speech to be slower. See [cart addition](../index.html#L62), [cash speech](../index.html#L67), and [change feedback](../index.html#L68). | Confirm whether the slower pace should extend beyond addition equations. Preserve the first-amount wording. |
| Product display spelling | The handoff names Red Chili and Green Chili. The Phase 2A Products capture spells the display names Red Chilli and Green Chilli. The split itself is present. | Confirm preferred display spelling if a future catalog edit is proposed. Retain paths and barcodes during any approved naming change. |

## Differences that do not imply a change

- The public Products feed still contains a Sort Order column. The parser ignores that column and preserves CSV row sequence, as directed. Category ordering continues to use Sort Order.
- The application accepts valid prices up to S$999. S$1–S$3 is a catalog convention rather than a runtime rule.
- V1.8.2 appears as a source comment. The repository has no tag establishing a formal release version.
- Blank membership and unrestricted Admin access are explicit open questions. The historical image standard applies to new or approved replacement assets. Existing library conformance was outside this documentation audit.
