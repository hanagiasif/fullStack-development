/**
 * Day 5 — Part 3: Callback Queue
 * Goal: Samajhna ki Browser timer complete hone ke baad  callback ko JavaScript tak kaise bhejta hai.
 */

// Example 1
{
    console.log("Start");

    setTimeout(() => {
        console.log("Timeout");
    }, 3000);

    console.log("End");

    /**
     * Hum jaante hain:
     * 1. console.log("Start") execute hota hai.
     * 2. setTimeout() Browser ko de diya jata hai.
     * 3. JavaScript next line execute karta hai.
     * 4. console.log("End") print hota hai.
     * 
     * Question: 3 second baad callback kahan jata hai?
     * Kya directly Call Stack me?
     * Nahi.
     */
}

/**
 * Callback Queue Kya Hai?
 * Definition: Callback Queue is a queue where callback functions wait before they are executed.
 * Simple Hindi: 
 * Browser timer complete hone ke baad callback ko ek waiting line me rakhta hai.
 * Us waiting line ko Callback Queue kehte hain.
 */

/**
 * Real Life Example
 * Socho bank me token system hai.
 * Cashier = Call Stack
 * Customers waiting = Callback Queue
 *       Cashier
 *          |
 *          ↓
 *  (Current Customer)
 * Waiting line:
 * Person 1
 * Person 2
 * Person 3
 * Cashier busy hai. To waiting line me sab wait karenge.
 */

/**
 * Callback Queue follows FIFO within the same queue.
 * FIFO = First In, First Out
 * Callback Queue
 * Front
 *   ↓
 * Callback 1
 * Callback 2
 * Callback 3
 *   ↑
 * Rear
 * Jo callback pehle queue me aaya, use pehle execute karne ke liye select kiya jayega.
 */

/**
 * Important Question: Callback Queue se callback Call Stack me kaun bhejta hai?
 * Answer: Event Loop.
 */