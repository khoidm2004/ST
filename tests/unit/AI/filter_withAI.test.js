
import filter from '../../../src/filter.js'
import { jest } from '@jest/globals'

describe('AI-generated unit tests for filter', () => {
  describe('basic filtering', () => {
    test('returns only elements that satisfy the predicate', () => {
      expect(filter([1, 2, 3, 4], (n) => n % 2 === 0))
        .toEqual([2, 4])
    })

    test('preserves the original order of matching elements', () => {
      expect(filter([5, 2, 8, 1, 9], (n) => n > 3))
        .toEqual([5, 8, 9])
    })

    test('returns all elements when predicate is always true', () => {
      expect(filter([1, 2, 3], () => true))
        .toEqual([1, 2, 3])
    })

    test('returns an empty array when predicate is always false', () => {
      expect(filter([1, 2, 3], () => false))
        .toEqual([])
    })
  })

  describe('predicate behavior', () => {
    test('accepts truthy predicate return values', () => {
      expect(filter([1, 2, 3], (n) => n === 2 ? 'yes' : 0))
        .toEqual([2])
    })

    test('accepts falsy predicate return values', () => {
      expect(filter([1, 2, 3], (n) => n === 2 ? false : null))
        .toEqual([])
    })

    test('passes the correct value, index and array to predicate', () => {
      const array = ['a', 'b', 'c']
      const predicate = jest.fn(() => true)

      filter(array, predicate)

      expect(predicate).toHaveBeenNthCalledWith(1, 'a', 0, array)
      expect(predicate).toHaveBeenNthCalledWith(2, 'b', 1, array)
      expect(predicate).toHaveBeenNthCalledWith(3, 'c', 2, array)
      expect(predicate).toHaveBeenCalledTimes(3)
    })

    test('uses the index correctly when filtering', () => {
      expect(filter(['a', 'b', 'c', 'd'], (_, index) => index % 2 === 0))
        .toEqual(['a', 'c'])
    })

    test('calls predicate for every element', () => {
      const predicate = jest.fn(() => false)

      filter([1, 2, 3, 4], predicate)

      expect(predicate).toHaveBeenCalledTimes(4)
    })
  })

  describe('input boundaries', () => {
    test('returns an empty array for an empty input', () => {
      expect(filter([], () => true)).toEqual([])
    })

    test('returns an empty array for null input', () => {
      expect(filter(null, () => true)).toEqual([])
    })

    test('returns an empty array for undefined input', () => {
      expect(filter(undefined, () => true)).toEqual([])
    })
  })

  describe('objects and references', () => {
    test('filters objects based on their properties', () => {
      const users = [
        { name: 'Alice', active: true },
        { name: 'Bob', active: false },
      ]

      expect(filter(users, (user) => user.active)).toEqual([
        { name: 'Alice', active: true },
      ])
    })

    test('preserves references to matching objects', () => {
      const first = { id: 1 }
      const second = { id: 2 }

      const result = filter([first, second], (obj) => obj.id === 1)

      expect(result[0]).toBe(first)
    })

    test('does not modify the original input array', () => {
      const input = [1, 2, 3]

      filter(input, (n) => n > 1)

      expect(input).toEqual([1, 2, 3])
    })

    test('returns a different array instance', () => {
      const input = [1, 2, 3]
      const result = filter(input, () => true)

      expect(result).not.toBe(input)
    })
  })
})
