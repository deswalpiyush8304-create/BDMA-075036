# Final audit (18 December 2026)

- Existing repository inspected; no original database modified.
- Raw and cleaned tables generated from deterministic formulas and committed. They are reconstructed data tables, not direct server exports. CSV is for viewing; use scripts/generate.js to restore original BSON types. Python independently reproduced cleaned counts, numeric totals and source-row ID sums; no claim of row-by-row server export equality.
- Actual Atlas aggregate results: [A1](assignment1/outputs/final_validation.json), [A2](assignment2/outputs/final_validation.json). Full required-field missing/null/empty profiles retained. Existing data quality flags overlap; sequential rejection reasons reconcile.
- A1 20 teams, 500 players, 2,000 matches, 6,000 raw and 5,765 clean performances. A2 10,000 raw and 9,705 clean loans.
- Student supplied 14 genuine-looking Atlas captures; 13 accepted as partial visual evidence, one rejected because it matches loans_raw instead of loans_clean. [A1 evidence index](assignment1/screenshots/README.md), [A2 evidence index](assignment2/screenshots/README.md). Supporting PDFs prepared in chat; binary upload and missing/partial screenshots remain outstanding.
- Professor's webpage could not be retrieved for the fresh final audit; checklist is based on the earlier review and supplied requirements, not a fresh verified rubric. Student should check exact submission requirements and review all work.
- PDFs created separately in chat; not asserted to be uploaded here.
