/**
 * Day 6 — Part 4
 * Promise Error Handling — Interview Questions
 * Run each question separately.
 */

// Q1 — Predict the Output
function question1() {
    Promise.resolve(5)
        .then((num) => {
            throw new Error("Failed");
        })
        .catch((err) => {
            console.log(err.message);
        });

    /**
     * Output:
     *
     * Failed
     *
     * WHY?
     *
     * Error thrown inside .then() rejects
     * the Promise returned by that .then().
     *
     * .catch() handles the rejection.
     */
}

// Q2 — Will .catch() Execute?
function question2() {
    Promise.resolve(10)
        .then((num) => {
            console.log(num);
            return num * 2;
        })
        .catch((err) => {
            console.log(err);
        });

    /**
     * Output:
     *
     * 10
     *
     * WHY?
     *
     * Promise is fulfilled.
     *
     * .then() successfully returns 20.
     *
     * No error occurred.
     *
     * Therefore, .catch() callback does not execute.
     */
}

// Q3 — Error Recovery
function question3() {
    Promise.resolve(5)
        .then(() => {
            throw new Error("Oops");
        })
        .catch((err) => {
            console.log(err.message);
            return 20;
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Output:
     *
     * Oops
     * 20
     *
     * WHY?
     *
     * .catch() callback returns 20.
     *
     * The Promise returned by .catch()
     * becomes fulfilled with 20.
     *
     * Next .then() receives 20.
     */
}

// Q4 — Homework (Interview Level)
function question4() {
    Promise.resolve(1)
        .then((num) => {
            console.log(num);
            return num + 1;
        })
        .then((num) => {
            throw new Error("Error Here");
        })
        .then((num) => {
            console.log(num);
        })
        .catch((err) => {
            console.log(err.message);
            return 100;
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Questions:
     *
     * 1. Final output?
     *
     * 2. Kaunsa .then() skip hoga?
     *
     * 3. .catch() callback kya return karega?
     *
     * 4. Last .then() ko kaunsi value milegi?
     */


    /**
     * Step 1
     *
     * Promise.resolve(1)
     *
     * Promise fulfilled.
     *
     * Value = 1
     *
     *
     * Step 2 — First .then()
     *
     * num = 1
     *
     * Output:
     *
     * 1
     *
     * Return:
     *
     * 2
     *
     * Ye 2 next .then() ko milta hai.
     *
     *
     * Step 3 — Second .then()
     *
     * num = 2
     *
     * throw new Error("Error Here");
     *
     * Returned Promise rejected ho gaya.
     *
     *
     * Step 4 — Third .then()
     *
     * Ye skip ho jayega.
     *
     * Reason?
     *
     * Previous Promise reject ho chuka hai.
     *
     *
     * Step 5 — .catch()
     *
     * .catch((err) => {
     *     console.log(err.message);
     *     return 100;
     * })
     *
     * Output:
     *
     * Error Here
     *
     * Return:
     *
     * 100
     *
     * .catch() se returned Promise fulfilled ho gaya.
     *
     *
     * Step 6 — Last .then()
     *
     * num = 100
     *
     * Output:
     *
     * 100
     *
     *
     * Final Output:
     *
     * 1
     * Error Here
     * 100
     */


    /**
     * Homework Answers
     *
     * Answer 1:
     *
     * 1
     * Error Here
     * 100
     *
     *
     * Answer 2:
     *
     * Third .then() skip hoga.
     *
     * Jo throw new Error() ke turant baad hai.
     *
     *
     * Answer 3:
     *
     * .catch() callback returns 100.
     *
     *
     * Answer 4:
     *
     * Last .then() receives 100.
     */
}

// Q5 — Throwing Error Again
function question5() {
    Promise.resolve(10)
        .then(() => {
            throw new Error("First Error");
        })
        .catch((err) => {
            console.log(err.message);

            throw new Error("Another Error");
        })
        .then((num) => {
            console.log(num);
        })
        .catch((err) => {
            console.log(err.message);
        });

    /**
     * Output:
     *
     * First Error
     * Another Error
     *
     * WHY?
     *
     * First .catch() throws a new error.
     *
     * Next .then() success callback is skipped.
     *
     * Error propagates to the next .catch().
     */
}

// Run one question at a time.
question1();
// question2();
// question3();
// question4();
// question5();


/**
 * Interview Question
 *
 * Does .catch() stop the Promise chain?
 *
 * Answer:
 *
 * No.
 *
 * .catch() also returns a new Promise.
 *
 * If the .catch() callback returns a normal value,
 * the new Promise becomes fulfilled and the chain
 * continues.
 *
 * If it throws an error or returns a rejected Promise,
 * the rejection continues through the chain.
 */

/**
 * Interview Question
 *
 * What is Error Propagation in Promise Chaining?
 *
 * Answer:
 *
 * Error propagation is the process of passing
 * a Promise rejection through the chain until
 * it reaches a rejection handler.
 */

/**
 * Interview Question
 *
 * What happens when there is no .catch()
 * or other rejection handler?
 *
 * Answer:
 *
 * The runtime may report an Unhandled Promise Rejection.
 */

/**
 * Golden Rule
 *
 * Agar .catch() ek normal value return karta hai,
 * to Promise chain recover ho jati hai aur
 * next .then() execute hota hai.
 */