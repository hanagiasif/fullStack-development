/**
 * Topic 7 - const
 *
 * Example
 */
const PI = 3.14;
/**
 * Characteristics
 * 1. Block Scoped
 * Same as let.
 *
 * 2. Cannot Redeclare
 */
// const a = 10;
// const a = 20;
/**
 * Error.
 *
 * 3. Cannot Reassign
 */
const a = 10;
// a = 20;
/**
 * Output * TypeError
 *
 * 4. Must Initialize Immediately
 * Wrong
// const b;
// b = 10;
/**
 * Output * SyntaxError
 *
 * Correct
 */
const b = 10;

/**
 * Important Interview Question
 *
 * Interviewer
 *
 * Why must const be initialized immediately?
 * Simple answer:
 * Because const creates a constant binding. JavaScript needs its value at the time of declaration,
 * and after that the binding cannot point to another value.
 *
 * Biggest Myth
 * Many developers say const means immutable.
 * Wrong.
 * const means
 * the variable binding cannot be changed.
 * The value itself may still be mutable.
 *
 * Example
 */

const user = {
    name: "Asif"
};
user.name = "Ahmed";
console.log(user);
/**
 * Output
 * {
 *     name: "Ahmed"
 * }
 *
 * Question
 * Why didn't JavaScript throw an error?
 * Answer
 * Because * Object reference didn't change.
 * Only property changed.
 *
 * If you do
// user = {};
/**
 * Now * Error.
 * Because Reference changed.
 */