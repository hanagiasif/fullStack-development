/**
 * Execution Order
 * Multiple Promises and Multiple setTimeout() 
 * Queue is FIFO (First In, First Out).
 * Ye Stack nahi hai.Isliye jo pehle aaya, wahi pehle execute hoga within the same queue.
 */

// Example 1 — Multiple Promises and Timers
{
    console.log("Start");

    setTimeout(() => {
        console.log("Timeout 1");
    }, 0);

    Promise.resolve().then(() => {
        console.log("Promise 1");
    });

    Promise.resolve().then(() => {
        console.log("Promise 2");
    });

    setTimeout(() => {
        console.log("Timeout 2");
    }, 0);

    console.log("End");

    /**
     * Step 1
     * console.log("Start");
     * Output: Start
     *
     * Step 2
     * setTimeout(...Timeout 1...)
     * Goes to Browser Timer.
     *
     * Step 3
     * Promise.resolve().then(...Promise 1...)
     * Goes to Microtask Queue.
     * Queue:
     * Promise 1
     *
     * Step 4
     * Promise.resolve().then(...Promise 2...)
     * Also goes to Microtask Queue.
     * Queue:
     * Promise 1
     * Promise 2
     * FIFO (First In, First Out)
     *
     * Step 5
     * setTimeout(...Timeout 2...)
     * Browser Timer.
     *
     * Step 6
     * console.log("End");
     * Output: End
     * Ab Call Stack Empty.
     * Event Loop check karta hai.
     * Microtask Queue:
     * Promise 1
     * Promise 2
     * Execute:
     * Promise 1
     * Promise 2
     * Callback Queue once both timers are ready:
     * Timeout 1
     * Timeout 2
     * Execute:
     * Timeout 1
     * Timeout 2
     * 
     * Final Output:
     * Start
     * End
     * Promise 1
     * Promise 2
     * Timeout 1
     * Timeout 2
     */
}

/**
 * Queue ≠ Stack
 * Stack:
 * Push A
 * Push B
 * Output:
 * B
 * A
 * LIFO
 *
 * Queue:
 * Enter A
 * Enter B
 * Output:
 * A
 * B
 * FIFO
 */

/**
 * Bahut Important Interview Point
 * JavaScript me:
 * Call Stack      → LIFO
 * Microtask Queue → FIFO
 * Callback Queue  → FIFO within the same task queue
 */

// Example 2 — Mini Quiz
// Uncomment and run separately.
/*
console.log("1");
Promise.resolve().then(() => console.log("2"));
Promise.resolve().then(() => console.log("3"));
setTimeout(() => console.log("4"), 0);
console.log("5");
*/
/**
 * Questions:
 * 1. Output?
 * 2. Microtask Queue me kya order hoga?
 * 3. Callback Queue me kya hoga?
 *
 * Answer:
 * Microtask Queue:
 * 2
 * 3
 * Callback Queue:
 * 4
 * Final Output:
 * 1
 * 5
 * 2
 * 3
 * 4
 */