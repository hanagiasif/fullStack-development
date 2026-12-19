/**
 * Topic 6 - let
 *
 * Example
 */
let city = "Pune";
/**
 * Characteristics
 * 1. Block Scoped
 *
 * Example
 */
if (true) {
    let age = 25;
}
// console.log(age);
/**
 * Output * ReferenceError
 * Why?
 * Because
 * let follows block scope.
 * Real Life Example
 * Imagine
 * Office me Every employee has their own locker.
 * Only owner can open it.
 * Outside person Cannot access.
 * That's let.
 */

/**
 * 2. Cannot Redeclare
 */
// let age = 20;
// let age = 30;

/**
 * Output * SyntaxError
 * Why?
 * Because
 * Same variable Cannot be declared twice in the same scope.
 */

/**
 * 3. Can Reassign
 */
let age = 20;
age = 40;
console.log(age);
/**
 * Output * 40
 */

/**
 * 4. Hoisted
 * Yes.
 * Most people think, let is not hoisted.
 * Wrong.
 * It is hoisted.
 * But
 * it stays inside Temporal Dead Zone.
 * We'll study this shortly.
 */