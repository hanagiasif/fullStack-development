/**
 * Day 5 — Part 4
 * Microtask Queue — Interview Questions
 * Run each question separately.
 */

// Q1 — Predict the Output
function question1() {
    console.log("A");

    Promise.resolve().then(() => {
        console.log("B");
    });

    console.log("C");

    /**
     * Output:
     *
     * A
     * C
     * B
     *
     * WHY?
     *
     * Synchronous code executes first.
     *
     * Promise callback is added to Microtask Queue.
     *
     * Microtask executes after synchronous code.
     */
}

// Q2 — Promise vs setTimeout
function question2() {
    console.log("1");

    setTimeout(() => {
        console.log("2");
    }, 0);

    Promise.resolve().then(() => {
        console.log("3");
    });

    console.log("4");

    /**
     * Output:
     *
     * 1
     * 4
     * 3
     * 2
     *
     * Reason:
     *
     * Call Stack
     *      ↓
     * Microtask Queue
     *      ↓
     * Callback Queue
     */
}

// Q3 — True or False?
/**
 * setTimeout(..., 0) always executes
 * before Promise.then().
 *
 * Answer:
 *
 * False.
 *
 * Pending Promise callbacks in the Microtask Queue
 * execute before the next timer task.
 */

// Q4 — Multiple Promises and Timers
function question4() {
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
     * Output:
     *
     * Start
     * End
     * Promise 1
     * Promise 2
     * Timeout 1
     * Timeout 2
     *
     * Microtask Queue:
     *
     * Promise 1
     * Promise 2
     *
     * Callback Queue:
     *
     * Timeout 1
     * Timeout 2
     *
     * Queue follows FIFO within the same queue.
     */
}

// Q5 — Mini Quiz
function question5() {
    console.log("1");

    Promise.resolve().then(() => console.log("2"));

    Promise.resolve().then(() => console.log("3"));

    setTimeout(() => console.log("4"), 0);

    console.log("5");

    /**
     * Output:
     *
     * 1
     * 5
     * 2
     * 3
     * 4
     *
     * Microtask Queue:
     *
     * 2
     * 3
     *
     * Callback Queue:
     *
     * 4
     */
}

// Q6 — Promise inside Timeout
function question6() {
    console.log("Start");

    setTimeout(() => {
        console.log("Timeout");

        Promise.resolve().then(() => {
            console.log("Promise inside Timeout");
        });

    }, 0);

    Promise.resolve().then(() => {
        console.log("Promise");
    });

    console.log("End");

    /**
     * Output:
     *
     * Start
     * End
     * Promise
     * Timeout
     * Promise inside Timeout
     *
     * WHY?
     *
     * Promise inside Timeout is added to the
     * Microtask Queue only when the timer
     * callback executes.
     *
     * After the timer callback finishes,
     * the Microtask Queue is processed again.
     */
}

// Q7 — Microtask Interruption
function question7() {
    console.log("A");

    setTimeout(() => {
        console.log("B");

        Promise.resolve().then(() => {
            console.log("C");
        });

        console.log("D");
    }, 0);

    console.log("E");

    /**
     * Output:
     *
     * A
     * E
     * B
     * D
     * C
     *
     * WHY?
     *
     * Microtask Queue does not interrupt
     * a currently executing function.
     *
     * Timer callback executes completely.
     *
     * Then the queued Promise callback executes.
     */
}

// Run one question at a time.
question1();

// question2();
// question4();
// question5();
// question6();
// question7();


/**
 * 30-Second Interview Answer
 * What is the difference between Microtask Queue and Macrotask Queue?
 * Microtask Queue stores Promise callbacks and has higher priority than the Callback Queue.
 * The Event Loop completes the current synchronous execution and drains the Microtask Queue before processing the next macrotask.
 * Examples of microtasks include Promise.then(), catch(), and finally().
 * Examples of macrotasks include setTimeout(), setInterval(), and browser event tasks.
 */

/**
 * Golden Rule
 * Complete current synchronous execution.
 * Empty the Microtask Queue.
 * Execute the next macrotask.
 * Repeat.
 */