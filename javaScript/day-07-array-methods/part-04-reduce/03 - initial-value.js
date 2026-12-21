/**
 * Initial Value Kyun Zaroori Hai?
 */

// Example 1 — Without Initial Value
{
    const arr = [10, 20];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    });

    console.log(result); // 30

    /**
     * Question: acc ki value kya hogi?
     * Answer: 10
     * curr?
     * 20
     * JavaScript automatically:
     * First element → accumulator
     * Second element → currentValue
     * Final Output: 10 + 20 = 30
     */
}

// Example 2 — Agar Initial Value De Do
{
    const arr = [10, 20];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 100);

    console.log(result); // 130
    /**
     * Dry Run
     * Start: acc = 100
     * Iteration 1
     * 100 + 10 = 110
     *
     * Iteration 2
     * 110 + 20 = 130
     *
     * Output: 130
     */
}

/**
 * Important Rule
 * Without Initial Value:  acc = first existing element
 * With Initial Value: acc = initial value
 */

// Example 3 — Interview Question
{
    const arr = [5];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    });

    console.log(result); // 5

    /**
     * Question: Output?
     * Answer: 5
     * Reason: Ek hi element hai.
     * Wo hi accumulator ban gaya.
     * Callback ek baar bhi nahi chala.
     * Ye interview me bahut puchha jata hai.
     */
}

// Example 4 — Single Element With Initial Value
// Additional Example
{
    const arr = [5];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 10);

    console.log(result); // 15
    /**
     * acc = 10
     * curr = 5
     * 10 + 5 = 15
     * Callback executes once.
     */
}

// Example 5 — Empty Array Without Initial Value
// Additional Interview Example
{
    const arr = [];

    // const result = arr.reduce((acc, curr) => acc + curr);

    /**
     * Output: TypeError: Reduce of empty array with no initial value
     * WHY?
     * Initial value nahi di hai.
     * Aur array me accumulator banane ke liye koi element bhi nahi hai.
     */
}

// Example 6 — Empty Array With Initial Value
// Additional Interview Example
{
    const arr = [];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 0);

    console.log(result); // 0
    /**
     * WHY?
     * Array empty hai.
     * Callback execute nahi hota.
     * Initial value directly return ho jati hai.
     */
}

/**
 * Golden Rule
 * Providing an appropriate initial value makes reduce() safe to use with empty arrays.
 */