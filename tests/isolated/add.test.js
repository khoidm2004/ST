import { jest } from '@jest/globals'

/**
 * isolated / add — stub createMathOperation so only wiring in add.js is tested.
 */
describe('isolated / add (createMathOperation stubbed)', () => {
  let add
  let createMathOperation
  let operation

  beforeEach(async () => {
    jest.resetModules()
    operation = jest.fn((a, b) => a + b)
    createMathOperation = jest.fn(() => operation)

    jest.unstable_mockModule('../../src/.internal/createMathOperation.js', () => ({
      default: createMathOperation,
    }))

    ;({ default: add } = await import('../../src/add.js'))
  })

  test('builds add via createMathOperation with defaultValue 0', () => {
    expect(createMathOperation).toHaveBeenCalledTimes(1)
    expect(createMathOperation).toHaveBeenCalledWith(expect.any(Function), 0)
  })

  test('exported add is the function returned by createMathOperation', () => {
    expect(add).toBe(operation)
  })

  test('delegates calls to the stubbed operation', () => {
    operation.mockReturnValue(10)
    expect(add(6, 4)).toBe(10)
    expect(operation).toHaveBeenCalledWith(6, 4)
  })

  test('factory operator adds two numbers (isolated from createMathOperation body)', () => {
    const operator = createMathOperation.mock.calls[0][0]
    expect(operator(6, 4)).toBe(10)
    expect(operator(2.5, 1.25)).toBe(3.75)
  })
})
