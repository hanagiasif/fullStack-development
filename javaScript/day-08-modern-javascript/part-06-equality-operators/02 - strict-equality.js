/**
 * Strict Equality Operator (===)
 * Definition:
 * === performs strict equality comparison without type coercion.
 * If the operands have different types, it returns false.
 */

/**
 * Example 1: Number vs String
 */
{
    console.log(5 === "5"); // false
}
/**
 * Dry Run:
 * Number === String
 * Types are different.
 * Comparison ends.
 * Result: false
 */

/**
 * Example 2: Same Type and Value
 */
{
    console.log(5 === 5); // true
}
/**
 * Same type.
 * Same value.
 * Result: true
 */

/**
 * Example 3: Same Type, Different Values
 */
{
    console.log(5 === 10); // false
}

/**
 * Example 4: Number vs Boolean
 */
{
    console.log(0 === false); // false
    console.log(1 === true);  // false
}
/**
 * Number and Boolean are different types.
 * === does not perform type coercion.
 */

/**
 * Example 5: null vs undefined
 */
{
    console.log(null === undefined); // false
}
/**
 * null and undefined are different types.
 * Note: typeof null returns "object"
 * because of a historical JavaScript bug.
 * However, null is a primitive value.
 */

/**
 * Example 6: Empty String vs Boolean
 */
{
    console.log("" === false); // false
}

/**
 * Example 7: Empty Array vs Boolean
 */
/**
{
    console.log([] === false); 
    // false
}
 */
/**
 * Example 8: Comparing Different Objects
 */
{
    const obj1 = {
        name: "Asif"
    };

    const obj2 = {
        name: "Asif"
    };

    console.log(obj1 === obj2); // false
}
/**
 * Objects contain identical properties, but references are different.
 */

/**
 * Example 9: Comparing Same Reference
 */
{
    const obj1 = {
        name: "Asif"
    };

    const obj2 = obj1;

    console.log(obj1 === obj2); // true
}
/**
 * Both variables point to the same object.
 */

/**
 * Example 10: Comparing Arrays
 */
{
    const arr1 = [1, 2];
    const arr2 = [1, 2];
    const arr3 = arr1;

    console.log(arr1 === arr2); // false
    console.log(arr1 === arr3); // true
}

/**
 * Example 11: NaN Interview Trap
 */

{
    console.log(NaN === NaN); // false
    console.log(NaN == NaN);  // false

    console.log(Number.isNaN(NaN)); // true
}
/**
 * NaN is not equal to itself using either == or ===.
 * Use Number.isNaN() to check whether a value is NaN.
 */

/**
 * Example 12: Positive and Negative Zero
 */
{
    console.log(0 === -0); // true
}

/**
 * Example 13: Inequality Operators
 */
{
    console.log(5 != "5");  // false
    console.log(5 !== "5"); // true
}
/**
 * != performs loose inequality.
 * !== performs strict inequality.
 */

/**
 * Best Practice
 * In production code, generally prefer:
 * ===
 * !==
 * Use == only when you understand its
 * coercion rules and intend that behavior.
 */


/**
 * Golden Rule
 * === does not perform type coercion.
 * Different types produce false.
 * Objects and arrays are compared by reference.
 * Special numeric cases:
 * NaN === NaN => false
 * 0 === -0    => true
 */