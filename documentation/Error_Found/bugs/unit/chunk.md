# Bugs — `chunk`

| Field | Value |
|-------|--------|
| Module | `src/chunk.js` |
| Tests | `tests/unit/chunk_noAI.test.js`, `tests/unit/chunk_withAI.test.js` |
| Environment | Node v24.13.1, Microsoft Windows 10, commit `2bd9250` |
| Status | Confirmed by failing unit tests; reported at the public `chunk` API |
| Category | **Bug** |

------------------------------------------------------------------------

## ERR-CHUNK-01 --- Earlier chunks are overwritten

| Field | Detail |
|-------|--------|
| Function | `chunk(array, size)` |
| Severity | **S2** Major — incorrect result for arrays requiring more than one chunk |
| Priority | **P2** |
| Root cause (observed) |   `resIndex` is initialized to `0` but is never incremented in the loop. Each newly created chunk is therefore assigned to `result[0]`, overwriting the previous chunk. |

### Steps / inputs

`chunk([1, 2, 3, 4], 2)`

### Expected

`[[1, 2], [3, 4]]`

### Actual

`[[3, 4], <empty slot>]`

The second chunk overwrites the first position, leaving the remaining
position empty.

### Scenario impact

Any caller that divides a collection into multiple chunks can lose data.
In the E-Commerce application, this could affect operations that split
product collections into pages or batches: only the last generated chunk
is retained, while earlier chunks are lost.

### Reproducing tests

-   `tests/unit/chunk_noAI.test.js` → failures involving splitting
    arrays, leftover elements, default chunk size, object elements, and
    non-integer chunk sizes.
-   `tests/unit/chunk_withAI.test.js` → failures involving one-element
    chunks, uneven splits, fractional chunk size, numeric-string size,
    and original element references.

### Suggested correction

Increment `resIndex` after assigning each chunk, so each iteration
stores its chunk in the next position of the result array.
