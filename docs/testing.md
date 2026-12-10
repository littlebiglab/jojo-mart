# Basic functional checks

Run `node dev/serve.mjs` and open [the local app](http://127.0.0.1:4173/) in a separate browser profile. This uses synthetic catalog data and separate browser settings. Check the changed feature and the nearby shopping or checkout steps. Use the iPad when touches, landscape layout, scanner input, or actual voice playback matter.

## V1.8.3

- **Cash.** With S$5 due and S$2 paid, check that learning mode shows the total and paid amount, leaves the shortfall unspoken and hidden, and prevents underpayment. Complete exact cash and try change practice. Above the learning range, confirm the numeric balance still appears.
- **Speech.** Check ordinary prompts and the slower learning total, first cash amount, additional amounts, equations, and change feedback in English and Mandarin. Browser checks can verify the requested rate. Listen on the iPad for actual playback.
- **Membership.** Try empty input, one digit, multiple digits including a leading zero, and deleting back to empty. Finish a member and a non-member sale and check the receipt and Next Customer.
- **Settings and catalog.** Open Admin directly from Settings. Keep the existing Red Chilli and Green Chilli catalog names and image paths.

Historical browser results were 9 passing checks on V1.8.2 and 11 on the V1.8.3 candidate. Physical iPad checks are pending. Seven focused browser checks also passed before the suite was removed from the working tree.
