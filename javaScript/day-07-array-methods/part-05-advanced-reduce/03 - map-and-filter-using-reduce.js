/**
 * Can we implement map() and filter() using reduce()?
 * Yes.
 * reduce() is a very powerful array method.
 */

/**
 * 1. Implementing map() using reduce()
 */
const numbers = [1, 2, 3];

// Using map()
const mapped = numbers.map(num => num * 2);
console.log(mapped); // [2, 4, 6]

// Using reduce()
const mappedUsingReduce = numbers.reduce((acc, curr) => {
    acc.push(curr * 2);
    return acc;
}, []);
console.log(mappedUsingReduce); // [2, 4, 6]

/**
 * Initial value = []
 * Iteration 1: [2]
 * Iteration 2: [2, 4]
 * Iteration 3: [2, 4, 6]
 */

/**
 * 2. Implementing filter() using reduce()
 */
const arr = [1, 2, 3, 4];

// Using filter()
const filtered = arr.filter(num => num % 2 === 0);
console.log(filtered); // [2, 4]

// Using reduce()
const filteredUsingReduce = arr.reduce((acc, curr) => {
    if (curr % 2 === 0) {
        acc.push(curr);
    }
    return acc;
}, []);
console.log(filteredUsingReduce); // [2, 4]
/**
 * Initial value = []
 * Iteration 1: []
 * Iteration 2: [2]
 * Iteration 3: [2]
 * Iteration 4: [2, 4]
 */

/**
 * What can reduce() do?
 * - Sum
 * - Product
 * - Maximum
 * - Minimum
 * - Frequency counting
 * - Grouping
 * - Array to Object conversion
 * - map() functionality
 * - filter() functionality
 */

/**
 * Interview Tip:
 * Just because reduce() can implement map() and filter(), doesn't mean we should always use reduce().
 * Use the method that makes your code more readable and understandable.
 */