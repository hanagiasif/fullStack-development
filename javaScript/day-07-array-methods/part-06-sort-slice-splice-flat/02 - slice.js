/**
 * slice()
 * Definition: slice() original array ko bina change kiye uska ek portion return karta hai.
 * Syntax: array.slice(start, end)
 * Start => Included
 * End   => Excluded
 */

/**
 * Example 1: Extracting a portion of an array
 */
const arr = [10, 20, 30, 40, 50];
const result = arr.slice(1, 4);
console.log(result); // [20, 30, 40]
/**
 * Visual Representation
 * Index:    0    1    2    3    4
 * Value:   10   20   30   40   50
 * slice(1, 4)
 * Start index = 1 (Included)
 * End index   = 4 (Excluded)
 * Output: [20, 30, 40]
 */

/**
 * Does slice() change the original array?
 * No.
 */
console.log(arr); // [10, 20, 30, 40, 50]

/**
 * Additional Examples
 */
// Extract from index 2 to the end
console.log(arr.slice(2));
// [30, 40, 50]

// Extract first three elements
console.log(arr.slice(0, 3));
// [10, 20, 30]

// Extract last two elements
console.log(arr.slice(-2));
// [40, 50]

// Create a shallow copy
console.log(arr.slice());
// [10, 20, 30, 40, 50]

/**
 * Important:
 * slice() returns a new array.
 * It does not modify the original array.
 * It creates a shallow copy, not a deep copy.
 */

/**
 * Golden Rule
 * slice() => Copy / Extract
 * Start included.
 * End excluded.
 */