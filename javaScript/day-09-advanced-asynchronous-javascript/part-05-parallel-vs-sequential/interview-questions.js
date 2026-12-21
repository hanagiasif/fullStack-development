/**
 * Day 9 - Part 5
 *
 * Parallel vs Sequential API Calls
 *
 * Interview Questions
 */


/**
 * Question 1:
 *
 * When should we use Promise.all()?
 *
 * Answer:
 *
 * When multiple independent asynchronous
 * operations need to complete successfully
 * before we proceed.
 */


/**
 * Question 2:
 *
 * Can dependent API calls be executed
 * concurrently?
 *
 * Answer:
 *
 * Not when the second API requires
 * a result from the first API before
 * it can be started.
 */


/**
 * Question 3:
 *
 * Can response.json() be executed
 * concurrently for multiple responses?
 *
 * Answer:
 *
 * Yes.
 *
 * response.json() returns a Promise.
 *
 * We can use Promise.all() to read and
 * parse independent response bodies together.
 */


/**
 * Question 4:
 *
 * Why are concurrent API calls
 * generally faster?
 *
 * Answer:
 *
 * Because independent requests overlap
 * instead of waiting for one another.
 *
 * This can reduce the total loading time.
 */


/**
 * Question 5:
 *
 * Homework - Which is faster?
 *
 * Approach 1:
 *
 * await fetch("/a");
 * await fetch("/b");
 *
 *
 * Approach 2:
 *
 * await Promise.all([
 *     fetch("/a"),
 *     fetch("/b")
 * ]);
 *
 * Answer:
 *
 * Approach 2 is generally faster when
 * both API calls are independent.
 */


/**
 * Question 6:
 *
 * If the first API returns userId,
 * and the second API requires userId,
 * which approach should we use?
 *
 * Answer:
 *
 * Sequential execution.
 *
 * The second request must wait for
 * the required userId.
 */


/**
 * Question 7:
 *
 * True or False?
 *
 * response.json() also returns a Promise.
 *
 * Answer:
 *
 * True.
 */


/**
 * Question 8:
 *
 * What is the approximate execution time?
 */

function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function sequentialExample() {
    console.time("Sequential");

    await delay(1000);
    await delay(2000);
    await delay(3000);

    console.timeEnd("Sequential");

    // Approximately 6 seconds
}


/**
 * Question 9:
 *
 * What is the approximate execution time?
 */

async function parallelExample() {
    console.time("Parallel");

    await Promise.all([
        delay(1000),
        delay(2000),
        delay(3000)
    ]);

    console.timeEnd("Parallel");

    // Approximately 3 seconds
}


/**
 * Question 10:
 *
 * Important Interview Trap
 *
 * Predict the execution time.
 */

async function executionTrap() {
    console.time("Execution Trap");

    const p1 = delay(2000);

    const p2 = delay(2000);

    await p1;

    await p2;

    console.timeEnd("Execution Trap");

    // Approximately 2 seconds
}

/**
 * Why not 4 seconds?
 *
 * Both operations were initiated
 * before either await statement.
 *
 * Therefore, they overlap during execution.
 */


/**
 * Question 11:
 *
 * Does Promise.all() execute JavaScript
 * code on multiple threads?
 *
 * Answer:
 *
 * Not necessarily.
 *
 * JavaScript can manage multiple
 * asynchronous operations concurrently.
 *
 * Promise.all() combines their promises
 * and waits for their fulfilled results.
 */


/**
 * Question 12:
 *
 * What happens if one API request
 * fails inside Promise.all()?
 */

{
    Promise.all([
        Promise.resolve("Users Data"),
        Promise.reject("Posts API Failed"),
        Promise.resolve("Comments Data")
    ])
        .then(console.log)
        .catch(console.log);

    // Posts API Failed
}

/**
 * Promise.all() rejects.
 *
 * Other operations are not
 * automatically cancelled.
 */


/**
 * Question 13:
 *
 * Final Interview Challenge
 *
 * Suppose we are building a React Dashboard.
 *
 * Required data:
 *
 * - User Profile
 * - Notifications
 * - Products
 * - Orders
 *
 * Which Promise method should we use
 * if all four independent API requests
 * must succeed?
 *
 * Answer:
 *
 * Promise.all()
 */


/**
 * Question 14:
 *
 * What if Orders API fails,
 * but other data should still be displayed?
 *
 * Answer:
 *
 * Promise.allSettled()
 *
 * It allows us to inspect every request
 * outcome independently.
 */

async function partialDashboard() {
    const results = await Promise.allSettled([
        Promise.resolve("User Profile"),
        Promise.resolve("Notifications"),
        Promise.resolve("Products"),
        Promise.reject("Orders API Failed")
    ]);

    results.forEach(result => {
        if (result.status === "fulfilled") {
            console.log(result.value);
        } else {
            console.log(result.reason);
        }
    });
}

/**
 * Output:
 *
 * User Profile
 * Notifications
 * Products
 * Orders API Failed
 */


/**
 * Question 15:
 *
 * What if Products API requires User ID?
 *
 * Answer:
 *
 * Fetch the user details first.
 *
 * Once the user ID is available,
 * start the dependent Products API.
 *
 * Other independent operations may still
 * execute concurrently.
 */


/**
 * Question 16:
 *
 * Mixed Sequential and Parallel Execution
 */

async function getUser() {
    return {
        id: 1,
        name: "Asif"
    };
}

async function getProducts(userId) {
    return `Products for user ${userId}`;
}

async function getOrders(userId) {
    return `Orders for user ${userId}`;
}

async function loadMixedDashboard() {
    // Sequential dependency

    const user = await getUser();

    // Independent operations after User ID is available

    const [products, orders] = await Promise.all([
        getProducts(user.id),
        getOrders(user.id)
    ]);

    console.log(user);
    console.log(products);
    console.log(orders);
}


/**
 * Execute Examples
 */

async function main() {
    await sequentialExample();

    await parallelExample();

    await executionTrap();

    await partialDashboard();

    await loadMixedDashboard();
}

main().catch(console.error);


/**
 * 30-Second Interview Answer
 * What is the difference between sequential and parallel API calls?
 * Sequential API calls execute one after another and are suitable for  operations that depend on previous results.
 * Concurrent API calls allow independent asynchronous operations to overlap, reducing total execution time.
 * Promise.all() is commonly used when all independent operations must succeed.
 */

/**
 * Golden Rule
 * Dependent APIs => Sequential
 * Independent APIs => Concurrent
 * All results required => Promise.all()
 * Partial failures allowed => Promise.allSettled()
 */