/**
 * Day 7 — Part 2
 * filter(), find(), findIndex()
 * Interview Questions
 */

// Q1 — Predict the Output
{
    const arr = [5, 10, 15];

    const result = arr.filter((num) => {
        return num > 7;
    });

    console.log(result); // [10, 15]

    /**
     * WHY?
     *
     * filter() saare matching elements
     * return karta hai.
     *
     * 5 > 7  → false
     *
     * 10 > 7 → true
     *
     * 15 > 7 → true
     *
     * Final Output:
     *
     * [10, 15]
     */
}

// Q2 — Predict the Output
{
    const arr = [5, 10, 15];

    const result = arr.find((num) => {
        return num > 7;
    });

    console.log(result); // 10

    /**
     * WHY?
     *
     * find() ko pehla matching element mil gaya.
     *
     * Usne wahi return kiya aur
     * aage check hi nahi kiya.
     */
}

// Q3 — Predict the Output
{
    const arr = [5, 10, 15];

    const result = arr.findIndex((num) => {
        return num > 7;
    });

    console.log(result); // 1

    /**
     * WHY?
     *
     * 10 is the first matching element.
     *
     * 10 index 1 par hai.
     */
}

// Q4 — Homework (Interview Level)
{
    const users = [
        { id: 1, name: "Asif" },
        { id: 2, name: "Ali" },
        { id: 3, name: "Ahmed" }
    ];

    const result1 = users.filter((user) => user.id >= 2);

    const result2 = users.find((user) => user.id >= 2);

    const result3 = users.findIndex((user) => user.id >= 2);

    console.log(result1);
    console.log(result2);
    console.log(result3);

    /**
     * Questions:
     *
     * 1. result1?
     *
     * 2. result2?
     *
     * 3. result3?
     *
     * 4. filter() aur find() me sabse
     *    bada difference?
     */


    /**
     * Answer 1 — result1
     *
     * [
     *     { id: 2, name: "Ali" },
     *     { id: 3, name: "Ahmed" }
     * ]
     *
     * filter() ne saare matching
     * elements return kiye.
     */


    /**
     * Answer 2 — result2
     *
     * { id: 2, name: "Ali" }
     *
     * find() ko pehla matching element mil gaya.
     *
     * Usne wahi return kiya
     * aur aage check hi nahi kiya.
     */


    /**
     * Answer 3 — result3
     *
     * 1
     *
     * Kyuki "Ali" index 1 par hai.
     */


    /**
     * Answer 4 — Difference
     *
     * filter() returns a new array containing
     * all elements that satisfy the condition,
     * whereas find() returns only the first
     * matching element.
     */
}

// Q5 — Interview Trick (No Matching Element)
{
    const arr = [2, 4, 6];

    console.log(arr.filter(x => x > 10));    // []

    console.log(arr.find(x => x > 10));      // undefined

    console.log(arr.findIndex(x => x > 10)); // -1

    /**
     * Final Output:
     *
     * []
     * undefined
     * -1
     *
     * Ye interview me bahut common question hai.
     */
}

/**
 * Interview Tip
 *
 * Ek line me yaad rakho:
 *
 * map()       → Transform
 *
 * filter()    → Select many
 *
 * find()      → Select one
 *
 * findIndex() → Select one's index
 *
 * Ye one-line summary interviews me
 * bahut kaam aati hai.
 */

/**
 * Interview Question
 *
 * What is the difference between
 * filter(), find(), and findIndex()?
 *
 * Answer:
 *
 * filter() returns a new array containing
 * all matching elements.
 *
 * find() returns the first matching element.
 *
 * findIndex() returns the index of the
 * first matching element.
 *
 * If no match is found:
 *
 * filter()    → []
 *
 * find()      → undefined
 *
 * findIndex() → -1
 */