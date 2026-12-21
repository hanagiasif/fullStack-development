/**
 * Day 8 - Part 7
 * Logical Operators
 * Interview Questions
 */

/**
 * Question 1:
 *
 * What will be the output?
 */
{
    console.log(100 && 200); // 200
}

/**
 * Question 2:
 *
 * What will be the output?
 */
{
    console.log(0 || 200); // 200
}

/**
 * Question 3:
 *
 * What will be the output?
 */
{
    console.log(!"Hello"); // false
}

/**
 * Question 4:
 *
 * What will be the output?
 */
{
    console.log(!!"Hello"); // true
}

/**
 * Question 5:
 *
 * Homework (Interview Level)
 *
 * Predict the output.
 */
{
    console.log(5 && 10); // 10
    console.log(0 && 10); // 0

    console.log(5 || 10); // 5
    console.log(0 || 10); // 10

    console.log(![]);  // false
    console.log(!![]); // true

    console.log("" || "Guest"); // Guest
    console.log("" && "Guest"); // ""
}

/**
 * Question 6:
 *
 * Mini Challenge (Interview Favorite)
 */
{
    console.log("A" && 0 && "B"); // 0
}
/**
 * Dry Run:
 *
 * "A" => Truthy
 *
 * Continue.
 *
 * 0 => Falsy
 *
 * Stop.
 *
 * "B" is not evaluated.
 *
 * Final Result: 0
 */

/**
 * Question 7:
 *
 * Predict the output.
 */
{
    console.log("" || null || "Hello");

    // Hello
}
/**
 * Dry Run:
 *
 * ""      => Falsy
 * null    => Falsy
 * "Hello" => Truthy
 *
 * Final Result: Hello
 */

/**
 * Question 8:
 *
 * Predict the output.
 */
{
    console.log(!!""); // false
}
/**
 * Boolean("") => false
 *
 * !false => true
 *
 * !true => false
 *
 * Final Result: false
 */

/**
 * Question 9:
 *
 * Predict the output.
 */
{
    console.log(!!"0"); // true
}
/**
 * "0" is a non-empty string.
 *
 * Boolean("0") => true
 *
 * Final Result: true
 */

/**
 * Question 10:
 *
 * Do && and || always return
 * true or false?
 */
{
    console.log(100 && 200); // 200
    console.log(0 || 500);   // 500
}
/**
 * No.
 *
 * They return actual operand values,
 * not necessarily Boolean values.
 */

/**
 * Question 11:
 *
 * Will the function execute?
 */
{
    function test() {
        console.log("Function Called");
    }

    false && test();
    true || test();
}
/**
 * Output:
 *
 * Nothing.
 *
 * Both expressions use short-circuiting
 * and skip the function call.
 */

/**
 * Question 12:
 *
 * Predict the output when all operands
 * are falsy.
 */
{
    console.log(0 || "" || undefined);

    // undefined
}
/**
 * No truthy value is found.
 *
 * Therefore, the last value is returned.
 */

/**
 * Question 13:
 *
 * Predict the output when all operands
 * are truthy.
 */
{
    console.log(1 && 2 && 3 && 4);

    // 4
}
/**
 * No falsy value is found.
 *
 * Therefore, the last value is returned.
 */

/**
 * Question 14:
 *
 * Difference between ! and !!?
 *
 * ! converts the value to a Boolean
 * and returns its opposite.
 *
 * !! converts the value to its
 * corresponding Boolean value.
 */
{
    console.log(!100);  // false
    console.log(!!100); // true
}

/**
 * Question 15:
 * What is Short-Circuit Evaluation?
 * Short-circuit evaluation means JavaScript stops evaluating a logical expression as soon as its result is determined.
 * && stops at the first falsy operand.
 * || stops at the first truthy operand.
 * Remaining operands are not evaluated.
 */

/**
 * 30-Second Interview Answer
 * How do logical operators work in JavaScript?
 * Logical AND returns the first falsy value or the last value if all values are truthy.
 * Logical OR returns the first truthy value or the last value if all values are falsy.
 * Logical NOT returns the opposite Boolean, while Double NOT converts a value into a Boolean.
 */

/**
 * Golden Rule
 * && => First Falsy, Else Last
 * || => First Truthy, Else Last
 * !  => Opposite Boolean
 * !! => Boolean Conversion
 */