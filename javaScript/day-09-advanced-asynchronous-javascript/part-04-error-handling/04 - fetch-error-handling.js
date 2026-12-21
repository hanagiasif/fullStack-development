/**
 * Error Handling with Fetch API
 * This is one of the most common patterns used in React and React Native applications.
 * We use:
 * - async/await
 * - try
 * - catch
 * - throw
 * - finally
 */

const BASE_URL =
    "https://jsonplaceholder.typicode.com";

/**
 * Example 1: Basic API Error Handling
 */
async function getUsers() {
    try {
        const response = await fetch(
            `${BASE_URL}/users`
        );

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error.message);
    }
}
/**
 * Question: Agar network error aata hai, kya catch execute hoga?
 * Yes.
 * Because fetch() can reject on network and request failures.
 */

/**
 * Example 2: HTTP 404 Response
 */
async function checkHttpResponse() {
    try {
        const response = await fetch(
            `${BASE_URL}/invalid`
        );

        console.log(response.status);

        // Expected: 404

        console.log(response.ok);

        // Expected: false

    } catch (error) {
        console.log("Catch:", error.message);
    }
}
/**
 * Important Interview Point:
 * HTTP 404 or 500 alone does not cause fetch() to reject automatically.
 * The Promise normally fulfills with a Response object.
 * Therefore, we must manually check response.ok when expecting success.
 */

/**
 * Example 3: Correct Error Handling
 */
async function fetchUsers() {
    try {
        const response = await fetch(
            `${BASE_URL}/users`
        );

        if (!response.ok) {
            throw new Error("Request Failed");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error.message);

    } finally {
        console.log("Request Completed");
    }
}

/**
 * Example 4: Handling HTTP 404
 */
async function getInvalidResource() {
    try {
        const response = await fetch(
            `${BASE_URL}/invalid`
        );

        if (!response.ok) {
            throw new Error("Not Found");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error.message);

    } finally {
        console.log("Finished");
    }
}
/**
 * Expected Output for HTTP 404:
 * Not Found
 * Finished
 * Dry Run:
 * fetch() fulfills with a Response object.
 * response.status = 404
 * response.ok = false
 * !response.ok = true
 * throw new Error("Not Found")
 * catch executes.
 * finally executes.
 */

/**
 * Example 5: Reusable API Function
 */
async function fetchData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `HTTP Error: ${response.status}`
        );
    }

    return response.json();
}

/**
 * Example 6: Using the Reusable Function
 */
async function loadUsers() {
    try {
        const users = await fetchData(
            `${BASE_URL}/users`
        );

        console.log(users);

    } catch (error) {
        console.error(error.message);

    } finally {
        console.log("Loading Completed");
    }
}

/**
 * Example 7: Different Types of API Errors
 * Network Error:
 * fetch() may reject.
 * HTTP Error:
 * fetch() normally fulfills.
 * response.ok is false.
 * We manually throw an Error.
 * JSON Parsing Error:
 * response.json() rejects if the response body is invalid JSON.
 * All these errors can be handled using try...catch with await.
 */

/**
 * Execute Examples
 */
async function main() {
    await getUsers();

    await checkHttpResponse();

    await fetchUsers();

    await getInvalidResource();

    await loadUsers();
}

main().catch(error => {
    console.error("Unexpected Error:", error.message);
});


/**
 * Golden Rule
 * try {
 *     const response = await fetch(url);
 *
 *     if (!response.ok) {
 *         throw new Error("API Failed");
 *     }
 *
 *     const data = await response.json();
 *
 * } catch (error) {
 *     // Handle Error
 *
 * } finally {
 *     // Cleanup
 * }
 */