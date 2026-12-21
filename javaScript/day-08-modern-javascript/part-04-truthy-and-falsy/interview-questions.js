/**
 * Day 8 - Part 4
 * Truthy and Falsy Values
 * Interview Questions
 */

/**
 * Question 1: What will be the output?
 */
{
    if ([]) {
        console.log("A");
    }

    // A
}
/**
 * Empty array is truthy.
 */

/**
 * Question 2: What will be the output?
 */
{
    if ("") {
        console.log("A");
    } else {
        console.log("B");
    }

    // B
}
/**
 * Empty string is falsy.
 */

/**
 * Question 3: Predict the output.
 */
{
    console.log(Boolean({}));  // true
    console.log(Boolean(""));  // false
    console.log(Boolean(" ")); // true
}

/**
 * Question 4: Homework (Interview Level)
 * Predict the output.
 */
{
    console.log(Boolean([]));        // true
    console.log(Boolean({}));        // true
    console.log(Boolean(0));         // false
    console.log(Boolean("0"));       // true
    console.log(Boolean(""));        // false
    console.log(Boolean(null));      // false
    console.log(Boolean(undefined)); // false
    console.log(Boolean(NaN));       // false
}

/**
 * Question 5: Why is an empty array truthy?
 * Answer:
 * An array is an object in JavaScript.
 * Boolean conversion does not check whether the array contains elements.
 * Therefore, even an empty array is truthy.
 */
{
    console.log(Boolean([])); // true
    console.log([].length);   // 0
}

/**
 * Question 6: Why is an empty object truthy?
 * Answer:
 * Boolean conversion does not check the number of properties in an object.
 * Therefore, an empty object is truthy.
 */

{
    console.log(Boolean({})); // true
}

/**
 * Question 7: Why is "0" truthy while 0 is falsy?
 */
{
    console.log(Boolean(0));   // false
    console.log(Boolean("0")); // true
}
/**
 * 0 is a numeric value.
 *
 * "0" is a non-empty string.
 *
 * Non-empty strings are truthy.
 */

/**
 * Question 8: Mini Challenge from PDF
 * Predict the output.
 */
{
    if ([]) {
        console.log("A");
    }

    if ({}) {
        console.log("B");
    }

    if ("") {
        console.log("C");
    }

    if ("false") {
        console.log("D");
    }

    if (0) {
        console.log("E");
    }

    if ("0") {
        console.log("F");
    }
}
/**
 * Output:
 *
 * A
 * B
 * D
 * F
 *
 * Explanation:
 *
 * A => [] is truthy.
 * B => {} is truthy.
 * C => "" is falsy. Not printed.
 * D => "false" is a non-empty string.
 * E => 0 is falsy. Not printed.
 * F => "0" is a non-empty string.
 */

/**
 * Question 9: Does truthy mean strictly equal to true?
 */
{
    console.log(Boolean(10)); // true
    console.log(10 === true); // false

    console.log(Boolean([])); // true
    // console.log([] === true); // false
}
/**
 * Truthiness and strict equality
 * are different concepts.
 */

/**
 * Question 10:
 * How many falsy primitive values are there in JavaScript?
 * Answer:
 * There are eight: false, 0, -0, 0n, "", null, undefined, NaN.
 * Additional browser-specific exception: document.all
 */


/**
 * 30-Second Interview Answer
 * What are truthy and falsy values?
 * Truthy values are values that evaluate to true in a Boolean context.
 * Falsy values are values that evaluate to false in a Boolean context.
 * JavaScript performs Boolean conversion when evaluating conditions.
 * Empty arrays, empty objects and non-empty strings are truthy values.
 */

/**
 * Golden Rule
 * Truthy is not the same as true.
 * Falsy is not the same as false.
 * Empty arrays and empty objects are truthy.
 * Non-empty strings are truthy, even "0" and "false".
 */