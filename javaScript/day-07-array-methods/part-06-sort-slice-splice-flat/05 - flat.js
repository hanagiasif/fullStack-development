/**
 * flat()
 * Definition: 
 * flat() nested arrays ko flatten (ek level tak khol) deta hai by default.
 * 
 * Simple Hindi:
 * Agar array ke andar array hai, to flat() usko bahar nikal deta hai.
 * Syntax: array.flat(depth)
 * Default depth = 1
 */

/**
 * Example 1: Flattening an Array
 */
{
    const arr = [1, 2, [3, 4], 5];
    const result = arr.flat();
    console.log(result); // [1, 2, 3, 4, 5]
}
/**
 * Example 2: Does flat() change the original array?
 */
{
    const arr = [1, 2, [3, 4]];
    const result = arr.flat();
    console.log(arr);    // [1, 2, [3, 4]]
    console.log(result); // [1, 2, 3, 4]
}
/**
 * Original array change nahi hota.
 * flat() returns a new array.
 */

/**
 * Example 3: Deep Nested Array
 */
{
    const arr = [1, [2, [3, [4]]]];
    console.log(arr.flat());
    // [1, 2, [3, [4]]]
    console.log(arr.flat(2));
    // [1, 2, 3, [4]]
    console.log(arr.flat(3));
    // [1, 2, 3, 4]
    console.log(arr.flat(Infinity));
    // [1, 2, 3, 4]
}
/**
 * Visual Representation
 * Original Array: [1, [2, [3, [4]]]]
 * flat()  [1, 2, [3, [4]]]
 * flat(2) [1, 2, 3, [4]]
 * flat(Infinity) [1, 2, 3, 4]
 */

/**
 * Golden Rule
 * flat()         => Flatten one level
 * flat(2)        => Flatten two levels
 * flat(Infinity) => Flatten all levels
 * flat() does not mutate the original array.
 */