
import every from '../../src/every.js'
import { jest } from '@jest/globals'

describe('unit / every (real deps)', () => {
  describe('JSDoc examples and basic behaviour', () => {
    test('returns true when all elements pass', () => {
      expect(every([2, 4, 6], n => n % 2 === 0)).toBe(true)
    })

    test('returns false when an element fails', () => {
      expect(every([2, 3, 6], n => n % 2 === 0)).toBe(false)
    })

    test('returns true for an empty array', () => {
      expect(every([], () => false)).toBe(true)
    })

    test('returns true for null array', () => {
      expect(every(null, () => false)).toBe(true)
    })

    test('returns true for undefined array', () => {
      expect(every(undefined, () => false)).toBe(true)
    })
  })

  describe('predicate arguments', () => {
    test('passes value, index and original array to predicate', () => {
      const array = [10, 20, 30]
      const predicate = jest.fn(() => true)

      every(array, predicate)

      expect(predicate).toHaveBeenNthCalledWith(1, 10, 0, array)
      expect(predicate).toHaveBeenNthCalledWith(2, 20, 1, array)
      expect(predicate).toHaveBeenNthCalledWith(3, 30, 2, array)
    })

    test('stops iteration after the first failing element', () => {
      const predicate = jest.fn(value => value < 3)

      expect(every([1, 2, 3, 4], predicate)).toBe(false)
      expect(predicate).toHaveBeenCalledTimes(3)
    })

    test('returns true when predicate returns truthy values', () => {
      expect(every([1, 2, 3], value => value)).toBe(true)
    })

    test('returns false when predicate returns a falsy value', () => {
      expect(every([1, 0, 3], value => value)).toBe(false)
    })
  })

  describe('different array contents', () => {
    test('works with an array of strings', () => {
      expect(every(['apple', 'pear'], value => typeof value === 'string')).toBe(true)
    })

    test('works with an array of objects', () => {
      const products = [
        { price: 10 },
        { price: 20 }
      ]

      expect(every(products, product => product.price > 0)).toBe(true)
    })

    test('returns true for a single matching element', () => {
      expect(every([5], value => value === 5)).toBe(true)
    })
  })

  describe('errors', () => {
    test('throws TypeError when predicate is not a function', () => {
      expect(() => every([1, 2], null)).toThrow(TypeError)
    })
  })
})
