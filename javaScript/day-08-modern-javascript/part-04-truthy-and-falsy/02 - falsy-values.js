/**
 * Falsy Values
 * Definition:
 * A falsy value is a value that evaluates to false when converted to a Boolean.
 * JavaScript has eight standard falsy primitive values:
 * 1. false
 * 2. 0
 * 3. -0
 * 4. 0n (BigInt zero)
 * 5. "" (Empty string)
 * 6. null
 * 7. undefined
 * 8. NaN
 */

/**
 * Example 1: Number Zero
 */
{
    if (0) {
        console.log("Hello");
    }

    console.log("End");

    // End
}
/**
 * Kyun?
 * Boolean(0)
 * Result: false
 * Therefore, if block is skipped.
 */

/**
 * Example 2: Empty String
 */
{
    if ("") {
        console.log("Hi");
    }

    console.log("End");

    // End
}
/**
 * Boolean("") => false
 */

/**
 * Example 3: null
 */
{
    if (null) {
        console.log("Hello");
    }

    console.log("End");

    // End
}
/**
 * Boolean(null) => false
 */

/**
 * Example 4: undefined
 */
{
    if (undefined) {
        console.log("Hello");
    }

    console.log("End");

    // End
}
/**
 * Boolean(undefined) => false
 */

/**
 * Example 5: NaN
 */
{
    if (NaN) {
        console.log("Hello");
    }

    console.log("End");

    // End
}
/**
 * Boolean(NaN) => false
 */

/**
 * Example 6: Boolean false
 */
{
    if (false) {
        console.log("Hello");
    }

    console.log("End");

    // End
}

/**
 * Example 7: Negative Zero
 */
{
    console.log(Boolean(-0)); // false
}

/**
 * Example 8: BigInt Zero
 */
{
    console.log(Boolean(0n)); // false
    console.log(Boolean(1n)); // true
}

/**
 * Example 9: All Falsy Values
 */
{
    console.log(Boolean(false));     // false
    console.log(Boolean(0));         // false
    console.log(Boolean(-0));        // false
    console.log(Boolean(0n));        // false
    console.log(Boolean(""));        // false
    console.log(Boolean(null));      // false
    console.log(Boolean(undefined)); // false
    console.log(Boolean(NaN));       // false
}

/**
 * Example 10: Boolean Conversion
 */
{
    const value = "";

    if (value) {
        console.log("Truthy");
    } else {
        console.log("Falsy");
    }

    // Falsy
}
/**
 * JavaScript performs Boolean conversion when evaluating a condition.
 * Conceptually:
 * if (value)
 * Behaves like:
 * if (Boolean(value))
 */

/**
 * Interview Note:
 * A value being falsy does not mean it is strictly equal to false.
 */
{
    console.log(Boolean(0)); // false
    console.log(0 === false); // false

    console.log(Boolean(null)); // false
    console.log(null === false); // false
}

/**
 * Golden Rule
 * Remember all eight falsy primitive values.
 * Almost everything else is truthy.
 * A legacy browser-specific exception is document.all.
 */