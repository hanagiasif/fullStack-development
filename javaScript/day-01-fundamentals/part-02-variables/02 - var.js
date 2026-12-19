/**
 * Topic 5 - var
 * Now important part starts.
 * Example
 */
var city = "Pune";

/**
 * Characteristics of var
 *
 * 1. Function Scoped
 *
 * Example
 */
function test() {
    var x = 10;
}
// console.log(x);
/**
 * Output * ReferenceError
 * Why?
 * Because x is inside function.
 * Outside function Not accessible.
 *
 * Example
 */

if (true) {
    var x = 10;
}
console.log(x);

/**
 * Output * 10
 * Most beginners expect an error here—but
 * var is not block scoped.
 * Why?
 * Because
 * var ignores block scope.
 * We'll understand block scope later.
 */

/**
 * 2. Can be Redeclared
 */
var name = "Asif";
var name = "Ahmed";
console.log(name);
/**
 * Output  * Ahmed
 * No error.
 */

/**
 * 3. Can be Reassigned
 */
var age = 20;
age = 30;
console.log(age);
/**
 * Output * 30
 */

/**
 * 4. Hoisted
 */
console.log(a);
var a = 10;
/**
 * Output  * undefined
 * We'll study this deeply in the Hoisting section.
 * Real Life Example of var
 * Imagine
 * Office me sab employees ek common whiteboard use karte hain.
 * Koi bhi us par likh sakta hai.Koi bhi erase kar sakta hai.
 * Koi bhi overwrite kar sakta hai. 
 * This is var.
 * No restrictions.
 * Not safe.
 */