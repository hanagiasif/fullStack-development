/**
 * await Kya Hai?
 * Definition:
 * await pauses the execution of an async function until the Promise settles.
 *
 * Simple Hindi:
 * await Promise ka result aane tak sirf us async function ko pause karta hai.
 * Ye poore JavaScript program ko pause nahi karta.
 * 
 * Ye bahut important interview point hai.
 */

// Example 1 — With await
{
    function getData() {
        return Promise.resolve("React");
    }

    async function fetchData() {

        const result = await getData();

        console.log(result);
    }

    fetchData();

    /**
     * Output: React
     */
}

/**
 * Step by Step
 * Step 1
 * fetchData();
 * Async function start.
 *
 * Step 2
 * await getData();
 * getData() returns: Promise.resolve("React")
 *
 * Step 3
 * await async function ko pause karta hai.
 * Promise fulfilled value:
 * React
 *
 * Step 4
 * Async function resumes through a microtask.
 * result = "React"
 * Output: React
 */

// Example 2 — Without await
// Uncomment and run separately.
/*
function getData() {
    return Promise.resolve("React");
}

async function fetchData() {

    const result = getData();

    console.log(result);
}

fetchData();
*/
/**
 * Output: Promise {<fulfilled>: "React"}
 * Kyuki Promise ko await nahi kiya.
 */

/**
 * Real Life Example
 * Restaurant.
 * Without await:
 * Order Number Mil gaya. Lekin food nahi.
 *
 * With await:
 * Wait
 *  ↓
 * Food Ready
 *    ↓
 * Serve
 */

/**
 * await Sirf Kahan Use Kar Sakte Hain?
 * Question: Kya ye sahi hai?
 * const data = await Promise.resolve(10);
 * In a normal non-module script, outside an async  function, this produces a SyntaxError.
 * await can be used:
 * 1. Inside an async function.
 * 2. At the top level of an ES Module.
 */

// Example 3 — Correct await Usage
// Uncomment and run separately.
/*
async function test() {

    const data = await Promise.resolve(10);

    console.log(data);
}
test();
*/
/**
 * Output: 10
 */

// Example 4 — async + await
// Uncomment and run separately.
/*
async function test() {

    const data = await Promise.resolve(50);

    console.log(data);
}

test();
*/
/**
 * Output: 50
 */

/**
 * Important Interview Point
 * await JavaScript ko block nahi karta.
 * Ye sirf current async function ko pause karta hai.
 * Baaki synchronous code normal execute hota rehta hai.
 */

/**
 * Rule
 * Promise.resolve() Promise object return karta hai.
 * await fulfilled Promise ko unwrap karke actual value deta hai.
 * If the awaited Promise rejects, await throws the rejection reason.
 */