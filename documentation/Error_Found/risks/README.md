# Risks

Behavioral findings where tests often **pass** (they document current behavior) but the store can still misbehave if callers rely on them incorrectly.

| File | Module | Summary |
|------|--------|---------|
| [unit/toNumber.md](./unit/toNumber.md) | `toNumber` | Blank → `0`; comma decimals; null-proto throw |
| [unit/add.md](./unit/add.md) | `add` | String concat; float residue |
| [unit/reduce.md](./unit/reduce.md) | `reduce` | Explicit `undefined` seed; empty → `undefined` |
| [unit/ceil.md](./unit/ceil.md) | `ceil` | Float noise rounded up overcharges by 1 cent |
