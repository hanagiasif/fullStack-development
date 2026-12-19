/**
 * Topic 4 - Scope Chain
 *
 * Ab sabse important topic.
 * Definition
 * Scope Chain is the process JavaScript uses to find a variable by searching the current
 * scope first, then moving to parent scopes until it reaches the global scope.
 *
 * Simple English
 * JavaScript pehle current scope dekhti hai. Agar variable nahi mila
 *        ↓
 * Parent scope
 *        ↓
 * Grandparent scope
 *        ↓
 * Global Scope
 * Agar wahan bhi nahi mila
 *        ↓
 * ReferenceError
 *
 * Example
 */
let company = "TCS";
function outer() {
    let department = "Insurance";
    function inner() {
        let employee = "Asif";
        console.log(employee);
        console.log(department);
        console.log(company);
    }
    inner();
}
outer();
/**
 * Step by Step
 * Line 1
 * console.log(employee);
 * Current Scope * employee * Found  * Print * Asif
 * Next
 * console.log(department);
 * Current Scope  * department * Not Found
 * Move Parent * Outer Scope
 * department * Found * Print * Insurance
 * Next
 * console.log(company);
 * Current Scope * company * Not Found
 * Parent * company * Not Found 
 * Global * company * Found  * Print * TCS
 */

/**
 * Scope Chain Diagram
 * Global
 * company
 *     ↑
 * outer()
 * department
 *     ↑
 * inner()
 * employee
 * 
 * Search always goes
 * Bottom
 *    ↓
 * Top
 * Never
 * Top
 *    ↓
 * Bottom
 */

/**
 * Interview Question
 * Can Parent access Child variable?
 * Example
 */
function parent() {
    function inner() {
        let age = 20;
    }
    // console.log(age);
}
/**
 * Answer?
 * No.
 * Reason? Parent cannot access child scope.
 * Search always goes upward. Never downward.
 */