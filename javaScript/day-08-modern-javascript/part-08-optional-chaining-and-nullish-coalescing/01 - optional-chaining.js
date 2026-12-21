/**
 * Optional Chaining (?.)
 * Introduced in ES2020.
 * Definition:
 * Optional chaining allows us to safely access nested properties without throwing an error when an intermediate value is null or undefined.
 * It returns undefined instead.
 */

/**
 * Example 1: Normal Property Access
 */
{
    const user = {
        name: "Asif",
        address: {
            city: "Bijapur"
        }
    };

    console.log(user.address.city); // Bijapur
}

/**
 * Example 2: Missing Property
 */
{
    const user = {
        name: "Asif"
    };

    // console.log(user.address.city);

    // TypeError:
    // Cannot read properties of undefined
}
/**
 * Kyun?
 * Dry Run:
 * user.address
 * undefined
 * Fir JavaScript ye karta hai:
 * undefined.city
 * TypeError
 */

/**
 * Example 3: Solution Before ES2020
 */
{
    const user = {
        name: "Asif"
    };

    if (user && user.address) {
        console.log(user.address.city);
    }
}

/**
 * Example 4: Using Logical AND
 */
{
    const user = {
        name: "Asif"
    };

    const city =
        user &&
        user.address &&
        user.address.city;

    console.log(city); // undefined
}
/**
 * Ye kaam karta tha.
 * Lekin nested properties ke liye code lengthy aur less readable ho jata tha.
 */

/**
 * Example 5: ES2020 Optional Chaining
 */
{
    const user = {
        name: "Asif",
        address: {
            city: "Bijapur"
        }
    };

    console.log(user?.address?.city);

    // Bijapur
}

/**
 * Example 6: Optional Chaining with Missing Property
 */
{
    const user = {
        name: "Asif"
    };

    console.log(user?.address?.city);

    // undefined
}
/**
 * Dry Run:
 * Step 1:
 * user is neither null nor undefined.
 * Continue.
 *
 * Step 2:
 * user.address
 * undefined
 *
 * Step 3:
 * Optional chaining stops execution.
 * Result: undefined
 * No TypeError.
 * This is called Short-Circuiting.
 */

/**
 * Example 7: Empty Object
 */
{
    const user = {};

    console.log(user?.address?.city); // undefined
}

/**
 * Example 8: null Object
 */
{
    const user = null;

    console.log(user?.name); // undefined
}

/**
 * Example 9: undefined Object
 */
{
    const user = undefined;

    console.log(user?.name); // undefined
}

/**
 * Example 10: Optional Chaining with Arrays
 */
{
    const arr = [10, 20];

    console.log(arr?.[0]); // 10
    console.log(arr?.[5]); // undefined
}
/**
 * Optional chaining supports computed property access:
 * object?.[property]
 */

/**
 * Example 11: Optional Chaining with Functions
 */
{
    const user = {
        greet() {
            return "Hello";
        }
    };

    console.log(user.greet?.()); // Hello
}

/**
 * Example 12: Missing Function
 */
{
    const user = {};

    console.log(user.greet?.()); // undefined
}
/**
 * If the function is null or undefined, optional chaining returns undefined instead of attempting to call it.
 */

/**
 * Example 13: Important Interview Trap
 */
{
    const user = {
        greet: "Hello"
    };

    // user.greet?.();

    // TypeError: user.greet is not a function
}
/**
 * Optional chaining does not check whether a value is callable.
 * It only checks whether the value is null or undefined.
 */

/**
 * Example 14: Optional Chaining with Falsy Values
 */
{
    const user = {
        age: 0,
        isActive: false,
        name: ""
    };

    console.log(user?.age);      // 0
    console.log(user?.isActive); // false
    console.log(user?.name);     // ""
}
/**
 * Optional chaining does not treat every falsy value as missing.
 * It only checks null and undefined when deciding whether to short-circuit.
 */

/**
 * Example 15: Undeclared Variable
 */
// console.log(unknownUser?.name);
// ReferenceError: unknownUser is not defined

/**
 * Optional chaining cannot protect against an undeclared root variable.
 */

/**
 * Golden Rule
 * Optional Chaining (?.)
 * Safe property access.
 * Stops when the value being accessed is null or undefined.
 * Returns undefined.
 * It does not prevent every possible error.
 */