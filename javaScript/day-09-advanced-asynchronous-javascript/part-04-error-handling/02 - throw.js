/**
 * throw Statement
 * Definition:
 * The throw statement allows us to manually throw an exception.
 * Kabhi-kabhi JavaScript khud error nahi deta, lekin hum manually error throw karna chahte hain.
 */

/**
 * Example 1: Manually Throwing an Error
 */
{
    try {
        const age = 15;

        if (age < 18) {
            throw new Error("Age must be at least 18");
        }

        console.log("Allowed");

    } catch (error) {
        console.log(error.message);
    }
}
/**
 * Output:
 * Age must be at least 18
 * Dry Run:
 * Age = 15
 * age < 18
 * true
 * throw new Error(...)
 * Control moves directly to catch.
 * console.log("Allowed") is skipped.
 */

/**
 * Example 2: Valid Age
 */
{
    try {
        const age = 25;

        if (age < 18) {
            throw new Error("Age must be at least 18");
        }

        console.log("Allowed");

    } catch (error) {
        console.log(error.message);
    }
}
/**
 * Output:
 * Allowed
 * No error is thrown.
 */

/**
 * Example 3: Throw Interrupts Execution
 */
{
    try {
        console.log("A");

        throw new Error("Wrong");

        console.log("B");

    } catch (error) {
        console.log(error.message);
    }
}
/**
 * Output:
 * A
 * Wrong
 * B is not printed because throw interrupts the current execution flow.
 */

/**
 * Example 4: Function Validation
 */
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

{
    try {
        const result = divide(10, 0);

        console.log(result);

    } catch (error) {
        console.log(error.message);
    }
}
/**
 * Output:
 * Cannot divide by zero
 * JavaScript number division by zero normally produces Infinity or NaN.
 * We manually throw an error according to our application requirements.
 */

/**
 * Example 5: throw vs return
 */
function validateName(name) {
    if (!name) {
        throw new Error("Name is required");
    }

    return "Valid name";
}

{
    try {
        console.log(validateName("Asif"));

        console.log(validateName(""));

    } catch (error) {
        console.log(error.message);
    }
}
/**
 * Output:
 * Valid name
 * Name is required
 * return:
 * Completes the function normally
 * and optionally returns a value.
 * throw:
 * Interrupts normal execution
 * and propagates an exception.
 */

/**
 * Example 6: Custom Error Class
 */
class ValidationError extends Error {
    constructor(message) {
        super(message);

        this.name = "ValidationError";
    }
}

{
    try {
        throw new ValidationError("Invalid input");

    } catch (error) {
        console.log(error.name);
        console.log(error.message);
    }
}
/**
 * Output:
 * ValidationError
 * Invalid input
 */

/**
 * Important:
 * Creating an Error object does not automatically throw it.
 * new Error("Something went wrong") Creates an Error object.
 * throw new Error("Something went wrong") Throws the Error object.
 */

/**
 * Golden Rule
 * throw is used to manually raise an exception.
 * Prefer throwing Error objects because they provide useful error information, including name, message and stack.
 */