/**
 * Day 7 — Part 3: every()
 * Ab opposite situation.
 * Question: Kya saare elements even hain?
 * const numbers = [2, 4, 6, 8];
 * Expected: true
 * Iske liye use hota hai: every()
 */

/**
 * every() Kya Hai?
 * Definition:
 * every() checks whether all elements satisfy the condition.
 *
 * Simple Hindi:
 * Sabhi elements condition satisfy karne chahiye.
 */

// Example 1 — Check All Even Numbers
{
    const numbers = [2, 4, 6, 8];

    const result = numbers.every((num) => {
        return num % 2 === 0;
    });

    console.log(result); // true
    /**
     * Step-by-Step
     * Iteration 1
     * num = 2
     * 2 % 2 === 0 → true
     *
     * Iteration 2
     * num = 4
     * 4 % 2 === 0 → true
     *
     * Iteration 3
     * num = 6
     * 6 % 2 === 0 → true
     *
     * Iteration 4
     * num = 8
     * 8 % 2 === 0 → true
     * Sab true.
     * Output: true
     */
}

// Example 2 — Agar Ek Bhi Fail Ho Gaya?
{
    const numbers = [2, 4, 7, 8];

    const result = numbers.every((num) => {
        return num % 2 === 0;
    });

    console.log(result); // false
    /**
     * Step-by-Step
     * 2 → true
     * 4 → true
     * 7 → false
     * Kyuki 7 even nahi hai.
     * every() wahi ruk jayega.
     * 8 ko check bhi nahi karega.
     * Final Output: false
     */
}
/**
 * Rule
 * every() returns false as soon as one element fails the condition.
 */

// Example 3 — Real React Example
{
    const users = [
        { active: true },
        { active: true },
        { active: false }
    ];

    const allActive = users.every((user) => user.active);

    console.log(allActive); // false
    /**
     * Question: Kya saare users active hain?
     * Step-by-Step
     * User 1 → true
     * User 2 → true
     * User 3 → false
     * Final Output: false
     */
}

/**
 * Golden Rule
 * every() checks whether all elements satisfy the condition.
 * Agar ek bhi element condition fail karta hai, to false return karta hai.
 * Agar koi checked element fail nahi karta, to true return karta hai.
 */