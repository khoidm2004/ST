import { jest } from '@jest/globals'

/**
 * isolated / reduce — stub arrayReduce, baseReduce, baseEach
 * so only routing / initAccum logic in reduce.js is under test.
 */
describe('isolated / reduce (arrayReduce, baseReduce, baseEach stubbed)', () => {
  let reduce
  let arrayReduce
  let baseReduce
  let baseEach

  beforeEach(async () => {
    jest.resetModules()
    arrayReduce = jest.fn((_collection, _iteratee, _accumulator) => 'from-arrayReduce')
    baseReduce = jest.fn((_collection, _iteratee, _accumulator) => 'from-baseReduce')
    baseEach = jest.fn()

    jest.unstable_mockModule('../../src/.internal/arrayReduce.js', () => ({
      default: arrayReduce,
    }))
    jest.unstable_mockModule('../../src/.internal/baseReduce.js', () => ({
      default: baseReduce,
    }))
    jest.unstable_mockModule('../../src/.internal/baseEach.js', () => ({
      default: baseEach,
    }))

    ;({ default: reduce } = await import('../../src/reduce.js'))
  })

  test('arrays use arrayReduce with initAccum false when accumulator is provided', () => {
    const iteratee = (sum, n) => sum + n
    const result = reduce([1, 2], iteratee, 0)

    expect(result).toBe('from-arrayReduce')
    expect(arrayReduce).toHaveBeenCalledWith([1, 2], iteratee, 0, false, baseEach)
    expect(baseReduce).not.toHaveBeenCalled()
  })

  test('arrays use arrayReduce with initAccum true when accumulator is omitted', () => {
    const iteratee = (sum, n) => sum + n
    reduce([1, 2], iteratee)

    expect(arrayReduce).toHaveBeenCalledWith(
      [1, 2],
      iteratee,
      undefined,
      true,
      baseEach
    )
  })

  test('objects use baseReduce with initAccum false when accumulator is provided', () => {
    const iteratee = (sum, n) => sum + n
    const collection = { a: 1, b: 2 }
    const result = reduce(collection, iteratee, 0)

    expect(result).toBe('from-baseReduce')
    expect(baseReduce).toHaveBeenCalledWith(collection, iteratee, 0, false, baseEach)
    expect(arrayReduce).not.toHaveBeenCalled()
  })

  test('objects use baseReduce with initAccum true when accumulator is omitted', () => {
    const iteratee = (sum, n) => sum + n
    const collection = { a: 1, b: 2 }
    reduce(collection, iteratee)

    expect(baseReduce).toHaveBeenCalledWith(
      collection,
      iteratee,
      undefined,
      true,
      baseEach
    )
  })

  test('explicit undefined accumulator still counts as provided (initAccum false)', () => {
    const iteratee = (sum, n) => sum + n
    reduce([1, 2], iteratee, undefined)

    expect(arrayReduce).toHaveBeenCalledWith(
      [1, 2],
      iteratee,
      undefined,
      false,
      baseEach
    )
  })

  test('null collection is not an array so uses baseReduce', () => {
    const iteratee = (sum, n) => sum + n
    reduce(null, iteratee, 0)

    expect(baseReduce).toHaveBeenCalledWith(null, iteratee, 0, false, baseEach)
    expect(arrayReduce).not.toHaveBeenCalled()
  })
})
