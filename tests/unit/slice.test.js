
import slice from '../../src/slice.js'

describe('unit / slice (real deps)', () => {
  const array = [1, 2, 3, 4, 5]

  describe('JSDoc examples and basic slicing', () => {
    test('slices from the given start to the end', () => {
      expect(slice(array, 2)).toEqual([3, 4, 5])
    })

    test('slices between start and end', () => {
      expect(slice(array, 1, 3)).toEqual([2, 3])
    })

    test('returns the whole array when no arguments are given', () => {
      expect(slice(array)).toEqual(array)
    })

    test('returns an empty array for an empty array', () => {
      expect(slice([])).toEqual([])
    })

    test('returns an empty array for null', () => {
      expect(slice(null)).toEqual([])
    })

    test('returns an empty array for undefined', () => {
      expect(slice(undefined)).toEqual([])
    })
  })

  describe('negative indexes', () => {
    test('uses negative start as an offset from the end', () => {
      expect(slice(array, -2)).toEqual([4, 5])
    })

    test('uses negative end as an offset from the end', () => {
      expect(slice(array, 0, -2)).toEqual([1, 2, 3])
    })

    test('handles start below the negative array length', () => {
      expect(slice(array, -10)).toEqual(array)
    })

    test('handles negative start and negative end together', () => {
      expect(slice(array, -4, -1)).toEqual([2, 3, 4])
    })
  })

  describe('boundary values', () => {
    test('returns empty array when start equals end', () => {
      expect(slice(array, 2, 2)).toEqual([])
    })

    test('returns empty array when start is greater than end', () => {
      expect(slice(array, 4, 2)).toEqual([])
    })

    test('returns empty array when start is beyond array length', () => {
      expect(slice(array, 10)).toEqual([])
    })

    test('limits end to the array length', () => {
      expect(slice(array, 2, 10)).toEqual([3, 4, 5])
    })

    test('uses zero when start is null', () => {
      expect(slice(array, null, 2)).toEqual([1, 2])
    })

    test('uses array length when end is undefined', () => {
      expect(slice(array, 3, undefined)).toEqual([4, 5])
    })
  })

  describe('dense arrays and references', () => {
    test('returns a dense array when input contains holes', () => {
      // Intentional hole at index 1 (sparse input)
      const sparse = [1, undefined, 3]
      delete sparse[1]

      const result = slice(sparse)

      expect(result).toHaveLength(3)
      expect(1 in result).toBe(true)
      expect(result[1]).toBeUndefined()
    })

    test('does not modify the original array', () => {
      const original = [1, 2, 3]
      const copy = [...original]

      slice(original, 1)

      expect(original).toEqual(copy)
    })

    test('preserves object references', () => {
      const item = { id: 1 }

      expect(slice([item])[0]).toBe(item)
    })
  })
})
