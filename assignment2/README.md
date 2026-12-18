# Assignment 2: Consumer Loan Portfolio
Piyush Deswal | 075036

## Source and validation
Original synthetic 2025 completed loan observations; educational reuse permitted, no personal data. 10,000 raw, 9,705 cleaned (97.05%). [Dictionary](documentation/data_dictionary.md) | [Cleaning](queries/clean_mongodb.js) | [Audit](queries/02_data_validation.js) | [Analysis](queries/analysis.js) | [Atlas results](outputs/atlas_results.json).

Atlas converts principal strings, trims and lowercases product, deterministically keeps earliest business ID, rejects nonpositive/null principal and invalid categories or outcomes. 103 duplicate extra rows, 93 null principal, 91 strings, 100 negative and 89 padded labels. Overlapping flags; 295 total removed. Unique cleaned loan IDs: 9705.

## Decision 1: Credit risk monitoring
Risk manager prioritises review across the cleaned 2025 cohort. Default rate = observed defaulted loans / accepted loans in each risk tier, not a probability forecast.

| Risk | Loans | Defaults | Rate |
|---|---:|---:|---:|
| High | 3233 | 752 | 23.26% |
| Low | 3236 | 139 | 4.30% |
| Medium | 3236 | 349 | 10.78% |

High risk leads; prioritize monitoring, not automatic denial. Risk patterns were built into the generator.

## Decision 2: Capital allocation
Portfolio manager compares product-level realised gross net return on principal: (total receipts minus principal) / total principal. INR units; weighted by capital, not mean individual returns.

| Product | Loans | Principal INR | Return |
|---|---:|---:|---:|
| auto | 3234 | 177917000 | 6.04% |
| education | 3236 | 178202000 | 8.62% |
| personal | 3235 | 177425000 | 12.17% |

Personal leads. Investigate further before allocating; no funding costs, operational costs, timing or capital requirements included. No causal or real-world claim.

Minimum 100 observations is a descriptive stability guard, not statistical significance. All segments have at least 3233 observations, so thresholds 500 and 3000 preserve rankings; 3250 excludes all. Threshold scripts provided; threshold coverage was separately executed in Atlas and confirmed. Group first to compute denominators, filter sample size, calculate rates, sort. 

## Reconciliation
9705 unique loans; 1240 defaults; INR 533544000 principal and 581235089 receipts. Risk/product grouped totals reconcile. [Independent Python](../scripts/verify.py) matched group totals. [Generator](../scripts/generate.js) recreates raw data on empty databases. Run cleaning then analysis using mongosh connected to Atlas. Genuine screenshots remain pending.

AI disclosure: ChatGPT assisted with synthetic data design, code, executing Atlas connector operations, independent Python verification and drafting documentation. Student should review and be able to explain every query. No screenshots have been generated or fabricated.

## Additional evidence
[Raw dataset table](data/raw/loans.csv) | [Cleaned dataset table](data/cleaned/loans.csv) | [Validation log](documentation/validation.md) | [Final Atlas checks](outputs/final_validation.json) | [Field profile queries](queries/03_field_profiles.js) | [Screenshot capture guide](screenshots/README.md). CSV is a readable reconstruction; regenerate original BSON using the generator. Python independently rerun on 18 December and matched source ID sums as well as totals.
