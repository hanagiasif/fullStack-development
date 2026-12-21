/**
 * Day 6 — Part 2: .finally()
 * Question:  Agar success ho ya failure... Dono case me ek hi code chalana ho?
 * Example: Loading spinner hide karna.
 * To?
 * .finally()
 */

// Example 1 — Fulfilled Promise
{
    const promise = new Promise((resolve) => {
        resolve("Done");
    });

    promise
        .then((data) => {
            console.log(data);
        })
        .finally(() => {
            console.log("Completed");
        });

    /**
     * Output:
     * Done
     * Completed
     */
}

// Example 2 — Rejected Promise
{
    const promise = new Promise((resolve, reject) => {
        reject("Error");
    });

    promise
        .catch((err) => {
            console.log(err);
        })
        .finally(() => {
            console.log("Completed");
        });

    /**
     * Output:
     * Error
     * Completed
     */
}

/**
 * Real Life Example
 * Pizza Order.
 * Pending
 *    ↓
 * Fulfilled
 *    ↓
 * .then()
 *    ↓
 * Pizza Mil Gaya
 *
 * OR
 *
 * Pending
 *    ↓
 * Rejected
 *    ↓
 * .catch()
 *    ↓
 * Refund
 * Aur dono case me:
 * Finally
 *    ↓
 * Door Close Karo
 */

// Example 3 — Order Delivered
{
    const promise = new Promise((resolve, reject) => {
        resolve("Order Delivered");
    });

    promise
        .then((data) => {
            console.log(data);
        })
        .catch((err) => {
            console.log(err);
        })
        .finally(() => {
            console.log("Order Completed");
        });

    /**
     * Output:
     * Order Delivered
     * Order Completed
     */
}

// Example 4 — Order Cancelled
// Uncomment and run separately.
/*
const promise = new Promise((resolve, reject) => {
    reject("Order Cancelled");
});

promise
    .then((data) => {
        console.log(data);
    })
    .catch((err) => {
        console.log(err);
    })
    .finally(() => {
        console.log("Order Completed");
    });

*/

/**
 * Output:
 *
 * Order Cancelled
 * Order Completed
 */

/**
 * Important Rule
 * .finally() executes whether the Promise is fulfilled or rejected.
 * It executes after the Promise on which it is registered settles.
 * It is commonly used for cleanup operations such as hiding loading spinners.
 * If the Promise remains pending forever, .finally() will not execute.
 */