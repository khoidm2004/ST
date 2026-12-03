import { jest } from '@jest/globals'

/**
 * isolated / ceil — stub createRound so only wiring in ceil.js is tested.
 */
describe('isolated / ceil (createRound stubbed)', () => {
  let ceil
  let createRound
  let roundFn

  beforeEach(async () => {
    jest.resetModules()
    roundFn = jest.fn((number, _precision) => Math.ceil(number))
    createRound = jest.fn(() => roundFn)

    jest.unstable_mockModule('../../src/.internal/createRound.js', () => ({
      default: createRound,
    }))

    ;({ default: ceil } = await import('../../src/ceil.js'))
  })

  test('builds ceil via createRound("ceil")', () => {
    expect(createRound).toHaveBeenCalledTimes(1)
    expect(createRound).toHaveBeenCalledWith('ceil')
  })

  test('exported ceil is the function returned by createRound', () => {
    expect(ceil).toBe(roundFn)
  })

  test('delegates calls to the stubbed rounder', () => {
    roundFn.mockReturnValue(5)
    expect(ceil(4.006)).toBe(5)
    expect(roundFn).toHaveBeenCalledWith(4.006)

    roundFn.mockReturnValue(6.01)
    expect(ceil(6.004, 2)).toBe(6.01)
    expect(roundFn).toHaveBeenCalledWith(6.004, 2)
  })
})
