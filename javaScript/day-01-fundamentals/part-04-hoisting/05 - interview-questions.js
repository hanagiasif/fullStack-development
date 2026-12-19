/**
 * Question 1
 */
console.log(a);
var a = 5;
console.log(a);
/**
 * Output
 * undefined
 * 5
 *
 * Interview Explanation
 * Memory Creation Phase
 * Global Memory
 * a → undefined
 * Execution Phase
 * console.log(a);
 * Output * undefined
 * Next * var a = 5;
 * Memory * a → 5
 * Next
 * console.log(a);
 * Output * 5
 */

/**
 * Question 2
 */

{
    // console.log(a);
    let a = 5;
}
/**
 * Better Interview Answer
 * During the Memory Creation Phase,
 * let a is hoisted but remains uninitialized in the Temporal Dead Zone.
 *
 * When console.log(a) executes before initialization,
 * JavaScript finds the local variable but cannot access it, 
 * so it throws a ReferenceError.
 */

/**
 * Question 3
 */
hello();
function hello() {
    console.log("Hello");
}
/**
 * Output * Hello
 *
 * Interview Answer
 * Function declarations are fully hoisted during the Memory Creation Phase.
 * The complete function object is available before execution starts, so it can be invoked before its declaration.
 */

/**
 * Question 4
 */
// sayHello();
var sayHello = function () {
    console.log("Hello");
};
/**
 * Memory
 * sayHello → undefined
 * Execution
 * sayHello();
 * JavaScript internally try karti hai: undefined();
 * Lekin undefined function nahi hai
 * Isliye error aata hai: TypeError: sayHello is not a function
 * Ye ReferenceError nahi, TypeError hai.
 */

/**
 * Ek Bahut Important Difference
 *
 * Variable hi exist nahi karta:
 *
 * ReferenceError
 *
 * Variable exist karta hai, but function nahi
 * hai aur usse call karte ho:
 *
 * TypeError
 *
 * Example 1
 */

// test();

/**
 * Output
 *
 * ReferenceError: test is not defined
 *
 * Kyun?
 *
 * test
 *
 * Exist hi nahi karta
 */


/**
 * Example 2
 */

var testFunction;

// testFunction();

/**
 * Output
 *
 * TypeError: testFunction is not a function
 *
 * Kyun?
 *
 * testFunction → undefined
 *
 * Exists
 *
 * Function nahi hai.
 */



var a = 10;

function test() {
    console.log(a);

    function a() {}

    console.log(a);

    var a = 20;

    console.log(a);
}

test();

/**
 * Is question me hai:
 *
 * Function Hoisting
 * Variable Hoisting
 * Shadowing
 * Execution Context
 *
 * Iska answer guess mat karna.
 *
 * Use ye format:
 *
 * Memory Creation Phase
 *
 * Execution Phase
 *
 * Output
 *
 * WHY?
 */