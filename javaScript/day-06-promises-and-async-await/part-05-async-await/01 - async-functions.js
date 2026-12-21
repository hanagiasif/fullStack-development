/**
 * Day 6 — Part 5: async / await
 * Goal:
 * Samajhna ki async/await kya hai, kyun introduce hua, aur ye Promises se kaise related hai.
 */

/**
 * Sabse Pehle Question
 * Ye Promise code dekho:
 * Promise.resolve("Asif")
 *     .then((data) => {
 *         console.log(data);
 *     })
 *     .catch((err) => {
 *         console.log(err);
 *     });
 * Ye sahi hai.
 * Lekin agar 5 API calls ho jayein?
 * login()
 *     .then(...)
 *     .then(...)
 *     .then(...)
 *     .then(...)
 *     .catch(...);
 * Code lamba aur padhna mushkil ho sakta hai.
 * Is problem ko solve karne ke liye JavaScript ne introduce kiya: async / await
 */

/**
 * async Kya Hai?
 * Definition:
 * async makes a function always return a Promise.
 * Simple Hindi:
 * Jis function ke aage async likh dete ho, wo function hamesha Promise return karta hai.
 */

// Example 1 — Async Function
{
    async function hello() {
        return "Asif";
    }

    console.log(hello());

    /**
     * Question:
     * Output?
     * Output approximately: Promise {<fulfilled>: "Asif"}
     *
     * Question: Humne Promise banaya hi nahi. Fir Promise kahan se aaya?
     * Answer: async automatically return value ko Promise me wrap kar deta hai.
     */
}

// Example 2 — Equivalent Fulfilled Result
{
    function hello() {
        return Promise.resolve("Asif");
    }

    console.log(hello());

    /**
     * Output: Promise {<fulfilled>: "Asif"}
     * Both examples produce a Promise fulfilled with the same value.
     */
}

// Example 3 — Accessing Async Function Result
{
    async function test() {
        return 100;
    }

    test().then((data) => {
        console.log(data);
    });

    /**
     * Output: 100
     * Reason: async function returns a Promise fulfilled with 100.
     */
}

// Example 4 — Interview Question
{
    async function hello() {
        return "JavaScript";
    }

    hello().then((data) => {
        console.log(data);
    });

    /**
     * Output: JavaScript
     * Reason: async → Promise return karta hai.
     */
}

/**
 * Important Rules
 * 1. An async function always returns a Promise.
 * 2. Returning a normal value fulfills the Promise.
 * 3. Throwing an error rejects the Promise.
 * 4. Returning another Promise adopts its eventual result.
 * 5. An async function can also execute without await.
 */