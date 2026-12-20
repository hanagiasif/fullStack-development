/**
 * Day 5 — Part 3: Event Loop
 * Definition:
 * Event Loop continuously checks whether the Call Stack is empty.
 * If it is empty, it moves callbacks from the Callback Queue to the Call Stack.
 *
 * Simple Hindi:
 * Event Loop ek manager hai. Wo baar-baar dekhta hai ki Call Stack khaali hua ya nahi.
 * Agar khaali ho gaya, to Callback Queue se next callback utha kar Call Stack me bhej deta hai.
 */

/**
 * Visual Diagram
 *          JavaScript
 *     ┌─────────────────┐
 *     │    Call Stack   │
 *     └─────────────────┘
 *              ↑
 *              |
 *          Event Loop
 *              ↑
 *              |
 *     ┌─────────────────┐
 *     │ Callback Queue  │
 *     └─────────────────┘
 *              ↑
 *              |
 *        Browser Timer
 */

/**
 * Important Rule
 * Event Loop callback ko tabhi Call Stack me bhejta hai jab Call Stack completely empty ho.
 * Ye line interview me bahut important hai.
 */

// Example — setTimeout with 0 milliseconds
{
    console.log("A");

    setTimeout(() => {
        console.log("B");
    }, 0);

    console.log("C");

    /**
     * Question: Output?
     * Bahut log bolte hain:
     * A
     * B
     * C
     * Wrong.
     * Correct:
     * A
     * C
     * B
     * WHY?
     * 0 ms ka matlab "immediately execute" nahi hota.
     * Callback timer delay ke baad execution ke liye ready hota hai.
     * Lekin callback ko Call Stack me tabhi bheja jayega jab Call Stack empty ho aur runtime us task ko select kare.
     */
}

/**
 * Real Life Example
 * Restaurant.
 * Chef cooking.
 * Ek waiter bolta hai: New order aa gaya.
 * Chef bolta hai: Main current order complete karunga. Phir next lunga.
 * Chef = Call Stack
 * Waiter = Event Loop
 * Orders = Callback Queue
 */

/**
 * Interview Definition
 * The Event Loop monitors the Call Stack and Callback Queue.
 * When the Call Stack becomes empty, it moves callbacks from the Callback Queue to the Call Stack for execution.
 *
 * Note:
 * This is a simplified model.
 * The runtime also processes pending microtasks before executing the next timer task.
 */