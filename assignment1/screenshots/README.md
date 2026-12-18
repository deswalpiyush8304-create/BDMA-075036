# MongoDB Atlas screenshot evidence

Seven student-supplied Atlas captures were visually reviewed against the executed query outputs. A supporting PDF, **Assignment-1-Atlas-Screenshot-Evidence.pdf**, was prepared in chat; binary upload to this repository is pending.

| Capture | Observed result | Coverage |
|---|---|---|
| Raw count | 6000 | Complete count |
| Missing/null/empty | 0 / 56 / 0 | Partial pipeline |
| Duplicate business IDs | 61 | Partial pipeline |
| Negative points | 59 | Complete visible query |
| Match references | 60 | Lookup and count |
| Cleaning count preview | 5765 | Final stages visible; not a reconciliation screenshot |
| Team ranking | Team 1: 4404; Team 13: 4368 | Remaining results cropped |

Still required: raw type count (5889 int, 55 string, 56 null), full cleaned reconciliation (5765 unique, 86301 points), basic filter/projection/sort/limit, remaining ranking results, and full cleaning stages. Capture database/collection names where feasible. The connector-executed [JSON results](../outputs/final_validation.json) and [queries](../queries/) remain the authoritative complete numeric evidence. The screenshots show read-only count previews; the actual $out cleaning was separately executed on Atlas.
