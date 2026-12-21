/**
 * Day 7 — Part 3
 * some() and every()
 * Interview Questions
 */

// Q1 — Predict the Output
{
    const arr = [1, 3, 5];

    const result = arr.some((num) => {
        return num % 2 === 0;
    });

    console.log(result); // false

    /**
     * WHY?
     *
     * 1 → false
     *
     * 3 → false
     *
     * 5 → false
     *
     * Koi bhi element even nahi hai.
     *
     * some() returns false.
     */
}

// Q2 — Predict the Output
{
    const arr = [2, 4, 6];

    const result = arr.every((num) => {
        return num % 2 === 0;
    });

    console.log(result); // true

    /**
     * WHY?
     *
     * 2 → true
     *
     * 4 → true
     *
     * 6 → true
     *
     * Sabhi elements even hain.
     *
     * every() returns true.
     */
}

// Q3 — Predict the Output
{
    const arr = [2, 4, 7];

    const result = arr.every((num) => {
        return num < 10;
    });

    console.log(result); // true

    /**
     * WHY?
     *
     * 2 < 10 → true
     *
     * 4 < 10 → true
     *
     * 7 < 10 → true
     *
     * All elements satisfy the condition.
     *
     * Final Output:
     *
     * true
     */
}

// Q4 — Homework (Interview Level)
{
    const users = [
        { name: "Asif", active: true },
        { name: "Ali", active: false },
        { name: "Ahmed", active: true }
    ];

    const result1 = users.some((user) => user.active);

    const result2 = users.every((user) => user.active);

    console.log(result1);
    console.log(result2);

    /**
     * Questions:
     *
     * 1. result1?
     *
     * 2. result2?
     *
     * 3. some() aur every() me sabse
     *    bada difference?
     */

    /**
     * Answer 1 — result1
     *
     * true
     *
     * WHY?
     *
     * Asif → true
     *
     * some() yahin ruk jayega.
     *
     * At least one user is active.
     */

    /**
     * Answer 2 — result2
     *
     * false
     *
     * WHY?
     *
     * Asif → true
     *
     * Ali → false
     *
     * every() yahin ruk jayega.
     *
     * Not all users are active.
     */

    /**
     * Answer 3 — Difference
     *
     * some() checks whether at least
     * one element satisfies the condition.
     *
     * every() checks whether all elements
     * satisfy the condition.
     */

    /**
     * Final Output:
     *
     * true
     * false
     */
}

// Q5 — Empty Array (Additional Interview Question)
{
    const arr = [];

    console.log(arr.some((num) => num > 0));  // false

    console.log(arr.every((num) => num > 0)); // true

    /**
     * WHY?
     *
     * some():
     *
     * Empty array me koi bhi matching
     * element nahi hai.
     *
     * Therefore, false.
     *
     *
     * every():
     *
     * Empty array me koi bhi element
     * condition fail nahi karta.
     *
     * Therefore, true.
     *
     * This concept is known as vacuous truth.
     */
}

/**
 * Important Interview Question
 *
 * Do some() and every() iterate over
 * the entire array?
 *
 * Answer:
 *
 * Not necessarily.
 *
 * some() stops as soon as one element
 * satisfies the condition.
 *
 * every() stops as soon as one element
 * fails the condition.
 *
 * This behavior is called short-circuiting.
 */

/**
 * Interview Tip
 *
 * Ek line me yaad rakho:
 *
 * some()  → "Kya ek bhi hai?"
 *
 * every() → "Kya sabhi hain?"
 */

/**
 * 30-Second Interview Answer
 *
 * What is the difference between
 * some() and every()?
 *
 * Both methods return a boolean.
 *
 * some() returns true if at least one
 * element satisfies the condition.
 *
 * every() returns true if all elements
 * satisfy the condition.
 *
 * Both methods support short-circuiting.
 */

/**
 * Real React Use Cases
 *
 * - Form validation
 *
 * - Permission checks
 *
 * - Checking active users
 *
 * - API data validation
 *
 * - Checking whether all required fields
 *   have been completed.
 */