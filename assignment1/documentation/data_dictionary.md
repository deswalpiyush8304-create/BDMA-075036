# Data dictionary
| Collection | Fields (type and meaning) |
|---|---|
| teams | _id integer team key; name string synthetic label |
| players | _id integer player key; teamId integer FK to teams; name string |
| matches | _id integer match key; home, away integer FKs to teams; day ISO date string |
| performances_raw / clean | _id integer source row key; eventId integer business ID; matchId integer FK to matches; playerId integer FK to players; points integer count (raw may be string/null/negative); role string starter label |

References avoid repeating roster metadata. Example: player 1 references team 1; match 1 references teams 1 and 2; source row 2 refers to match 2 and player 26. No embedded input arrays; $lookup produces temporary arrays used for integrity checks and $unwind. Dates are generated within 2025. Synthetic labels, educational reuse permitted.
