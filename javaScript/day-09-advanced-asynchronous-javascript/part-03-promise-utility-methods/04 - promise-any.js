/**
 * Promise.any()
 * Definition:
 * Promise.any() fulfills with the value of the first successfully fulfilled input promise.
 * It ignores individual rejected promises.
 * If all input promises reject, it rejects with an AggregateError.
 * Pehla successful promise return karta hai.
 */

/**
 * Example 1: First Successful Promise
 */
{
    const p1 = Promise.reject("Error");

    const p2 = Promise.resolve("B");

    const p3 = Promise.resolve("C");

    Promise.any([p1, p2, p3])
        .then(console.log);

    // B
}
/**
 * Dry Run:
 * p1 => Rejected
 * Ignore.
 * p2 => Fulfilled with B
 * Result: B
 */

/**
 * Example 2: First Promise Rejects
 */
{
    const p1 = new Promise((resolve, reject) => {
        setTimeout(() => reject("Error"), 500);
    });

    const p2 = new Promise(resolve => {
        setTimeout(() => resolve("Success"), 1000);
    });

    Promise.any([p1, p2])
        .then(console.log);

    // Success
}
/**
 * p1 rejects after 500 milliseconds.
 * Promise.any() ignores that rejection.
 * p2 fulfills after 1 second.
 * Result: Success
 */

/**
 * Example 3: All Promises Rejected
 */
{
    Promise.any([
        Promise.reject("A"),
        Promise.reject("B")
    ])
        .catch(error => {
            console.log(error.name);
            console.log(error.errors);
        });
}
/**
 * Output: AggregateError
 * ["A", "B"]
 * Why?
 * No promise fulfilled successfully.
 */

/**
 * Example 4: Different Completion Times
 */
{
    const p1 = new Promise(resolve => {
        setTimeout(() => resolve("A"), 3000);
    });

    const p2 = new Promise(resolve => {
        setTimeout(() => resolve("B"), 1000);
    });

    const p3 = new Promise(resolve => {
        setTimeout(() => resolve("C"), 2000);
    });

    Promise.any([p1, p2, p3])
        .then(console.log);

    // B
}
/**
 * B is the first fulfilled promise.
 */

/**
 * Example 5: Using async/await
 */
async function getFirstSuccess() {
    try {
        const result = await Promise.any([
            Promise.reject("API 1 Failed"),
            Promise.resolve("API 2 Success"),
            Promise.resolve("API 3 Success")
        ]);

        console.log(result);

        // API 2 Success

    } catch (error) {
        console.log(error.errors);
    }
}

getFirstSuccess();

/**
 * Example 6: Real-World Use Case
 * Multiple servers provide equivalent data.
 * We need the first successful response.
 */
async function getAvailableServer() {
    const server1 = Promise.reject("Server 1 Failed");

    const server2 = new Promise(resolve => {
        setTimeout(() => {
            resolve("Server 2 Response");
        }, 1000);
    });

    const server3 = new Promise(resolve => {
        setTimeout(() => {
            resolve("Server 3 Response");
        }, 2000);
    });

    const result = await Promise.any([
        server1,
        server2,
        server3
    ]);

    console.log(result);

    // Server 2 Response
}

getAvailableServer().catch(console.error);

/**
 * Example 7: Empty Array
 */
{
    Promise.any([])
        .catch(error => {
            console.log(error.name);
            console.log(error.errors);
        });

    // AggregateError
    // []
}
/**
 * When Should We Use Promise.any()?
 * When we need the first successful result from multiple equivalent sources.
 * Examples:
 * - Reading equivalent data from backup servers
 * - Multiple cache sources
 * - Redundant data providers
 */

/**
 * Golden Rule
 * First fulfilled promise => Success.
 * Individual rejections => Ignored.
 * All rejected => AggregateError.
 * Memory Trick:
 * Pehla successful banda.
 */