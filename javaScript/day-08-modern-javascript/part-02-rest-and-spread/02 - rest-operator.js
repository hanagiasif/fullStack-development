/**
 * Rest Operator (...)
 * Definition: Rest operator collects multiple values into a single array or object.
 * Spread = Expand
 * Rest   = Collect
 */

/**
 * Example 1: Function Arguments
 */
{
    function demo(...numbers) {
        console.log(numbers);
    }

    demo(10, 20, 30);

    // [10, 20, 30]
}
/**
 * Kya hua?
 * JavaScript ne: 10, 20, 30
 * Ko collect karke: [10, 20, 30] Bana diya.
 */

/**
 * Example 2: Sum of Multiple Numbers
 */
{
    function sum(...numbers) {
        let total = 0;

        for (let num of numbers) {
            total += num;
        }

        console.log(total);
    }

    sum(10, 20, 30); // 60
}
/**
 * Rest parameters allow a function to accept a variable number of arguments.
 */

/**
 * Example 3: Object Destructuring
 */
{
    const user = {
        name: "Asif",
        age: 30,
        city: "Bijapur"
    };

    const { name, ...rest } = user;

    console.log(name); // Asif

    console.log(rest);

    // { age: 30, city: "Bijapur" }
}
/**
 * Question: Rest mein kya aaya?
 * Jo properties extract nahi hui.
 */

/**
 * Example 4: Array Destructuring
 */
{
    const arr = [10, 20, 30, 40];

    const [first, ...rest] = arr;

    console.log(first); // 10
    console.log(rest);  // [20, 30, 40]
}

/**
 * Example 5: Named Parameters with Rest
 */
{
    function demo(first, ...remaining) {
        console.log(first);
        console.log(remaining);
    }

    demo(10, 20, 30, 40);

    // 10
    // [20, 30, 40]
}

/**
 * Important Rule:
 * A rest parameter must be the last parameter in a function.
 * Correct:
 * function demo(a, ...rest) {}
 * Incorrect:
 * function demo(...rest, a) {}
 * SyntaxError
 */

/**
 * Example 6: No Arguments
 */
{
    function demo(...numbers) {
        console.log(numbers);
    }

    demo(); // []
}
/**
 * Rest parameters collect arguments into a real array.
 * If no arguments are collected, the result is an empty array.
 */

/**
 * Golden Rule
 * Rest = Collect
 * Rest is used in:
 * - Function parameters
 * - Array destructuring
 * - Object destructuring
 * Rest collects remaining elements, arguments or properties.
 */