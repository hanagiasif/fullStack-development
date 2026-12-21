/**
 * Day 6 — Part 2 then(), catch(), finally()
 * 
 * Interview Questions
 * Run each question separately.
 */

// Q1 — Predict the Output
function question1() {
    const promise = new Promise((resolve) => {
        resolve("Hello");
    });

    promise.then((data) => {
        console.log(data);
    });

    /**
     * Output:
     *
     * Hello
     *
     * WHY?
     *
     * Promise is fulfilled.
     *
     * .then() receives the fulfilled value.
     */
}

// Q2 — Predict the Output
function question2() {
    const promise = new Promise((resolve, reject) => {
        reject("Failed");
    });

    promise.catch((err) => {
        console.log(err);
    });

    /**
     * Output:
     *
     * Failed
     *
     * WHY?
     *
     * Promise is rejected.
     *
     * .catch() receives the rejection reason.
     */
}

// Q3 — then() and finally()
function question3() {
    const promise = new Promise((resolve) => {
        resolve("Done");
    });

    promise
        .then((data) => {
            console.log(data);
        })
        .finally(() => {
            console.log("Finished");
        });

    /**
     * Output:
     *
     * Done
     * Finished
     */
}

// Q4 — then(), catch(), finally()
function question4() {
    const promise = new Promise((resolve, reject) => {
        reject("Error");
    });

    promise
        .then((data) => {
            console.log(data);
        })
        .catch((err) => {
            console.log(err);
        })
        .finally(() => {
            console.log("Always");
        });

    /**
     * Output:
     *
     * Error
     * Always
     *
     * WHY?
     *
     * .then() success callback is skipped.
     *
     * .catch() handles the rejection.
     *
     * .finally() executes after settlement.
     */
}

// Q5 — Homework (Interview Level)
function question5() {
    const promise = new Promise((resolve) => {
        console.log("1");
        resolve("2");
    });

    promise.then((data) => {
        console.log(data);
    });

    console.log("3");

    /**
     * Questions:
     *
     * 1. Output?
     *
     * 2. console.log("3") pehle kyun print hoga?
     *
     * 3. .then() callback kis queue me jayega?
     *
     *
     * Answer 1:
     *
     * 1
     * 3
     * 2
     *
     *
     * Answer 2:
     *
     * resolve() pehle hi call ho chuka hai.
     *
     * Reason ye nahi hai ki resolve baad me hota hai.
     *
     * resolve() Promise ko fulfilled kar deta hai,
     * lekin .then() callback immediately execute nahi hota.
     *
     * .then() callback Microtask Queue me jata hai.
     *
     * Jab tak main script complete nahi hoti,
     * console.log("3") execute hota hai.
     *
     * Uske baad queued microtask execute hota hai.
     *
     *
     * Answer 3:
     *
     * Microtask Queue (Promise Queue).
     */
}

// Q6 — Interview Trick
function question6() {
    Promise.resolve().then(() => console.log("A"));

    console.log("B");

    /**
     * Output:
     *
     * B
     * A
     *
     * Reason?
     *
     * .then() callback Microtask Queue me jata hai.
     */
}

// Q7 — Mini Quiz
function question7() {
    console.log("Start");

    const promise = new Promise((resolve) => {
        console.log("Inside Promise");
        resolve("Done");
    });

    promise.then((data) => {
        console.log(data);
    });

    console.log("End");

    /**
     * Questions:
     *
     * 1. Output?
     *
     * 2. "Inside Promise" immediately kyun print hua?
     *
     * 3. "Done" last me kyun print hua?
     *
     * 4. "Done" kis queue me gaya?
     *
     *
     * Final Output:
     *
     * Start
     * Inside Promise
     * End
     * Done
     *
     *
     * WHY?
     *
     * new Promise() ka executor function
     * immediately execute hota hai.
     *
     * .then() callback Microtask Queue me jata hai.
     *
     * Main script complete hone ke baad
     * .then() callback execute hota hai.
     */
}

// Q8 — Important Interview Question
function question8() {
    console.log("1");

    new Promise((resolve) => {
        console.log("2");
        resolve();
        console.log("3");
    }).then(() => {
        console.log("4");
    });

    console.log("5");

    /**
     * Final Output:
     *
     * 1
     * 2
     * 3
     * 5
     * 4
     *
     * WHY?
     *
     * Promise ka executor immediately execute hota hai.
     *
     * resolve() executor function ko stop nahi karta.
     *
     * Executor ka remaining code bhi execute hota hai.
     *
     * .then() callback Microtask Queue me jata hai.
     *
     * Current synchronous execution complete hone
     * ke baad .then() callback execute hota hai.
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


/**
 * 30-Second Interview Answer
 *
 * What is the difference between
 * then(), catch(), and finally()?
 *
 * then() handles the successful result of a Promise.
 *
 * catch() handles Promise rejections.
 *
 * finally() executes after a Promise settles,
 * regardless of fulfillment or rejection.
 *
 * These methods return new Promises
 * and their handlers execute asynchronously.
 */


/**
 * Important Question
 *
 * Does resolve() stop the Promise executor?
 *
 * Answer:
 *
 * No.
 *
 * resolve() does not stop the executor function.
 *
 * The remaining synchronous code inside
 * the executor continues to execute.
 */