/**
 * Day 7 — Part 1: map()
 * Definition:
 * map() creates a new array by transforming every element of the original array.
 *
 * Simple Hindi:
 * Har element pe operation karo aur ek naya array banao.
 */

// Example 1 — Double Every Number
{
    const nums = [1, 2, 3];

    const result = nums.map((num) => {
        return num * 2;
    });

    console.log(result); // [2, 4, 6]
    /**
     * Step by Step
     * Original: [1, 2, 3]
     * Iteration 1
     * 1 × 2 = 2
     * New Array: [2]
     *
     * Iteration 2
     * 2 × 2 = 4
     * New Array: [2, 4]
     *
     * Iteration 3
     * 3 × 2 = 6
     * Final: [2, 4, 6]
     * Original array: [1, 2, 3]
     * Nahi badla.
     */

    console.log(nums); // [1, 2, 3]
}

// Example 2 — Transform Every Element
{
    const numbers = [2, 4, 6];

    const result = numbers.map((num) => {
        console.log(num);

        return num + 1;
    });

    console.log(result); // [3, 5, 7]

    /**
     * Final Output:
     * 2
     * 4
     * 6
     * [3, 5, 7]
     * Reason: map() har element ke liye callback chalata hai.
     * 2 + 1 = 3
     * 4 + 1 = 5
     * 6 + 1 = 7
     * New array: [3, 5, 7]
     */

    console.log(numbers); // [2, 4, 6]
}
/**
 * Interview Trick Question
 * Agar map() ke callback me return bhool gaye to kya hoga?
 */

// Example 3 — map() Without return
{
    const arr = [1, 2, 3];

    const result = arr.map((num) => {
        console.log(num);
    });

    console.log(result);
    /**
     * Iteration 1
     * num = 1
     * Print: 1
     * Callback ne kya return kiya?
     * Yahan return nahi hai.
     * JavaScript automatically: return undefined;
     *
     * Iteration 2
     * num = 2
     * Print: 2
     * Return: undefined
     *
     * Iteration 3
     * num = 3
     * Print: 3
     * Return: undefined
     *
     * Final Output:
     * 1
     * 2
     * 3
     * [undefined, undefined, undefined]
     */
}
/**
 * Bahut Important Rule
 * map() har callback ke return value se naya array banata hai.
 * Agar callback me return hi nahi hai, to JavaScript undefined return karta hai.
 */

// Example 4 — Conditional Return
{
    const arr = [1, 2, 3];

    const result = arr.map((num) => {
        if (num % 2 === 0) {
            return num;
        }
    });

    console.log(result); // [undefined, 2, undefined]
    /**
     * Iteration 1
     * num = 1
     * Condition: 1 % 2 === 0
     * False.
     * Koi return nahi.
     * New array: [undefined]
     *
     * Iteration 2
     * num = 2
     * Condition true.
     * return 2;
     * New array: [undefined, 2]
     *
     * Iteration 3
     * num = 3
     * Condition false.
     * Automatic: return undefined;
     *
     * Final Array: [undefined, 2, undefined]
     */
}
/**
 * Ye Question Kyu Important Tha?
 * Bahut log sochte hain ki map() even numbers ko filter kar dega.
 * Galat.
 * map() elements ko filter nahi karta.
 * Wo input array jitni hi length ka array return karta hai.
 * Input: [1, 2, 3]
 * Output ki length bhi: 3
 * Bas values change hoti hain.
 */
/**
 * Agar Hume Sirf Even Numbers Chahiye?
 * Tab map() nahi.
 * Use karte hain: filter()
 */

// Example 5 — filter() Preview
{
    const arr = [1, 2, 3];
    const result = arr.filter((num) => num % 2 === 0);
    console.log(result); // [2]
}