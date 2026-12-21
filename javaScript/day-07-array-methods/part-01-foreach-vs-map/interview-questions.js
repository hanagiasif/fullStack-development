/**
 * Day 7 — Part 1
 * forEach() vs map()
 * Interview Questions
 */

// Q1 — Predict the Output
{
    const arr = [1, 2, 3];

    const result = arr.forEach((num) => {
        return num * 2;
    });

    console.log(result); // undefined

    /**
     * WHY?
     *
     * forEach() always returns undefined.
     *
     * Callback return value is ignored.
     */
}

// Q2 — Predict the Output
{
    const arr = [1, 2, 3];

    const result = arr.map((num) => {
        return num * 2;
    });

    console.log(result); // [2, 4, 6]

    /**
     * WHY?
     *
     * map() creates a new array using
     * the callback return values.
     */
}

// Q3 — Callback Parameters
{
    const arr = ["A", "B", "C"];

    arr.forEach((value, index) => {
        console.log(index, value);
    });

    /**
     * Output:
     *
     * 0 A
     * 1 B
     * 2 C
     */
}

// Q4 — Homework (Interview Level)
{
    const numbers = [2, 4, 6];

    const result = numbers.map((num) => {
        console.log(num);

        return num + 1;
    });

    console.log(result);

    /**
     * Questions:
     *
     * 1. Console output?
     *
     * 2. result ki value?
     *
     * 3. Original numbers array change hoga ya nahi?
     *
     * 4. map() aur forEach() me sabse bada
     *    difference kya hai?
     *
     *
     * Answer 1:
     *
     * 2
     * 4
     * 6
     * [3, 5, 7]
     *
     *
     * Answer 2:
     *
     * [3, 5, 7]
     *
     *
     * Answer 3:
     *
     * Nahi.
     *
     * Original array abhi bhi:
     *
     * [2, 4, 6]
     *
     * Kyuki callback original array ko
     * modify nahi kar raha hai.
     *
     *
     * Answer 4:
     *
     * forEach() returns undefined.
     *
     * map() returns a new array.
     */
}

// Q5 — Interview Trick Question
{
    const arr = [1, 2, 3];

    const result = arr.map((num) => {
        console.log(num);
    });

    console.log(result);

    /**
     * Final Output:
     *
     * 1
     * 2
     * 3
     * [undefined, undefined, undefined]
     *
     * WHY?
     *
     * Callback me return nahi hai.
     *
     * JavaScript automatically undefined
     * return karta hai.
     */
}

// Q6 — Conditional Return
{
    const arr = [1, 2, 3];

    const result = arr.map((num) => {
        if (num % 2 === 0) {
            return num;
        }
    });

    console.log(result); // [undefined, 2, undefined]

    /**
     * WHY?
     *
     * Iteration 1:
     *
     * 1 → undefined
     *
     * Iteration 2:
     *
     * 2 → 2
     *
     * Iteration 3:
     *
     * 3 → undefined
     *
     * map() does not filter out elements.
     *
     * The resulting array has the same length
     * as the original array.
     */
}

/**
 * Interview Question
 *
 * Does map() modify the original array?
 *
 * Answer:
 *
 * map() creates a new array without directly
 * modifying the original array.
 *
 * However, the callback can explicitly mutate
 * the original array or referenced objects.
 */

/**
 * Interview Question
 *
 * Why do we use map() instead of forEach()
 * in React list rendering?
 *
 * Answer:
 *
 * map() returns a new array of JSX elements.
 *
 * React can render that array.
 *
 * forEach() returns undefined and therefore
 * cannot directly produce a renderable list.
 */

/**
 * 30-Second Interview Answer
 *
 * What is the difference between
 * map() and forEach()?
 *
 * Both methods iterate over array elements.
 *
 * forEach() is used for iteration and side effects.
 * It returns undefined.
 *
 * map() transforms elements using callback
 * return values and creates a new array.
 */