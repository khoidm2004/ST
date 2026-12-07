import chunk from '../../../src/chunk.js'

// UT-C-01 Even pages
test('should split even arrays correctly', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']])
})

// UT-C-02 Leftrover last page
test('should handle leftover page correctly', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']])
})

// UT-C-03 Default size
test('if size is not given should default to 1', () => {
    expect(chunk(['a', 'b', 'c'])).toEqual([['a'], ['b'], ['c']])
})

// UT-C-04 Page size larger than list
test('should return the entire array as one chunk when page size is larger than the list', () => {
    expect(chunk(['a', 'b'], 5)).toEqual([['a', 'b']])
})

// UT-C-05 Empty array
test('If given an empty array should return empty array', () => {
    expect(chunk([], 2)).toEqual([])
})

// UT-C-06 null array
test('If given null in place of array should return empty array', () => {
    expect(chunk(null, 2)).toEqual([])
})

// UT-C-07 Negative size
test('if page size is negative should return empty array' , () => {
    expect(chunk(['a', 'b'], -2)).toEqual([])
})

// UT-C-08 E-commerce page of 2 products
test('should split an array of product objects correctly' , () => {
    expect(chunk([{id: 1}, {id: 2}, {id: 3}], 2)).toEqual([[{id: 1}, {id: 2}],[{id: 3}]])
})

// UT-C-09 Non-integer size (via toInteger)
test('should convert non-integer size to an integer', () => {
    expect(chunk(['a', 'b', 'c'], 1.8)).toEqual([['a'], ['b'], ['c']])
})