/**
 * resolve() and reject()
 * Ye dono functions JavaScript hume automatically deta hai.
 */

// Example 1 — Success Example
{
    const promise = new Promise((resolve, reject) => {
        resolve("Success");
    });

    console.log(promise);

    /**
     * Yahan Promise ki state:
     * Pending
     *    ↓
     * Fulfilled
     * Value = "Success"
     */
}

// Example 2 — Failure Example
{
    const promise = new Promise((resolve, reject) => {
        reject("Error");
    });

    console.log(promise);

    // Handle rejection to avoid an unhandled rejection.
    promise.catch(() => { });

    /**
     * State:
     * Pending
     *    ↓
     * Rejected
     * Reason = "Error"
     */
}
/**
 * resolve() Kya Karta Hai?
 * resolve("Data"); Matlab:
 * Promise
 *    ↓
 * Fulfilled
 *    ↓
 * Value = "Data"
 * 
 * Note: When resolving with another Promise or thenable the Promise can remain pending until it settles.
 */

// Example 3 — resolve()
{
    const promise = new Promise((resolve) => {
        resolve("Data");
    });

    console.log(promise);

    /**
     * Output: Promise {<fulfilled>: "Data"}
     */
}
/**
 * reject() Kya Karta Hai?
 * reject("Network Error");
 * Matlab:
 * Promise
 *    ↓
 * Rejected
 *    ↓
 * Reason = "Network Error"
 */

// Example 4 — reject()
{
    const promise = new Promise((resolve, reject) => {
        reject("Network Error");
    });

    console.log(promise);

    // Handle rejection to avoid an unhandled rejection.
    promise.catch(() => { });

    /**
     * Output: Promise {<rejected>: "Network Error"}
     */
}