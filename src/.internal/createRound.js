/**
 * Creates a function like `round`.
 *
 * @private
 * @param {string} methodName The name of the `Math` method to use when rounding.
 * @returns {Function} Returns the new round function.
 */
function createRound(methodName) {
  const func = Math[methodName]
  return (number, precision) => {
    number = +number
    // Fix: truncate fractional precision (e.g. 1.5 → 1); was left as float → NaN
    precision =
      precision == null
        ? 0
        : Math.min(Math.max(Math.trunc(precision), -292), 292)
    // Fix: skip e-notation path for ±Infinity/NaN (that path returned NaN)
    if (precision && Number.isFinite(number)) {
      // Shift with exponential notation to avoid floating-point issues.
      // See [MDN](https://mdn.io/round#Examples) for more details.
      let pair = `${number}e`.split('e')
      const value = func(`${pair[0]}e${+pair[1] + precision}`)

      pair = `${value}e`.split('e')
      return +`${pair[0]}e${+pair[1] - precision}`
    }
    return func(number)
  }
}

export default createRound
