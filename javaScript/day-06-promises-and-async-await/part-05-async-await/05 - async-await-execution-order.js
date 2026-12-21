/**
 * async / await Execution Order
 * Goal:
 * Samajhna ki await ke baad ka code kab aur kaise execute hota hai.
 */

// Example 1 — Execution Order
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
 * Step by Step
 * Step 1
 * console.log("Start");
 * Output: Start
 *
 * Step 2
 * demo();
 * Async function start hota hai.
 * console.log("A");
 * Output: A
 *
 * Step 3
 * const data = await Promise.resolve("B");
 * Yahan kya hota hai?
 * - Promise already fulfilled hai.
 * - Lekin await ke baad ka code immediately
 *   continue nahi hota.
 * - await function ko pause kar deta hai.
 * - Baaki code Microtask Queue ke through
 *   continue hoga.
 * Is point par async function pause ho gaya.
 *
 * Step 4
 * JavaScript main script par wapas aata hai.
 * console.log("End");
 * Output: End
 *
 * Step 5
 * Ab main script khatam ho gayi.
 * Event Loop Microtask Queue ko process karta hai.
 * Async function resumes.
 * console.log(data);
 * Output: B
 * Phir next line: console.log("C");
 * Output: C
 *
 * Final Output:
 * Start
 * A
 * End
 * B
 * C
 */


/**
 * Important Point
 * await ke baad poora remaining function pause ho jata hai.
 * Ye sirf console.log("B") ko nahi rokta.
 * Ye dono lines ko rokta hai:
 * console.log(data);
 * console.log("C");
 * Dono End ke baad execute hongi.
 */

// Example 2 — Important Interview Question
// Uncomment and run separately.
/*
async function test() {
    console.log(1);

    await Promise.resolve();

    console.log(2);
}

test();

console.log(3);
*/
/**
 * Output:
 * 1
 * 3
 * 2
 */

/**
 * Rule Yaad Rakho
 * await hamesha function ko suspend karta hai, chahe awaited Promise already fulfilled hi kyu na ho.
 * await remaining code ko immediately continue nahi karta.
 * Function continuation executes asynchronously through the Microtask Queue.
 */

// Example 3 — Awaiting a Normal Value
// Uncomment and run separately.
/*
console.log("1");

async function test() {
    console.log("2");

    await 100;

    console.log("3");
}

test();

console.log("4");
*/
/**
 * Dhyan do: Yahan Promise bhi nahi likha hai.
 * Sirf: await 100;
 *
 * Final Output:
 * 1
 * 2
 * 4
 * 3
 * WHY?
 * await can also be used with normal values.
 * Normal value ko fulfilled Promise ki tarah handle karke function suspend hota hai.
 * Remaining code asynchronously resume hota hai.
 */

// Example 4 — Async Function Without await
// Uncomment and run separately.
/*
async function demo() {

    console.log("1");

    const data = Promise.resolve("2");

    console.log(data);
}

demo();

console.log("3");
*/
/**
 * Step by Step
 * Step 1
 * demo() call hota hai.
 *
 * Step 2
 * console.log("1");
 * Output: 1
 *
 * Step 3
 * const data = Promise.resolve("2");
 * Yahan data ki value kya hai?
 * "2" nahi.
 * data ek Promise object hai.
 *
 * Step 4
 * console.log(data);
 * Output approximately: Promise {<fulfilled>: "2"}
 * Kyuki humne await nahi lagaya.
 *
 * Step 5
 * Async function finish ho gayi.
 * Ab: console.log("3");
 * Output: 3
 *
 * Final Output: 1
 * Promise {<fulfilled>: "2"}
 * 3
 */

/**
 * Difference Samjho
 * With await:
 * const data = await Promise.resolve("2");
 * data = "2"
 *
 * Without await:
 * const data = Promise.resolve("2");
 * data = Promise {<fulfilled>: "2"}
 */