/**
 * Day 6 — Part 2: .catch()
 * Question:  Agar Promise reject ho gaya to?
 * Ab .then() ka success callback chalega?
 * Nahi.
 * Kyuki Promise fail hua.
 * To use karte hain: .catch()
 */

/**
 * Definition: .catch() is used to handle the rejected result of a Promise.
 */

// Example 1 — Network Error
{
    const promise = new Promise((resolve, reject) => {
        reject("Network Error");
    });

    promise.catch((error) => {
        console.log(error);
    });

    /**
     * Output: Network Error
     * Flow
     * Promise
     *    ↓
     * Rejected
     *    ↓
     * .catch()
     *    ↓
     * Error Mil Gaya
     */
}

// Example 2 — Failed Promise
{
    const promise = new Promise((resolve, reject) => {
        reject("Failed");
    });

    promise.catch((err) => {
        console.log(err);
    });

    /**
     * Output: Failed
     */
}

// Example 3 — Order Cancelled
{
    const promise = new Promise((resolve, reject) => {
        reject("Order Cancelled");
    });

    promise
        .then((data) => {
            console.log(data);
        })
        .catch((err) => {
            console.log(err);
        });

    /**
     * Output: Order Cancelled
     * WHY?
     * Promise Rejected hai.
     * .then() ka success callback skip hoga.
     * .catch() callback execute hoga.
     */
}

/**
 * Important Rule
 * .catch() handles Promise rejections.
 * Like .then(), the .catch() callback is scheduled in the Microtask Queue when the rejection is ready to be handled.
 */