/**
 * Day 8 - Part 2
 * Rest and Spread Operators
 * Interview Questions
 */

/**
 * Question 1: What will be the output?
 */
{
    const arr = [1, 2];
    const result = [...arr, 3];
    console.log(result); // [1, 2, 3]
}

/**
 * Question 2: What will be the output?
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const { name, ...data } = user;

    console.log(data); // { age: 30 }
}
/**
 * Here, ...data is the Rest operator because it collects remaining properties.
 */

/**
 * Question 3: What will be the output?
 */
{
    function demo(...nums) {
        console.log(nums.length);
    }

    demo(1, 2, 3, 4); // 4
}

/**
 * Question 4: Predict the output.
 */
{
    const obj1 = {
        a: 1,
        b: 2
    };

    const obj2 = {
        b: 10,
        c: 20
    };

    const result = {
        ...obj1,
        ...obj2
    };

    console.log(result);

    // { a: 1, b: 10, c: 20 }

    console.log(obj1 === result); // false
}
/**
 * Q1. What is the result?
 * { a: 1, b: 10, c: 20 }
 *
 * Q2. obj1 === result?
 * false
 * Because result is a new object.
 *
 * Q3. b ki value 10 kyun aayi?
 * Because properties from the later spread override earlier properties.
 * Last value wins.
 *
 * Q4. Spread shallow copy hai ya deep copy?
 * Shallow Copy.
 */

/**
 * Question 5: Spread or Rest?
 */
{
    const arr = [10, 20];

    function demo(a, b) {
        console.log(a, b);
    }

    demo(...arr); // 10 20
}
/**
 * Answer:
 * Spread operator.
 * Because the array is expanded into individual arguments.
 */

/**
 * Question 6: Shallow Copy Interview Trap Predict the output.
 */
{
    const user = {
        name: "Asif",
        address: {
            city: "Bijapur"
        }
    };

    const copy = {
        ...user
    };

    copy.address.city = "Delhi";

    console.log(user.address.city); // Delhi
    console.log(copy.address.city); // Delhi
}
/**
 * Why?
 * Spread creates a shallow copy.
 * Nested objects are not independently copied.
 * Both objects share the same nested address reference.
 */

/**
 * Question 7: What happens if the spread order changes?
 */
{
    const obj1 = {
        a: 1,
        b: 2
    };

    const obj2 = {
        b: 10,
        c: 20
    };

    const result = {
        ...obj2,
        ...obj1
    };

    console.log(result);

    // { b: 2, c: 20, a: 1 }
}
/**
 * Last value wins.
 * Therefore, b becomes 2.
 */

/**
 * Question 8:
 * Can a rest parameter appear before another function parameter?
 * No.
 * Incorrect: function demo(...args, last) {}
 * SyntaxError
 * A rest parameter must be the last parameter.
 */

/**
 * Question 9:
 *
 * Can Rest and Spread be used together?
 */
{
    function sum(...numbers) {
        return numbers.reduce((acc, curr) => {
            return acc + curr;
        }, 0);
    }

    const arr = [10, 20, 30];

    console.log(sum(...arr)); // 60
}
/**
 * sum(...arr)
 * Spread: Expands the array into individual arguments.
 * function sum(...numbers)
 * Rest: Collects arguments into an array.
 */

/**
 * 30-Second Interview Answer
 * What is the difference between Rest and Spread operators?
 * Spread operator expands arrays or objects into individual elements or properties,
 * whereas Rest operator collects multiple  values into a single array or object.
 * Although both use the same ... syntax, their behavior depends on the context.
 */

/**
 * Golden Rule
 * Spread = Expand
 * Rest   = Collect
 * Spread creates a shallow copy.
 * Last value wins when merging objects.
 * Rest parameter must be the last parameter.
 */