/**
 * sort()
 * sort() is used to sort the elements of an array.
 * Default sort() numbers ko numbers ki tarah compare nahi karta.
 * Wo strings ki tarah compare karta hai.
 */

/**
 * Example 1: Sorting Strings
 */
{
    const fruits = ["Banana", "Apple", "Mango"];

    fruits.sort();

    console.log(fruits);
    // ["Apple", "Banana", "Mango"]
}

/**
 * Example 2: Sorting Numbers
 */
{
    const arr = [30, 10, 5, 100];

    arr.sort();

    console.log(arr);
    // [10, 100, 30, 5]
}
/**
 * Aisa Kyun?
 * Default sort() converts numbers into strings for comparison.
 * Internally comparison happens like:
 * "30"
 * "10"
 * "5"
 * "100"
 * Sorted order:
 * "10"
 * "100"
 * "30"
 * "5"
 * Therefore: [10, 100, 30, 5]
 * Note: Original elements remain numbers.
 */

/**
 * Example 3: Ascending Order
 */
{
    const arr = [30, 10, 5, 100];

    arr.sort((a, b) => {
        return a - b;
    });

    console.log(arr); // [5, 10, 30, 100]
}

/**
 * How does a - b work?
 * JavaScript calls the comparator function to compare elements.
 * Rule:
 * a - b < 0  => a comes before b
 * a - b > 0  => b comes before a
 * a - b === 0 => Relative order remains unchanged
 *
 * Example 1:
 * a = 10
 * b = 30
 * 10 - 30 = -20
 * Negative result. 
 * Therefore, 10 comes before 30.
 *
 * Example 2:
 * a = 30
 * b = 10
 * 30 - 10 = 20
 * Positive result.
 * Therefore, 10 comes before 30.
 */

/**
 * Example 4: Descending Order
 */
{
    const arr = [30, 10, 5, 100];

    arr.sort((a, b) => {
        return b - a;
    });

    console.log(arr); // [100, 30, 10, 5]
}

/**
 * Example 5: Does sort() modify the original array?
 * Yes.
 * sort() original array ko modify karta hai.
 * Ye in-place modification karta hai.
 */
{
    const arr = [3, 1, 2];

    const result = arr.sort();

    console.log(arr);    // [1, 2, 3]
    console.log(result); // [1, 2, 3]

    console.log(arr === result); // true
}
/**
 * Both arr and result refer to the same array.
 */

/**
 * Example 6: Sorting without modifying the original array
 */
{
    const arr = [3, 1, 2];

    const result = [...arr].sort((a, b) => a - b);

    console.log(arr);    // [3, 1, 2]
    console.log(result); // [1, 2, 3]

    console.log(arr === result); // false
}
/**
 * Real-World React Use Case
 * React mein ye approach zyada use hoti hai kyunki state ko mutate nahi karna chahiye.
 * const sortedUsers = [...users].sort(
 *     (a, b) => a.age - b.age
 * );
 */

/**
 * Golden Rule
 * Ascending Order  => a - b
 * Descending Order => b - a
 * sort() mutates the original array.
 */