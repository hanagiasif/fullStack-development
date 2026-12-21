/**
 * Returning Values in Promise Chaining
 * Jo value tum ek .then() se return karte ho, wahi next .then() ko milti hai.
 */

// Example 1 — Multiple .then()
Promise.resolve(2)
    .then((num) => {
        return num * 2;
    })
    .then((num) => {
        return num * 3;
    })
    .then((num) => {
        console.log(num);
    });

/**
 * Step by Step
 * Start:
 *     2
 *     ↓
 * First .then()
 * 2 × 2 = 4
 *     ↓
 * Second .then()
 * 4 × 3 = 12
 *     ↓
 * Third .then()
 * Output: 12
 */

/**
 * Agar Return Nahi Kiya To?
 */

// Example 2 — Missing Return
// Uncomment and run separately.

/*
Promise.resolve(10)
    .then((num) => {
        console.log(num);
    })
    .then((num) => {
        console.log(num);
    });
*/

/**
 * Question: Output?
 * Step 1
 * First .then()
 * console.log(10);
 * Output: 10
 * Lekin... Return nahi kiya.
 * JavaScript automatically return karta hai: undefined
 *
 * Step 2
 * Next .then()
 * num = undefined
 * Output: undefined
 *
 * Final Output: 10
 * undefined
 */

/**
 * Real Life Example
 * Imagine:
 * Teacher:
 * 10 marks.
 *     ↓
 * Student 1:
 * +5 marks.
 *     ↓
 * 15 marks.
 *     ↓
 * Student 2:
 *     ×2.
 *     ↓
 * 30 marks.
 * Har step next step ko value de raha hai.
 * Exactly Promise Chaining bhi aisa hi hai.
 */

// Example 3 — Interview Level Quiz
// Uncomment and run separately.

/*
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
*/

/**
 * Step 1
 * Promise.resolve(5)
 * Promise fulfilled.
 * Value: 5
 *
 * Step 2 — First .then()
 * num = 5
 * Output: 5
 * Return: 10
 * Ye 10 next .then() ko milta hai.
 *
 * Step 3 — Second .then()
 * num = 10
 * Output: 10
 * Yahan return nahi hai.
 * JavaScript automatically:
 * return undefined;
 * Isliye next .then() ko undefined milega.
 *
 * Step 4 — Third .then()
 * num = undefined
 * Output: undefined
 *
 * Final Output:
 * 5
 * 10
 * undefined
 */

// Example 4 — String Value Without Return
// Uncomment and run separately.

/*
Promise.resolve("Asif")
    .then((name) => {
        console.log(name);

        // return nahi hai
    })
    .then((data) => {
        console.log(data);
    });
*/

/**
 * Output:
 * Asif
 * undefined
 */

/**
 * Important Concept
 * Agar .then() callback me kuch return nahi karte, to next .then() ko undefined milta hai.
 */