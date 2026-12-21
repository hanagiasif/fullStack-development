/**
 * Type Coercion (Implicit Type Conversion)
 * Definition:
 * Type Coercion is the automatic conversion of one data type into another by JavaScript.
 *
 * Simple Hindi:
 * Jab JavaScript khud decide karta hai ki ek type ko dusre type mein convert karna hai,
 * use Type Coercion kehte hain.
 */

/**
 * Rule 1: + Operator
 * If either operand is a string after primitive conversion, the + operator performs string concatenation.
 */

/**
 * Example 1:
 */
{
    console.log("5" + 2); // "52"
}
/**
 * Internally: "5" + 2
 * JavaScript converts 2 into "2".
 * "5" + "2"
 * Result: "52"
 * Return type: string
 */

/**
 * Example 2:
 */
{
    console.log(2 + "5"); // "25"
}
/**
 * Internally: "2" + "5"
 * Result: "25"
 */

/**
 * Example 3:
 */
{
    console.log("Hello " + "Asif");

    // Hello Asif
}
/**
 * Rule 2: -, *, / Operators
 * These operators do not perform string concatenation.
 * They perform numeric operations.
 * Therefore, JavaScript converts numeric strings into numbers.
 */

{
    console.log("5" - 2);  // 3
    console.log("5" * 2);  // 10
    console.log("10" / 2); // 5
    console.log("5" - "2"); // 3
}
/**
 * Dry Run: "5" - "2"
 * Number("5") - Number("2")
 * 5 - 2
 * Result: 3
 */

/**
 * Rule 3: Invalid Number Conversion
 */
{
    console.log("abc" - 2); // NaN
}
/**
 * Internally: Number("abc")
 * NaN
 * NaN - 2
 * Result: NaN
 */

/**
 * Rule 4: Boolean Conversion
 * During numeric conversion:
 * true  => 1
 * false => 0
 */
{
    console.log(true + 1);  // 2
    console.log(false + 1); // 1
}
/**
 * Internally:
 * true + 1
 * 1 + 1
 * Result: 2
 * false + 1
 * 0 + 1
 * Result: 1
 */

/**
 * Rule 5: null Conversion
 */
{
    console.log(null + 5); // 5
}
/**
 * Internally:
 * Number(null) => 0
 * 0 + 5
 * Result: 5
 * null number conversion mein 0 ban jata hai.
 */

/**
 * Rule 6: undefined Conversion
 */
{
    console.log(undefined + 5); // NaN
}
/**
 * Internally:
 * Number(undefined) => NaN
 * NaN + 5
 * Result: NaN
 */

/**
 * Rule 7: Empty String with + Operator
 */
{
    const result = "" + 5;

    console.log(result);        // "5"
    console.log(typeof result); // string
}
/**
 * Dhyan do:
 * Ye number 5 nahi hai.
 * Ye string hai: "5"
 * Internally:
 * "" + "5"
 * Result: "5"
 */

/**
 * Rule 8: Empty String with - Operator
 */
{
    console.log("" - 5); // -5
}
/**
 * Internally:
 * Number("") => 0
 * 0 - 5
 * Result: -5
 */

/**
 * Rule 9: Array Conversion
 * Important Interview Question
 */

{
    const result = [] + [];

    console.log(result);        // ""
    console.log(typeof result); // string
}
/**
 * Kyun?
 * Ordinary arrays are converted to primitive values before addition.
 * [].toString()
 * Result: ""
 * Therefore:
 * [] + []
 * "" + ""
 * Result: ""
 */

/**
 * Example: Non-Empty Arrays
 */
{
    console.log([1, 2] + [3, 4]);

    // "1,23,4"
}
/**
 * Internally:
 * [1, 2].toString() => "1,2"
 * [3, 4].toString() => "3,4"
 * "1,2" + "3,4"
 * Result: "1,23,4"
 */

/**
 * Rule 10: Object Conversion
 */
{
    console.log({} + {});

    // "[object Object][object Object]"
}
/**
 * Ordinary objects are converted to primitive values before addition.
 * In this expression:
 * "[object Object]" + "[object Object]"
 * Note:
 * A standalone {} + {} expression can be parsed differently from console.log({} + {}).
 */

/**
 * Golden Rule
 * + with a string: String concatenation.
 * -, *, /:
 * Numeric operations.
 * true      => 1
 * false     => 0
 * null      => 0
 * undefined => NaN
 * ""        => 0
 * These conversions apply in numeric contexts.
 */