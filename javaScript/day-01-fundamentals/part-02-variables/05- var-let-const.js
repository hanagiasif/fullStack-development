/**
 * Easy Way to Remember
 *
 * Feature          var       let       const
 * -------------------------------------------
 * Scope            Function  Block     Block
 * Redeclare        Yes       No        No
 * Reassign         Yes       Yes       No
 * Hoisted          Yes       Yes       Yes
 *                            (TDZ)     (TDZ)
 * Must Initialize  No        No        Yes
 * -------------------------------------------
 *
 *
 * Which One Should We Use in React Projects?
 * Use const by default.
 *
 * Example:
 */
const API_URL = "/users";
const user = {};
const fetchUsers = () => {};
/**
 * Use let only when the value needs to change.
 *
 * Example:
 */
let page = 1;
page++;
/**
 * Avoid var in modern JavaScript unless you're maintaining legacy code.
 *
 * Interview Answer
 * Question: Which variable keyword do you prefer and why?
 * A good answer:
 * I use const by default because it prevents accidental reassignment and makes the code easier to reason about. 
 * If I know the value needs to change, I use let.
 * I avoid var because it is function-scoped and can lead to bugs due to hoisting and the lack of block scope.
 */


/**
 * Difference
 * Re-declaration
 */
// let a = 10;
// let a = 20;
/**
 * Variable dobara create kar rahe ho.
 * Not allowed.
 * Output * SyntaxError
 */

/**
 * Re-assignment
 */
let a = 10;
a = 20;
console.log(a);
/**
 * Existing variable ki value change kar rahe ho.
 * Allowed.
 * Output * 20
 *
 * Interview Tip
 * Ye question bahut common hai.
 * Interviewer poochega:
 * Can let be redeclared?
 * Answer: * No.
 * Phir poochega:
 * Can let be reassigned?
 * Answer: * Yes.
 * Agar tum dono mix kar doge to interviewer
 * samajh jayega concept clear nahi hai.
 */