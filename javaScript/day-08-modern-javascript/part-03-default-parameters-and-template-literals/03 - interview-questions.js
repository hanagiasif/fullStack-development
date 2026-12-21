/**
 * Day 8 - Part 3
 * Default Parameters and Template Literals
 * Interview Questions
 */

/**
 * Question 1: What will be the output?
 */
{
    function greet(name = "Guest") {
        console.log(name);
    }

    greet(); // Guest
}

/**
 * Question 2: What will be the output?
 */
{
    function sum(a, b = 5) {
        console.log(a + b);
    }

    sum(10); // 15
}

/**
 * Question 3: What will be the output?
 */
{
    const name = "Asif";

    console.log(`Hello ${name}`);

    // Hello Asif
}

/**
 * Question 4: Predict the output.
 */
{
    function demo(a = 10, b = 20) {
        console.log(`Sum = ${a + b}`);
    }

    demo();             // Sum = 30
    demo(5);            // Sum = 25
    demo(5, 15);        // Sum = 20
    demo(undefined, 30); // Sum = 40
}
/**
 * Dry Run
 *
 * Function Call          a      b      Sum
 * -----------------------------------------
 * demo()                 10     20     30
 * demo(5)                5      20     25
 * demo(5, 15)            5      15     20
 * demo(undefined, 30)    10     30     40
 * -----------------------------------------
 *
 * undefined triggers the default value.
 */

/**
 * Question 5: What happens if we pass null?
 */
{
    function demo(a = 10, b = 20) {
        console.log(`Sum = ${a + b}`);
    }

    demo(null, 30); // Sum = 30
}
/**
 * Because:
 *
 * a = null
 * b = 30
 *
 * Default value is not used.
 *
 * null + 30 = 30
 */

/**
 * Question 6: What will be the output?
 */
{
    const first = "Asif";
    const last = "Ahmed";

    console.log(`${first} ${last}`);

    // Asif Ahmed
}

/**
 * Question 7: Most Important Interview Trap
 */
{
    function greet(name = "Guest") {
        return `Hello ${name}`;
    }

    console.log(greet(undefined)); // Hello Guest
    console.log(greet(null));      // Hello null
}
/**
 * First Call:
 *
 * greet(undefined)
 *
 * name = undefined
 *
 * Default value is used.
 *
 * name = "Guest"
 *
 * Result:
 *
 * Hello Guest
 *
 *
 * Second Call:
 *
 * greet(null)
 *
 * name = null
 *
 * Default value is not used.
 *
 * Template literal converts null into "null".
 *
 * Result:
 *
 * Hello null
 */

/**
 * Question 8: Predict the output.
 */
{
    function demo(value = "Default") {
        console.log(value);
    }

    demo(false);     // false
    demo(0);         // 0
    demo("");        // ""
    demo(null);      // null
    demo(undefined); // Default
}
/**
 * Default parameters are only triggered
 * when the argument is undefined.
 *
 * They are not triggered by all falsy values.
 */

/**
 * Question 9: Difference between ES5 fallback and ES6 default parameters.
 */
{
    function oldApproach(value) {
        value = value || 100;

        console.log(value);
    }

    function newApproach(value = 100) {
        console.log(value);
    }

    oldApproach(0);     // 100
    newApproach(0);     // 0

    oldApproach(false); // 100
    newApproach(false); // false

    oldApproach(null);  // 100
    newApproach(null);  // null
}

/**
 * The OR operator uses the fallback for falsy values.
 * Default parameters use the default value only for undefined.
 */

/**
 * Question 10:
 * What are the advantages of Template Literals?
 * Answer:
 * - Better readability
 * - Variable interpolation
 * - Expression support
 * - Multi-line strings
 * - Less string concatenation
 */

/**
 * 30-Second Interview Answer
 * What are default parameters?
 * Default parameters allow us to assign default values to function parameters.
 * The default value is used when an argument is omitted or explicitly undefined.
 * It is not used for null or other falsy values.
 */

/**
 * 30-Second Interview Answer
 * What are Template Literals?
 * Template literals are an ES6 feature that allows us to create strings using backticks.
 * They support variable interpolation, embedded expressions and multi-line strings.
 */

/**
 * Golden Rule
 * Default Parameters:
 * undefined => Default value
 * null      => Original value
 * Template Literals:
 * Backticks + ${expression}
 */