# unit — per-file tests with real dependencies

Purpose: one suite per public module; call the real export and let real deps run (no mocks).

Suite naming: `describe('unit / <module> (real deps)', …)`.

| Suite | Module under test | Dependencies (real) | Focus |
|-------|-------------------|---------------------|--------|
| `smoke.test.js` | env / import check | `toNumber` (smoke import) | Jest ESM + `src/` import works |
| `toNumber.test.js` | `toNumber` | `isObject`, `isSymbol` | JSDoc, strings/prices, NaN/Infinity, objects/arrays |
| `add.test.js` | `add` | `.internal/createMathOperation` | JSDoc, money totals, partial args, string concat risk |
| `reduce.test.js` | `reduce` | `.internal/arrayReduce`, `baseReduce`, `baseEach` | JSDoc, cart sums, objects, null/empty, explicit `undefined` seed |
| `filter.test.js` | `filter` | none | Plan UT-F-01…07 + Scenario A product filters |
| `ceil.test.js` | `ceil` | `.internal/createRound` | JSDoc, 2-decimal prices, NaN/Infinity, float overcharge |
| `chunk.test.js` | `chunk` | `.internal` helpers via public API | Pagination / page-size cases |
| `chunk_noAI.test.js` | `chunk` | same as above | Human §9.2-style cases (no-AI constraint) |
| `isEmpty.test.js` | `isEmpty` | related type helpers as used by impl | Empty cart/results / mandatory fields |
| `every.test.js` | `every` | related helpers as used by impl | All cart lines / fields valid |
| `get.test.js` | `get` | related helpers as used by impl | Safe product field reads |
| `slice.test.js` | `slice` | related helpers as used by impl | Page windows / supports chunk |

Top-10 from Test Plan §4.4: `toNumber`, `add`, `reduce`, `filter`, `ceil`, `chunk`, `isEmpty`, `every`, `get`, `slice`.

Defects found here are logged under `documentation/Error_Found/bugs/` and `documentation/Error_Found/risks/`.
