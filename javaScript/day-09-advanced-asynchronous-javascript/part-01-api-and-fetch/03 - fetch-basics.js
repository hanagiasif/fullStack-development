/**
 * Fetch API
 * Definition:
 * fetch() is a built-in Web API used to make HTTP requests.
 * It is available in modern browsers and supported Node.js environments.
 * Important:
 * fetch() returns a Promise.
 * It does not directly return JSON data.
 */
const API_URL =
    "https://jsonplaceholder.typicode.com/users";

/**
 * Example 1: Basic Fetch Request
 */
function basicFetch() {
    const result = fetch(API_URL);

    console.log(result);

    // Promise { <pending> }

    return result;
}

/**
 * Example 2: Fetch with then()
 */
function fetchWithThen() {
    return fetch(API_URL)
        .then(response => {
            console.log(response);
        });
}
/**
 * Expected response for a successful request:
 * Response {
 *     status: 200,
 *     ok: true,
 *     ...
 * }
 * Dhyan do: Actual JSON data nahi aaya.
 * Sirf Response object aaya.
 */

/**
 * Example 3: Fetch with async/await
 */
async function fetchWithAsyncAwait() {
    const response = await fetch(API_URL);

    console.log(response);

    return response;
}
/**
 * Dry Run:
 * Step 1:
 * fetch(API_URL)
 * Returns a Promise.
 *
 * Step 2:
 * await pauses the async function until the Promise settles.
 *
 * Step 3:
 * When the Promise fulfills, it provides a Response object.
 */

/**
 * Example 4: HTTP Status Code
 */
async function checkStatusCode() {
    const response = await fetch(API_URL);

    console.log(response.status);

    // Expected: 200
}

/**
 * Example 5: Checking Response Success
 */
async function checkSuccess() {
    const response = await fetch(API_URL);

    console.log(response.ok);

    // Expected: true
}
/**
 * response.ok returns true when the HTTP status is between 200 and 299.
 * Otherwise, it returns false.
 */

/**
 * Example 6: Reading Actual JSON Data
 * response.json() will be covered in detail in Day 9 - Part 2.
 */

async function getUsers() {
    const response = await fetch(API_URL);

    const data = await response.json();

    console.log(data);
}

/**
 * Execute Examples
 */
async function main() {
    await basicFetch();

    await fetchWithThen();

    await fetchWithAsyncAwait();

    await checkStatusCode();

    await checkSuccess();

    await getUsers();
}
main().catch(error => {
    console.error("Request failed:", error.message);
});

/**
 * Golden Rule
 * fetch() returns a Promise.
 * A fulfilled fetch Promise provides a Response object.
 * response.json() returns another Promise.
 * That Promise fulfills with the parsed JSON data if parsing succeeds.
 */