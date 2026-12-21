/**
 * finally Block
 * Definition:
 * The finally block executes after try and catch processing, regardless of whether an exception occurred.
 * It is commonly used for cleanup operations.
 */

/**
 * Example 1: Without Error
 */
{
    try {
        console.log("Try");

    } catch (error) {
        console.log("Catch");

    } finally {
        console.log("Finally");
    }
}
/**
 * Output:
 * Try
 * Finally
 */

/**
 * Example 2: With Error
 */
{
    try {
        console.log(a);

    } catch (error) {
        console.log("Catch");

    } finally {
        console.log("Finally");
    }
}
/**
 * Output
 * Catch
 * Finally
 */

/**
 * Example 3: Complete Execution Flow
 */
{
    try {
        console.log("A");

        throw new Error("Wrong");

        console.log("B");

    } catch (error) {
        console.log(error.message);

    } finally {
        console.log("C");
    }
}
/**
 * Output:
 * A
 * Wrong
 * C
 * B is skipped because an error was thrown.
 * catch handles the error.
 * finally executes after catch.
 */

/**
 * Example 4: finally with return
 */
function demo() {
    try {
        return "Success";

    } finally {
        console.log("Finally executed");
    }
}

console.log(demo());
/**
 * Output:
 * Finally executed
 * Success
 * finally executes before the function
 * returns its result to the caller.
 */

/**
 * Example 5: return Inside finally
 * Important Interview Trap
 */
function returnFromFinally() {
    try {
        return "Try";

    } finally {
        return "Finally";
    }
}
console.log(returnFromFinally());
// Finally
/**
 * A return inside finally overrides a pending return from try or catch.
 * Avoid returning from finally because it can unexpectedly override results or suppress thrown errors.
 */

/**
 * Example 6: finally Without catch
 */
{
    try {
        console.log("Try");

    } finally {
        console.log("Finally");
    }
}
/**
 * Output:
 * Try
 * Finally
 * try...finally is valid without catch.
 * However, finally does not handle errors.
 */

/**
 * Example 7: Real-World Loading State
 */
async function loadData() {
    let isLoading = true;

    console.log("Loading:", isLoading);

    try {
        const data = await Promise.resolve("User Data");

        console.log(data);

    } catch (error) {
        console.log(error.message);

    } finally {
        isLoading = false;

        console.log("Loading:", isLoading);
    }
}

loadData();
/**
 * Output:
 * Loading: true
 * User Data
 * Loading: false
 * finally is useful for resetting loading indicators whether an API request succeeds or fails.
 */

/**
 * Common Use Cases of finally
 * - Stop loading indicators
 * - Clear timers
 * - Close resources
 * - Release locks
 * - Perform cleanup
 */

/**
 * Golden Rule
 * try     => Risky code
 * catch   => Handle errors
 * finally => Cleanup
 * Under normal language execution, finally runs on success, failure and return.
 */