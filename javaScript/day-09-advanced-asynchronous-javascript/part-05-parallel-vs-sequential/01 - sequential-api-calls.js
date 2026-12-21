/**
 * Sequential API Calls
 * Definition:
 * Sequential execution means executing asynchronous operations one after another.
 * Ek API complete hogi.
 * Fir doosri.
 * Fir teesri.
 * The next operation starts after the previous awaited operation completes.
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

async function sequentialRequests() {
    console.time("Sequential");

    const users = await fetchData("Users", 2000);

    const posts = await fetchData("Posts", 2000);

    const comments = await fetchData("Comments", 2000);

    console.log(users);
    console.log(posts);
    console.log(comments);

    console.timeEnd("Sequential");
}

sequentialRequests()
/**
 * Expected Output:
 * Users API Completed
 * Posts API Completed
 * Comments API Completed
 * Users Data
 * Posts Data
 * Comments Data
 * Sequential: approximately 6 seconds
 */

/**
 * Dry Run:
 * Step 1:
 * await fetchData("Users", 2000)
 * Wait for 2 seconds.
 *
 * Step 2:
 * await fetchData("Posts", 2000)
 * Wait for another 2 seconds.
 *
 * Step 3:
 * await fetchData("Comments", 2000)
 * Wait for another 2 seconds.
 * Total Time:
 * 2 + 2 + 2 = 6 seconds
 */

/**
 * Example 2: Real API Calls
 */
async function fetchSequentially() {
    const BASE_URL =
        "https://jsonplaceholder.typicode.com";

    try {
        console.time("Sequential API Requests");

        const usersResponse = await fetch(
            `${BASE_URL}/users`
        );

        if (!usersResponse.ok) {
            throw new Error("Users API Failed");
        }

        const users = await usersResponse.json();


        const postsResponse = await fetch(
            `${BASE_URL}/posts`
        );

        if (!postsResponse.ok) {
            throw new Error("Posts API Failed");
        }

        const posts = await postsResponse.json();


        const commentsResponse = await fetch(
            `${BASE_URL}/comments`
        );

        if (!commentsResponse.ok) {
            throw new Error("Comments API Failed");
        }

        const comments = await commentsResponse.json();


        console.log("Users:", users.length);
        console.log("Posts:", posts.length);
        console.log("Comments:", comments.length);

    } catch (error) {
        console.error(error.message);

    } finally {
        console.timeEnd("Sequential API Requests");
    }
}
// Uncomment to execute:
// fetchSequentially();

/**
 * When Should We Use Sequential API Calls?
 * Jab second API pehli API ke data par depend karti ho.
 * Example:
 * Login API
 * User ID
 * Profile API
 * Profile API cannot start until
 * the required user ID is available.
 */

/**
 * Example 3: Dependent API Calls
 */
async function getLoginDetails() {
    // Simulated login response

    return {
        id: 1,
        name: "Asif",
        token: "sample-token"
    };
}

async function getProfile(userId) {
    return {
        id: userId,
        name: "Asif",
        city: "Bijapur"
    };
}

async function loadUserProfile() {
    const user = await getLoginDetails();

    const profile = await getProfile(user.id);

    console.log(profile);
}
// Uncomment to execute:
// loadUserProfile();

/**
 * Here, getProfile() requires user.id.
 * Therefore, sequential execution is necessary for these two operations.
 */

/**
 * Problem with Unnecessary Sequential Calls
 * Independent APIs are unnecessarily delayed when each one waits for the previous one.
 * This increases the total loading time.
 */

/**
 * Golden Rule
 * Sequential = One by One
 * Use sequential execution when operations depend on previous results or must execute in a specific order.
 */