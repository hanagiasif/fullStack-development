/**
 * Day 6 — Part 3: Promise Chaining
 * Goal:
 * Samajhna ki multiple .then() ek ke baad ek  kaise execute hote hain aur data ek .then() se doosre .then() tak kaise jata hai.
 */

/**
 * Sabse Pehle Problem
 * Maan lo tum API call karte ho.
 * Step 1
 * User lao.
 *      ↓
 * Step 2
 * Us user ke orders lao.
 *      ↓
 * Step 3
 * Order ki payment details lao.
 * Ye sab sequence me hona chahiye.
 */

/**
 * Question:
 * Kya aisa likhenge?
 * promise.then(() => {
 *
 * });
 * promise.then(() => {
 *
 * });
 * promise.then(() => {
 *
 * });
 * Nahi.
 * Ye independent hain.
 * Hume chahiye:
 * promise
 *     .then(...)
 *     .then(...)
 *     .then(...);
 * Isko kehte hain Promise Chaining.
 */

/**
 * Promise Chaining Kya Hai?
 * Definition:
 * Promise Chaining means connecting multiple .then() methods so that the output of one becomes the input of the next.
 * Simple Hindi:
 * Ek .then() ka result next .then() ko milta hai.
 */

// Example 1 — Basic Promise Chaining
Promise.resolve(10)
    .then((num) => {
        console.log(num);

        return num + 5;
    })
    .then((num) => {
        console.log(num);
    });

/**
 * Step 1
 * Promise.resolve(10)
 * Promise state: Fulfilled
 * Value = 10
 */

/**
 * Step 2 — First .then()
 * .then((num) => {
 *     console.log(num);
 *     return num + 5;
 * })
 * Yahan: num = 10
 * Output: 10
 * Return: 15
 * Ye bahut important hai.
 * return 15
 * Next .then() ko milega.
 */

/**
 * Step 3 — Second .then()
 * .then((num) => {
 *     console.log(num);
 * })
 * Ab: num = 15
 * Output: 15
 * Final Output:
 * 10
 * 15
 */

/**
 * Visual Flow
 * Promise
 *     ↓
 *    10
 *     ↓
 * First .then()
 *     ↓
 * return 15
 *     ↓
 * Second .then()
 *     ↓
 *    15
 */

/**
 * Golden Rule
 * Jo value tum ek .then() se return karte ho, wahi next .then() ko milti hai when returning a normal value.
 * Ye Promise Chaining ka golden rule hai.
 */

/**
 * Interview Definition
 * Every .then() returns a new Promise.
 * The value returned from one .then() becomes the input for the next .then().
 */