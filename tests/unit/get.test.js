
import get from '../../src/get.js'

describe('unit / get (real deps)', () => {
  const object = {
    a: [
      {
        b: {
          c: 3
        }
      }
    ],
    name: 'Laptop',
    price: 999,
    active: false,
    quantity: 0,
    empty: '',
    nullable: null
  }

  describe('JSDoc examples and basic properties', () => {
    test('gets a direct property', () => {
      expect(get(object, 'name')).toBe('Laptop')
    })

    test('gets a nested property using dot notation', () => {
      expect(get(object, 'a[0].b.c')).toBe(3)
    })

    test('gets a nested property using an array path', () => {
      expect(get(object, ['a', '0', 'b', 'c'])).toBe(3)
    })

    test('gets a numeric property', () => {
      expect(get(object, 'price')).toBe(999)
    })
  })

  describe('default values', () => {
    test('returns default value for a missing property', () => {
      expect(get(object, 'missing', 'default')).toBe('default')
    })

    test('returns default value for a missing nested property', () => {
      expect(get(object, 'a[0].b.missing', 'default')).toBe('default')
    })

    test('returns default value when object is null', () => {
      expect(get(null, 'name', 'default')).toBe('default')
    })

    test('returns default value when object is undefined', () => {
      expect(get(undefined, 'name', 'default')).toBe('default')
    })

    test('returns undefined when property is missing and no default is given', () => {
      expect(get(object, 'missing')).toBeUndefined()
    })
  })

  describe('existing falsy values', () => {
    test('preserves zero instead of returning default', () => {
      expect(get(object, 'quantity', 100)).toBe(0)
    })

    test('preserves false instead of returning default', () => {
      expect(get(object, 'active', true)).toBe(false)
    })

    test('preserves empty string instead of returning default', () => {
      expect(get(object, 'empty', 'default')).toBe('')
    })

    test('preserves null instead of returning default', () => {
      expect(get(object, 'nullable', 'default')).toBeNull()
    })
  })

  describe('edge cases', () => {
    test('returns default when the resolved value is undefined', () => {
      const data = { value: undefined }

      expect(get(data, 'value', 'fallback')).toBe('fallback')
    })

    test('returns an object value', () => {
      const nested = { id: 1 }

      expect(get({ item: nested }, 'item')).toBe(nested)
    })

    test('returns an array value', () => {
      expect(get({ items: [1, 2, 3] }, 'items')).toEqual([1, 2, 3])
    })
  })
})
