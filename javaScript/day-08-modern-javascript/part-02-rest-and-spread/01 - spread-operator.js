/**
 * Spread Operator (...)
 * Definition:
 * Spread operator expands arrays or objects into individual elements or properties.
 * Spread = Expand
 */

/**
 * Example 1: Expanding an Array
 */
{
    const arr = [10, 20, 30];

    console.log(arr);    // [10, 20, 30]
    console.log(...arr); // 10 20 30
}
/**
 * Without spread: Ek array
 * With spread: Teen alag values
 */

/**
 * Example 2: Merging Arrays
 */
{
    const arr1 = [1, 2];
    const arr2 = [3, 4];

    const result = [...arr1, ...arr2];

    console.log(result); // [1, 2, 3, 4]
}
/**
 * Internally: [...arr1, ...arr2]
 * Becomes: [1, 2, 3, 4]
 */

/**
 * Example 3: Copying an Array
 */
{
    const arr = [1, 2, 3];

    const copy = [...arr];

    console.log(copy); // [1, 2, 3]

    console.log(arr === copy); // false
}
/**
 * Reference same hai?
 * No.
 * Kyun? Naya array bana.
 * Spread creates a shallow copy.
 */

/**
 * Example 4: Copying an Object
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const copy = {
        ...user
    };

    console.log(copy);
    // { name: "Asif", age: 30 }

    console.log(user === copy); // false
}

/**
 * Example 5: Merging Objects
 */
{
    const user = {
        name: "Asif"
    };

    const address = {
        city: "Bijapur"
    };

    const result = {
        ...user,
        ...address
    };

    console.log(result);

    // { name: "Asif", city: "Bijapur" }
}

/**
 * Example 6: Duplicate Object Properties
 * Important Interview Question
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
}
/**
 * Question:b ki value 10 kyun?
 * Answer: Last value wins.
 * When object properties have the same key,
 * the property from the later spread overrides the earlier one.
 */

/**
 * Example 7: Spread with Function Arguments
 */
{
    const arr = [10, 20];

    function demo(a, b) {
        console.log(a, b);
    }

    demo(...arr); // 10 20
}
/**
 * Internally: demo(...arr);
 * Equivalent to: demo(10, 20);
 * Array expand ho raha hai.
 * Isliye Spread Operator.
 */

/**
 * Example 8: Shallow Copy Interview Trap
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

    console.log(user === copy); // false

    console.log(user.address === copy.address);
    // true
}
/**
 * Spread creates a new outer object.
 * However, nested objects still share the same reference.
 * Therefore, modifying the nested object affects both objects.
 */

/**
 * Golden Rule
 * Spread = Expand
 * Spread is used for:
 * - Copying arrays
 * - Copying objects
 * - Merging arrays
 * - Merging objects
 * - Passing function arguments
 * Spread creates a shallow copy.
 * Last property value wins when merging objects.
 */