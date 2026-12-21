/**
 * throw new Error() vs Promise.reject()
 * Error Handling in Promise Chaining
 */

// Example 1 — throw new Error()
Promise.resolve(10)
    .then((num) => {
        throw new Error("Something went wrong");
    })
    .catch((error) => {
        console.log(error.message);
    });

/**
 * Output: Something went wrong
 * Errors thrown inside .then() automatically reject the Promise returned by that .then().
 */

/**
 * Without .catch()
 * Promise.reject("Error");
 * Unhandled Promise Rejection.
 * Runtime environment ke according warning, error report ya process termination ho sakti hai.
 */

// Example 2 — With .catch()
// Uncomment and run separately.
/*
Promise.reject("Error")
    .catch((err) => {
        console.log(err);
    });
*/
/**
 * Output: Error
 * Error handle ho gaya.
 */

// Example 3 — Returning a Rejected Promise
// Additional example.
// Uncomment and run separately.
/*
Promise.resolve(10)
    .then((num) => {
        return Promise.reject(new Error("Something went wrong"));
    })
    .catch((error) => {
        console.log(error.message);
    });
*/
/**
 * Output: Something went wrong
 * Returned Promise is rejected.
 * The chained Promise adopts its rejection.
 * Error propagates to .catch().
 */

/**
 * Difference
 * throw new Error():
 * Throws an exception and stops the current function's normal execution.
 * Inside a .then() callback, it rejects the Promise returned by .then().
 * Promise.reject():
 * Creates and returns a rejected Promise.
 * When returned from a .then() callback, its rejection propagates through the chain.
 */

/**
 * Important Rule
 * Creating a rejected Promise without returning or handling it does not automatically reject the outer Promise chain.
 */

/**
 * Interview Answer
 * Both throwing an error inside a Promise handler and returning a rejected Promise can propagate a rejection through the Promise chain.
 */