/**
 * Day 7 — Part 4: reduce()
 * reduce() JavaScript ka sabse powerful array method hai.
 * React, JavaScript aur Frontend interviews me ye bahut frequently puchha jata hai.
 */

/**
 * Problem
 * Maan lo: const numbers = [10, 20, 30, 40];
 * Question: Sab numbers ka sum chahiye.
 * Output: 100
 */

// Example 1 — Old Way (for Loop)
{
    const numbers = [10, 20, 30, 40];

    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    console.log(sum); // 100
    /**
     * Ye sahi hai.
     * Lekin JavaScript ne iske liye method diya: reduce()
     */
}
/**
 * reduce() Kya Hai?
 * Definition: reduce() reduces an array into a single value.
 * Simple Hindi: Pure array ko use karke ek final value banana.
 * Wo final value kuch bhi ho sakti hai:
 * - Number
 * - String
 * - Object
 * - Array
 */

// Example 2 — Sabse Basic Example
{
    const numbers = [10, 20, 30];

    const result = numbers.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
    }, 0);

    console.log(result); // 60
}

/**
 * Syntax
 * array.reduce((accumulator, currentValue) => {
 *     return ...
 * }, initialValue);
 */
/**
 * 
 * 2 Important Terms
 * 
 * 1. accumulator
 * Ye result ko store karta rehta hai.
 * Socho ye ek bag hai.
 * Har iteration me nayi value is bag me add hoti rehti hai.
 *
 * 2. currentValue
 * Ye current element hai.
 * Bilkul map() ke num ki tarah.
 */

// Example 3 — Multiply All Numbers
{
    const arr = [2, 3, 4];

    const result = arr.reduce((acc, curr) => {
        return acc * curr;
    }, 1);

    console.log(result); // 24
    /**
     * Dry Run
     * Start: acc = 1
     *
     * Iteration 1
     * 1 × 2 = 2
     *
     * Iteration 2
     * 2 × 3 = 6
     *
     * Iteration 3
     * 6 × 4 = 24
     *
     * Answer: 24
     */
}

/**
 * Interview Tip
 * Agar interviewer pooche:
 * reduce() kab use karte hain?
 * Best answer:
 * Jab hume array se ek single value nikalni ho, jaise sum, product, maximum, minimum,
 * object, frequency count ya grouped data.
 */