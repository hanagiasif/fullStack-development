/**
 * Logical AND Operator (&&)
 * Definition:
 * && returns the first falsy value. If no falsy value is found, it returns the last value.
 * Important:
 * && does not always return a Boolean. It returns the actual operand value.
 */

/**
 * Example 1: Boolean Values
 */
{
    console.log(true && true);   // true
    console.log(true && false);  // false
    console.log(false && true);  // false
    console.log(false && false); // false
}

/**
 * Example 2: Truthy Values
 */
{
    console.log(10 && 20); // 20
}
/**
 * Dry Run:
 * 10 => Truthy
 * 20 => Truthy
 * Koi falsy value nahi mili.
 * Therefore, last value is returned.
 * Result: 20
 */

/**
 * Example 3: Falsy Value
 */
{
    console.log(0 && 20); // 0
}
/**
 * Dry Run:
 * 0 => Falsy
 * JavaScript stops here.
 * Second operand is not evaluated.
 * Result: 0
 * This is called Short-Circuiting.
 */

/**
 * Example 4: String and Number
 */
{
    console.log("Hello" && 100); // 100
}

/**
 * Example 5: Empty String
 */
{
    console.log("" && "Hello"); // ""
}
/**
 * Empty string is falsy.
 * Therefore, it is immediately returned.
 */

/**
 * Example 6: Multiple Operands
 */
{
    console.log("A" && 0 && "B"); // 0
}
/**
 * Dry Run:
 * "A" => Truthy
 * Continue execution.
 * 0 => Falsy
 * Stop execution.
 * Return 0.
 * "B" is not evaluated.
 */

/**
 * Example 7: All Truthy Values
 */
{
    console.log(10 && 20 && 30); // 30
}

/**
 * Example 8: Short-Circuit Evaluation
 */
{
    function test() {
        console.log("Function Called");
    }

    false && test();
}

/**
 * Question: Kya function chalega?
 * No.
 * First operand is false.
 * Therefore, JavaScript does not evaluate the second operand.
 */

/**
 * Golden Rule
 * && => First Falsy Value
 * If there is no falsy value, return the last value.
 */