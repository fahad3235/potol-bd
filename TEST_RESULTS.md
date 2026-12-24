# Test results — potol-bd (factory run #732, 2026-12-24)

Real results from running the suites in this directory on 2026-12-24. No test was skipped or invented.

## Unit tests — `node tests/run-tests.js`

**188/188 passed** (exit 0). Covers: data integrity (8 facts, 8 types with kinds bari×3/local×3/lookalike×1/care×1, 8 quiz, 7 IFCT nutrients, 4 yield levels [13.4, 25, 30, 38], unique ids, Bengali script present, look-alike labelled NOT potol, no-USDA-entry and missing-release-year honesty strings); planner exact math (100 decimal = 0.404686 ha / 4,046.86 m² → yields {national 5,423, frg 10,117, bariLow 12,141, bariHigh 15,378} kg, range [5,423, 15,378]; 1 decimal → {54, 101, 121, 154} kg); planner validation (zero/negative/>100,000/NaN/string rejected, bad yield key falls back to national); planting helper windows incl. edges (15 Oct & 15 Nov main, 14 Oct & 16 Nov other, 15 Feb–15 Apr second, invalid/impossible dates rejected); nutrition scaling (200 g → 48 kcal, 183.2 g water, 2.8 g protein, 7 g carbs, 0.6 g fat, 5.2 g fibre, 38.4 mg vitamin C; 10,000 g edge OK, >10,000/zero/negative/NaN/string rejected); harvest-log validation and strict import (future date, bad format, impossible date, zero/negative/>100,000/string kg, 121-char note, extra import keys all rejected; totals exact).

## Browser smoke — `node tests/smoke.mjs`

**50/50 passed** (exit 0), headless Chromium (`~/.cache/ms-playwright` headless_shell via CDP) at 1280 px and 390 px, 25 checks per width: title, 6 tabs, 8 fact cards, পটল visible, no horizontal overflow, 8 variety cards, search, empty state, kind filter (bari = 3), favourite persisted to `localStorage`, favourites-only filter, planner calculation shows 5,423 and 15,378, planner invalid input rejected, planting helper shows main window + 10–12-day pick guidance, nutrition shows 183.2 and 38.4, log empty state, log add, future-date entry rejected, typed-DELETE erase, 8 quiz questions, quiz answer scored 1/8 with best score persisted, Bangla toggle, language persisted, **0 page errors, 0 network requests** at both widths.

## Repairs during build

1. Smoke search term: first run 48/50 — searching "Murshidabadi" matched 2 cards (the Bali card's text mentions Murshidabadi). Test search term changed to the unique "telakucha"; re-run 50/50. No app code change needed.
