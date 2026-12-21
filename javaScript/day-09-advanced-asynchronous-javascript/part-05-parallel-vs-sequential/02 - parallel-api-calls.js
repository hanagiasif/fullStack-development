/**
 * Parallel API Calls
 * Definition:
 * Independent asynchronous operations are initiated without waiting for each previous operation to finish.
 * Their execution overlaps.
 * Sab requests almost ek saath start hoti hain.
 */

/**
 * Example 1: Simulated API Calls
 */
function fetchData(name, delay) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`${name} API Completed`);

            resolve(`${name} Data`);
        }, delay);
    });
}

async function parallelRequests() {
    console.time("Parallel");

    const usersPromise = fetchData("Users", 2000);

    const postsPromise = fetchData("Posts", 2000);

    const commentsPromise = fetchData("Comments", 2000);

    const result = await Promise.all([
        usersPromise,
        postsPromise,
        commentsPromise
    ]);

    console.log(result);

    console.timeEnd("Parallel");
}

parallelRequests();
/**
 * Expected Output:
 * Users API Completed
 * Posts API Completed
 * Comments API Completed
 * ["Users Data", "Posts Data", "Comments Data"]
 * Parallel: approximately 2 seconds
 */

/**
 * Dry Run:
 * Step 1:
 * fetchData("Users", 2000)
 * fetchData("Posts", 2000)
 * fetchData("Comments", 2000)
 * All three operations are initiated
 * without waiting for the previous one.
 *
 * Step 2:
 * await Promise.all(...)
 * Waits for all three promises to fulfill.
 *
 * Step 3:
 * An array of fulfilled values is returned.
 * Total Time:
 * Approximately 2 seconds.
 */

/**
 * Example 2: Shorter Syntax
 */
async function parallelRequestsShort() {
    const [users, posts, comments] = await Promise.all([
        fetchData("Users", 2000),
        fetchData("Posts", 2000),
        fetchData("Comments", 2000)
    ]);

    console.log(users);
    console.log(posts);
    console.log(comments);
}
// Uncomment to execute:
// parallelRequestsShort();

/**
 * Example 3: Real API Calls
 * Important:
 * Fetch returns Response objects.
 * Actual JSON data must be read separately.
 *
async function fetchParallelResponses() {
    const BASE_URL =
        "https://jsonplaceholder.typicode.com";

    try {
        console.time("Parallel API Requests");

        const [
            usersResponse,
            postsResponse,
            commentsResponse
        ] = await Promise.all([
            fetch(`${BASE_URL}/users`),
            fetch(`${BASE_URL}/posts`),
            fetch(`${BASE_URL}/comments`)
        ]);

        const responses = [
            usersResponse,
            postsResponse,
            commentsResponse
        ];

        for (const response of responses) {
            if (!response.ok) {
                throw new Error(
                    `HTTP Error: ${response.status}`
                );
            }
        }

        const [users, posts, comments] =
            await Promise.all([
                usersResponse.json(),
                postsResponse.json(),
                commentsResponse.json()
            ]);

        console.log("Users:", users.length);
        console.log("Posts:", posts.length);
        console.log("Comments:", comments.length);

    } catch (error) {
        console.error(error.message);

    } finally {
        console.timeEnd("Parallel API Requests");
    }
}
// Uncomment to execute:
// fetchParallelResponses();

/**
 * Important Interview Point:
 * Yahan do baar Promise.all() use kiya.
 * First Promise.all():
 * Retrieves all Response objects.
 * Second Promise.all():
 * Reads and parses all JSON bodies.
 * Because response.json() also returns a Promise.
 */

/**
 * Example 4: Reusable API Function
 */
async function fetchDataFromAPI(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `HTTP Error: ${response.status}`
        );
    }

    return response.json();
}

async function loadDashboard() {
    const BASE_URL =
        "https://jsonplaceholder.typicode.com";

    try {
        const [users, posts, comments] =
            await Promise.all([
                fetchDataFromAPI(`${BASE_URL}/users`),
                fetchDataFromAPI(`${BASE_URL}/posts`),
                fetchDataFromAPI(`${BASE_URL}/comments`)
            ]);

        console.log("Users:", users);
        console.log("Posts:", posts);
        console.log("Comments:", comments);

    } catch (error) {
        console.error(error.message);
    }
}
// Uncomment to execute:
// loadDashboard();
/**
 * This pattern allows each API response body to be processed independently when its response becomes available.
 */

/**
 * Example 5: Starting Promises Before await
 * Important Interview Trap
 */
async function alreadyStartedPromises() {
    console.time("Already Started");

    const p1 = fetchData("Users", 2000);

    const p2 = fetchData("Posts", 2000);

    const p3 = fetchData("Comments", 2000);

    const users = await p1;
    const posts = await p2;
    const comments = await p3;

    console.log(users, posts, comments);

    console.timeEnd("Already Started");
}
// Uncomment to execute:
// alreadyStartedPromises();
/**
 * Expected time: approximately 2 seconds.
 * Why?
 * All three simulated operations were already started before await.
 * Multiple await statements do not automatically make operations sequential.
 * The operation's start time matters.
 * Note:
 * Prefer Promise.all() for grouping these independent promises, especially when any of them may reject.
 */

/**
 * Golden Rule
 * Parallel = All Together
 * Use concurrent execution for independent asynchronous operations when appropriate.
 * Promise.all() combines their promises.
 */