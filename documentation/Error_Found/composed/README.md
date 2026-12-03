# composed — errors from multi-module flow suites

| File | Flow | Confirmed failing tests? | Summary |
|------|------|--------------------------|---------|
| [browseAndCart.md](./browseAndCart.md) | browse-and-cart | **Yes** | `chunk` drops pages; `slice` pads `undefined`; `filter` empty → `[[]]` |
