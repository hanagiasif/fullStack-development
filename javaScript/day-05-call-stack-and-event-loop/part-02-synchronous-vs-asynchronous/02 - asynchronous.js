/**
 * Day 5 — Part 2: Asynchronous JavaScript
 * Question: JavaScript Single Threaded hai.
 * Matlab? Ek time par sirf ek hi kaam kar sakta hai. To phir asynchronous behavior kaise possible hai?
 */

// Example 1 — Asynchronous Execution
{
    console.log("A");

    setTimeout(() => {
        console.log("B");
    }, 3000);

    console.log("C");

    /**
     * Output:
     * A
     * C
     * B
     *
     * Question: WHY?
     * JavaScript ne 3 second wait kyun nahi kiya?
     * Agar Wait Karta...
     * Imagine:
     * A
     * (wait 3 sec)
     * B
     * C
     * Browser ka main thread block ho sakta tha.
     * User kuch click nahi kar pata.
     * Ye bahut bad experience hota.
     * Isliye JavaScript wait nahi karta.
     */
}

/**
 * Important Point
 * JavaScript executes synchronous code on the call stack.
 * 
 * Asynchronous behavior ko support karta hai:
 * - Browser (Web APIs)
 * - Node.js APIs
 * 
 * Runtime environment timers aur network requests jaise operations ko handle karta hai.
 * JavaScript engine callbacks ko execute karta hai jab unhe execution ke liye schedule kiya jata hai.
 */

/**
 * Interview Definition
 * JavaScript is single-threaded and synchronous.
 * 
 * Asynchronous behavior is provided by the runtime environment (Browser or Node.js), 
 * which handles operations like timers and network requests outside the JavaScript engine.
 */

/**
 * Synchronous vs Asynchronous
 * Synchronous:
 * Task A
 *   ↓
 * Task B
 *   ↓
 * Task C
 *
 * Asynchronous:
 * Task A
 *   ↓
 * Schedule Task B
 *   ↓
 * Task C
 *   ↓
 * Task B callback executes later
 */