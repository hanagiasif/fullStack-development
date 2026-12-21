/**
 * Day 6 — Part 5
 * async / await — Interview Questions
 * Run each question separately.
 */

// Q1 — Predict the Output
function question1() {

    async function test() {
        return "Hello";
    }

    test().then((data) => {
        console.log(data);
    });

    /**
     * Output:
     *
     * Hello
     *
     * WHY?
     *
     * async function always returns a Promise.
     *
     * .then() receives its fulfilled value.
     */
}

// Q2 — Awaiting a Promise
function question2() {

    async function test() {

        const value = await Promise.resolve(100);

        console.log(value);
    }

    test();

    /**
     * Output:
     *
     * 100
     *
     * WHY?
     *
     * await unwraps the fulfilled Promise
     * and returns its value.
     */
}

// Q3 — Async Function Return Type
function question3() {

    async function test() {
        return 50;
    }

    console.log(test());

    /**
     * Output approximately:
     *
     * Promise {<fulfilled>: 50}
     *
     * WHY?
     *
     * async automatically wraps the returned
     * normal value in a Promise.
     */
}

// Q4 — Homework (Interview Level)
function question4() {

    console.log("Start");

    async function demo() {

        console.log("A");

        const data = await Promise.resolve("B");

        console.log(data);

        console.log("C");
    }

    demo();

    console.log("End");

    /**
     * Questions:
     *
     * 1. Final output?
     *
     * 2. "End" "B" se pehle kyun print hua?
     *
     * 3. await ke baad wala code kis queue
     *    me continue hota hai?
     *
     *
     * Answer 1:
     *
     * Start
     * A
     * End
     * B
     * C
     *
     *
     * Answer 2:
     *
     * Kyunki await ne demo() function ko
     * pause kar diya.
     *
     * JavaScript ne pehle baaki synchronous
     * code execute kiya.
     *
     * Uske baad Microtask Queue se
     * async function continue hua.
     *
     *
     * Answer 3:
     *
     * Microtask Queue.
     */
}

// Q5 — Important Interview Point
function question5() {

    async function test() {
        console.log(1);

        await Promise.resolve();

        console.log(2);
    }

    test();

    console.log(3);

    /**
     * Output:
     *
     * 1
     * 3
     * 2
     *
     * WHY?
     *
     * Current async function pauses at await.
     *
     * Remaining synchronous code of the
     * caller executes first.
     *
     * Then the async function resumes.
     */
}

// Q6 — Await Without a Promise
function question6() {

    console.log("1");

    async function test() {
        console.log("2");

        await 100;

        console.log("3");
    }

    test();

    console.log("4");

    /**
     * Output:
     *
     * 1
     * 2
     * 4
     * 3
     *
     * WHY?
     *
     * await also works with normal values.
     *
     * Even when awaiting a normal value,
     * the async function suspends and
     * resumes asynchronously.
     */
}

// Q7 — Promise Version
function question7() {

    const promise = new Promise((resolve) => {
        console.log("1");

        resolve("2");
    });

    promise.then((data) => {
        console.log(data);
    });

    console.log("3");

    /**
     * Output:
     *
     * 1
     * 3
     * 2
     *
     * Promise executor function immediately
     * execute hota hai.
     *
     * .then() callback Microtask Queue me jata hai.
     */
}

// Q8 — Equivalent async/await Behavior
function question8() {

    async function demo() {

        console.log("1");

        const data = await Promise.resolve("2");

        console.log(data);
    }

    demo();

    console.log("3");

    /**
     * Output:
     *
     * 1
     * 3
     * 2
     *
     * WHY?
     *
     * Async function synchronous execution se start hota hai.
     *
     * await function ko pause karta hai.
     *
     * Main script continue karti hai.
     *
     * Fir async function Microtask Queue
     * ke through resume hota hai.
     */
}

// Q9 — Without await
function question9() {

    async function demo() {

        console.log("1");

        const data = Promise.resolve("2");

        console.log(data);
    }

    demo();

    console.log("3");

    /**
     * Final Output:
     *
     * 1
     * Promise {<fulfilled>: "2"}
     * 3
     *
     * WHY?
     *
     * Yahan await hai hi nahi.
     *
     * data ek Promise object hai,
     * actual fulfilled value nahi.
     *
     * Async function body synchronously
     * finish ho jati hai.
     */
}

// Q10 — Awaiting a Stored Promise
function question10() {

    async function demo() {

        console.log("A");

        const p = Promise.resolve("B");

        console.log(await p);

        console.log("C");
    }

    console.log("Start");

    demo();

    console.log("End");

    /**
     * Isme Promise pehle variable me store hua hai
     * aur baad me await hua hai.
     *
     * Final Output:
     *
     * Start
     * A
     * End
     * B
     * C
     *
     * WHY?
     *
     * const p = Promise.resolve("B");
     *
     * does not pause the current function.
     *
     * console.log(await p);
     *
     * suspends the function until it resumes
     * with the fulfilled value.
     *
     * Therefore, End is printed before B and C.
     */
}

// Run one question at a time.

question1();
// question2();
// question3();
// question4();
// question5();
// question6();
// question7();
// question8();
// question9();
// question10();

/**
 * Interview Question
 *
 * Does an async function always return a Promise?
 *
 * Answer:
 *
 * Yes.
 *
 * Even if it returns a normal value,
 * the async function returns a Promise.
 */

/**
 * Interview Question
 *
 * Does await block the JavaScript thread?
 *
 * Answer:
 *
 * No.
 *
 * await only suspends the current async function.
 *
 * Other synchronous code continues executing.
 */

/**
 * Interview Question
 *
 * What happens if the awaited Promise
 * is already fulfilled?
 *
 * Answer:
 *
 * The async function still suspends.
 *
 * Its continuation executes asynchronously
 * through the Microtask Queue.
 */

/**
 * Interview Question
 *
 * Is async/await a replacement for Promises?
 *
 * Answer:
 *
 * No.
 *
 * async/await is built on top of Promises
 * and provides a cleaner syntax for
 * asynchronous operations.
 */

/**
 * 30-Second Interview Answer
 *
 * What is async/await in JavaScript?
 *
 * async/await is a modern syntax for handling
 * Promise-based asynchronous operations.
 *
 * An async function always returns a Promise.
 *
 * The await keyword suspends only the current
 * async function until its awaited result is ready,
 * without blocking the JavaScript thread.
 *
 * The function resumes asynchronously
 * through the Microtask Queue.
 */