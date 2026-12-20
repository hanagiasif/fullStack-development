/**
 * Day 5 — Part 2: Synchronous JavaScript
 * Goal:
 * Ye samajhna ki JavaScript ek time par ek hi  kaam karta hai, phir bhi setTimeout, 
 * API calls aur Promises kaise kaam karte hain.
 */

/**
 * Synchronous JavaScript
 * Definition:
 * Synchronous means one task executes completely before the next task starts.
 */

// Example 1 — Synchronous Execution
{
    console.log("A");
    console.log("B");
    console.log("C");

    /**
     * Output:
     * A
     * B
     * C
     *
     * Execution:
     * A Finish
     *    ↓
     * B Start
     *    ↓
     * B Finish
     *    ↓
     * C Start
     *    ↓
     * C Finish
     * Ek kaam khatam. Fir next.
     */
}

/**
 * Real Life Example
 * Restaurant.
 *
 * Customer 1
 *    ↓
 * Order complete
 *    ↓
 * Customer 2
 *    ↓
 * Order complete
 *    ↓
 * Customer 3
 * Ye synchronous hai.
 */

/**
 * Important Point
 * JavaScript is single-threaded. 
 * Matlab ek JavaScript thread par ek time mein ek hi execution context actively execute hota hai.
 * Synchronous code executes in sequential order.
 */