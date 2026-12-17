// One Line: The Worst Advice You Ever Actually Followed
//
// Craft notes (why this line, of the candidates drafted first):
// - The advice is quoted in Dad's own confident wording, so the setup is
//   instantly recognisable: every family has this rule, delivered like law.
// - The cost is countable, not vague: two tow trucks and $900. Specific
//   damage beats a general "it went badly" because the reader can price it.
// - The punchline reverses the advice completely: the man who would never
//   pay for parking now pays for it "like it's rent" — a monthly, resigned,
//   non-negotiable expense. The flip is the laugh, and it arrives last.
// - "nearby" is the tell: the free spot is always supposedly just around
//   the corner, which is exactly how the towing happened twice.
// - 139 of the 140 characters used; one line, no second line, clean.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dad swore 'never pay for parking, there's always a free spot nearby' — two tow trucks and $900 later, I now pay for parking like it's rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
