/**
 * Day 9 - Part 2
 *
 * JSON, response.json(), GET and POST Requests
 *
 * Interview Questions
 */


/**
 * Question 1:
 *
 * What is the full form of JSON?
 *
 * Answer:
 *
 * JavaScript Object Notation.
 */


/**
 * Question 2:
 *
 * What does response.json() return?
 *
 * Answer:
 *
 * A Promise.
 *
 * The Promise fulfills with the parsed
 * JavaScript value when parsing succeeds.
 */


/**
 * Question 3:
 *
 * What does JSON.stringify() do?
 */

{
    const user = {
        name: "Asif"
    };

    console.log(JSON.stringify(user));

    // {"name":"Asif"}
}

/**
 * JSON.stringify() converts a serializable
 * JavaScript value into JSON text.
 */


/**
 * Question 4:
 *
 * What does JSON.parse() do?
 */

{
    const user = '{"name":"Asif"}';

    const result = JSON.parse(user);

    console.log(result);

    // { name: "Asif" }
}

/**
 * JSON.parse() converts valid JSON text
 * into a JavaScript value.
 */


/**
 * Question 5:
 *
 * Does a GET request have a body?
 *
 * Answer:
 *
 * Fetch API does not permit a request body
 * with GET or HEAD requests.
 */


/**
 * Question 6:
 *
 * Does a POST request have a body?
 *
 * Answer:
 *
 * A POST request can contain a body
 * to submit data to the server.
 *
 * A body is not mandatory for every POST request.
 */


/**
 * Question 7:
 *
 * Fill in the blank.
 */

// const response = await fetch(url);

// const data = await ____________;

/**
 * Answer:
 *
 * response.json()
 */


/**
 * Question 8:
 *
 * True or False?
 *
 * response.json() directly returns an object.
 *
 * Answer:
 *
 * False.
 *
 * It returns a Promise, which fulfills
 * with the parsed JavaScript value.
 */


/**
 * Question 9:
 *
 * Predict the output.
 */

async function miniChallenge() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    console.log(response.ok);

    const data = await response.json();

    console.log(Array.isArray(data));
}

/**
 * Expected Output:
 *
 * true
 * true
 *
 *
 * First console.log():
 *
 * HTTP status = 200 on a successful request.
 *
 * response.ok = true
 *
 *
 * Second console.log():
 *
 * Array.isArray(data) checks whether
 * data is an array.
 *
 * It returns true or false,
 * not the array itself.
 */


/**
 * Question 10:
 *
 * What is the difference between
 * response and data?
 *
 * Answer:
 *
 * response:
 *
 * The Response object returned by
 * the fulfilled fetch Promise.
 *
 * Contains status, headers, body, etc.
 *
 *
 * data:
 *
 * The parsed JavaScript value obtained
 * after awaiting response.json().
 */


/**
 * Question 11:
 *
 * Does response contain a Promise?
 *
 * const response = await fetch(url);
 *
 * Answer:
 *
 * No.
 *
 * fetch() returns a Promise.
 *
 * await obtains its fulfilled value,
 * which is a Response object.
 */


/**
 * Question 12:
 *
 * How many Promises are involved here?
 *
 * const response = await fetch(url);
 *
 * const data = await response.json();
 *
 * Answer:
 *
 * Two main Promises:
 *
 * 1. Promise returned by fetch().
 *
 * 2. Promise returned by response.json().
 */


/**
 * Question 13:
 *
 * Why do we use JSON.stringify()
 * in a POST request?
 *
 * Answer:
 *
 * When the server expects JSON data,
 * JSON.stringify() serializes the
 * JavaScript object into JSON text
 * for transmission in the request body.
 */


/**
 * Question 14:
 *
 * Can we call response.json() twice?
 */

async function readBodyTwice() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();

    console.log(Array.isArray(data));

    // await response.json();

    // TypeError: Response body has already been consumed.
}

/**
 * A response body normally cannot
 * be consumed twice.
 *
 * If needed, clone the Response
 * before consuming its body.
 */

/**
 * Question 15:
 *
 * What happens if the response body
 * contains invalid JSON?
 *
 * Answer:
 *
 * response.json() returns a rejected Promise,
 * normally with a SyntaxError.
 */

/**
 * Execute Examples
 */
async function main() {
    await miniChallenge();

    await readBodyTwice();
}

main().catch(error => {
    console.error("Error:", error.message);
});


/**
 * 30-Second Interview Answer
 * What is the difference between fetch() and response.json()?
 * fetch() makes an HTTP request and returns a Promise that fulfills with a Response object.
 * response.json() reads the response body and returns another Promise that fulfills with the parsed JavaScript data.
 */

/**
 * Golden Rule
 * fetch() => Promise
 * await fetch() => Response Object
 * response.json() => Promise
 * await response.json() => Parsed Data
 * JSON.stringify() => JavaScript to JSON
 * JSON.parse() => JSON to JavaScript
 */