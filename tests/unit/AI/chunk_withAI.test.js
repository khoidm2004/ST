import chunk from '../../../src/chunk.js'
import { jest } from '@jest/globals'

describe('chunk.js - AI-assisted test suite', () => {
  describe('Additional chunking behaviour', () => {
    test('should return an empty array when size is zero', () => {
      expect(chunk(['a', 'b', 'c'], 0)).toEqual([])
    })

    test('should return one-element chunks when size is one', () => {
      expect(chunk([10, 20, 30], 1)).toEqual([
        [10],
        [20],
        [30]
      ])
    })

    test('should handle a size that does not divide the array evenly', () => {
      expect(chunk([1, 2, 3, 4, 5, 6, 7], 3)).toEqual([
        [1, 2, 3],
        [4, 5, 6],
        [7]
      ])
    })

    test('should truncate a positive fractional chunk size', () => {
      expect(chunk(['a', 'b', 'c', 'd', 'e'], 2.7)).toEqual([
        ['a', 'b'],
        ['c', 'd'],
        ['e']
      ])
    })

    test('should handle a numeric string as the chunk size', () => {
      expect(chunk(['a', 'b', 'c', 'd'], '2')).toEqual([
        ['a', 'b'],
        ['c', 'd']
      ])
    })

    test('should not modify the original array', () => {
      const original = [1, 2, 3, 4]
      const originalCopy = [...original]

      chunk(original, 2)

      expect(original).toEqual(originalCopy)
    })

    test('should create independent chunk arrays', () => {
      const result = chunk([1, 2, 3, 4], 2)

      expect(result[0]).not.toBe(result[1])
    })

    test('should preserve the original element references', () => {
      const first = { id: 1 }
      const second = { id: 2 }
      const third = { id: 3 }

      const result = chunk([first, second, third], 2)

      expect(result[0][0]).toBe(first)
      expect(result[0][1]).toBe(second)
    })
  })
})
