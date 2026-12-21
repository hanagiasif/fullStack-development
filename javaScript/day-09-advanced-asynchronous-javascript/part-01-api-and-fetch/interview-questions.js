/**
 * Day 9 - Part 1
 *
 * APIs, HTTP Methods and Fetch API
 *
 * Interview Questions
 */


/**
 * Question 1:
 *
 * What is the full form of API?
 *
 * Answer:
 *
 * Application Programming Interface.
 */


/**
 * Question 2:
 *
 * What does fetch() return?
 *
 * Answer:
 *
 * A Promise.
 *
 * When it fulfills, it provides
 * a Response object.
 */


/**
 * Question 3:
 *
 * Does fetch() directly return JSON data?
 *
 * Answer:
 *
 * No.
 *
 * It provides a Response object first.
 *
 * To parse a JSON response body,
 * use response.json().
 */


/**
 * Question 4:
 *
 * What will be the output?
 */

async function question4() {
    const result = fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    console.log(result);

    // Promise { <pending> }

    await result;
}


/**
 * Question 5:
 *
 * What will be the output?
 */

async function question5() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    console.log(response.status); // Expected: 200
    console.log(response.ok);     // Expected: true
}


/**
 * Question 6:
 *
 * When does response.ok return true?
 *
 * Answer:
 *
 * When the HTTP status code is
 * between 200 and 299, inclusive.
 */


/**
 * Question 7:
 *
 * Does fetch() reject on HTTP 404?
 *
 * Answer:
 *
 * No.
 *
 * The fetch Promise normally fulfills
 * with a Response object.
 *
 * response.status = 404
 *
 * response.ok = false
 */


/**
 * Question 8:
 *
 * Does fetch() reject on HTTP 500?
 *
 * Answer:
 *
 * No.
 *
 * HTTP 500 is an HTTP error response.
 *
 * The fetch Promise normally fulfills,
 * but response.ok is false.
 */


/**
 * Question 9:
 *
 * When does fetch() reject?
 *
 * Answer:
 *
 * fetch() can reject when there is
 * a network failure, invalid request,
 * request abortion or similar failure.
 */


/**
 * Question 10:
 *
 * How do you handle HTTP errors
 * while using fetch()?
 */

async function question10() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error(
            `HTTP Error: ${response.status}`
        );
    }

    return response;
}


/**
 * Question 11:
 *
 * Which HTTP method is used to retrieve data?
 *
 * Answer:
 *
 * GET.
 */


/**
 * Question 12:
 *
 * What is the difference between GET and POST?
 *
 * GET retrieves data from the server.
 *
 * POST submits data to the server and
 * is commonly used to create resources.
 */


/**
 * Question 13:
 *
 * What is the difference between PUT and PATCH?
 *
 * PUT replaces the representation
 * of a resource.
 *
 * PATCH applies partial modifications.
 */


/**
 * Question 14:
 *
 * What is the difference between
 * response.status and response.ok?
 *
 * response.status returns the HTTP
 * status code.
 *
 * response.ok returns a Boolean indicating
 * whether the status is between 200 and 299.
 */


/**
 * Question 15:
 *
 * Is fetch() synchronous or asynchronous?
 *
 * Answer:
 *
 * fetch() initiates an asynchronous request
 * and returns a Promise without waiting
 * for the entire response body to arrive.
 */


/**
 * Run Executable Examples
 */

async function main() {
    await question4();

    await question5();

    await question10();
}

main().catch(error => {
    console.error(error.message);
});

/**
 * 30-Second Interview Answer
 * What is Fetch API?
 * Fetch API provides a Promise-based interface for making HTTP requests.
 * A fulfilled fetch Promise provides a Response object.
 * We can inspect its status, headers and success state before reading the response body using methods such as response.json().
 * HTTP errors like 404 and 500 do not automatically reject the Promise.
 *
 * Therefore, response.ok should be checked explicitly.
 */

/**
 * Golden Rule
 * fetch()
 * Promise
 * Response Object
 * response.json()
 * Promise
 * Parsed JSON Data
 */