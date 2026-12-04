# Bugs

Library defects where actual behavior disagrees with JSDoc / intended API (usually exposed by failing tests).

| File | Module / flow | Summary |
|------|---------------|---------|
| [unit/filter.md](./unit/filter.md) | `filter` | Empty results return `[[]]` |
| [unit/chunk.md](./unit/chunk.md) | `chunk` | Earlier pages overwritten |
| [unit/ceil.md](./unit/ceil.md) | `ceil` | Fractional precision / ±Infinity → `NaN` |
| [composed/browseAndCart.md](./composed/browseAndCart.md) | browse-and-cart | Scenario A/B impact of filter/chunk/slice bugs |
