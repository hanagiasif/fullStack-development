/**
 * Day 5 — Part 1
 * Call Stack — Interview Questions
 */

// Q1 — Predict the Output
{
    function one() {
        console.log("One");
    }

    console.log("Start");

    one();

    console.log("End");
    /**
     * Output:
     * Start
     * One
     * End
     * Call Stack Sequence:
     * Global
     *   ↓
     * one()
     *   ↓
     * Global
     *   ↓
     * Empty
     */
}

// Q2 — Draw the Call Stack Step by Step
{
    function one() {
        console.log("One");
        two();
    }

    function two() {
        console.log("Two");
        three();
    }

    function three() {
        console.log("Three");
    }

    one();

    /**
     * Output:
     * One
     * Two
     * Three
     *
     * Maximum Call Stack:
     * ┌──────────────┐
     * │ three()      │
     * ├──────────────┤
     * │ two()        │
     * ├──────────────┤
     * │ one()        │
     * ├──────────────┤
     * │ Global       │
     * └──────────────┘
     * three() complete
     *      ↓
     * two() complete
     *      ↓
     * one() complete
     *      ↓
     * Program End
     */
}

// Q3 — Interview Favorite
{
    function a() {
        b();
    }

    function b() {
        c();
    }

    function c() {
        console.log("Hello");
    }

    a();

    /**
     * Question: Maximum stack depth kitni hogi?
     * Hint: Global ko bhi count karna.
     * Answer:
     * c
     * b
     * a
     * Global
     * Total = 4
     * Note: This is the simplified JavaScript call stack, excluding internal console.log() frames.
     */
}

// Q4 — Homework
{
    function one() {
        console.log("1");
    }

    function two() {
        console.log("2");
        one();
        console.log("3");
    }

    console.log("Start");

    two();

    console.log("End");

    /**
     * Output:
     * Start
     * 2
     * 1
     * 3
     * End
     *
     * Complete Call Stack:
     * Global
     *    ↓
     * two()
     * Global
     *    ↓
     * one()
     * two()
     * Global
     *    ↓
     * two()
     * Global
     *    ↓
     * Global
     *    ↓
     * Program End
     */
}