# Historical discrepancy report

The Phase 2B comparison below is retained for the V1.8.2 baseline at `bb62626`. The owner resolved these questions in Phase 3. See [confirmed decisions](design-decisions.md#phase-3-product-owner-decisions).

| V1.8.2 observation | Phase 3 resolution |
| --- | --- |
| The separate underpayment hint was hidden and the numeric balance was unspoken, but “Still need” displayed the numeric balance even in learning mode. | PD-001 hides the learning shortfall. Ordinary cash retains it. |
| Equations used 0.75×. The first cash amount and change feedback used normal speech. | PD-002 applies 0.75× to all learning exercise narration and keeps normal pacing for ordinary interaction. |
| The handoff used Chili while the capture used Chilli. | PD-003 confirms Red Chilli and Green Chilli, with existing paths and IDs preserved. |
| Empty membership confirmed and Admin opened without access controls. | PD-004 requires one digit. PD-005 explicitly retains unrestricted access. |

The Products Sort Order column remains ignored and the S$1–S$3 convention remains separate from parser validation. The existing image library was outside the Phase 2B conformance audit.
