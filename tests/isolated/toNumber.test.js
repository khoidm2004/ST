import { jest } from '@jest/globals'

/**
 * isolated / toNumber — stub public deps isObject + isSymbol
 * so only toNumber.js branching is under test.
 */
describe('isolated / toNumber (isObject & isSymbol stubbed)', () => {
  let toNumber
  let isObject
  let isSymbol

  beforeEach(async () => {
    jest.resetModules()
    isObject = jest.fn(() => false)
    isSymbol = jest.fn(() => false)

    jest.unstable_mockModule('../../src/isObject.js', () => ({ default: isObject }))
    jest.unstable_mockModule('../../src/isSymbol.js', () => ({ default: isSymbol }))

    ;({ default: toNumber } = await import('../../src/toNumber.js'))
  })

  test('returns numbers without consulting stubs', () => {
    expect(toNumber(3.2)).toBe(3.2)
    expect(isSymbol).not.toHaveBeenCalled()
    expect(isObject).not.toHaveBeenCalled()
  })

  test('when isSymbol says true, returns NaN and skips isObject', () => {
    isSymbol.mockReturnValue(true)
    expect(toNumber('ignored')).toEqual(NaN)
    expect(isSymbol).toHaveBeenCalledWith('ignored')
    expect(isObject).not.toHaveBeenCalled()
  })

  test('when isObject says false, coerces non-string with unary plus', () => {
    isSymbol.mockReturnValue(false)
    isObject.mockReturnValue(false)
    expect(toNumber(true)).toBe(1)
    expect(isSymbol).toHaveBeenCalledWith(true)
    expect(isObject).toHaveBeenCalledWith(true)
  })

  test('when isObject says true, uses valueOf then re-checks isObject', () => {
    const valueOf = jest.fn(() => 7)
    const input = { valueOf }

    isSymbol.mockReturnValue(false)
    // first call: input is object; second call: valueOf result is not object
    isObject.mockReturnValueOnce(true).mockReturnValueOnce(false)

    expect(toNumber(input)).toBe(7)
    expect(valueOf).toHaveBeenCalled()
    expect(isObject).toHaveBeenCalledTimes(2)
  })

  test('when isObject says true and valueOf is not a function, stringifies via isObject(other)', () => {
    const input = { valueOf: 1 }
    isSymbol.mockReturnValue(false)
    isObject.mockReturnValue(true) // both checks true → `${other}`

    expect(toNumber(input)).toEqual(NaN) // +"[object Object]" => NaN
    expect(isObject).toHaveBeenCalled()
  })

  test('parses trimmed numeric strings without needing stubs after type checks', () => {
    isSymbol.mockReturnValue(false)
    isObject.mockReturnValue(false)
    expect(toNumber('  3.2  ')).toBe(3.2)
  })
})
