/**
 * Response Object
 * When the fetch Promise fulfills, it provides a Response object.
 * This object contains information about the server's HTTP response.
 */

const API_URL =
    "https://jsonplaceholder.typicode.com/users";

/**
 * Example 1: Response Properties
 */
async function inspectResponse() {
    const response = await fetch(API_URL);

    console.log(response.status);
    console.log(response.ok);
    console.log(response.statusText);
    console.log(response.url);
    console.log(response.headers);
}
/**
 * Common Response Properties:
 * response.status
 * HTTP status code.
 * response.ok
 * true for HTTP status codes 200-299.
 * response.statusText
 * HTTP status message, if available.
 * response.url
 * URL of the response.
 * response.headers
 * HTTP response headers.
 */

/**
 * Example 2: Successful HTTP Response
 */
async function successfulRequest() {
    const response = await fetch(API_URL);

    console.log(response.status); // Expected: 200
    console.log(response.ok);     // Expected: true
}

/**
 * Example 3: HTTP 404 Response
 * Important Interview Question
 */
async function notFoundRequest() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/9999"
    );

    console.log(response.status); // Expected: 404
    console.log(response.ok);     // Expected: false
}
/**
 * Question: Does fetch reject when the server returns HTTP 404?
 * No.
 * An HTTP error response normally fulfills the fetch Promise with a Response object.
 * response.ok will be false.
 */

/**
 * Example 4: Manually Checking HTTP Errors
 */
async function checkHttpError() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/9999"
    );

    if (!response.ok) {
        throw new Error(
            `HTTP Error: ${response.status}`
        );
    }

    console.log(response);
}
/**
 * We manually throw an error when response.ok is false.
 * This allows our application to handle HTTP errors explicitly.
 */

/**
 * Example 5: Handling Fetch Rejection
 */
async function handleFetchRejection() {
    try {
        const response = await fetch(
            "https://example.invalid"
        );

        console.log(response);
    } catch (error) {
        console.log("Fetch failed:", error.message);
    }
}
/**
 * fetch() can reject because of:
 * - Network failures
 * - Invalid request URLs or options
 * - Aborted requests
 * - Browser CORS failures
 * HTTP error status codes alone do not cause fetch() to reject.
 */

/**
 * Execute Examples
 */
async function main() {
    await inspectResponse();

    await successfulRequest();

    await notFoundRequest();

    try {
        await checkHttpError();
    } catch (error) {
        console.error(error.message);
    }

    await handleFetchRejection();
}

main().catch(error => {
    console.error("Unexpected error:", error.message);
});

/**
 * Golden Rule
 * HTTP 404 or 500 does not automatically reject the fetch Promise.
 * Always check response.ok when you expect a successful HTTP response.
 */