/**
 * Short-Circuit Evaluation
 * Definition:
 * Short-circuiting occurs when JavaScript stops evaluating a logical expression once its result is determined.
 * Logical operators evaluate operands from left to right.
 */

/**
 * Example 1: AND Short-Circuiting
 */
{
    function test() {
        console.log("Function Called");
    }

    false && test();
}
/**
 * No output.
 * First operand is falsy.
 * Therefore, test() is not executed.
 */

/**
 * Example 2: AND with Truthy Value
 */
{
    function test() {
        console.log("Function Called");
    }

    true && test();

    // Function Called
}

/**
 * Example 3: OR Short-Circuiting
 */
{
    function test() {
        console.log("Function Called");
    }

    true || test();
}
/**
 * No output.
 * First operand is truthy.
 * Therefore, test() is not executed.
 */

/**
 * Example 4: OR with Falsy Value
 */
{
    function test() {
        console.log("Function Called");
    }

    false || test();

    // Function Called
}

/**
 * Example 5: Function Returning a Value
 */
{
    function getValue() {
        console.log("Function Called");

        return 100;
    }

    const result = 0 && getValue();

    console.log(result); // 0
}
/**
 * getValue() is not executed.
 * Because the first operand is falsy.
 */

/**
 * Example 6: Default Values
 */
{
    function getDefault() {
        console.log("Getting default value");

        return "Guest";
    }

    const name = "Asif" || getDefault();

    console.log(name); // Asif
}
/**
 * getDefault() is not executed.
 * Because "Asif" is already truthy.
 */

/**
 * Example 7: Safe Property Access Before Optional Chaining
 */
{
    const user = null;

    const name = user && user.name;

    console.log(name); // null
}
/**
 * user is null.
 * Therefore, user.name is not evaluated.
 * This prevents a property-access error.
 * Optional Chaining provides a cleaner solution, which we will cover in Part 8.
 */

/**
 * Example 8: React Conditional Rendering
 * isLoggedIn && <Dashboard />
 * If isLoggedIn is true:
 * Dashboard element is evaluated.
 * If isLoggedIn is false:
 * Dashboard element is not evaluated.
 * This is commonly called short-circuit rendering.
 */

/**
 * Example 9: React Rendering Interview Trap
 * const count = 0;
 * count && <Text>Items Available</Text>
 * Result of the expression: 0
 * React may render 0 on the screen.
 * Better approach:
 * count > 0 && <Text>Items Available</Text>
 */

/**
 * Example 10: Operator Precedence
 */
{
    console.log(true || false && false); // true
}

/**
 * Logical AND has higher precedence than OR.
 * Equivalent grouping: true || (false && false)
 * Since true is truthy, the right-hand expression is not evaluated.
 */

/**
 * Golden Rule
 * AND: Stop when a falsy operand is found.
 * OR: Stop when a truthy operand is found.
 * Remaining operands are not evaluated once the result is determined.
 */