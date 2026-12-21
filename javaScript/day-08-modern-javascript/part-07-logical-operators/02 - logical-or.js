/**
 * Logical OR Operator (||)
 * Definition:
 * || returns the first truthy value. If no truthy value is found, it returns the last value.
 * Important: || does not always return a Boolean. It returns the actual operand value.
 */

/**
 * Example 1: Boolean Values
 */
{
    console.log(true || true);   // true
    console.log(true || false);  // true
    console.log(false || true);  // true
    console.log(false || false); // false
}

/**
 * Example 2: Truthy Values
 */
{
    console.log(10 || 20); // 10
}
/**
 * Dry Run:
 * 10 => Truthy
 * First truthy value is found.
 * JavaScript stops evaluating.
 * Result: 10
 */

/**
 * Example 3: Falsy and Truthy Values
 */
{
    console.log(0 || 20); // 20
}
/**
 * Dry Run:
 * 0  => Falsy
 * 20 => Truthy
 * Result: 20
 */

/**
 * Example 4: Default Value
 */
{
    console.log("" || "Guest"); // Guest
}
/**
 * Empty string is falsy.
 * Therefore, Guest is returned.
 * ES6 default parameter syntax se pehle bhi ye fallback pattern commonly use hota tha.
 */

/**
 * Example 5: null
 */
{
    console.log(null || "Hello"); // Hello
}

/**
 * Example 6: false
 */
{
    console.log(false || 100); // 100
}

/**
 * Example 7: Multiple Operands
 */
{
    console.log("" || null || "Hello");

    // Hello
}
/**
 * Dry Run:
 * ""      => Falsy
 * null    => Falsy
 * "Hello" => Truthy
 * First truthy value is returned.
 * Result: Hello
 */

/**
 * Example 8: All Falsy Values
 */
{
    console.log(false || 0 || null); // null
}
/**
 * No truthy value is found.
 * Therefore, the last value is returned.
 */

/**
 * Example 9: Short-Circuit Evaluation
 */
{
    function test() {
        console.log("Function Called");
    }

    true || test();
}
/**
 * The function is not executed.
 * First operand is already truthy.
 */

/**
 * Example 10: Problem with OR Default Values
 */
{
    const age = 0;

    console.log(age || 18); // 18
}
/**
 * Age is 0.
 * But 0 is falsy.
 * Therefore, the OR operator returns 18.
 * This may not be the intended behavior.
 * We will solve this using Nullish Coalescing (??) in Part 8.
 */

/**
 * Golden Rule
 * || => First Truthy Value
 * If there is no truthy value, return the last value.
 */