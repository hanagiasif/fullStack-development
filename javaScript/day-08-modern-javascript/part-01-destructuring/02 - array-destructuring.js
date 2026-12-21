/**
 * Array Destructuring
 * Array destructuring allows us to extract values from arrays into separate variables.
 * It works based on position.
 */

/**
 * Example 1: Without Destructuring
 */
{
    const colors = ["Red", "Green", "Blue"];

    const first = colors[0];
    const second = colors[1];

    console.log(first);  // Red
    console.log(second); // Green
}

/**
 * Example 2: With Array Destructuring
 */
{
    const colors = ["Red", "Green", "Blue"];

    const [first, second] = colors;

    console.log(first);  // Red
    console.log(second); // Green
}
/**
 * Equivalent operations:
 * const first = colors[0];
 * const second = colors[1];
 */

/**
 * Example 3: Skipping Values
 */
{
    const colors = ["Red", "Green", "Blue"];

    const [first, , third] = colors;

    console.log(first); // Red
    console.log(third); // Blue
}
/**
 * Dhyan do: const [first, , third] = colors;
 * Beech wala comma second value skip kar raha hai.
 */

/**
 * Example 4: Swapping Two Variables
 * This is a very common interview question.
 */

// Without destructuring
{
    let a = 10;
    let b = 20;

    let temp = a;
    a = b;
    b = temp;

    console.log(a); // 20
    console.log(b); // 10
}

// Using ES6 destructuring
{
    let a = 10;
    let b = 20;

    [a, b] = [b, a];

    console.log(a); // 20
    console.log(b); // 10
}

/**
 * Example 5: Default Values
 */
{
    const arr = [10];

    const [a, b = 20] = arr;

    console.log(a); // 10
    console.log(b); // 20
}

/**
 * Example 6: Missing Values
 */
{
    const arr = [10];

    const [a, b] = arr;

    console.log(a); // 10
    console.log(b); // undefined
}

/**
 * Real-World React Example
 * React mein bahut common: const [count, setCount] = useState(0);
 * Ye bhi array destructuring hai.
 * useState() returns an array containing
 * the current state and a setter function: [0, function]
 * Hum usse destructure kar lete hain.
 */

/**
 * Golden Rule
 * Object Destructuring => Property names
 * Array Destructuring  => Position
 * Array destructuring mein order matter karta hai.
 */