/**
 * Day 6 — Part 4: Promise Error Handling & .catch()
 * Goal: Samajhna ki Promise chain me error kaise travel karta hai aur .catch() usse kaise handle karta hai.
 */

// Example 1 — Normal Promise Chaining
Promise.resolve(10)
    .then((num) => {
        return num * 2;
    })
    .then((num) => {
        console.log(num);
    });

/**
 * Output: 20
 * Sab sahi hai. Lekin agar beech me error aa jaye?
 */

/**
 * .catch() Kya Hai?
 * Definition:
 * .catch() handles errors that propagate to it through the Promise chain.
 * Simple Hindi:
 * Chain me pehle kahin bhi error aaye, .catch() us error ko receive karta hai, agar error pehle handle nahi hua hai.
 */

// Example 2 — Error Inside .then()
// Uncomment and run separately.

/*
Promise.resolve(10)
    .then((num) => {
        throw new Error("Something went wrong");
    })
    .catch((error) => {
        console.log(error.message);
    });
*/
/**
 * Output: Something went wrong
 * Step by Step
 * Step 1
 * Promise.resolve(10)
 * Promise fulfilled.
 *
 * Step 2
 * First .then()
 * throw new Error("Something went wrong");
 * Yahan .then() se return hone wala naya Promise rejected ho jata hai.
 *
 * Step 3
 * JavaScript rejection ko .catch() tak propagate karta hai.
 * .catch((error) => {
 *     console.log(error.message);
 * });
 * Output: Something went wrong
 */

/**
 * Important Rule
 * Jab Promise chain me error aata hai, uske baad ke .then() success callbacks skip ho jaate hain jab tak rejection handle nahi hoti.
 * Error nearest downstream .catch() tak propagate ho sakta hai.
 * Ye interview me bahut puchha jata hai.
 */

// Example 3 — Error in Second .then()
// Uncomment and run separately.
/*
Promise.resolve(5)
    .then((num) => {
        console.log(num);
        return num * 2;
    })
    .then((num) => {
        throw new Error("Error in second then");
    })
    .then((num) => {
        console.log("This will not run");
    })
    .catch((err) => {
        console.log(err.message);
    });
*/
/**
 * Execution
 * First .then()
 * Output: 5
 * Return: 10
 * Second .then()
 * throw new Error(...)
 * Returned Promise becomes rejected.
 * Third .then()
 * Skip.
 * .catch()
 * Output: Error in second then
 * Final Output: 5
 * Error in second then
 */

/**
 * Error Propagation
 * Question: Error kis .then() ka hota hai?
 * Answer: Error chain me niche travel karta hai.
 */

// Example 4 — Error Propagation
// Uncomment and run separately.
/*
Promise.resolve()
    .then(() => {
        throw new Error("A");
    })
    .then(() => {
        console.log("B");
    })
    .then(() => {
        console.log("C");
    })
    .catch((err) => {
        console.log(err.message);
    });
*/
/**
 * Output: A
 * B aur C kabhi execute nahi honge.
 */

/**
 * Interview Definition
 * Errors thrown inside .then() automatically reject the Promise returned by that .then()
 * and propagate to a downstream rejection handler.
 */