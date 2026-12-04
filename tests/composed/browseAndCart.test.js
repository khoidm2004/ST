import filter from '../../src/filter.js'
import chunk from '../../src/chunk.js'
import slice from '../../src/slice.js'
import get from '../../src/get.js'
import toNumber from '../../src/toNumber.js'
import every from '../../src/every.js'
import isEmpty from '../../src/isEmpty.js'
import reduce from '../../src/reduce.js'
import add from '../../src/add.js'
import ceil from '../../src/ceil.js'

/**
 * Scenario A + B style flow: filter catalog → paginate → build cart → money total.
 * Public modules only; real deps (no mocks).
 * Expectations follow intended store behavior / JSDoc; failures map to Error_Found/bugs/composed.
 */
const catalog = [
  { id: 1, name: 'Bread', producer: 'A', price: '2.50', qty: '2' },
  { id: 2, name: 'Cheese', producer: 'B', price: '9.00', qty: '1' },
  { id: 3, name: 'Milk', producer: 'A', price: '1.50', qty: '3' },
  { id: 4, name: 'Butter', producer: 'A', price: '3.00', qty: '1' },
  { id: 5, name: 'Yogurt', producer: 'C', price: '1.25', qty: '4' },
]

function cartSubtotal(lines) {
  return reduce(
    lines,
    (sum, product) => {
      const price = toNumber(get(product, 'price', 0))
      const qty = toNumber(get(product, 'qty', 0))
      return add(sum, price * qty)
    },
    0
  )
}

function cartTotalRounded(lines) {
  return ceil(cartSubtotal(lines), 2)
}

function linesAreValid(lines) {
  return every(lines, (product) => {
    const price = toNumber(get(product, 'price'))
    const qty = toNumber(get(product, 'qty'))
    return Number.isFinite(price) && price > 0 && Number.isFinite(qty) && qty > 0
  })
}

/** Page window via slice (intended pagination helper alongside chunk). */
function pageOf(list, pageIndex, pageSize) {
  const start = pageIndex * pageSize
  return slice(list, start, start + pageSize)
}

describe('composed / browse-and-cart (filter + chunk + slice + get + toNumber + every + isEmpty + reduce + add + ceil)', () => {
  test('filters by producer (Scenario A)', () => {
    const fromA = filter(catalog, (p) => get(p, 'producer') === 'A')
    expect(fromA.map((p) => get(p, 'id'))).toEqual([1, 3, 4])
  })

  test('chunk paginates filtered results into equal pages (Scenario A)', () => {
    const fromA = filter(catalog, (p) => get(p, 'producer') === 'A')
    // Intended: [[Bread, Milk], [Butter]]
    expect(chunk(fromA, 2)).toEqual([
      [catalog[0], catalog[2]],
      [catalog[3]],
    ])
  })

  test('slice page window is dense and clamps end to array length', () => {
    const fromA = filter(catalog, (p) => get(p, 'producer') === 'A')
    const first = pageOf(fromA, 0, 2)
    const last = pageOf(fromA, 1, 2)

    expect(first).toEqual([catalog[0], catalog[2]])
    expect(first).toHaveLength(2)

    // Last page must be length 1 (no undefined padding). Jest toEqual alone can hide trailing undefined.
    expect(last).toHaveLength(1)
    expect(last[0]).toEqual(catalog[3])
  })

  test('empty producer filter yields no usable products', () => {
    const none = filter(catalog, (p) => get(p, 'producer') === 'Z')
    // Intended: []
    expect(none).toEqual([])
    expect(isEmpty(none)).toBe(true)
    expect(chunk(none, 2)).toEqual([])
  })

  test('builds cart from a slice page and validates lines (Scenario B)', () => {
    const fromA = filter(catalog, (p) => get(p, 'producer') === 'A')
    const page = pageOf(fromA, 0, 2)

    expect(isEmpty(page)).toBe(false)
    expect(linesAreValid(page)).toBe(true)

    // Bread 2.50*2 + Milk 1.50*3 = 5 + 4.5 = 9.5
    expect(cartSubtotal(page)).toBe(9.5)
    expect(cartTotalRounded(page)).toBe(9.5)
  })

  test('rejects cart when a line has non-numeric price', () => {
    const badCart = [
      { id: 1, price: '2.50', qty: '1' },
      { id: 2, price: 'abc', qty: '1' },
    ]
    expect(linesAreValid(badCart)).toBe(false)
  })

  test('empty cart: isEmpty true and total with explicit 0 seed stays 0', () => {
    const cart = []
    expect(isEmpty(cart)).toBe(true)
    expect(cartSubtotal(cart)).toBe(0)
    expect(cartTotalRounded(cart)).toBe(0)
  })

  test('string prices/qty are parsed then summed and ceiled to 2 decimals', () => {
    const cart = [
      { price: '2.501', qty: '1' },
      { price: '1.004', qty: '1' },
    ]
    // subtotal 3.505 → ceil(..., 2) => 3.51
    expect(cartSubtotal(cart)).toBeCloseTo(3.505, 10)
    expect(cartTotalRounded(cart)).toBe(3.51)
  })

  test('float residue from add can be rounded up by ceil (money risk)', () => {
    expect(ceil(add(0.1, 0.2), 2)).toBe(0.31)
  })
})
