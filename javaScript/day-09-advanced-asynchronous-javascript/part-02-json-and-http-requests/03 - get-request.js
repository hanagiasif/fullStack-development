/**
 * GET Request
 * GET is used to retrieve data from a server.
 * By default, fetch() uses the GET method.
 */

/**
 * Example 1: Default GET Request
 */
async function getUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);
}

/**
 * Example 2: Explicit GET Request
 */
async function getUsersExplicitly() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
            method: "GET"
        }
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);
}
/**
 * Both examples perform a GET request.
 * fetch(url)
 * is equivalent to: fetch(url, { method: "GET" })
 */

/**
 * Example 3: Fetching a Single User
 */
async function getSingleUser() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const user = await response.json();

    console.log(user.name);

    // Expected: Leanne Graham
}

/**
 * Example 4: GET Request with Query Parameters
 */
async function getUserPosts() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?userId=1"
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const posts = await response.json();

    console.log(posts);
}
/**
 * Example 5: Extracting Required Fields
 *
async function getUserNames() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const users = await response.json();

    const names = users.map(user => user.name);

    console.log(names);

/**
 * Here we combine:
 * - fetch()
 * - async/await
 * - response.json()
 * - map()
 * These patterns are commonly used
 * in real-world React applications.
 */

/**
 * Execute Examples
 */
async function main() {
    await getUsers();
    await getUsersExplicitly();
    await getSingleUser();
    await getUserPosts();
    await getUserNames();
}

main().catch(error => {
    console.error("Error:", error.message);
});

/**
 * Important Interview Points
 * - GET retrieves data from the server.
 * - GET is the default fetch method.
 * - Query parameters can be included in the URL.
 * - Fetch API does not allow a body
 *   with GET or HEAD requests.
 */

/**
 * Golden Rule
 * GET Request
 * fetch()
 * Response Object
 * response.json()
 * Parsed Data
 */