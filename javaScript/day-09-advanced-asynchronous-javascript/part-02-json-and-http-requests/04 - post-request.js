/**
 * POST Request
 * POST is commonly used to submit data or create a new resource on the server.
 * When the server expects JSON, we use JSON.stringify() to serialize the JavaScript object.
 */

/**
 * Example 1: Basic POST Request
 */
async function createUser() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: "Asif",
                age: 30
            })
        }
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    console.log(response.status);
}
/**
 * Expected Output:
 * {
 *     name: "Asif",
 *     age: 30,
 *     id: 11
 * }
 * Expected Status Code: 201
 * JSONPlaceholder simulates resource creation.
 * It does not permanently save the new user.
 */

/**
 * Step-by-Step Explanation
 * method: "POST"
 * Specifies that this is a POST request.
 * headers: {
 *     "Content-Type": "application/json"
 * }
 * Informs the server that the request body contains JSON data.
 * body: JSON.stringify(...)
 * Converts the JavaScript object into a JSON string.
 */

/**
 * Example 2: JSON.stringify()
 */
{
    const user = {
        name: "Asif"
    };

    console.log(JSON.stringify(user));

    // {"name":"Asif"}
}
/**
 * Question: Body mein object directly kyun nahi bheja?
 * Incorrect for a JSON request:
 * body: {
 *     name: "Asif"
 * }
 * The server expects JSON text.
 * Correct:
 * body: JSON.stringify({
 *     name: "Asif"
 * })
 */

/**
 * Example 3: POST Request with Dynamic Data
 */
async function createPost(title, description) {
    const postData = {
        title: title,
        body: description,
        userId: 1
    };

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(postData)
        }
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    return data;
}

/**
 * Execute Examples
 */
async function main() {
    await createUser();

    const post = await createPost(
        "Learning JavaScript",
        "Day 9 Advanced Asynchronous JavaScript"
    );

    console.log(post);
}

main().catch(error => {
    console.error("Error:", error.message);
});

/**
 * Memory Trick
 * Sending Data:
 * JavaScript Object
 * JSON.stringify()
 * JSON String
 * Server
 * Receiving Data:
 * Server JSON
 * response.json()
 * JavaScript Value
 */

/**
 * Golden Rule
 * POST is commonly used to submit data.
 * JSON.stringify() serializes the request data.
 * response.json() reads and parses the JSON response body.
 */