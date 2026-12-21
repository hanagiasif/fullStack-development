/**
 * response.json()
 * Definition:
 * response.json() reads the response body and parses its JSON content into a JavaScript value.
 * Important:
 * response.json() also returns a Promise.
 * This is a very common interview question.
 */

const API_URL =
    "https://jsonplaceholder.typicode.com/users";

/**
 * Example 1: Fetch Response
 */
async function getResponse() {
    const response = await fetch(API_URL);

    console.log(response);

    // Response {
    //     status: 200,
    //     ok: true,
    //     ...
    // }
}
/**
 * Question: User data kahan hai?
 * response is a Response object, not the parsed user data.
 */

/**
 * Example 2: Using then()
 */
function getUsersWithThen() {
    return fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            return response.json();
        })
        .then(data => {
            console.log(data);
        });
}
/**
 * Dry Run:
 * Step 1:
 * fetch(API_URL)
 * Returns a Promise.
 *
 * Step 2:
 * Promise fulfills.
 * Response object is received.
 *
 * Step 3:
 * response.json()
 * Reads and parses the response body.
 * Returns another Promise.
 *
 * Step 4:
 * Second .then()
 * Receives parsed JavaScript data.
 */

/**
 * Example 3: Async/Await Version
 */
async function getUsers() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);
}
/**
 * Expected Output:
 * [
 *     {
 *         id: 1,
 *         name: "Leanne Graham",
 *         ...
 *     },
 *     {
 *         id: 2,
 *         name: "Ervin Howell",
 *         ...
 *     }
 * ]
 * Ab actual data mil gaya.
 */

/**
 * Example 4: Common Mistake
 */
async function incorrectPropertyAccess() {
    const response = await fetch(API_URL);

    console.log(response.name); // undefined
}
/**
 * Kyun?
 * response Actual user data nahi hai.
 * Ye Response object hai.
 */

/**
 * Example 5: Correct Approach
 */
async function correctPropertyAccess() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data[0].name);

    // Expected: Leanne Graham
}

/**
 * Example 6: Without await on response.json()
 */
async function withoutAwait() {
    const response = await fetch(API_URL);

    const data = response.json();

    console.log(data);

    // Promise { <pending> }

    const parsedData = await data;

    console.log(Array.isArray(parsedData));

    // Expected: true
}
/**
 * response.json() returns a Promise.
 * Without await or .then(), data refers to the Promise, not its fulfilled value.
 */

/**
 * Example 7: Response vs Data
 */
async function responseVsData() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(response.ok);       // Expected: true
    console.log(Array.isArray(data)); // Expected: true

    console.log(response instanceof Response); // true
}
/**
 * response:
 * Contains HTTP response information:
 * - status
 * - ok
 * - headers
 * - body
 * data: 
 * Contains the parsed JavaScript value.
 * For this API, it is an array of objects.
 */

/**
 * Execute Examples
 */
async function main() {
    await getResponse();
    await getUsersWithThen();
    await getUsers();
    await incorrectPropertyAccess();
    await correctPropertyAccess();
    await withoutAwait();
    await responseVsData();
}

main().catch(error => {
    console.error("Error:", error.message);
});

/**
 * Golden Rule
 * fetch()
 * Promise
 * await
 * Response Object
 * response.json()
 * Promise
 * await
 * Parsed JavaScript Data
 */