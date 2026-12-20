/**
 * Day 5 — Part 1: Call Stack
 * Definition:
 * Call Stack is a data structure that keeps track of which function is currently executing.
 * 
 * Simple Hindi me:
 * Call Stack ek stack hai jahan JavaScript currently chal rahe functions ko rakhta hai.
 */

// Example 1 — Sequential Execution
{
    console.log("A");
    console.log("B");
    console.log("C");
    /**
     * Output:
     * A
     * B
     * C
     */
}

// Example 2 — Function Execution
{
    function one() {
        console.log("One");
    }

    function two() {
        console.log("Two");
    }

    one();
    two();

    /**
     * Step 1
     * Global Execution Context create hota hai.
     * Call Stack:
     * ┌──────────────┐
     * │ Global       │
     * └──────────────┘
     *
     * Step 2
     * JavaScript dekhta hai: one();
     * To one() stack me push hota hai.
     * ┌──────────────┐
     * │ one()        │
     * ├──────────────┤
     * │ Global       │
     * └──────────────┘
     *
     * Step 3
     * console.log("One")
     * Output: One
     * Function complete.
     * Ab one() stack se pop ho jayega.
     * ┌──────────────┐
     * │ Global       │
     * └──────────────┘
     *
     * Step 4
     * Ab JavaScript next line dekhta hai. two();
     * ┌──────────────┐
     * │ two()        │
     * ├──────────────┤
     * │ Global       │
     * └──────────────┘
     * Output: Two
     * Function finish.
     * Pop.
     * ┌──────────────┐
     * │ Global       │
     * └──────────────┘
     * Program end. Global bhi remove. Stack empty.
     */
}

/**
 * Important Rule
 * JavaScript is Single Threaded.
 * Matlab: Ek time par ek JavaScript thread par sirf ek hi execution context actively execute hota hai.
 * Isliye Call Stack zaroori hai.
 */

/**
 * Interview Definition
 * The Call Stack is a LIFO stack that manages the execution of function calls in JavaScript.
 * Every function call is pushed onto the stack, and once it finishes execution, it is popped off.
 */