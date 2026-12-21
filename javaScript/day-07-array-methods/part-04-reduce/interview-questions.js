/**
 * Day 7 — Part 4
 * reduce() — Interview Questions
 */

// Q1 — Predict the Output
{
    const arr = [1, 2, 3];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 0);

    console.log(result); // 6

    /**
     * Dry Run:
     *
     * Initial acc = 0
     *
     * Iteration 1:
     *
     * 0 + 1 = 1
     *
     * Iteration 2:
     *
     * 1 + 2 = 3
     *
     * Iteration 3:
     *
     * 3 + 3 = 6
     *
     * Final Output:
     *
     * 6
     */
}

// Q2 — Predict the Output
{
    const arr = [2, 3];

    const result = arr.reduce((acc, curr) => {
        return acc * curr;
    }, 1);

    console.log(result); // 6

    /**
     * Dry Run:
     *
     * Initial acc = 1
     *
     * Iteration 1:
     *
     * 1 × 2 = 2
     *
     * Iteration 2:
     *
     * 2 × 3 = 6
     *
     * Final Output:
     *
     * 6
     */
}

// Q3 — Without Initial Value
{
    const arr = [10, 20];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    });

    console.log(result); // 30

    /**
     * WHY?
     *
     * Initial value nahi di gayi hai.
     *
     * First element → accumulator
     *
     * Second element → currentValue
     *
     * acc = 10
     *
     * curr = 20
     *
     * 10 + 20 = 30
     *
     * Callback executes only once.
     */
}

// Q4 — Homework (Interview Level)
{
    const arr = [1, 2, 3];

    const result = arr.reduce((acc, curr) => {

        console.log("acc =", acc, "curr =", curr);

        return acc + curr;

    }, 5);

    console.log(result);

    /**
     * Questions:
     *
     * 1. Har iteration me acc aur curr ki value?
     *
     * 2. Final output?
     *
     * 3. Initial value kis line se aayi?
     *
     * 4. Agar 5 hata dein to pehli iteration
     *    me acc aur curr kya honge?
     */

    /**
     * Answer 1 — Accumulator and Current Value
     *
     * Initial:
     *
     * acc = 5
     *
     *
     * Iteration 1
     *
     * acc = 5
     *
     * curr = 1
     *
     * Return = 6
     *
     *
     * Iteration 2
     *
     * acc = 6
     *
     * curr = 2
     *
     * Return = 8
     *
     *
     * Iteration 3
     *
     * acc = 8
     *
     * curr = 3
     *
     * Return = 11
     */

    /**
     * Answer 2 — Final Output
     *
     * acc = 5 curr = 1
     *
     * acc = 6 curr = 2
     *
     * acc = 8 curr = 3
     *
     * 11
     */

    /**
     * Answer 3 — Initial Value
     *
     * Initial value yahan se aayi:
     *
     * }, 5);
     *
     * Initial accumulator = 5
     */

    /**
     * Answer 4 — Agar 5 Hata Dein
     *
     * First element accumulator ban jayega.
     *
     * First iteration:
     *
     * acc = 1
     *
     * curr = 2
     */
}

// Q5 — Single Element Without Initial Value
{
    const arr = [5];

    const result = arr.reduce((acc, curr) => {
        console.log("Callback executed");

        return acc + curr;
    });

    console.log(result); // 5

    /**
     * WHY?
     *
     * Ek hi element hai.
     *
     * Wo hi accumulator ban gaya.
     *
     * Callback ek baar bhi nahi chala.
     *
     * Final Output:
     *
     * 5
     */
}

/**
 * Interview Question
 *
 * What is an accumulator in reduce()?
 *
 * Answer:
 *
 * The accumulator stores the accumulated result
 * of the previous iteration.
 *
 * The callback return value becomes
 * the accumulator for the next iteration.
 */

/**
 * Interview Question
 *
 * What happens if the initial value
 * is not provided?
 *
 * Answer:
 *
 * The first existing array element becomes
 * the accumulator.
 *
 * Iteration begins from the next existing element.
 */

/**
 * Interview Question
 *
 * What happens when reduce() is called
 * on an empty array without an initial value?
 *
 * Answer:
 *
 * It throws a TypeError.
 */

/**
 * 30-Second Interview Answer
 *
 * What is reduce() in JavaScript?
 *
 * reduce() reduces an array into a single value
 * by executing a callback function for its elements.
 *
 * The accumulator stores the accumulated result,
 * and currentValue represents the current element.
 *
 * The callback return value becomes
 * the accumulator for the next iteration.
 *
 * The final accumulator is returned by reduce().
 */

/**
 * Interview Tip
 *
 * reduce() kab use karte hain?
 *
 * Jab hume array se ek single value nikalni ho,
 * jaise sum, product, maximum, minimum,
 * object, frequency count ya grouped data.
 */