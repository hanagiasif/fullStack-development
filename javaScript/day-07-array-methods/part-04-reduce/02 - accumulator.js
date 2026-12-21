/**
 * Accumulator and Current Value
 * accumulator: Stores the accumulated result.
 * currentValue: Represents the current array element.
 */

// Example 1 — Step-by-Step Dry Run
{
    const numbers = [10, 20, 30];

    const result = numbers.reduce((acc, curr) => {
        return acc + curr;
    }, 0);

    console.log(result); // 60
    /**
     * Initial State
     * acc = 0
     * Ye 0 kahan se aaya?
     * Yahan se: }, 0);
     * Isko kehte hain initial value.
     */

    /**
     * Iteration 1
     * acc = 0
     * curr = 10
     * Return: 0 + 10 = 10
     * Ab: acc = 10
     */

    /**
     * Iteration 2
     * acc = 10
     * curr = 20
     * Return: 10 + 20 = 30
     * Ab: acc = 30
     */

    /**
     * Iteration 3
     * acc = 30
     * curr = 30
     * Return: 30 + 30 = 60
     * Ab:
     * acc = 60
     * Loop finish.
     * Output: 60
     */
}

/**
 * Visual
 * Initial
 * acc = 0
 *     ↓
 * 0 + 10 = 10
 *     ↓
 * 10 + 20 = 30
 *     ↓
 * 30 + 30 = 60
 *     ↓
 * Answer = 60
 */

// Example 2 — Print Accumulator and Current Value
{
    const arr = [1, 2, 3];

    const result = arr.reduce((acc, curr) => {

        console.log("acc =", acc, "curr =", curr);

        return acc + curr;

    }, 5);

    console.log(result);
    /**
     * Output:
     * acc = 5 curr = 1
     * acc = 6 curr = 2
     * acc = 8 curr = 3
     * 11
     */
}

/**
 * Important Rule
 * Har iteration me callback jo value return karta hai, wahi next iteration ka accumulator ban jata hai.
 */