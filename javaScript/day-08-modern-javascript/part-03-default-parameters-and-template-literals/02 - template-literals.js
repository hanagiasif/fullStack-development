/**
 * Template Literals
 * Template literals are an ES6 feature that allows us to create strings using backticks.
 * They support:
 * - Variable interpolation
 * - Expressions
 * - Multi-line strings
 * - Function calls inside expressions
 */

/**
 * Example 1: String Concatenation (ES5)
 */
{
    const name = "Asif";
    console.log("Hello " + name);
    // Hello Asif
}
/**
 * Ye readable nahi lagta jab string badi ho.
 */

/**
 * Example 2: Template Literals (ES6)
 */
{
    const name = "Asif";

    console.log(`Hello ${name}`);

    // Hello Asif
}
/**
 * Syntax:
 * `Text ${expression}`
 * Dhyan do:
 * Backticks: ``
 * Interpolation: ${}
 */

/**
 * Example 3: Multiple Variables
 */
{
    const name = "Asif";
    const age = 30;

    console.log(
        `My name is ${name} and I am ${age} years old.`
    );

    // My name is Asif and I am 30 years old.
}

/**
 * Example 4: Expressions Inside Template Literals
 */
{
    const a = 10;
    const b = 20;

    console.log(`${a} + ${b} = ${a + b}`);

    // 10 + 20 = 30
}
/**
 * ${} ke andar koi bhi valid JavaScript expression likh sakte ho.
 */

/**
 * Example 5: Function Calls
 */
{
    function square(x) {
        return x * x;
    }

    console.log(`Square is ${square(5)}`);

    // Square is 25
}

/**
 * Example 6: Multi-line Strings
 */
// ES5
{
    const text = "Hello\nWorld";
    console.log(text);
}

// ES6
{
    const text = `Hello
World`;
    console.log(text);
}
/**
 * Output:
 * Hello
 * World
 * Template literals make multi-line strings easier to write.
 */

/**
 * Example 7: Object Properties
 * Real-World React Example
 */
{
    const user = {
        name: "Asif"
    };

    const message = `Welcome ${user.name}`;

    console.log(message);

    // Welcome Asif
}

/**
 * Example 8: Template Literals with Default Parameters
 */
{
    function greet(name = "Guest") {
        return `Hello ${name}`;
    }

    console.log(greet());          // Hello Guest
    console.log(greet("Asif"));    // Hello Asif
    console.log(greet(undefined)); // Hello Guest
    console.log(greet(null));      // Hello null
}
/**
 * Why Hello null?
 * null is an actual value.
 * Therefore, default parameter is not used.
 * Template literal converts null into its string representation.
 * Result: Hello null
 */

/**
 * String Concatenation vs Template Literals
 * Concatenation: "Hello " + name
 * Template Literal: `Hello ${name}`
 * Both produce the same output here.
 * Template literals offer better readability when working with multiple variables and expressions.
 */

/**
 * Advantages of Template Literals
 * 1. Better readability
 * 2. Variable interpolation ${}
 * 3. Expression support
 * 4. Multi-line strings
 * 5. Less string concatenation
 */

/**
 * Golden Rule
 * Template literals use backticks.
 * ${expression} allows us to embed JavaScript expressions inside strings.
 */