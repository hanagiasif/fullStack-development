/**
 * Promise Chaining vs Separate .then()
 * Ye bahut important interview concept hai.
 */

// Example 1 — Separate .then()
{
    const promise = Promise.resolve(5);

    promise.then((num) => {
        console.log(num);
    });

    promise.then((num) => {
        console.log(num + 10);
    });

    /**
     * Output:
     * 5
     * 15
     * Dono ko original value 5 hi mili.
     * Ye chain nahi hai.
     * Both callbacks are independently registered on the same Promise.
     */
}

// Example 2 — Promise Chaining
// Uncomment and run separately.

/*
Promise.resolve(5)
    .then((num) => {
        return num + 10;
    })
    .then((num) => {
        console.log(num);
    });
*/

/**
 * Output:
 * 15
 * Yahan second .then() ko pehle wale ka return mila.
 */

/**
 * Memory Diagram — Separate .then()
 *          Promise
 *         Value = 5
 *
 *          /     \
 *         /       \
 *        ↓         ↓
 *
 *    .then()    .then()
 *    num = 5    num = 5
 * Dono ko original Promise ki value milti hai.
 */

/**
 * Memory Diagram — Promise Chaining
 * Promise
 * Value = 5
 *     ↓
 * First .then()
 *     ↓
 * return 15
 *     ↓
 * New Promise
 * Value = 15
 *     ↓
 * Second .then()
 *     ↓
 * num = 15
 */

/**
 * Difference
 * Separate .then(): Both callbacks receive the original Promise's fulfilled value.
 * Promise Chaining: The next .then() receives the result of the preceding Promise in the chain.
 */

/**
 * Interview Definition
 * Every .then() returns a new Promise.
 * The value returned from one .then() becomes the input for the next .then().
 */