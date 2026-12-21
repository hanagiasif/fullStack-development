/**
 * Promise.allSettled()
 * Definition:
 * Promise.allSettled() waits until all input promises have settled.
 * It does not matter whether individual promises fulfill or reject.
 * It provides the status of every promise.
 */

/**
 * Example 1: Mixed Promise Results
 */
{
    const p1 = Promise.resolve("A");
    const p2 = Promise.reject("Error");
    const p3 = Promise.resolve("C");

    Promise.allSettled([p1, p2, p3])
        .then(console.log);
}
/**
 * Output:
 * [
 *     {
 *         status: "fulfilled",
 *         value: "A"
 *     },
 *     {
 *         status: "rejected",
 *         reason: "Error"
 *     },
 *     {
 *         status: "fulfilled",
 *         value: "C"
 *     }
 * ]
 * Difference dekha?
 * Promise.all() would reject.
 * Promise.allSettled() gives us the outcome of every individual promise.
 */

/**
 * Example 2: All Promises Rejected
 */
{
    const p1 = Promise.reject("Error A");
    const p2 = Promise.reject("Error B");

    Promise.allSettled([p1, p2])
        .then(console.log);
}
/**
 * Output:
 * [
 *     {
 *         status: "rejected",
 *         reason: "Error A"
 *     },
 *     {
 *         status: "rejected",
 *         reason: "Error B"
 *     }
 * ]
 * The combined Promise fulfills even when all input promises reject.
 * Individual promise rejections do not cause Promise.allSettled() to reject.
 */

/**
 * Example 3: Extracting Successful Results
 */
async function getSuccessfulResults() {
    const results = await Promise.allSettled([
        Promise.resolve("A"),
        Promise.reject("Error"),
        Promise.resolve("C")
    ]);

    const successful = results
        .filter(result => result.status === "fulfilled")
        .map(result => result.value);

    console.log(successful); // ["A", "C"]
}

getSuccessfulResults();

/**
 * Example 4: Extracting Failed Results
 */
async function getFailedResults() {
    const results = await Promise.allSettled([
        Promise.resolve("A"),
        Promise.reject("Error B"),
        Promise.reject("Error C")
    ]);

    const failed = results
        .filter(result => result.status === "rejected")
        .map(result => result.reason);

    console.log(failed);

    // ["Error B", "Error C"]
}

getFailedResults();

/**
 * Example 5: Real-World Dashboard
 * Suppose a dashboard requires:
 * - Weather
 * - News
 * - Stocks
 * Agar Weather API fail ho jaye, News aur Stocks fir bhi dikhane hain.
 */

async function loadDashboard() {
    const weather = Promise.reject("Weather API Failed");

    const news = Promise.resolve("News Data");

    const stocks = Promise.resolve("Stocks Data");

    const results = await Promise.allSettled([
        weather,
        news,
        stocks
    ]);

    results.forEach(result => {
        if (result.status === "fulfilled") {
            console.log("Success:", result.value);
        } else {
            console.log("Failed:", result.reason);
        }
    });
}

loadDashboard();
/**
 * Output:
 * Failed: Weather API Failed
 * Success: News Data
 * Success: Stocks Data
 */

/**
 * Example 6: Empty Array
 */
{
    Promise.allSettled([])
        .then(console.log);

    // []
}
/**
 * When Should We Use Promise.allSettled()?
 * When all operation results are required, whether successful or unsuccessful.
 * Suitable for independent dashboard widgets and partial-success scenarios.
 */

/**
 * Golden Rule
 * Promise.allSettled() waits for all promises.
 * Successful result:
 * { status: "fulfilled", value: result }
 * Failed result:
 * { status: "rejected", reason: error }
 * Memory Trick:
 * Sabka result chahiye.
 */