/**
 * Day 7 - Part 6
 * Interview Questions
 * sort(), slice(), splice(), flat(), flatMap()
 */

/**
 * Question 1: What will be the output?
 */
{
    const arr = [30, 5, 20];
    arr.sort((a, b) => a - b);
    console.log(arr); // [5, 20, 30]
}

/**
 * Question 2: What will be the output?
 */
{
    const arr = [10, 20, 30, 40];
    const result = arr.slice(1, 3);
    console.log(result); // [20, 30]
    console.log(arr);    // [10, 20, 30, 40]
}

/**
 * Question 3: What will be the output?
 */
{
    const arr = [10, 20, 30, 40];
    arr.splice(2, 1);
    console.log(arr); // [10, 20, 40]
}

/**
 * Question 4: Predict the output.
 */
{
    const arr = [5, 1, 4, 2];
    const result = [...arr].sort((a, b) => a - b);
    console.log(arr);    // [5, 1, 4, 2]
    console.log(result); // [1, 2, 4, 5]
}
/**
 * Why did we use the spread operator?
 * The spread operator creates a shallow copy of the original array.
 * sort() mutates the copied array instead of the original array.
 */

/**
 * Question 5: What happens if we remove the spread operator?
 */
{
    const arr = [5, 1, 4, 2];
    const result = arr.sort((a, b) => a - b);
    console.log(arr);    // [1, 2, 4, 5]
    console.log(result); // [1, 2, 4, 5]
    console.log(arr === result); // true
}

/**
 * Question 6: What will be the output?
 */
{
    const arr = [1, [2, 3]];
    console.log(arr.flat()); // [1, 2, 3]
}

/**
 * Question 7: What will be the output?
 */
{
    const arr = [1, [2, [3]]];
    console.log(arr.flat(2)); // [1, 2, 3]
}

/**
 * Question 8: What will be the output?
 */
{
    const arr = [1, 2];
    const result = arr.flatMap(num => [num + 1]);
    console.log(result); // [2, 3]
}

/**
 * Question 9: Predict the output.
 */
{
    const arr = ["ab", "cd"];
    const result = arr.flatMap(item => item.split(""));
    console.log(result);
    // ["a", "b", "c", "d"]
}

/**
 * Question 10: What happens if we use map() instead of flatMap()?
 */
{
    const arr = ["ab", "cd"];
    const result = arr.map(item => item.split(""));
    console.log(result);
    // [["a", "b"], ["c", "d"]]
}

/**
 * Question 11:
 * Which two operations does flatMap() combine?
 * Answer:
 * map() + one-level flat()
 */

/**
 * Question 12:
 * Which methods mutate the original array?
 * sort()    => Yes
 * slice()   => No
 * splice()  => Yes
 * flat()    => No
 * flatMap() => No
 */

/**
 * Interview Tip
 * sort()    => Ordering
 * slice()   => Copy / Portion
 * splice()  => Insert / Delete (Mutates)
 * reduce()  => Aggregate into one value
 * flat()    => Flatten nested arrays
 * flatMap() => Transform + Flatten
 */