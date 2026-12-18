# MongoDB Atlas screenshot evidence

Six student-supplied Atlas captures were visually reviewed and accepted as partial evidence. A supporting PDF, **Assignment-2-Atlas-Screenshot-Evidence.pdf**, was prepared in chat; binary upload to this repository is pending.

| Capture | Observed result | Coverage |
|---|---|---|
| Raw count | 10000 | Complete count |
| Principal types | 9816 int, 91 string, 93 null | Negative and duplicate results cropped |
| Cleaning count preview | 9705 | Later stages cropped |
| Product return | Personal 12.17%, 3235 loans | Education and auto rows cropped |
| Financial reconciliation | 9705 unique, 533544000 principal, 581235089 receipts, 1240 defaults | All metrics visible |
| Sensitivity | 3, 3, 3, 0 eligible groups | Grouping field not visible; only one capture |

Rejected screenshot: credit risk (High: 3333 loans, 759 defaults; Medium: 3333 loans, 360 defaults) matches **loans_raw**, confirmed by rerunning Atlas aggregation. It is not valid evidence for the cleaned analysis. Retake using **loans_clean**: High 3233 / 752 / 23.26%; Medium 3236 / 349 / 10.78%; Low 3236 / 139 / 4.30%. Also capture all product rows, the negative and duplicate results, full cleaning stages and separate identified risk/product sensitivity runs.

See [executed Atlas results](../outputs/final_validation.json) and [queries](../queries/). The raw and cleaned databases were not modified during this review.
