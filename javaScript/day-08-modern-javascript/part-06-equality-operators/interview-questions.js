/**
 * Day 8 - Part 6
 * Equality Operators
 * Interview Questions
 */

/**
 * Question 1:What will be the output?
 */

{
    console.log(10 == "10"); // true
}

/**
 * Question 2: What will be the output?
 */

{
    console.log(10 === "10"); // false
}

/**
 * Question 3: What will be the output?
 */

{
    console.log(null == undefined); // true
}


/**
 * Question 4: Homework (Interview Level)
 * Predict the output.
 */
{
    console.log(false == "");  // true
    console.log(false === ""); // false

    console.log([] == "");     // true
    // console.log([] === "");    // false

    console.log([1] == 1);     // true
    // console.log([1] === 1);    // false
}

/**
 * Question 5: Why is false == "" true?
 */
{
    console.log(false == ""); // true
}
/**
 * Dry Run:
 *
 * false == ""
 *
 * 0 == ""
 *
 * 0 == 0
 *
 * Result: true
 */

/**
 * Question 6: Why is [] == false true even though [] is truthy?
 */
{
    console.log(Boolean([])); // true
    console.log([] == false); // true
}
/**
 * Boolean conversion and loose equality follow different conversion rules.
 *
 * Boolean([]) => true
 *
 * But in loose equality:
 *
 * [] == false
 * [] == 0
 * "" == 0
 * 0 == 0
 *
 * Result: true
 */

/**
 * Question 7: Classic Interview Question
 *
 * Predict the output.
 */
{
    console.log([] == ![]); // true
}
/**
 * Step-by-Step Dry Run
 *
 * Step 1:
 *
 * ![] executes first.
 *
 * Boolean([]) => true
 *
 * !true => false
 *
 *
 * Step 2:
 *
 * [] == false
 *
 * Boolean false is converted to 0.
 *
 * [] == 0
 *
 *
 * Step 3:
 *
 * Array is converted into a primitive.
 *
 * [].toString() => ""
 *
 * "" == 0
 *
 *
 * Step 4:
 *
 * Empty string is converted to a number.
 *
 * Number("") => 0
 *
 * 0 == 0
 *
 *
 * Final Result:
 *
 * true
 */

/**
 * Question 8: Mini Challenge
 * Predict the output.
 */
{
    console.log("5" == 5);          // true
    console.log("5" === 5);         // false
    console.log(null == 0);         // false
    console.log(null == undefined); // true
}

/**
 * Question 9: Are objects compared by value or by reference?
 */
{
    const obj1 = {
        name: "Asif"
    };

    const obj2 = {
        name: "Asif"
    };

    const obj3 = obj1;

    console.log(obj1 == obj2);  // false
    console.log(obj1 === obj2); // false
    console.log(obj1 === obj3); // true
}
/**
 * Objects are compared by reference when both operands are objects.
 */

/**
 * Question 10: Predict the output.
 */
{
    const arr1 = [1, 2];
    const arr2 = [...arr1];

    console.log(arr1 === arr2); // false
}
/**
 * Spread creates a new array.
 * Both arrays contain the same values, but their references are different.
 */


/**
 * Question 11: Why is null == 0 false?
 */
{
    console.log(Number(null)); // 0

    console.log(null == 0); // false
}
/**
 * Numeric conversion and loose equality have different conversion rules.
 * Loose equality does not convert null into 0 in this comparison.
 */

/**
 * Question 12: Is NaN equal to itself?
 */
{
    console.log(NaN == NaN);  // false
    console.log(NaN === NaN); // false

    console.log(Number.isNaN(NaN)); // true
}

/**
 * Question 13: Difference between === and Object.is()
 */
{
    console.log(NaN === NaN);        // false
    console.log(Object.is(NaN, NaN)); // true

    console.log(0 === -0);        // true
    console.log(Object.is(0, -0)); // false
}
/**
 * Object.is() differs from strict equality in the handling of NaN and signed zero.
 * React also uses Object.is() when comparing Hook dependency values.
 */

/**
 * 30-Second Interview Answer
 * What is the difference between == and ===?
 * == performs loose equality and may convert types before comparison.
 * === performs strict equality without type coercion.
 * Therefore, === is generally recommended in JavaScript.
 */

/**
 * Golden Rule
 * Don't memorize weird outputs.
 * Understand the conversion rules.
 * 1. Check operand types.
 * 2. Check the equality operator.
 * 3. Apply coercion rules if necessary.
 * 4. Compare the resulting values.
 */