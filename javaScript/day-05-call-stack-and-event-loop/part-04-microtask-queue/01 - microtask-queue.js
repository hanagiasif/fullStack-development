/**
 * Day 5 — Part 4: Microtask Queue (Promise Queue)
 * Goal: * Samajhna ki Promise callbacks setTimeout se pehle kyun execute hote hain.
 */

/**
 * Ab Tak Hum Kya Jaante Hain?
 * JavaScript Engine
 *         |
 *         ↓
 * Call Stack
 *         ↑
 *         |
 * Event Loop
 *         ↑
 *         |
 * Callback Queue
 *
 * Question: Promises ke callbacks bhi Callback Queue me jate hain?
 * Nahi.
 * Promise callbacks ke liye ek alag queue hoti hai.
 * Uska naam hai: Microtask Queue (Promise Queue)
 */

/**
 * Do Queues Hoti Hain
 *
 *                 Event Loop
 *                     |
 *          ┌──────────┴──────────┐
 *          ↓                     ↓
 *   Microtask Queue        Callback Queue
 *   (Promise Queue)        (Macrotask Queue)
 *
 *   Promise.then()         setTimeout()
 *   catch()                setInterval()
 *   finally()              DOM Events
 */

/**
 * Sabse Important Rule
 * Event Loop hamesha pehle Microtask Queue ko empty karta hai, uske baad Callback Queue ko dekhta hai.
 * This happens at a microtask checkpoint, after the current synchronous execution completes.
 */

// Example 1 — Promise Execution
{
    console.log("Start");

    Promise.resolve().then(() => {
        console.log("Promise");
    });

    console.log("End");

    /**
     * Step 1
     * Global Execution Context.
     * Output: Start
     *
     * Step 2
     * Promise.resolve().then(...)
     * Promise callback immediately Call Stack me nahi jata.
     * Aur Callback Queue me bhi nahi.
     * Ye jata hai:
     * Microtask Queue
     *        ↓
     * console.log("Promise")
     * JavaScript next line execute karta hai.
     *
     * Step 3
     * console.log("End");
     * Output: End
     * Call Stack empty.
     *
     * Step 4
     * Event Loop check karta hai.
     * Microtask Queue me callback hai?
     * Yes.
     * To pehle usko execute karega.
     * Output: Promise
     * Final Output:
     * Start
     * End
     * Promise
     */
}

/**
 * Interview Definition
 * Microtask Queue stores Promise callbacks and has higher priority than the Callback Queue.
 * The Event Loop executes all pending microtasks before processing the next macrotask.
 */