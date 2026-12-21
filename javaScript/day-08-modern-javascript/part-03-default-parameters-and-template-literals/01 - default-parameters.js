/**
 * Default Parameters
 * Default parameters allow us to assign default values to function parameters.
 * Agar argument pass nahi hua ya undefined hua, to default value use hogi.
 */

/**
 * Example 1: Without Default Parameters
 */
{
    function greet(name) {
        console.log("Hello", name);
    }

    greet("Asif"); // Hello Asif

    greet(); // Hello undefined
}

/**
 * Example 2: Old ES5 Approach
 * ES6 se pehle log aise likhte the.
 */
{
    function greet(name) {
        name = name || "Guest";

        console.log("Hello", name);
    }

    greet();       // Hello Guest
    greet("Asif"); // Hello Asif
}
/**
 * Ye kaam karta tha, lekin perfect nahi tha.
 * Because the OR operator also uses the fallback value for other falsy values.
 */

/**
 * Example 3: ES6 Default Parameters
 */
{
    function greet(name = "Guest") {
        console.log("Hello", name);
    }

    greet();       // Hello Guest
    greet("Asif"); // Hello Asif
}
/**
 * Syntax:
 * function demo(parameter = defaultValue) {
 * }
 * Agar argument pass nahi hua ya undefined hua, to default value use hogi.
 */

/**
 * Example 4: Default Parameter with Multiple Arguments
 */
{
    function sum(a, b = 10) {
        console.log(a + b);
    }

    sum(5);     // 15
    sum(5, 20); // 25
}
/**
 * Dry Run:
 * sum(5)
 * a = 5
 * b = 10 (Default value)
 * Answer = 15
 * sum(5, 20)
 * a = 5
 * b = 20
 * Answer = 25
 * Default value is ignored because
 * an argument has been provided.
 */

/**
 * Example 5: undefined vs null
 * Important Interview Question
 */
{
    function sum(a, b = 10) {
        console.log(a + b);
    }

    sum(5, undefined); // 15
    sum(5, null);      // 5
}
/**
 * Why?
 * sum(5, undefined)
 * a = 5
 * b = 10 (Default value)
 * Result = 15
 * sum(5, null)
 * a = 5
 * b = null
 * Default value is not used.
 * During numeric addition null is converted to 0.
 * 5 + null = 5
 * null aur undefined same nahi hote.
 */

/**
 * Example 6: Multiple Default Parameters
 */
{
    function demo(a = 1, b = 2) {
        console.log(a, b);
    }

    demo();             // 1 2
    demo(10);           // 10 2
    demo(10, 20);       // 10 20
    demo(undefined, 5); // 1 5
}

/**
 * Example 7: Default Values with Falsy Values 
 * Very Important Interview Question
 */
{
    function demo(value = 100) {
        console.log(value);
    }

    demo(0);         // 0
    demo(false);     // false
    demo("");        // ""
    demo(null);      // null
    demo(undefined); // 100
    demo();          // 100
}
/**
 * Difference Between undefined and null
 * undefined:
 * Usually represents a missing or  unassigned value.
 * null:
 * Usually represents an intentionally empty value.
 * null is an actual value.
 * It is not undefined.
 */

/**
 * Interview Rule
 * Default parameter is used when:
 * - Argument is not provided.
 * - Argument is explicitly undefined.
 * Default parameter is NOT used for:
 * - null
 * - 0
 * - false
 * - "" (empty string)
 * - NaN
 */

/**
 * Golden Rule
 * Default parameters are triggered only by undefined.
 * They are not triggered by all falsy values.
 */