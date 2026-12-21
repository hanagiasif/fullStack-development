/**
 * Performance Comparison
 * Sequential vs Parallel API Calls
 * We will compare execution time using simulated asynchronous tasks.
 */

/**
 * Simulated API Function
 */
function fetchData(name, delay) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`${name} Data`);
        }, delay);
    });
}

/**
 * Example 1: Sequential Execution
 */
async function sequential() {
    console.time("Sequential Execution");

    const users = await fetchData("Users", 2000);

    const posts = await fetchData("Posts", 2000);

    const comments = await fetchData("Comments", 2000);

    console.log([users, posts, comments]);

    console.timeEnd("Sequential Execution");
}

/**
 * Example 2: Parallel Execution
 */
async function parallel() {
    console.time("Parallel Execution");

    const result = await Promise.all([
        fetchData("Users", 2000),
        fetchData("Posts", 2000),
        fetchData("Comments", 2000)
    ]);

    console.log(result);

    console.timeEnd("Parallel Execution");
}

/**
 * Example 3: Different API Response Times
 */
async function differentResponseTimes() {
    console.time("Different Response Times");

    const result = await Promise.all([
        fetchData("Users", 1000),
        fetchData("Posts", 3000),
        fetchData("Comments", 2000)
    ]);

    console.log(result);

    console.timeEnd("Different Response Times");
}
/**
 * Users    => 1 second
 * Posts    => 3 seconds
 * Comments => 2 seconds
 * Sequential:
 * 1 + 3 + 2 = 6 seconds
 * Concurrent:
 * Approximately 3 seconds.
 * Promise.all() waits until the slowest required operation fulfills.
 */

/**
 * Run Performance Comparison
 */
async function main() {
    await sequential();

    await parallel();

    await differentResponseTimes();
}
main().catch(console.error);

/**
 * Expected Performance Comparison
 *
 * --------------------------------------
 * Execution Type       Approximate Time
 * --------------------------------------
 * Sequential           6 seconds
 * Parallel             2 seconds
 * --------------------------------------
 * Time Saved:
 * 6 - 2 = 4 seconds
 * Percentage Improvement in Loading Time:
 * ((6 - 2) / 6) * 100
 * = 66.67% reduction
 */

/**
 * Important:
 * These results are based on simulated delays.
 * Actual API execution times depend on:
 * - Network latency
 * - Server processing time
 * - Response size
 * - Connection limits
 * - Rate limits
 * - Device performance
 * Concurrent requests do not guarantee identical performance improvements in every real-world situation.
 */

/**
 * Golden Rule
 * Sequential Time:
 * Approximately the sum of individual operation durations.
 * Concurrent Time:
 * Ideally close to the duration of the slowest independent operation.
 */