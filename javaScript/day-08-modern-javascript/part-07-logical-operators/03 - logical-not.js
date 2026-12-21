/**
 * Logical NOT Operator (!)
 * Definition:
 * The NOT operator converts a value into a Boolean and returns the opposite Boolean value.
 * ! pehle value ko Boolean mein convert karta hai. Fir uska opposite return karta hai.
 */

/**
 * Example 1: Boolean Values
 */
{
    console.log(!true);  // false
    console.log(!false); // true
}

/**
 * Example 2: Truthy Number
 */
{
    console.log(!100); // false
}
/**
 * Dry Run:
 * Boolean(100)
 * true
 * !true
 * false
 */

/**
 * Example 3: Falsy Number
 */
{
    console.log(!0); // true
}
/**
 * Boolean(0) => false
 * !false => true
 */

/**
 * Example 4: Empty Array
 */
{
    console.log(![]); // false
}
/**
 * Dry Run:
 * Boolean([]) => true
 * !true => false
 * Empty array is truthy.
 */

/**
 * Example 5: Empty Object
 */
{
    console.log(!{}); // false
}

/**
 * Example 6: Strings
 */
{
    console.log(!"Hello"); // false
    console.log(!"");      // true
    console.log(!"0");     // false
    console.log(!"false"); // false
}

/**
 * Example 7: null and undefined
 */
{
    console.log(!null);      // true
    console.log(!undefined); // true
    console.log(!NaN);       // true
}

/**
 * Example 8: Checking Login Status
 */
{
    const isLoggedIn = false;

    if (!isLoggedIn) {
        console.log("Please login");
    }

    // Please login
}

/**
 * Golden Rule
 * Truthy value + ! => false
 * Falsy value + !  => true
 * The NOT operator always returns a Boolean value.
 */