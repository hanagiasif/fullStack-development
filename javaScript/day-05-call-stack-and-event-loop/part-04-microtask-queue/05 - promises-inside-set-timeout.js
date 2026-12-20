/**
 * Promises Inside setTimeout
 * Microtasks inside Macrotasks
 */

// Example 1 — Promise inside Timeout
{
    console.log("Start");

    setTimeout(() => {
        console.log("Timeout");

        Promise.resolve().then(() => {
            console.log("Promise inside Timeout");
        });

    }, 0);

    Promise.resolve().then(() => {
        console.log("Promise");
    });

    console.log("End");

    /**
     * Step 1
     * Main Script:
     * Start
     * End
     * Call Stack Empty.
     * Event Loop pehle Microtask Queue dekhega.
     * Execute:
     * Promise
     * Microtask Queue empty.
     *
     * Step 2
     * Ab Callback Queue.
     * setTimeout callback Call Stack me aata hai.
     * Ab ye callback execute hona start hota hai.
     * console.log("Timeout");
     * Output: Timeout
     *
     * Step 3
     * Ab callback ke andar:
     * Promise.resolve().then(() => {
     *     console.log("Promise inside Timeout");
     * });
     * Ye callback execute abhi nahi hota.
     * Ye jata hai:
     * Microtask Queue
     *        ↓
     * Promise inside Timeout
     * Ab setTimeout callback khatam ho gaya.
     * Call Stack empty.
     * Event Loop Microtask Queue check karta hai.
     * Output: Promise inside Timeout
     * Final Output:
     * Start
     * End
     * Promise
     * Timeout
     * Promise inside Timeout
     */
}

/**
 * Golden Rule
 * Every time a macrotask (like setTimeout) finishes,
 * the Event Loop checks and completely empties the Microtask Queue before moving to the next macrotask.
 */

// Example 2 — Microtask Does Not Interrupt a Function
// Uncomment and run separately.
/*

console.log("A");
setTimeout(() => {
    console.log("B");
    Promise.resolve().then(() => {
        console.log("C");
    });
    console.log("D");
}, 0);
console.log("E");
*/

/**
 * Step 1 — Main Script
 * console.log("A");
 * Output: A
 *
 * Step 2
 * setTimeout(...)
 * Browser timer start.
 *
 * Step 3
 * console.log("E");
 * Output:
 * A
 * E
 * Main script finish.
 *
 * Step 4
 * Callback Queue → setTimeout callback Call Stack me aata hai.
 * Ab poora callback execute hoga.
 * First line: console.log("B");
 * Output:
 * A
 * E
 * B
 *
 * Second line:
 * Promise.resolve().then(() => {
 *     console.log("C");
 * });
 * Yahan bahut important point hai.
 * Ye console.log("C") abhi execute nahi hota.
 * Sirf Microtask Queue me add hota hai.
 * Microtask Queue: C
 * Third line: console.log("D");
 * Output:
 * A
 * E
 * B
 * D
 * Ab setTimeout callback completely finish ho gaya.
 *
 * Step 5
 * Ab Call Stack empty hai.
 * Event Loop dekhta hai:
 * Microtask Queue: C
 * Execute: C
 * Final Output:
 * A
 * E
 * B
 * D
 * C
 */


/**
 * Most Important Rule
 * Jab koi function execute ho raha hota hai, uske beech me Microtask Queue interrupt nahi karti.
 * Ye bahut important interview point hai.
 * 
 * Sequence:
 * 1. Current function complete karo.
 * 2. Call Stack empty hone do.
 * 3. Fir Microtask Queue execute karo.
 */

/**
 * Real-Life Analogy
 * Socho tum ek manager ho.
 * Tum meeting me ho.
 * Meeting ke beech assistant bolta hai:
 * "Sir, ek urgent email aa gayi."
 * Kya tum meeting ke beech uthkar email padhoge?
 * Nahi.
 * Pehle meeting complete karoge (B aur D).
 * Fir email dekhoge (C).
 * Exactly Event Loop bhi aisa hi karta hai.
 */