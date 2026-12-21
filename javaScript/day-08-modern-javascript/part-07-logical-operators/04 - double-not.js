/**
 * Double NOT (!!)
 * Definition:
 * Double NOT is used to convert any value into a Boolean.
 * It applies the logical NOT operator twice.
 */

/**
 * Example 1: Truthy Number
 */
{
    console.log(!!100); // true
}
/**
 * Dry Run:
 * Boolean(100) => true
 * !true => false
 * !false => true
 * Final Result: true
 */

/**
 * Example 2: Falsy Number
 */
{
    console.log(!!0); // false
}
/**
 * Dry Run:
 * Boolean(0) => false
 * !false => true
 * !true => false
 * Final Result: false
 */

/**
 * Example 3: Strings
 */
{
    console.log(!!"Hello"); // true
    console.log(!!"");      // false
    console.log(!!"0");     // true
    console.log(!!"false"); // true
}

/**
 * Example 4: Arrays and Objects
 */
{
    console.log(!![]); // true
    console.log(!!{}); // true
}
/**
 * Empty arrays and ordinary objects
 * are truthy values.
 */

/**
 * Example 5: Other Falsy Values
 */
{
    console.log(!!null);      // false
    console.log(!!undefined); // false
    console.log(!!NaN);       // false
}

/**
 * Example 6: Double NOT vs Boolean()
 */
{
    const value = 100;

    console.log(!!value);       // true
    console.log(Boolean(value)); // true
}
/**
 * Both produce the same Boolean result.
 */

/**
 * Example 7: Real-World React Example
 */
{
    const user = {
        name: "Asif"
    };

    const isLoggedIn = !!user;

    console.log(isLoggedIn); // true
}

/**
 * Example 8: Checking Whether an Array Contains Elements
 */
{
    const users = [];

    console.log(!!users);        // true
    console.log(!!users.length); // false
}
/**
 * users is an array, so it is truthy.
 * users.length is 0, so it is falsy.
 */

/**
 * Golden Rule
 * !value  => Opposite Boolean
 * !!value => Boolean conversion
 * !!value produces the same result as Boolean(value).
 */