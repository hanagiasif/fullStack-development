/**
 * Day 7 - Part 5
 * Advanced reduce() - Interview Questions
 */

/**
 * Question 1: What will be the output?
 */
{
    const arr = [2, 4, 6];

    const result = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 0);

    console.log(result); // 12
}

/**
 * Question 2: Find the maximum number using reduce().
 */
{
    const arr = [3, 7, 2];

    const result = arr.reduce((acc, curr) => {
        return curr > acc ? curr : acc;
    });

    console.log(result); // 7
}

/**
 * Question 3: Count the frequency of each element.
 */
{
    const arr = ["a", "b", "a"];

    const result = arr.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;

        return acc;
    }, {});

    console.log(result); // { a: 2, b: 1 }
}

/**
 * Question 4: Group users by their age.
 */
{
    const users = [
        { name: "Asif", age: 30 },
        { name: "Ali", age: 25 },
        { name: "Ahmed", age: 30 }
    ];

    const result = users.reduce((acc, user) => {
        if (!acc[user.age]) {
            acc[user.age] = [];
        }

        acc[user.age].push(user.name);

        return acc;
    }, {});

    console.log(result);

    // { 25: ["Ali"], 30: ["Asif", "Ahmed"] }
}

/**
 * Question 5: Does an if statement stop function execution?
 */
{
    function test() {
        console.log("A");

        if (true) {
            console.log("B");
        }

        console.log("C");

        return;

        // Unreachable code
        console.log("D");
    }

    test();

    /**
     * Output:
     *
     * A
     * B
     * C
     *
     * if block execute hone ke baad
     * function continue hota hai.
     */
}

/**
 * Question 6: What happens if return is inside the if statement?
 */
{
    function test() {
        console.log("A");

        if (true) {
            console.log("B");

            return;
        }

        console.log("C");
    }

    test();

    /**
     * Output:
     *
     * A
     * B
     *
     * return stops function execution.
     */
}

/**
 * Question 7: What happens if we return accumulator immediately after initializing a group?
 */
{
    const users = [
        { name: "Asif", age: 30 },
        { name: "Ali", age: 25 },
        { name: "Ahmed", age: 30 }
    ];

    const result = users.reduce((acc, user) => {
        if (!acc[user.age]) {
            acc[user.age] = [];

            return acc;
        }

        acc[user.age].push(user.name);

        return acc;
    }, {});

    console.log(result);

    /**
     * Output:
     *
     * {
     *     25: [],
     *     30: ["Ahmed"]
     * }
     *
     * Asif and Ali are not added because
     * return executes before push().
     *
     * Ahmed is added because acc[30]
     * already exists.
     *
     * Important:
     *
     * return stops the current callback
     * execution, not the entire reduce().
     */
}

/**
 * 30-Second Interview Answer
 *
 * What are the advanced use cases of reduce()?
 *
 * reduce() is a powerful array method that
 * can be used for aggregation, calculating
 * maximum or minimum values, frequency
 * counting, grouping objects and converting
 * arrays into objects.
 *
 * We can also implement map() and filter()
 * functionality using reduce().
 */

/**
 * Golden Rule
 *
 * Whenever you see a reduce() question,
 * identify these four things:
 *
 * 1. What is the initial value?
 * 2. What is the current accumulator?
 * 3. What is the current element?
 * 4. What does the callback return?
 *
 * The returned value becomes the accumulator
 * for the next iteration.
 */