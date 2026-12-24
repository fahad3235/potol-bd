# Potol BD — পটল

Offline bilingual (EN/বাংলা) guide to pointed gourd (পটল, *Trichosanthes dioica*) in Bangladesh: dioecious vines planted from cuttings not seed, BBS production figures, the yield gap kept apart, BARI and local varieties, the ivy-gourd (তেলাকুচা) look-alike, disagreeing planting windows shown apart, a field planner, a nutrition calculator, a harvest log and a quiz.

Factory run #732, built 2026-12-24 (13:00 Asia/Dhaka slot). Facts web-checked 2026-12-24; every fact card carries its source.

## Problem

Pointed gourd advice in Bangladesh is scattered and contradictory: planting windows differ by source, yield figures range from a ~13.4 t/ha national average to 45+ t/ha trial results, and two nutrition tables disagree while USDA has no entry at all. Worse, the crop's basic biology trips up beginners — it is dioecious and planted from cuttings, so a seed-grown or all-male plot flowers and never fruits. This app puts the verified figures side by side, labelled and never averaged, in English and Bangla, and works fully offline.

## Features

- **Guide** — 8 source-labelled fact cards: identity/dioecious habit/cuttings, BBS 2024-25 production (10,522 ha, ~141,000 t, Pabna/Jashore/Rajshahi district leaders), the four-figure yield gap, varieties, planting windows, growing (high land, no waterlogging, macha), pest watch-list, nutrition.
- **Varieties & look-alikes** — 8 cards (3 BARI, 3 local, 1 ivy-gourd look-alike clearly marked NOT potol, 1 male-vine care card) with search, kind filter and favourites persisted in `localStorage`.
- **Planner** — land in decimal (শতাংশ) × four labelled yield levels (national ~13.4 / FRG 2024 goal 25 / BARI reported 30 / BARI reported 38 t/ha) → hectares, m², estimated kg at the chosen level plus the full national→BARI-high range. Planting-date helper matches the main (15 Oct–15 Nov) and second (mid-Feb–mid-Apr) windows and gives first-pick guidance without inventing a days-to-first-harvest number.
- **Nutrition** — grams → scaled IFCT 2017 (ICMR-NIN) nutrients, labelled; the disagreeing Gopalan et al. 1989 table is shown apart in the Guide.
- **Harvest log** — `localStorage` entries (date, kg, optional note), future dates rejected, totals, strict JSON export/import, typed-DELETE erase.
- **Quiz** — 8 bilingual MCQs with explanations and a persisted best score.
- EN/বাংলা toggle persisted in `localStorage`, Bengali digits in Bangla mode, responsive down to 390 px, zero network requests, no external assets.

## Stack

Plain HTML/CSS/JavaScript, no build step, no dependencies. `js/core.js` is UMD-exportable pure data + calculators (require-able from Node tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```sh
# open index.html in a browser, or serve it:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Environment

No environment variables, no secrets, no API keys. All state (language, favourites, harvest log, quiz best) lives in the browser's `localStorage` on the user's device.

## Testing

```sh
node tests/run-tests.js   # 188 unit tests: data integrity, planner math, validation, planting windows, nutrition, log import
node tests/smoke.mjs      # 50 headless-Chromium checks at 1280px and 390px (needs ~/.cache/ms-playwright headless_shell)
```

See `TEST_RESULTS.md` for the recorded real results.

## Deployment

Static site — deploy as-is to GitHub Pages (or any static host) from the repository root; `index.html` is the entry point. No server-side component.

## Data sources & honesty notes (web-checked 2026-12-24)

- **Production:** BBS Yearbook of Agricultural Statistics 2025 — 10,522 ha, ~141,000 t in 2024-25; district table Pabna 23,232 t, Jashore 18,679 t, Rajshahi 12,133 t. The ~13.4 t/ha national average is calculated from those figures and labelled as calculated.
- **Yield gap kept apart, never averaged:** national ~13.4 t/ha (BBS, calculated) vs FRG 2024 goal 25 ± 2.5 t/ha (BARC) vs BARI Potol-1/-2 reported 30–38 t/ha (Financial Express, Nov 2024) vs 41.6 t/ha from a 2024 study of 90 Jashore safe-vegetable farmers (data Jan–May 2023; cost Tk 440,106/ha, BCR 2.07). Trial figures (45.74 t/ha BJAR 2018 hybrid trial, 46.55 t/ha RARS Ishurdi spacing trial) are labelled as trials, not farm averages.
- **Planting windows shown apart:** Financial Express 15 Oct–15 Nov; DAE advisory second window mid-Feb–mid-Apr; BAMIS Ashwin–Kartik and Falgun–Chaitra. Picking time likewise: 10–12 days after flowering (DAE via Barta24) vs ~15 days after pollination (Financial Express, Keshabpur).
- **Varieties:** BARI Potol-1/-2 dimensions and per-plant figures from Financial Express (Nov 2024); BARI Hybrid Potol-1 listed in FRG 2024; local types Bali, Murshidabadi, Kanaishakhi. **Release years for the BARI varieties were not found** in the sources checked and are not claimed.
- **Nutrition:** USDA FoodData Central has **no pointed gourd entry** — the app says so and does not borrow one. Calculator values are IFCT 2017 (ICMR-NIN) per 100 g raw (24 kcal, protein 1.4 g, carbohydrate 3.5 g, fat 0.3 g, fibre 2.6 g, water 91.6 g, vitamin C 19.2 mg); Gopalan et al. 1989 (20 kcal, protein 2 g, carbohydrate 2.2 g, fat 0.3 g, fibre 3 g, calcium 30 mg, iron 1.7 mg) is shown apart, never averaged. Nutrient contents only — no medical claims.
- **No pesticide names or doses** (watch-list only; users are referred to the Upazila agriculture officer), **no live prices**, planner outputs labelled as estimates.
- Conversions: 1 decimal = 40.4686 m²; 1 ha = 247.105 decimal.

## Limitations

- Facts are a 2026-12-24 snapshot of the sources above; district tables, FRG goals and variety listings will change.
- The planner is a labelled-estimate tool, not a yield promise — actual yield depends on variety, pollination, drainage and management.
- No days-to-first-harvest figure is given, because no verified one was found; only flowering-to-pick guidance and the April–October harvest season are shown.
- Harvest log data is per-browser `localStorage`; export JSON to move it.

## Status

Complete local build, unit tests 188/188 and browser smoke 50/50 green (see `TEST_RESULTS.md`). Publication is handled by the factory parent run.
