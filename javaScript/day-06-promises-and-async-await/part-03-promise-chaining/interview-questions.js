/**
 * Day 6 — Part 3
 * Promise Chaining — Interview Questions
 * Run each question separately.
 */

// Q1 — Predict the Output
function question1() {
    Promise.resolve(5)
        .then((num) => {
            return num + 5;
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Output:
     *
     * 10
     *
     * WHY?
     *
     * First .then() returns 5 + 5.
     *
     * Second .then() receives 10.
     */
}

// Q2 — Missing Return
function question2() {
    Promise.resolve(10)
        .then((num) => {
            console.log(num);
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Output:
     *
     * 10
     * undefined
     *
     * WHY?
     *
     * First .then() callback does not return a value.
     *
     * Therefore, the next .then() receives undefined.
     */
}

// Q3 — Multiple Return Values
function question3() {
    Promise.resolve(2)
        .then((num) => {
            return num * 5;
        })
        .then((num) => {
            return num - 4;
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Output:
     *
     * 6
     *
     * Step by Step:
     *
     * 2
     *   ↓
     * 2 × 5 = 10
     *   ↓
     * 10 - 4 = 6
     *   ↓
     * Output: 6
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
            console.log(num);
            return num + 1;
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Questions:
     *
     * 1. Output?
     *
     * 2. Pehle .then() ne kya return kiya?
     *
     * 3. Doosre .then() ko kaunsi value mili?
     *
     * 4. Teesre .then() ko kaunsi value mili?
     *
     *
     * Answer 1:
     *
     * 1
     * 2
     * 3
     *
     *
     * Answer 2:
     *
     * First .then() callback returned 2.
     *
     *
     * Answer 3:
     *
     * Second .then() received 2.
     *
     *
     * Answer 4:
     *
     * Third .then() received 3.
     */
}

// Q5 — Mini Quiz (Missing Return)
function question5() {
    Promise.resolve(5)
        .then((num) => {
            console.log(num);
            return num * 2;
        })
        .then((num) => {
            console.log(num);
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Output:
     *
     * 5
     * 10
     * undefined
     *
     * WHY?
     *
     * First .then() returns 10.
     *
     * Second .then() receives 10 but does not return anything.
     *
     * Third .then() receives undefined.
     */
}

// Q6 — Returning a Promise
function question6() {
    Promise.resolve(10)
        .then((num) => {
            console.log(num);
            return Promise.resolve(num + 5);
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Output:
     *
     * 10
     * 15
     *
     * WHY?
     *
     * First .then() callback returns Promise.resolve(15).
     *
     * The new Promise adopts the returned Promise's result.
     *
     * Next .then() receives 15,
     * not the Promise object.
     *
     * This is called Promise Flattening
     * or Promise Unwrapping.
     */
}

// Q7 — Interview-Level Quiz
function question7() {
    Promise.resolve(5)
        .then((num) => {
            console.log(num);
            return num + 5;
        })
        .then((num) => {
            console.log(num);
            return Promise.resolve(num * 2);
        })
        .then((num) => {
            console.log(num);
        });

    /**
     * Output:
     *
     * 5
     * 10
     * 20
     *
     * Step by Step:
     *
     * First .then()
     *
     * num = 5
     * return 10
     *
     *
     * Second .then()
     *
     * num = 10
     * return Promise.resolve(20)
     *
     *
     * Third .then()
     *
     * num = 20
     *
     * Final Output:
     *
     * 5
     * 10
     * 20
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

/**
 * Interview Question
 *
 * What is Promise Chaining?
 *
 * Answer:
 *
 * Promise Chaining means connecting multiple
 * .then() methods so that the output of one
 * becomes the input of the next.
 *
 * Every .then() returns a new Promise.
 */

/**
 * Interview Question
 *
 * What happens if a .then() callback does not
 * return anything?
 *
 * Answer:
 *
 * Its returned Promise fulfills with undefined.
 *
 * Therefore, the next .then() receives undefined.
 */

/**
 * Interview Question
 *
 * What happens when a .then() callback returns
 * another Promise?
 *
 * Answer:
 *
 * The new Promise adopts the returned Promise's
 * eventual state and result.
 *
 * If it fulfills, the next .then() receives
 * the fulfilled value.
 */

/**
 * Important Question
 *
 * Agar beech me error aa gaya to?
 *
 * Promise.resolve(10)
 *     .then(...)
 *     .then(...)
 *     .catch(...)
 *
 * Ye .catch() kaise poori chain ka error handle karta hai?
 *
 * Next Topic: Day 6 — Part 4: Promise Error Handling.
 */