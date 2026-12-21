/**
 * Day 6 — Part 2: .then()
 * Goal: Promise resolve/reject hone ke baad uska result kaise access karte hain.
 */

// Example 1 — Sabse Pehle Problem
{
    const promise = new Promise((resolve) => {
        resolve("Asif");
    });

    console.log(promise);

    /**
     * Question: Ye "Asif" kaise access karoge?
     * Output: Promise {<fulfilled>: "Asif"}
     * Hume Promise object milta hai, "Asif" directly nahi. To solution?
     * .then()
     */
}

/**
 * .then() Kya Hai?
 * Definition: .then() is used to handle the successful result of a Promise.
 * Simple Hindi: Agar Promise Fulfilled ho gaya, to .then() ka fulfillment callback chalega.
 */

// Example 2 — Access Promise Result
{
    const promise = new Promise((resolve) => {
        resolve("Asif");
    });

    promise.then((data) => {
        console.log(data);
    });

    /**
     * Output: Asif
     * Step by Step
     * Step 1
     * Promise create hua.
     * State: Pending
     *
     * Step 2
     * resolve("Asif");
     * State: Fulfilled
     * Value: "Asif"
     *
     * Step 3
     * Promise fulfill hone ke baad .then()
     * callback Microtask Queue me schedule hota hai.
     * (data) => {
     *     console.log(data);
     * }
     * Yahan: data = "Asif"
     * Output: Asif
     */
}

// Example 3 — Numeric Value
{
    const promise = new Promise((resolve) => {
        resolve(100);
    });

    promise.then((value) => {
        console.log(value);
    });

    /**
     * Output: 100
     */
}

/**
 * Interview Tip
 * Ek common misconception: promise.then(console.log("Hello"));
 * Wrong.
 * Kyuki yahan console.log("Hello") immediately execute ho jayega.
 */

// Example 4 — Common Mistake
{
    const promise = Promise.resolve("Asif");

    // Incorrect way to register a callback:
    // promise.then(console.log("Hello"));

    // Correct:

    promise.then(() => {
        console.log("Hello");
    });

    // OR

    promise.then(console.log);
}

/**
 * Important Rule
 * .then() accepts a callback function.
 * .then() callback synchronous code ke saath immediately execute nahi hota.
 * Wo Microtask Queue me jata hai aur current synchronous execution complete hone ke baad execute hota hai.
 */