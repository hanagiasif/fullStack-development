/**
 * Day 7 — Part 3: some()
 * Ye React aur JavaScript interviews me validation aur permission checks ke liye bahut use hota hai.
 */

/**
 * Problem
 * Maan lo hamare paas ye array hai: const numbers = [2, 4, 7, 8];
 * Question: Kya array me koi ek bhi odd number hai?
 * Expected answer: true
 * Kyunki 7 odd hai.
 * Iske liye use karte hain: some()
 */

/**
 * some() Kya Hai?
 * Definition:
 * some() checks whether at least one element satisfies the condition.
 * Simple Hindi:
 * Agar ek bhi element condition satisfy karta hai, to true.
 */

// Example 1 — Check Odd Number
{
    const numbers = [2, 4, 7, 8];

    const result = numbers.some((num) => {
        return num % 2 !== 0;
    });

    console.log(result); // true
    /**
     * Step-by-Step
     * Iteration 1
     * num = 2
     * Condition: 2 % 2 !== 0
     * false
     * Continue.
     *
     * Iteration 2
     * num = 4
     * false
     * Continue.
     *
     * Iteration 3
     * num = 7
     * true
     * some() yahin ruk jata hai.
     * Output: true
     * 8 ko check bhi nahi karega.
     */
}

// Example 2 — Agar Match Na Mile?
{
    const numbers = [2, 4, 6];

    const result = numbers.some((num) => {
        return num % 2 !== 0;
    });

    console.log(result); // false
    /**
     * Step-by-Step
     * 2 → false
     * 4 → false
     * 6 → false
     * Koi bhi element condition satisfy nahi karta hai.
     * Final Output: false
     */
}

// Example 3 — Real React Example
{
    const users = [
        { active: true },
        { active: true },
        { active: false }
    ];

    const hasInactive = users.some((user) => !user.active);

    console.log(hasInactive); // true
    /**
     * Question:
     * Kya koi ek bhi user inactive hai?
     * Step-by-Step
     * User 1:
     * !true → false
     *
     * User 2:
     * !true → false
     *
     * User 3:
     * !false → true
     *
     * Final Output: true
     */
}

/**
 * Golden Rule
 * some() returns true as soon as one element matches.
 * Agar koi bhi element condition satisfy nahi karta, to false return karta hai.
 */