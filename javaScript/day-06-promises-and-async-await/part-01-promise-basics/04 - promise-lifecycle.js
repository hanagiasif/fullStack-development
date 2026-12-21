/**
 * Promise Lifecycle
 * Important Rule
 * Promise ki state sirf ek baar pending se fulfilled ya rejected ho sakti hai.
 */

// Example 1 — Resolve First, Reject Later
{
    const promise = new Promise((resolve, reject) => {

        resolve("Success");

        reject("Error");

    });

    console.log(promise);

    /**
     * Question: Final state?
     * Answer: Fulfilled
     * reject() ignore ho jayega.
     * Final Value: "Success"
     */
}

// Example 2 — Reject First, Resolve Later
{
    const promise = new Promise((resolve, reject) => {

        reject("Error");

        resolve("Success");

    });

    console.log(promise);

    // Handle rejection to avoid an unhandled rejection.
    promise.catch(() => { });

    /**
     * Final state: Rejected
     * resolve() ignore ho jayega.
     * Pehla settlement final hota hai.
     * Final Reason: "Error"
     */
}
/**
 * Interview Question
 * Can a Promise change its state after it is fulfilled or rejected?
 * Answer: No.
 * Once settled (fulfilled or rejected), the state is immutable.
 */

/**
 * Promise Lifecycle
 * new Promise()
 *       ↓
 *    Pending
 *       ↓
 *   resolve()
 *       ↓
 *   Fulfilled
 *
 * OR
 *
 * new Promise()
 *       ↓
 *    Pending
 *       ↓
 *    reject()
 *       ↓
 *    Rejected
 */

/**
 * Important:
 * After the first resolve() or reject() call, subsequent calls to the same resolving functions are ignored.
 */