/**
 * Day 5 — Part 2
 * Synchronous vs Asynchronous JavaScript
 * Interview Questions
 * Run each example separately to observe its individual execution order.
 */

// Q1 — Predict the Output
function question1() {
    console.log("A");

    setTimeout(() => {
        console.log("B");
    }, 1000);

    console.log("C");
    /**
     * Question:
     * 1. Output?
     * 2. JavaScript wait karega?
     * Output:
     * A
     * C
     * B
     * WHY?
     * JavaScript wait nahi karega. Runtime timer handle karega aur JavaScript next line execute karega.
     */
}

// Q2 — Timer API
function question2() {
    console.log("Start");

    setTimeout(() => {
        console.log("Timer");
    }, 5000);

    console.log("End");
    /**
     * Question:
     * setTimeout() ka timer kaun handle karega?
     * - JavaScript Engine
     * - Browser
     * - Call Stack
     * Answer:
     * Browser (when running in the browser).
     * Output:
     * Start
     * End
     * Timer
     */
}

// Q3 — True or False
/**
 * JavaScript khud asynchronous language hai.
 * Answer:
 * JavaScript has a single-threaded, synchronous execution model per thread and supports asynchronous programming.
 * Runtime APIs handle operations such as timers and network requests.
 * JavaScript also provides Promises and async/await for managing asynchronous execution.
 */

// Q4 — Homework
function question4() {
    console.log("1");

    setTimeout(() => {
        console.log("2");
    }, 3000);

    console.log("3");
    console.log("4");

    /**
     * Questions:
     * 1. Output?
     * 2. JavaScript 3 seconds rukega?
     * 3. Timer kaun chalayega?
     *
     * Output:
     * 1
     * 3
     * 4
     * 2
     * JavaScript 3 seconds nahi rukega.
     * Browser Web APIs ya Node.js runtime timer handle karega.
     */
}

// Run one question at a time.
question1();
// question2();
// question4();

/**
 * Interview Definition
 * JavaScript is single-threaded and synchronous.
 * Asynchronous behavior is provided by the runtime environment (Browser or Node.js), 
 * which handles operations like timers and network requests outside the JavaScript engine.
 */

/**
 * Important Question
 * Timer complete hone ke baad callback JavaScript tak wapas kaise aata hai?
 * Answer: Callback Queue + Event Loop.
 * Next Topic:
 */