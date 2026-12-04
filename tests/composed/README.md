# composed — multi-module flows with real dependencies

Purpose: exercise several public modules together in one store-like flow (no mocks).

Suite naming: `describe('composed / <flow> (<modules>)', …)`.

| Suite | Modules under test | Dependencies (real) | Focus |
|-------|--------------------|---------------------|--------|
| `browseAndCart.test.js` | `filter`, `chunk`, `slice`, `get`, `toNumber`, `every`, `isEmpty`, `reduce`, `add`, `ceil` | each module’s normal deps | Scenario A search/paginate + Scenario B cart total |

Defects found here are logged under `documentation/Error_Found/bugs/` (and risks when applicable).
