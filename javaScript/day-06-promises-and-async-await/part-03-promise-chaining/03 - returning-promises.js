/**
 * Returning Promises in Promise Chaining
 * Agar .then() ke andar normal value ki jagah ek Promise return kare, 
 * to Promise Chaining kaise behave karti hai?
 */

// Example 1 — Returning a Promise
Promise.resolve(10)
    .then((num) => {
        console.log(num);

        return Promise.resolve(num + 5);
    })
    .then((num) => {
        console.log(num);
    });

/**
 * Step 1
 * Promise.resolve(10)
 * Promise fulfilled.
 * Value: 10
 */

/**
 * Step 2 — First .then()
 * .then((num) => {
 *     console.log(num);
 *     return Promise.resolve(num + 5);
 * })
 * Yahan: num = 10
 * Output: 10
 * Ab ye line execute hoti hai:
 * return Promise.resolve(15);
 * Ye bahut important point hai.
 * Yahan hum normal value return nahi kar rahe.
 * Hum ek Promise return kar rahe hain.
 */

/**
 * JavaScript Kya Karta Hai?
 * Chained Promise returned Promise ka result adopt karta hai.
 * Jab returned Promise fulfill hota hai: 15
 * Tab next .then() ka success callback execute hota hai.
 * JavaScript ka main thread block nahi hota.
 */

/**
 * Step 3 — Second .then()
 * .then((num) => {
 *     console.log(num);
 * })
 * Ab: num = 15
 * Output: 15
 *
 * Final Output:
 * 10
 * 15
 */

/**
 * Bahut Important Rule
 * Promise Chaining me:
 * Agar tum return karte ho:
 * return 100;
 * Next .then() ko milega: 100
 * Agar return karte ho:
 * return Promise.resolve(100);
 * Chained Promise returned Promise ka result adopt karega.
 * Fir next .then() ko milega:  100
 * Is process ko Promise Flattening
 * (Promise Unwrapping) bhi kehte hain.
 * Interview me kabhi kabhi is term ka use hota hai.
 */

/**
 * Visual
 * .then()
 *     ↓
 * return Promise.resolve(15)
 *     ↓
 * Promise resolve
 *     ↓
 * Next .then()
 *     ↓
 * 15
 */

// Example 2 — Returning Values and Promises
// Uncomment and run separately.

/*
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
 *
 * Step 3 — Second .then()
 * num = 10
 * Output: 10
 * Return: Promise.resolve(20)
 * Chained Promise is Promise ka result adopt karega.
 * Fulfilled value: 20
 *
 * Step 4 — Third .then()
 * num = 20
 * Output: 20
 *
 * Final Output:
 * 5
 * 10
 * 20
 */

/**
 * Important Rule
 * When a .then() callback returns another Promise, the new Promise adopts its eventual state and result.
 * If the returned Promise fulfills, the next .then() receives its fulfilled value.
 * If the returned Promise rejects, the rejection propagates through the chain.
 */