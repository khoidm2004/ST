# Risks — `ceil`

| Field | Value |
|-------|--------|
| Module | `src/ceil.js` (uses `src/.internal/createRound.js`) |
| Tests | `tests/unit/ceil.test.js` |
| Environment | Node v24.19.0, macOS (Darwin), commit `17bce67` |
| Status | Test passes (asserts current behavior); documented as store money risk |
| Category | **Risk** — IEEE-754 / business money interaction, not a JSDoc mismatch alone |

---

## ERR-CEIL-03 — Float noise rounded up overcharges by one cent

| Field | Detail |
|-------|--------|
| Function | `ceil(number, precision)` (often after `add`) |
| Severity | **S1** Critical if used for money display/charge — wrong total |
| Priority | **P2** |
| Type | Behavioral / IEEE-754 interaction (document as money risk) |

### Steps / inputs

`ceil(0.30000000000000004, 2)`  
(equivalent to `ceil(add(0.1, 0.2), 2)` when those amounts are summed first)

### Expected (business / Scenario B)

Prefer `0.30` for two-decimal money, or a banker’s / half-up monetary round — not a silent +0.01 from binary float residue.

### Actual

`0.31`

### Scenario impact

**Scenario B** (cart total): rounding *up* float noise can overcharge by €0.01 (or equivalent).

### Reproducing test

- `tests/unit/ceil.test.js` → `float noise is rounded up: ceil(0.30000000000000004, 2) => 0.31`

Related library **bugs**: [bugs/unit/ceil.md](../../bugs/unit/ceil.md) (ERR-CEIL-01, ERR-CEIL-02).
