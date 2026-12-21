/**
 * Day 9 - Part 4
 *
 * Error Handling
 *
 * Interview Questions
 */


/**
 * Question 1:
 *
 * When does finally execute?
 *
 * Answer:
 *
 * finally executes after try and catch
 * processing, whether an exception
 * occurred or not.
 *
 * It also executes before a pending return.
 */


/**
 * Question 2:
 *
 * What is the purpose of throw?
 *
 * Answer:
 *
 * throw allows developers to manually
 * raise an exception when a particular
 * condition is not satisfied.
 */


/**
 * Question 3:
 *
 * Does fetch() automatically move
 * to catch when HTTP 404 is received?
 *
 * Answer:
 *
 * No.
 *
 * HTTP 404 alone does not reject
 * the fetch Promise.
 *
 * response.ok becomes false.
 */


/**
 * Question 4:
 *
 * How do we handle HTTP 404 in catch?
 *
 * Answer:
 *
 * Check response.ok and manually throw
 * an Error if the response is unsuccessful.
 */

/*
const response = await fetch(url);

if (!response.ok) {
    throw new Error("API Failed");
}
*/


/**
 * Question 5:
 *
 * Homework - Predict the output.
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
 *
 * A
 * Wrong
 * C
 *
 * B is not printed.
 */


/**
 * Question 6:
 *
 * Predict the output.
 */

{
    try {
        console.log("Hello");

    } catch {
        console.log("Error");

    } finally {
        console.log("Done");
    }
}

/**
 * Output:
 *
 * Hello
 * Done
 *
 * No error occurred, so catch is skipped.
 */


/**
 * Question 7:
 *
 * True or False?
 *
 * fetch() automatically throws an
 * error for HTTP status 404.
 *
 * Answer:
 *
 * False.
 */


/**
 * Question 8:
 *
 * Mini Challenge from PDF
 */

async function miniChallenge() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/invalid"
        );

        if (!response.ok) {
            throw new Error("Not Found");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error.message);

    } finally {
        console.log("Finished");
    }
}

// Uncomment to execute:
// miniChallenge();

/**
 * Expected Output for HTTP 404:
 *
 * Not Found
 * Finished
 *
 *
 * Q1. catch mein kya print hoga?
 *
 * Not Found
 *
 *
 * Q2. finally chalega?
 *
 * Yes.
 *
 *
 * Q3. Agar throw hata dein,
 * to kya catch execute hoga?
 *
 * Not because of HTTP 404 alone.
 *
 * However, catch may still execute
 * if response.json() fails or another
 * exception occurs.
 */


/**
 * Question 9:
 *
 * What will be the output?
 */

{
    function demo() {
        try {
            return "A";

        } finally {
            console.log("B");
        }
    }

    console.log(demo());
}

/**
 * Output:
 *
 * B
 * A
 *
 * finally executes before
 * the function returns.
 */


/**
 * Question 10:
 *
 * What will be the output?
 */

{
    function demo() {
        try {
            return "Try";

        } finally {
            return "Finally";
        }
    }

    console.log(demo());
}

/**
 * Output:
 *
 * Finally
 *
 * return inside finally overrides
 * the return value from try.
 */


/**
 * Question 11:
 *
 * Can try exist without catch?
 *
 * Answer:
 *
 * Yes, if it has a finally block.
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
 *
 * Try
 * Finally
 */


/**
 * Question 12:
 *
 * What is the difference between
 * new Error() and throw new Error()?
 *
 * new Error():
 *
 * Creates an Error object.
 *
 * throw new Error():
 *
 * Creates and throws an Error object.
 */


/**
 * Question 13:
 *
 * Can try...catch catch an asynchronous
 * Promise rejection?
 */

async function handleRejection() {
    try {
        await Promise.reject(
            new Error("Promise Failed")
        );

    } catch (error) {
        console.log(error.message);
    }
}

handleRejection();

// Promise Failed

/**
 * Yes, when the rejected promise
 * is awaited inside the try block.
 *
 * try...catch does not automatically
 * handle disconnected Promise rejections
 * that occur later without await.
 */


/**
 * Question 14:
 *
 * Does finally handle errors?
 *
 * Answer:
 *
 * No.
 *
 * catch handles exceptions.
 *
 * finally is generally used for cleanup.
 *
 * An unhandled exception continues
 * to propagate after finally executes.
 */


/**
 * Question 15:
 *
 * What are common Error object properties?
 *
 * Answer:
 *
 * error.name
 *
 * The name or category of the error.
 *
 *
 * error.message
 *
 * The error description.
 *
 *
 * error.stack
 *
 * Stack trace information, when available.
 */


/**
 * 30-Second Interview Answer
 *
 * How does error handling work in JavaScript?
 *
 * JavaScript provides try, catch, throw
 * and finally for exception handling.
 *
 * try contains potentially risky code.
 *
 * catch handles thrown exceptions.
 *
 * throw allows developers to manually
 * raise an exception.
 *
 * finally executes after try and catch
 * and is commonly used for cleanup.
 */


/**
 * Golden Rule
 *
 * try     => Risky code
 *
 * catch   => Handle exception
 *
 * throw   => Raise exception
 *
 * finally => Cleanup
 */