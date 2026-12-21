/**
 * Promise.all()
 * Definition:
 * Promise.all() takes multiple promises and returns a new Promise.
 * It fulfills when all input promises fulfill.
 * If any one promise rejects, Promise.all() rejects.
 * Syntax:
 * Promise.all([
 *     promise1,
 *     promise2,
 *     promise3
 * ]);
 */

/**
 * Example 1: All Promises Fulfilled
 */
{
    const p1 = Promise.resolve("A");
    const p2 = Promise.resolve("B");
    const p3 = Promise.resolve("C");

    Promise.all([p1, p2, p3])
        .then(result => {
            console.log(result);
        });

    // ["A", "B", "C"]
}
/**
 * Dry Run:
 * p1 => "A"
 * p2 => "B"
 * p3 => "C"
 * All promises fulfilled.
 * Final Result:
 * ["A", "B", "C"]
 */

/**
 * Example 2: One Promise Rejected
 */
{
    const p1 = Promise.resolve("A");
    const p2 = Promise.reject("Error");
    const p3 = Promise.resolve("C");

    Promise.all([p1, p2, p3])
        .then(console.log)
        .catch(console.log);

    // Error
}
/**
 * Kyun?
 * Ek promise reject hua.
 * Promise.all() reject ho gaya.
 * Humein successful values ka combined result nahi milega.
 * Important:
 * Other promises are not automatically cancelled when Promise.all() rejects.
 */

/**
 * Example 3: Different Completion Times
 */
{
    const p1 = new Promise(resolve => {
        setTimeout(() => resolve("A"), 3000);
    });

    const p2 = new Promise(resolve => {
        setTimeout(() => resolve("B"), 1000);
    });

    const p3 = new Promise(resolve => {
        setTimeout(() => resolve("C"), 2000);
    });

    Promise.all([p1, p2, p3])
        .then(console.log);

    // ["A", "B", "C"]
}
/**
 * Completion Order:
 * p2 => B (1 second)
 * p3 => C (2 seconds)
 * p1 => A (3 seconds)
 * Final Result:
 * ["A", "B", "C"]
 * Important Interview Point:
 * Promise.all() preserves input order, not completion order.
 */

/**
 * Example 4: Using async/await
 */
async function getResults() {
    const p1 = Promise.resolve(10);
    const p2 = Promise.resolve(20);
    const p3 = Promise.resolve(30);

    const result = await Promise.all([
        p1,
        p2,
        p3
    ]);

    console.log(result); // [10, 20, 30]
}

getResults();
/**
 * Example 5: Real-World API Calls
 * Suppose a React application's home page requires users, posts and comments.
 */

async function fetchData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    return response.json();
}

async function loadHomePage() {
    try {
        const BASE_URL =
            "https://jsonplaceholder.typicode.com";

        const [users, posts, comments] = await Promise.all([
            fetchData(`${BASE_URL}/users`),
            fetchData(`${BASE_URL}/posts`),
            fetchData(`${BASE_URL}/comments`)
        ]);

        console.log("Users:", users);
        console.log("Posts:", posts);
        console.log("Comments:", comments);

    } catch (error) {
        console.error(error.message);
    }
}
// Uncomment to execute the API example:
// loadHomePage();

/**
 * Example 6: Empty Array
 */
{
    Promise.all([])
        .then(console.log);

    // []
}
/**
 * When Should We Use Promise.all()?
 * When all asynchronous operations must complete successfully.
 * Example:
 * - User details
 * - Account details
 * - Transactions
 * If all three results are required,
 * Promise.all() is a suitable choice.
 */

/**
 * Important:
 * Promise.all() does not start the asynchronous operations itself.
 * The operations normally start when their respective functions are called.
 * Promise.all() combines and observes their promises.
 */

/**
 * Golden Rule
 * All promises fulfill => Array of values.
 * Any promise rejects => Combined Promise rejects.
 * Results follow input order.
 * Memory Trick: Sab pass hone chahiye.
 */