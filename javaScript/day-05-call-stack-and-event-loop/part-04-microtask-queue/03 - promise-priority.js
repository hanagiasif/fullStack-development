/**
 * Promise Priority
 * Promise callbacks setTimeout callbacks se pehle kyun execute hote hain?
 */

// Example — Promise vs setTimeout
{
    console.log("Start");

    setTimeout(() => {
        console.log("Timeout");
    }, 0);

    Promise.resolve().then(() => {
        console.log("Promise");
    });

    console.log("End");

    /**
     * Question: Output?
     * Bahut log bolte hain:
     * Start
     * End
     * Timeout
     * Promise
     * Wrong.
     */
}

/**
 * Step by Step
 * Step 1
 * Output: Start
 *
 * Step 2
 * setTimeout() Browser Timer start. 
 * Baad me callback jayega: Callback Queue
 *
 * Step 3
 * Promise callback
 *       ↓
 * Microtask Queue
 *
 * Step 4
 * Output: End
 * Call Stack empty.
 *
 * Step 5
 * Event Loop dekhta hai.
 * Pehle
 * Microtask Queue
 *       ↓
 * Output: Promise
 *
 * Step 6
 * Ab Microtask Queue empty.
 * Ab Callback Queue dekhega.
 *       ↓
 * Output: Timeout
 * Final Output:
 * Start
 * End
 * Promise
 * Timeout
 */

/**
 * Visual Diagram
 * Call Stack
 *      ↓
 * Empty
 *      ↓
 * Event Loop
 *      ↓
 * Microtask Queue First
 *      ↓
 * Callback Queue Later
 */

/**
 * Rule Yaad Rakho
 * Priority:
 *
 * 1. Call Stack
 *      ↓
 * 2. Microtask Queue
 *      ↓
 * 3. Callback Queue
 */