# Error findings (Group 85)

Findings are split into **bugs** (wrong vs JSDoc / intended API) and **risks** (tests may pass; unsafe for the store if misused).

```
Error_Found/
├── bugs/          ← confirmed library defects
│   ├── unit/
│   └── composed/
└── risks/         ← behavioral / money / misuse risks
    └── unit/
```

Severity / priority follow Test Plan §7.3.

## Bugs

| File | Module / flow | Summary |
|------|---------------|---------|
| [bugs/unit/filter.md](./bugs/unit/filter.md) | `filter` | Empty results return `[[]]` |
| [bugs/unit/chunk.md](./bugs/unit/chunk.md) | `chunk` | Earlier pages overwritten (`resIndex`) |
| [bugs/unit/ceil.md](./bugs/unit/ceil.md) | `ceil` | Fractional precision / ±Infinity → `NaN` |
| [bugs/composed/browseAndCart.md](./bugs/composed/browseAndCart.md) | browse-and-cart | Integration impact of `chunk` / `slice` / `filter` |

## Risks

| File | Module | Summary |
|------|--------|---------|
| [risks/unit/toNumber.md](./risks/unit/toNumber.md) | `toNumber` | Blank → `0`; comma decimals; null-proto throw |
| [risks/unit/add.md](./risks/unit/add.md) | `add` | String concat; `0.1+0.2` float |
| [risks/unit/reduce.md](./risks/unit/reduce.md) | `reduce` | Explicit `undefined` seed; empty → `undefined` |
| [risks/unit/ceil.md](./risks/unit/ceil.md) | `ceil` | Float noise → `ceil(..., 2)` overcharges by 1 cent |

**Bug** = failing oracle / broken public behavior.  
**Risk** = current behavior may be Lodash-like or intentional; still dangerous in Scenarios A–C.

Environment baseline: Node v24.19.0, Darwin, commit `17bce67` (update SHA when re-verified).
