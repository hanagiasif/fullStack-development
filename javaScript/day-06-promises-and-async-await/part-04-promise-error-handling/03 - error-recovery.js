/**
 * Error Recovery in Promise Chaining
 * .catch() Ke Baad Kya Hota Hai?
 * Bahut important.
 */


// Example 1 — Recovering After .catch()
Promise.resolve(10)
    .then((num) => {
        throw new Error("Oops");
    })
    .catch((err) => {
        console.log(err.message);

        return 100;
    })
    .then((num) => {
        console.log(num);
    });

/**
 * Question: Output?
 * Step 1
 * Error aaya.
 *     ↓
 * .catch()
 * Output: Oops
 *
 * Step 2
 * .catch() callback ne return kiya: 100
 * Ab .catch() se return hone wala naya Promise fulfilled ho gaya.
 * Next .then() ko milega: 100
 * Output: 100
 *
 * Final Output:
 * Oops
 * 100
 */

/**
 * Bahut Important Rule
 * .catch() bhi ek Promise return karta hai.
 * Agar .catch() callback me normal value return karte ho...
 * Chain continue hoti hai.
 */

/**
 * Real Life Example
 * ATM
 * Withdraw Money
 *   ↓
 * Error
 *   ↓
 * .catch()
 *    ↓
 * Show Message
 *     ↓
 * Continue
 */

// Example 2 — Error Recovery Without return
// Additional example.
// Uncomment and run separately.
/*
Promise.reject(new Error("Oops"))
    .catch((err) => {
        console.log(err.message);
    })
    .then((num) => {
        console.log(num);
    });
*/
/**
 * Output:
 * Oops
 * undefined
 * WHY?
 * .catch() callback successfully complete hua, lekin kuch return nahi kiya.
 * Isliye .catch() se returned Promise undefined ke saath fulfilled ho jata hai.
 * Next .then() executes.
 */

// Example 3 — Throwing Another Error Inside .catch()
// Uncomment and run separately.
/*
Promise.resolve(10)
    .then(() => {
        throw new Error("First Error");
    })
    .catch((err) => {
        console.log(err.message);

        throw new Error("Another Error");
    })
    .then((num) => {
        console.log(num);
    })
    .catch((err) => {
        console.log(err.message);
    });
*/
/**
 * Output:
 * First Error
 * Another Error
 * WHY?
 * First .catch() ne dobara error throw kiya.
 * Therefore, the Promise returned by .catch() is rejected.
 * Next .then() success callback execute nahi hota.
 * Error next .catch() tak chala jata hai.
 */

/**
 * Golden Rule
 * Agar .catch() callback ek normal value return karta hai, 
 * to Promise chain recover ho jati hai aur next .then() execute hota hai.
 * Agar .catch() callback dobara error throw karta hai ya rejected Promise return karta hai,
 * to rejection continue hoti hai.
 */