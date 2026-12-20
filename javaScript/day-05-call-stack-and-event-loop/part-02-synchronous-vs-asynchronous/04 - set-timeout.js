/**
 * Day 5 — Part 2: setTimeout()
 *
 * Question: JavaScript agar 5 second wait kare, to niche wala code kab chalega?
 * Answer: JavaScript wait hi nahi karta.
 */

// Example 1 — Execution Flow
{
    console.log("A");

    setTimeout(() => {
        console.log("B");
    }, 5000);

    console.log("C");

    /**
     * Output:
     * A
     * C
     * B
     *
     * Step 1
     * Call Stack:
     * Global
     * Print:
     * A
     *
     * Step 2
     * JavaScript dekhta hai:
     * setTimeout(...)
     *
     * Question: Kya JavaScript khud timer chalata hai?
     * Nahi.
     * Ye timer Browser ko de deta hai.
     * Call Stack
     *     ↓
     * Browser Timer
     * Aur JavaScript immediately next line pe
     * chala jata hai.
     *
     * Step 3
     * Print: C Synchronous code finish.
     * 5 seconds baad:
     * Browser bolega: Timer complete.
     * Ab callback ko execution ke liye ready kar diya jayega.
     * Lekin callback direct Call Stack me nahi aata.
     */
}

// Example 2 — Another Example
// Uncomment and run separately.
/*
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 2000);

console.log("End");
*/

/**
 * Execution
 * Start
 *    ↓
 * Browser starts timer
 *    ↓
 * End
 *    ↓
 * (after at least approximately 2 sec)
 *    ↓
 * Timeout
 */

/**
 * Real Life Example
 * Tum pizza order karte ho.
 * Restaurant bolta hai: 30 min lagenge.
 * Kya tum restaurant ke bahar 30 min khade rehte ho?
 * Nahi.
 * Tum ghar chale jate ho. 30 min baad delivery aa jati hai.
 * Exactly setTimeout bhi aisa hi hai.
 * JavaScript: Main wait nahi karunga.
 * Browser: Timer main dekh lunga.
 */

/**
 * Important
 * setTimeout() ka delay guaranteed execution time nahi hota.
 * Timer complete hone ke baad callback eligible hota hai execution ke liye.
 * Callback immediately execute ho, zaroori nahi.
 * Iska answer hum Callback Queue aur Event Loop me detail me padhenge.
 */