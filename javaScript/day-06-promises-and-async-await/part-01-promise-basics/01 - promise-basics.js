/**
 * Day 6 — Part 1: Promise Basics
 * Ye topic React me API calls, fetch(), async/await aur interviews ke liye mandatory hai.
 */

/**
 * Sabse Pehle Question
 * Suppose tum Swiggy se pizza order karte ho.
 * Kya pizza order karte hi tumhare haath me aa jata hai?
 * Nahi.
 * Teen possibilities hoti hain.
 * 1. Pizza ban raha hai.
 * 2. Pizza aa gaya.
 * 3. Restaurant ne order cancel kar diya.
 * JavaScript Promise bhi exactly aisa hi hai.
 */

/**
 * Promise Kya Hai?
 * Interview Definition:
 * A Promise is an object that represents the eventual completion or failure of an asynchronous operation.
 *
 * Simple Hindi:
 * Promise ek object hai jo future me kisi asynchronous operation ka result represent karta hai.
 * Future me:
 * - Success ho sakta hai.
 * - Failure ho sakta hai.
 */

/**
 * Promise Create Kaise Karte Hain?
 * Syntax:
 * const promise = new Promise((resolve, reject) => {
 * });
 *
 * Question:
 * Ye resolve aur reject kya hain?
 * Ye dono functions JavaScript hume automatically deta hai.
 */

// Example 1 — Create a Promise
{
    const promise = new Promise((resolve, reject) => {

    });

    console.log(promise);

    /**
     * Output: Promise {<pending>}
     * Kyuki na resolve hua. Na reject.
     */
}

// Example 2 — Fulfilled Promise
{
    const promise = new Promise((resolve) => {
        resolve("Done");
    });

    console.log(promise);

    /**
     * Browser me approximately dikhega: Promise {<fulfilled>: "Done"}
     */
}
/**
 * Promise Ki 3 States
 * 1. Pending
 * 2. Fulfilled
 * 3. Rejected
 * Once settled (fulfilled or rejected), the state is immutable.
 */