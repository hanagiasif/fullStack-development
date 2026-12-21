/**
 * Error Handling
 * Error handling allows us to handle runtime errors and prevent unexpected termination of the current execution flow.
 */

/**
 * Example 1: Without Error Handling
 */
// console.log("Start");
// console.log(a);
// console.log("End");
/**
 * Output:
 * Start
 * ReferenceError: a is not defined
 * Question: "End" print hua?
 * No.
 * Jab JavaScript ko error milta hai, wo current execution flow ko interrupt karta hai.
 */

/**
 * Solution: try...catch
 * Syntax:
 * try {
 *     // Risky Code
 * } catch (error) {
 *     // Handle Error
 * }
 */

/**
 * Example 2: Basic try...catch
 */
{
    try {
        console.log("Start");

        console.log(a);

        console.log("End");

    } catch (error) {
        console.log("Error occurred");
    }
}
/**
 * Output:
 * Start
 * Error occurred
 * Dry Run:
 * Step 1:
 * console.log("Start");
 * Output: Start
 *
 * Step 2:
 * console.log(a);
 * ReferenceError
 *
 * Step 3:
 * JavaScript skips the remaining
 * statements inside the try block.
 * Control moves directly to catch.
 * Step 4:
 * console.log("Error occurred");
 * Output: Error occurred
 */

/**
 * Example 3: No Error
 */
{
    try {
        console.log("Start");

        const a = 10;

        console.log(a);

        console.log("End");

    } catch (error) {
        console.log("Error occurred");
    }
}
/**
 * Output:
 * Start
 * 10
 * End
 * catch does not execute because no error occurred.
 */

/**
 * Example 4: Error Object
 */
{
    try {
        console.log(a);

    } catch (error) {
        console.log(error);
    }
}
/**
 * The catch parameter receives the thrown value.
 * For JavaScript runtime errors, it is normally an Error object.
 * Useful properties:
 * error.name
 * error.message
 * error.stack
 */

/**
 * Example 5: Error Name and Message
 */
{
    try {
        console.log(a);

    } catch (error) {
        console.log(error.name);
        console.log(error.message);
    }
}
/**
 * Output: ReferenceError
 * a is not defined
 */

/**
 * Example 6: Execution After catch
 */
{
    console.log("Start");

    try {
        console.log(a);

    } catch (error) {
        console.log("Error handled");
    }

    console.log("End");
}
/**
 * Output:
 * Start
 * Error handled
 * End
 * Once the error is handled,
 * execution can continue after
 * the try...catch statement.
 */

/**
 * Example 7: Handling Invalid JSON
 */
{
    try {
        const data = JSON.parse("Invalid JSON");

        console.log(data);

    } catch (error) {
        console.log(error.name);

        // SyntaxError
    }
}

/**
 * Example 8: Error Handling with async/await
 */
async function demo() {
    try {
        const result = await Promise.reject(
            new Error("Something went wrong")
        );

        console.log(result);

    } catch (error) {
        console.log(error.message);
    }
}

demo();
// Something went wrong

/**
 * Golden Rule
 * try:
 * Contains potentially risky code.
 * catch:
 * Handles thrown errors.
 * When an error occurs inside try, the remaining statements in try are skipped.
 */