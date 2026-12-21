/**
 * Day 7 — Part 1: forEach()
 * Goal: forEach() aur map() me difference samajhna aur React me map() kyun use hota hai.
 */

// Example 1 — Old Way (for Loop)
{
    const numbers = [10, 20, 30];

    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }
    /**
     * Output:
     * 10
     * 20
     * 30
     * Ye sahi hai.
     * Lekin JavaScript ne iske liye
     * easy method diya: forEach()
     */
}

/**
 * forEach() Kya Hai?
 * Definition:
 * forEach() executes a callback function once for every array element.
 *
 * Simple Hindi:
 * Array ke har element ke liye callback function ek baar chalega.
 *
 * Note: forEach() skips empty slots in sparse arrays.
 */

// Example 2 — forEach()
{
    const numbers = [10, 20, 30];

    numbers.forEach((num) => {
        console.log(num);
    });
    /**
     * Output:
     * 10
     * 20
     * 30
     * Step by Step
     * Array: [10, 20, 30]
     * Iteration 1
     * num = 10
     * Print: 10
     *
     * Iteration 2
     * num = 20
     * Print: 20
     *
     * Iteration 3
     * num = 30
     * Print: 30
     */
}
/**
 * Kya forEach() Return Karta Hai?
 *
 * Ye bahut important interview question hai.
 */

// Example 3 — Return Value
{
    const nums = [1, 2, 3];

    const result = nums.forEach((num) => {
        return num * 2;
    });

    console.log(result); // undefined
    /**
     * Question: Output?
     * Answer: undefined
     * Reason: 
     * forEach() kabhi naya array return nahi karta.
     * Ye sirf iterate karta hai.
     * Callback ki return value ignore hoti hai.
     */
}
/**
 * Agar Naya Array Banana Ho?
 * Question: Har number ko double karna hai.
 * Input: [1, 2, 3]
 * Expected: [2, 4, 6]
 * Kya forEach() automatically naya array return karega?
 * Nahi.
 * Uske liye use karte hain: map()
 */