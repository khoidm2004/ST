# isolated — per-file tests with mocked / stubbed dependencies

Purpose: one suite per public module; stub collaborators so only that file’s logic is under test.

Suite naming: `describe('isolated / <module> (<deps> stubbed)', …)`.

| Suite | Module under test | Dependencies (stubbed) | Focus |
|-------|-------------------|------------------------|--------|
| `toNumber.test.js` | `toNumber` | `isObject`, `isSymbol` | Branching with controlled type checks |
| `add.test.js` | `add` | `.internal/createMathOperation` | Factory wiring + operator; export is stub result |
| `ceil.test.js` | `ceil` | `.internal/createRound` | Factory wiring with `'ceil'`; export delegates to stub |
| `reduce.test.js` | `reduce` | `.internal/arrayReduce`, `baseReduce`, `baseEach` | Array vs object routing; `initAccum` true/false |

Uses Jest ESM `jest.unstable_mockModule` + `jest.resetModules()` per test.

Defects found here are logged under `documentation/Error_Found/bugs/` and `documentation/Error_Found/risks/`.
