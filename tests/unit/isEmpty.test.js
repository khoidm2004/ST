
import isEmpty from '../../src/isEmpty.js'

describe('unit / isEmpty (real deps)', () => {
  describe('JSDoc examples and primitive values', () => {
    test.each([
      ['null', null, true],
      ['undefined', undefined, true],
      ['true', true, true],
      ['false', false, true],
      ['zero', 0, true],
      ['positive number', 42, true],
      ['negative number', -5, true],
      ['empty string', '', true],
      ['non-empty string', 'abc', false]
    ])('%s => %s', (description, value, expected) => {
      expect(isEmpty(value)).toBe(expected)
    })
  })

  describe('arrays', () => {
    test('empty array => true', () => {
      expect(isEmpty([])).toBe(true)
    })

    test('non-empty array => false', () => {
      expect(isEmpty([1, 2, 3])).toBe(false)
    })

    test('array containing undefined => false', () => {
      expect(isEmpty([undefined])).toBe(false)
    })

    test('sparse array with positive length => false', () => {
      const array = new Array(3)

      expect(isEmpty(array)).toBe(false)
    })
  })

  describe('objects', () => {
    test('empty object => true', () => {
      expect(isEmpty({})).toBe(true)
    })

    test('object with own enumerable properties => false', () => {
      expect(isEmpty({ a: 1 })).toBe(false)
    })

    test('object with multiple properties => false', () => {
      expect(isEmpty({ a: 1, b: 2 })).toBe(false)
    })

    test('object with inherited enumerable properties => true', () => {
      const parent = { inherited: true }
      const object = Object.create(parent)

      expect(isEmpty(object)).toBe(true)
    })

    test('object with only non-enumerable properties => true', () => {
      const object = {}

      Object.defineProperty(object, 'hidden', {
        value: 123,
        enumerable: false
      })

      expect(isEmpty(object)).toBe(true)
    })

    test('object with only symbol properties => true', () => {
      const symbol = Symbol('test')
      const object = { [symbol]: 123 }

      expect(isEmpty(object)).toBe(true)
    })
  })

  describe('maps and sets', () => {
    test('empty Map => true', () => {
      expect(isEmpty(new Map())).toBe(true)
    })

    test('Map containing an entry => false', () => {
      expect(isEmpty(new Map([['a', 1]]))).toBe(false)
    })

    test('empty Set => true', () => {
      expect(isEmpty(new Set())).toBe(true)
    })

    test('Set containing a value => false', () => {
      expect(isEmpty(new Set([1]))).toBe(false)
    })
  })

  describe('array-like values', () => {
    test('empty typed array => true', () => {
      expect(isEmpty(new Uint8Array(0))).toBe(true)
    })

    test('non-empty typed array => false', () => {
      expect(isEmpty(new Uint8Array([1, 2]))).toBe(false)
    })

    test('empty Buffer => true', () => {
      expect(isEmpty(Buffer.from([]))).toBe(true)
    })

    test('non-empty Buffer => false', () => {
      expect(isEmpty(Buffer.from([1, 2]))).toBe(false)
    })

    test('empty arguments object => true', () => {
      function getArguments() {
        return arguments
      }

      expect(isEmpty(getArguments())).toBe(true)
    })

    test('non-empty arguments object => false', () => {
      function getArguments() {
        return arguments
      }

      expect(isEmpty(getArguments(1, 2))).toBe(false)
    })

    test('array-like object with splice function and zero length => true', () => {
      const collection = {
        length: 0,
        splice() {}
      }

      expect(isEmpty(collection)).toBe(true)
    })

    test('array-like object with splice function and positive length => false', () => {
      const collection = {
        0: 'item',
        length: 1,
        splice() {}
      }

      expect(isEmpty(collection)).toBe(false)
    })
  })

  describe('prototype objects', () => {
    test('empty constructor prototype => true', () => {
      function Example() {}

      expect(isEmpty(Example.prototype)).toBe(true)
    })

    test('constructor prototype with an own property => false', () => {
      function Example() {}

      Example.prototype.value = 1

      expect(isEmpty(Example.prototype)).toBe(false)
    })
  })
})
