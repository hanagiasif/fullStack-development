/**
 * Callback Execution Flow
 * Goal: Understand how a callback moves from Browser Web APIs to Callback Queue and then Call Stack.
 */

console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 3000);

console.log("End");

/**
 * Step 1
 * Call Stack
 * ┌────────────────┐
 * │ Global         │
 * └────────────────┘
 * Output: Start
 */

/**
 * Step 2
 * setTimeout()
 * JavaScript bolta hai:
 * Browser, ye timer tum handle karo.
 * Call Stack
 *      |
 *      ↓
 * Browser Timer (3 sec)
 * JavaScript wait nahi karta.
 */

/**
 * Step 3
 * Next line: console.log("End");
 * Output: End
 * Call Stack becomes empty.
 */

/**
 * Step 4
 * After 3 sec
 * Browser:
 * Timer Done
 *      ↓
 * Callback Queue
 * () => {
 *     console.log("Timeout");
 * }
 * Call Stack me nahi.
 * Pehle Callback Queue me.
 */

/**
 * Step 5
 * Event Loop checks:
 * Call Stack Empty?
 * YES
 *      ↓
 * Move callback to Call Stack.
 * ┌────────────────┐
 * │ callback()     │
 * └────────────────┘
 */

/**
 * Step 6
 * Output: Timeout
 * Callback execution completes.
 * Callback is popped from the Call Stack.
 * Done.
 */

/**
 * Final Output
 * Start
 * End
 * Timeout
 */