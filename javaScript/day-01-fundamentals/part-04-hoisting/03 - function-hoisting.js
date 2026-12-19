/**
 * Function Hoisting
 * Example
 */
greet();
function greet() {
    console.log("Hello");
}
/**
 * Output * Hello
 * WHY?
 * Memory Phase
 * greet → complete function
 * Execution
 * greet()
 *      ↓
 * Function mil gaya
 *      ↓
 * Execute
 * Interview Answer
 * Function declarations are fully hoisted during the Memory Creation Phase.
 * The complete function object is available before execution starts, so it can be invoked before its declaration.
 */

/**
 * Function Expression
 * Example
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
 * Current value * undefined
 * JavaScript tries to call: * undefined();
 * Output * TypeError: * sayHello is not a function
 */

/**
 * Difference
 * Function Declaration
 * function greet(){}
 * Memory
 * greet → complete function
 * Can call before declaration? * Yes
 *
 * Function Expression
 * var greet = function(){}
 * Memory
 * greet → undefined
 * Can call before declaration? * No
 */

/**
 * Interview Trick Question
 */

// sayHi();
var sayHi = () => {
    console.log("Hi");
};
/**
 * Output?
 * TypeError
 * Why? Arrow function bhi Function Expression hai.
 *
 * Summary Table
 *
 * Declaration           Initial Value
 * ---------------------------------------
 * var                   undefined
 * let                   TDZ
 * const                 TDZ
 * Function Declaration  Complete Function
 * Function Expression   undefined (var)
 *
 *
 * Before Declaration
 * ---------------------------------------
 * var                   undefined
 * let                   ReferenceError
 * const                 ReferenceError
 * Function Declaration  Works
 * Function Expression   TypeError (var)
 */