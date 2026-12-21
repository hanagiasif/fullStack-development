/**
 * Day 7 — Part 2: findIndex()
 * Ye find() jaisa hi hai.
 * Difference: Element nahi. Uska index return karta hai.
 *
 * Definition:
 * findIndex() returns the index of the first element that satisfies the provided condition.
 */

// Example 1 — Find Index
{
    const numbers = [10, 20, 30, 40];

    const result = numbers.findIndex((num) => {
        return num > 15;
    });

    console.log(result); // 1
    /**
     * Output:
     * 1
     * Kyun?
     * 20 index 1 pe hai.
     * Step by Step
     * Iteration 1
     * num = 10
     * index = 0
     * Condition false.
     *
     * Iteration 2
     * num = 20
     * index = 1
     * Condition true.
     * Stop iteration.
     * Return index 1.
     */
}

// Example 2 — Agar Match Nahi Mila?
{
    const arr = [2, 4, 6];

    const result = arr.findIndex((num) => num > 10);

    console.log(result); // -1
    /**
     * Output: -1
     * Interview me ye bahut puchha jata hai.
     * No match:
     * find() returns: undefined
     * findIndex() returns: -1
     */
}

// Example 3 — Find User Index
{
    const users = [
        { id: 1, name: "Asif" },
        { id: 2, name: "Ali" },
        { id: 3, name: "Ahmed" }
    ];

    const index = users.findIndex((user) => user.id >= 2);

    console.log(index); // 1
    /**
     * WHY? Kyuki "Ali" index 1 par hai.
     */
}

/**
 * Golden Rule
 * findIndex() returns the index of the first matching element.
 * If no matching element is found, it returns -1.
 */