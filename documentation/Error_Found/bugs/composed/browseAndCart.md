# Bugs — composed / browse-and-cart

| Field | Value |
|-------|--------|
| Flow | `tests/composed/browseAndCart.test.js` |
| Modules | `filter`, `chunk`, `slice`, `get`, `toNumber`, `every`, `isEmpty`, `reduce`, `add`, `ceil` |
| Environment | Node (local), macOS |
| Status | Confirmed by failing composed tests |
| Category | **Bug** |

Integration impact of library defects on Scenarios A–B.

---

## ERR-COMPOSED-01 — `chunk` only keeps the last page

| Field | Detail |
|-------|--------|
| Modules | `chunk` (+ `slice`, `toInteger`) |
| Severity | **S2** Major — pagination broken (Scenario A) |
| Priority | **P1** |
| Root cause (observed) | In `src/chunk.js`, `resIndex` is never incremented; every page overwrites `result[0]`. Extra slots stay empty/`undefined`. |

### Steps

1. `filter(catalog, p => p.producer === 'A')` → `[Bread, Milk, Butter]`
2. `chunk(that, 2)`

### Expected

`[[Bread, Milk], [Butter]]`

### Actual

Last page only at index 0, with possible `undefined` padding from `slice`, e.g. `[[Butter, undefined], undefined]` (shape may vary with stringify).

### Scenario impact

Customer “page 1” is wrong/missing; browsing large categories fails.

### Reproducing test

- `chunk paginates filtered results into equal pages (Scenario A)`

---

## ERR-COMPOSED-02 — `slice` does not clamp `end` to array length

| Field | Detail |
|-------|--------|
| Modules | `slice` |
| Severity | **S2** Major when used for last page windows |
| Priority | **P2** |
| Root cause (observed) | `src/slice.js` uses `(end - start)` without clamping `end` to `array.length`, so the result can contain `undefined` holes. |

### Steps

`slice([Bread, Milk, Butter], 2, 4)` (last page of size 2)

### Expected

`[Butter]`

### Actual

`[Butter, undefined]` (length 2)

### Scenario impact

Last catalog page / cart built from a page can include invalid `undefined` lines → `every`/`toNumber` validation fails.

### Reproducing test

- `slice page window matches first chunk page when chunk is correct`

---

## ERR-COMPOSED-03 — `filter` empty result is `[[]]` (breaks empty search)

| Field | Detail |
|-------|--------|
| Modules | `filter` |
| Severity | **S2** (same as ERR-FILTER-01) |
| Priority | **P2** |

### Expected

`[]` when no producer matches.

### Actual

`[[]]` — `isEmpty` is false; composed “no products” handling breaks unless FE special-cases.

### Reproducing test

- `empty producer filter yields no usable products`

See also [bugs/unit/filter.md](../unit/filter.md).
