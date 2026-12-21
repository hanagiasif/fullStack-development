/**
 * Explicit Type Conversion
 * Definition:
 * Explicit conversion occurs when the developer intentionally converts one
 * data type into another using functions like Number(), String(), or Boolean().
 */

/**
 * Example 1: Number Conversion
 */
{
    console.log(Number("10")); // 10
    console.log(Number("5"));  // 5

    console.log(typeof Number("10")); // number
}

/**
 * Example 2: Number Conversion Rules
 */
{
    console.log(Number(true));      // 1
    console.log(Number(false));     // 0
    console.log(Number(null));      // 0
    console.log(Number(undefined)); // NaN
    console.log(Number(""));        // 0
    console.log(Number(" "));       // 0
    console.log(Number("abc"));     // NaN
}

/**
 * Example 3: String Conversion
 */
{
    console.log(String(100));       // "100"
    console.log(String(true));      // "true"
    console.log(String(false));     // "false"
    console.log(String(null));      // "null"
    console.log(String(undefined)); // "undefined"
    console.log(String([1, 2]));    // "1,2"
}

/**
 * Example 4: Boolean Conversion
 */
{
    console.log(Boolean(100));       // true
    console.log(Boolean(0));         // false
    console.log(Boolean("Asif"));    // true
    console.log(Boolean(""));        // false
    console.log(Boolean("false"));   // true
    console.log(Boolean([]));        // true
    console.log(Boolean({}));        // true
    console.log(Boolean(null));      // false
    console.log(Boolean(undefined)); // false
}

/**
 * Example 5: Implicit vs Explicit Conversion
 */
{
    // Implicit conversion

    const result1 = "10" - 5;

    console.log(result1); // 5

    // Explicit conversion

    const result2 = Number("10") - 5;

    console.log(result2); // 5
}
/**
 * Implicit: JavaScript automatically converts the type.
 * Explicit: Developer intentionally converts the type.
 */

/**
 * Example 6: Explicit Conversion for Addition
 */
{
    const a = "10";
    const b = "20";

    console.log(a + b); // "1020"

    console.log(Number(a) + Number(b)); // 30
}

/**
 * Additional Example: parseInt() vs Number()
 */
{
    console.log(Number("10px"));       // NaN
    console.log(parseInt("10px", 10)); // 10

    console.log(Number("10.5"));       // 10.5
    console.log(parseInt("10.5", 10)); // 10

    console.log(parseFloat("10.5px")); // 10.5
}
/**
 * Number() attempts to convert the entire value.
 * parseInt() parses an integer from the beginning of a string.
 * parseFloat() parses a floating-point number from the beginning of a string.
 */

/**
 * Real-World React Native Example
 * TextInput values are generally strings.
 */

{
    const quantity = "5";
    const price = "100";

    const total = Number(quantity) * Number(price);

    console.log(total); // 500
}

/**
 * Golden Rule
 * Number()  => Convert to number
 * String()  => Convert to string
 * Boolean() => Convert to Boolean
 * Prefer explicit conversion when it makes the intention of the code clearer.
 */