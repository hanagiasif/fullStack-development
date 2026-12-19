/**
 * Variable Shadowing
 * Definition
 * A local variable with the same name hides the outer variable.
 * Example
 */
let name = "Global";
function test() {
    let name = "Local";
    console.log(name);
}
test();
console.log(name);
/**
 * Output
 * Local
 * Global
 * 
 * Memory
 * Global
 * name → Global
 * Function
 * name → Local
 * Current Scope * Found Local
 *      ↓
 * Stop Searching
 * JavaScript Never goes outside.
 *
 * Interview Answer
 * What is Variable Shadowing?
 * Variable Shadowing occurs when a variable declared in an inner scope has the same
 * name as a variable in an outer scope.
 * The inner variable hides the outer variable within its scope.
 */