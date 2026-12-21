/**
 * Day 8 - Part 5
 * Type Coercion - Interview Questions
 */

/**
 * Question 1: What will be the output?
 */
{
    console.log("10" - "3"); // 7
}
/**
 * "10" - "3"
 *
 * 10 - 3
 *
 * Result: 7
 */

/**
 * Question 2:
 *
 * What will be the output?
 */
{
    console.log(true + true); // 2
}
/**
 * 1 + 1 = 2
 */

/**
 * Question 3:
 *
 * What will be the output?
 */
{
    console.log(false + false + 5); // 5
}
/**
 * 0 + 0 + 5 = 5
 */

/**
 * Question 4:
 *
 * Homework (Interview Level)
 *
 * Predict the output.
 */
{
    console.log("5" + 2);       // "52"
    console.log("5" - 2);       // 3
    console.log(true + 2);      // 3
    console.log(null + 2);      // 2
    console.log(undefined + 2); // NaN
    console.log("" + 10);       // "10"
    console.log("" - 10);       // -10
}

/**
 * Question 5:
 *
 * Why do + and - behave differently?
 *
 * Answer:
 *
 * The + operator supports both
 * numeric addition and string concatenation.
 *
 * The - operator performs numeric subtraction.
 *
 * Therefore, numeric strings are converted
 * into numbers when using subtraction.
 */

/**
 * Question 6:
 *
 * Why do null and undefined behave
 * differently during numeric conversion?
 */
{
    console.log(Number(null));      // 0
    console.log(Number(undefined)); // NaN
}
/**
 * JavaScript's numeric conversion rules:
 *
 * null      => 0
 * undefined => NaN
 */

/**
 * Question 7:
 *
 * Interview Trap
 *
 * Predict the output.
 */
{
    console.log("10" + 5 - 2); // 103
}
/**
 * Dry Run:
 *
 * "10" + 5 - 2
 *
 * Step 1:
 *
 * "10" + 5
 *
 * "105"
 *
 * Step 2:
 *
 * "105" - 2
 *
 * 105 - 2
 *
 * Final Result: 103
 *
 * Return type: number
 */

/**
 * Question 8:
 *
 * Predict the output.
 */
{
    console.log(10 + "5" - 2); // 103
}
/**
 * Dry Run:
 *
 * 10 + "5" - 2
 *
 * "105" - 2
 *
 * 105 - 2
 *
 * Result: 103
 */

/**
 * Question 9:
 *
 * Predict the output.
 */
{
    console.log(10 - "5" + 2); // 7
}
/**
 * Dry Run:
 *
 * 10 - "5" + 2
 *
 * 10 - 5 + 2
 *
 * 5 + 2
 *
 * Result: 7
 */

/**
 * Question 10:
 *
 * What happens when arrays are added?
 */
{
    console.log([] + []);         // ""
    console.log([1, 2] + [3, 4]); // "1,23,4"
}
/**
 * Ordinary arrays are converted to strings
 * during these addition operations.
 */

/**
 * Question 11:
 *
 * What will be the output?
 */
{
    console.log(1 + 2 + "3"); // "33"
    console.log("1" + 2 + 3); // "123"
}
/**
 * Case 1:
 *
 * 1 + 2 + "3"
 *
 * 3 + "3"
 *
 * "33"
 *
 *
 * Case 2:
 *
 * "1" + 2 + 3
 *
 * "12" + 3
 *
 * "123"
 */

/**
 * Question 12:
 *
 * What is the type of NaN?
 */
{
    console.log(typeof NaN); // number
}
/**
 * NaN stands for Not-a-Number.
 *
 * However, NaN belongs to
 * JavaScript's Number type.
 */

/**
 * Question 13:
 *
 * Difference between Implicit and
 * Explicit Conversion?
 *
 * Implicit conversion (Type Coercion):
 *
 * JavaScript automatically converts
 * one type into another.
 *
 * Explicit conversion:
 *
 * Developer intentionally converts the
 * type using Number(), String() or Boolean().
 */

/**
 * 30-Second Interview Answer
 *
 * What is Type Coercion?
 *
 * Type Coercion is the automatic conversion
 * of one data type into another by JavaScript.
 *
 * For example:
 *
 * "5" + 2 produces "52" because JavaScript
 * converts the number into a string.
 *
 * However, "5" - 2 produces 3 because
 * subtraction requires numeric conversion.
 */

/**
 * Golden Rule
 *
 * Understand conversion rules instead
 * of memorizing outputs.
 *
 * Always identify:
 *
 * 1. Which operator is being executed?
 * 2. What are the operand types?
 * 3. Is type conversion required?
 * 4. What is the resulting value and type?
 */