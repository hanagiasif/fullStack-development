/**
 * Day 6 — Part 1
 * Promise Basics — Interview Questions
 */

// Q1 — Predict the Output
{
    const promise = new Promise((resolve, reject) => {
        resolve("Success");
    });

    console.log(promise);

    /**
     * Output: Promise {<fulfilled>: "Success"}
     * WHY? resolve("Success") fulfills the Promise with the value "Success".
     */
}

// Q2 — Predict the State
{
    const promise = new Promise((resolve, reject) => {

    });

    console.log(promise);

    /**
     * Output: Promise {<pending>}
     * WHY?
     * Neither resolve() nor reject() is called.
     * Therefore, the Promise remains pending.
     */
}

// Q3 — Resolve First
{
    const promise = new Promise((resolve, reject) => {

        resolve("Done");

        reject("Error");

    });

    console.log(promise);

    /**
     * Final State: Fulfilled
     * Final Value: "Done"
     * WHY?
     * Promise already settle ho gaya.
     * reject() ignore ho jayega.
     */
}

// Q4 — Reject First
{
    const promise = new Promise((resolve, reject) => {

        reject("Error");

        resolve("Done");

    });

    console.log(promise);

    // Handle rejection to avoid an unhandled rejection.
    promise.catch(() => { });

    /**
     * Final State: Rejected
     * Final Reason: "Error"
     * WHY?
     * Promise pehle hi reject ho gaya.
     * resolve() ignore ho jayega.
     */
}

/**
 * Homework — Concept Check
 * Q1. Promise ki kitni states hoti hain?
 * Answer:
 * Three states:
 * 1. Pending
 * 2. Fulfilled
 * 3. Rejected
 */

/**
 * Q2. Initial state kya hoti hai?
 * Answer: Pending.
 */

/**
 * Q3. Kya ek Promise pehle resolve() aur baad me reject() ho sakta hai?
 * Answer:
 * resolve() aur reject() dono call kar sakte hain.
 * Lekin first call ke baad subsequent calls ignore ho jati hain.
 * Once settled, the Promise cannot change its state.
 */

/**
 * Q4. resolve() kya karta hai?
 * Answer:
 * resolve() resolves the Promise with a value.
 * When given a normal non-thenable value, the Promise becomes fulfilled.
 * If given another Promise or thenable, it adopts its eventual result.
 */

/**
 * Q5. reject() kya karta hai?
 * Answer:
 * reject() changes a pending, unresolved Promise into the rejected state with a rejection reason.
 */

/**
 * Important Question
 * Agar Promise resolve ho gaya, to uski value kaise access karte hain?
 */

{
    const promise = new Promise((resolve) => {
        resolve("Asif");
    });

    console.log(promise);

    /**
     * Question: Ye "Asif" kaise milega?
     * Uske liye hum next part me padhenge:
     * - .then()
     * - .catch()
     * - .finally()
     */
}

/**
 * 30-Second Interview Answer
 * What is a Promise in JavaScript?
 * A Promise is an object that represents the eventual completion or failure of an asynchronous operation.
 * A Promise has three states: Pending, Fulfilled, and Rejected.
 * Once settled, its state cannot be changed.
 */