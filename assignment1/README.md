# Assignment 1: Sports League Management
Piyush Deswal | 075036

## Context and source
Original deterministic synthetic 2025 league data, permitted for educational reuse (not real observations). 20 teams, 500 players, 2,000 matches and 6,000 raw performance records. One performance represents one home-team player's points in a match; only three players per match are simulated. IDs are integer references. Date is a YYYY-MM-DD string. See [dictionary](documentation/data_dictionary.md).

## Cleaning and evidence
Atlas aggregation converts numeric strings, trims role, sorts by source _id and retains earliest eventId, rejects negative/null points and invalid references, checks home-team membership, and writes to a separate cleaned collection via $out. Raw unchanged. [Cleaning](queries/clean_mongodb.js) | [Audit](queries/02_data_validation.js) | [Queries](queries/01_basic_queries.js) | [Executed results](outputs/atlas_results.json).

| Metric | Raw | Clean |
|---|---:|---:|
| Performances | 6000 | 5765 |
| Unique event IDs | 5939 | 5765 |
| Retained points | not comparable with mixed raw types | 86301 |

Raw flags: 61 duplicate extra rows, 56 null points, 55 string points, 59 negative points, 60 missing match references, 54 padded roles. Flags overlap; 235 total removed. Independent [Python check](../scripts/verify.py) matched 5765 and 86301. Team 1 led total observed points (4404 across 290 observations); this is not a win rate or complete player coverage. Use per-observation metrics and complete rosters before evaluating talent.

## Reproduce
Use [generator](../scripts/generate.js) only on empty dedicated databases. Run the cleaning script and queries with mongosh connected to Atlas. Do not rerun the generator on populated databases. Run Python independently. Genuine screenshot capture remains pending; JSON is executed output, not a screenshot.

AI disclosure: ChatGPT assisted with synthetic data design, code, executing Atlas connector operations, independent Python verification and drafting documentation. Student should review and be able to explain every query. No screenshots have been generated or fabricated.

## Additional evidence
[Raw dataset tables](data/raw/) | [Cleaned performance table](data/cleaned/performances.csv) | [Cleaning log](documentation/cleaning_validation_log.md) | [Final Atlas checks](outputs/final_validation.json) | [Field profile queries](queries/03_field_profiles.js) | [Screenshot capture guide](screenshots/README.md). CSV is a readable reconstruction; regenerate original BSON using the generator. Python independently rerun on 18 December and matched source ID sums as well as totals.
