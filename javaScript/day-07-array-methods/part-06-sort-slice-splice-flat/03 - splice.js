/**
 * splice()
 * Definition:
 * splice() original array ko modify karta hai.
 * It can remove, insert or replace elements in an array.
 * Syntax: array.splice(start, deleteCount, ...newItems)
 */

/**
 * Example 1: Removing Elements
 */
{
    const arr = [10, 20, 30, 40];
    arr.splice(1, 2);
    console.log(arr); // [10, 40]
}
/**
 * Dry Run
 * splice(1, 2)
 * Start       = 1
 * DeleteCount = 2
 * Original Array: [10, 20, 30, 40]
 * Remove 20.
 * Remove 30.
 * Final Array: [10, 40]
 */

/**
 * Example 2: Inserting Elements
 */
{
    const arr = [10, 40];
    arr.splice(1, 0, 20, 30);
    console.log(arr); // [10, 20, 30, 40]
}
/**
 * splice(1, 0, 20, 30)
 * Start       = 1
 * DeleteCount = 0
 * New Items   = 20, 30
 * No element is removed.
 * New elements are inserted at index 1.
 */

/**
 * Example 3: Replacing Elements
 */
{
    const arr = [10, 20, 30, 40];
    arr.splice(1, 2, 100, 200);
    console.log(arr); // [10, 100, 200, 40]
}

/**
 * Example 4: What does splice() return?
 */
{
    const arr = [10, 20, 30, 40];
    const result = arr.splice(1, 2);
    console.log(result); // [20, 30]
    console.log(arr);    // [10, 40]
}
/**
 * Important Interview Point:
 * splice() returns an array containing the removed elements.
 * It also modifies the original array.
 */

/**
 * Golden Rule
 * splice() => Insert / Delete / Replace
 * splice() mutates the original array.
 */