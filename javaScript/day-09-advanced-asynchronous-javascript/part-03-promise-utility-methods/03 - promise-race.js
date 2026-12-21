/**
 * Promise.race()
 * Definition:
 * Promise.race() returns a Promise that settles with the outcome of the first input promise to settle.
 * Settled means:
 * - Fulfilled
 * - Rejected
 * Jo promise sabse pehle settle hoga, uska result return hoga.
 */

/**
 * Example 1: First Fulfilled Promise
 */
{
    const p1 = new Promise(resolve => {
        setTimeout(() => resolve("A"), 3000);
    });

    const p2 = new Promise(resolve => {
        setTimeout(() => resolve("B"), 1000);
    });

    Promise.race([p1, p2])
        .then(console.log);

    // B
}
/**
 * Dry Run:
 * p1 => A after 3 seconds
 * p2 => B after 1 second
 * p2 settles first.
 * Result: B
 */

/**
 * Example 2: First Promise Rejected
 */
{
    const p1 = Promise.reject("Error");

    const p2 = Promise.resolve("Success");

    Promise.race([p1, p2])
        .then(console.log)
        .catch(console.log);

    // Error
}
/**
 * Promise.race() does not wait for the first successful promise.
 * It settles with the first settled promise.
 * That can be a fulfillment or a rejection.
 */

/**
 * Example 3: Rejects Before Fulfillment
 */
{
    const p1 = new Promise(resolve => {
        setTimeout(() => resolve("Success"), 2000);
    });

    const p2 = new Promise((resolve, reject) => {
        setTimeout(() => reject("Error"), 500);
    });

    Promise.race([p1, p2])
        .then(console.log)
        .catch(console.log);

    // Error
}
/**
 * p2 rejects after 500 milliseconds.
 * Therefore, Promise.race() rejects.
 * It does not wait for p1 to fulfill.
 */

/**
 * Example 4: Using async/await
 */
async function getFastestResult() {
    const p1 = new Promise(resolve => {
        setTimeout(() => resolve("One"), 2000);
    });

    const p2 = new Promise(resolve => {
        setTimeout(() => resolve("Two"), 500);
    });

    const result = await Promise.race([p1, p2]);

    console.log(result); // Two
}

getFastestResult();

/**
 * Example 5: Timeout Pattern
 */
async function requestWithTimeout() {
    const request = new Promise(resolve => {
        setTimeout(() => resolve("API Response"), 3000);
    });

    let timeoutId;

    const timeout = new Promise((resolve, reject) => {
        timeoutId = setTimeout(() => {
            reject(new Error("Request Timeout"));
        }, 1000);
    });

    try {
        const result = await Promise.race([
            request,
            timeout
        ]);

        console.log(result);

    } catch (error) {
        console.error(error.message);

        // Request Timeout

    } finally {
        clearTimeout(timeoutId);
    }
}

requestWithTimeout();
/**
 * Important:
 * Promise.race() settling does not automatically cancel the slower operation.
 * For real fetch cancellation, an AbortController can be used.
 */

/**
 * Example 6: Empty Array
 */
{
    const result = Promise.race([]);

    console.log(result);

    // Promise { <pending> }
}
/**
 * Promise.race([]) remains pending because there is no input promise to settle.
 */

/**
 * When Should We Use Promise.race()?
 * - Timeout handling
 * - First settled response
 * - Competing asynchronous operations
 * Use it when the first completion matters, whether successful or unsuccessful.
 */

/**
 * Golden Rule
 * Promise.race()
 * First Settled Promise.
 * Fulfillment or rejection.
 * Memory Trick: Jo pehle finish kare.
 */