/**
 * Day 7 — Part 2: find()
 * Ab maan lo hume sirf pehla matching element chahiye.
 *
 * Definition:
 * find() returns the first element that satisfies the provided condition.
 */

// Example 1 — First Matching Element
{
    const numbers = [10, 20, 30, 40];

    const result = numbers.find((num) => {
        return num > 15;
    });

    console.log(result); // 20
    /**
     * Kya Hua?
     * Iteration 1
     * num = 10
     * 10 > 15
     * false
     *
     * Iteration 2
     * num = 20
     * 20 > 15
     * true
     * find() yahin ruk gaya. 30 aur 40 check hi nahi karega.
     *
     * Final Output: 20
     */
}
/**
 * Rule
 * find()
 * - Sirf first matching element return karta hai.
 * - Match milte hi iteration stop ho jati hai.
 * - Agar kuch na mile: undefined
 */

// Example 2 — No Matching Element
{
    const arr = [2, 4, 6];

    const result = arr.find((num) => num > 10);

    console.log(result); // undefined
    /**
     * Output:
     * undefined
     * WHY?
     * Koi bhi element condition satisfy nahi karta hai.
     */
}

// Example 3 — React Example
{
    const users = [
        { id: 1, name: "Asif" },
        { id: 2, name: "Ali" },
        { id: 3, name: "Ahmed" }
    ];

    const user = users.find((u) => u.id === 2);

    console.log(user);
    /**
     * Output: { id: 2, name: "Ali" }
     * Ye pattern React apps me APIs ke data ke saath bahut common hai.
     */
}

/**
 * Golden Rule
 * find() returns only the first matching element.
 * Agar koi matching element nahi mila, to undefined return karega.
 */