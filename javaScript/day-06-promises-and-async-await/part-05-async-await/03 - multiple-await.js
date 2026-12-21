/**
 * await Multiple Times
 * Multiple asynchronous operations can be executed sequentially using await.
 */

// Example 1 — Multiple await
async function demo() {

    const a = await Promise.resolve(10);

    const b = await Promise.resolve(20);

    console.log(a);

    console.log(b);
}

demo();
/**
 * Output:
 * 10
 * 20
 * Ye sequential execution hai.
 */

/**
 * Step by Step
 * Step 1
 * demo() function start.
 *
 * Step 2
 * const a = await Promise.resolve(10);
 * Async function pause hota hai.
 * Function resumes.
 * a = 10
 *
 * Step 3
 * const b = await Promise.resolve(20);
 * Async function dobara pause hota hai.
 * Function resumes.
 * b = 20
 *
 * Step 4
 * console.log(a);
 * console.log(b);
 * 
 * Final Output:
 * 10
 * 20
 */

/**
 * Real Project Example
 * Step 1
 * User lao.
 *   ↓
 * Step 2
 * Us user ke orders lao.
 *   ↓
 * Step 3
 * Order ki payment details lao.
 * Dependent asynchronous operations ko sequence me handle karne ke liye multiple await use kar sakte hain.
 */

/**
 * Important Rule
 * Each await pauses the current async function.
 * Function continuation runs asynchronously when the awaited result is available.
 * The next awaited operation in this example starts only after the previous await completes.
 */