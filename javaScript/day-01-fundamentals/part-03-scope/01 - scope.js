/**
 * Topic 1 - What is Scope?
 * Definition
 * Scope determines where a variable can be accessed in your program.
 *
 * Simple English:
 * Scope tells us from where a variable is visible and accessible.
 * Agar variable kisi jagah accessible hai to use kar sakte ho.
 * Agar accessible nahi hai to JavaScript error de degi.
 *
 * Real-Life Example
 * Imagine tumhare ghar me 3 rooms hain.
 * House
 * ├── Hall
 * ├── Kitchen
 * └── Bedroom
 * Bedroom ki key sirf tumhare paas hai.
 * Kitchen sab use kar sakte hain.
 * Hall me guests bhi aa sakte hain.
 * Har room ka access alag hai.
 * JavaScript me bhi variables ka access alag hai.Isi ko Scope kehte hain.
 *
 * JavaScript me 3 Main Scopes
 * Global Scope
 *      ↓
 * Function Scope
 *      ↓
 * Block Scope
 */

/**
 * 1. Global Scope
 * Variable jo function ya block ke bahar declare hota hai.
 *
 * Example
 */
let company = "TCS";
function employee() {
    console.log(company);
}
employee();
console.log(company);
/**
 * Output
 * TCS
 * TCS
 * Memory Diagram
 *
 * Global Memory
 * company → "TCS"
 * employee → function
 * Function ke andar company nahi mila.
 * JavaScript bahar gayi.
 * Global me mil gaya.
 * Output
 * TCS
 *
 * Interview Question
 * Why can a function access global variables?
 * Answer:
 * Because when JavaScript cannot find a variable in the current scope,
 * it searches the parent scope through the Scope Chain.
 */

/**
 * 2. Function Scope
 *
 * Variable jo function ke andar declare hota hai.
 * Example
 */
function test() {
    let age = 30;
    console.log(age);
}
test();
// console.log(age);
/**
 * Output 
 * 30
 * ReferenceError
 *
 * Memory Diagram
 * Global
 * test → function
 * Function Memory age → 30
 * Function ke bahar age Not Found
 * Error
 *
 * Real-Life Example
 * Tumhare office me ek manager ka cabin hai.
 * Us cabin me important files rakhi hain.
 * Bahar wale employee directly access nahi kar sakte.
 * Function variables bhi waise hi hote hain.
 *
 * Interview Question
 * Can a global variable access a local variable?
 * Answer?
 * No
 * Reason?
 * Because local variables only exist inside their function.
 */

/**
 * 3. Block Scope
 * Ye let aur const ke saath aata hai.
 * Example
 */
if (true) {
    let city = "Pune";
    console.log(city);
}
// console.log(city);
/**
 * Output
 * Pune
 * ReferenceError
 *
 * Memory
 * Global  * Nothing
 * Block Memory
 * city → Pune
 * Block khatam.
 * Memory destroy.
 * Global
 * city Not Found
 *
 * Real-Life Example
 * Socho ek meeting room hai.
 * Meeting ke dauran whiteboard par notes likhe gaye.
 * Meeting khatam. Whiteboard clean. Notes bhi khatam.
 * Block bhi exactly waise hi kaam karta hai.
 */

/**
 * var Block Scope Follow Karta Hai?
 *
 * Question
 */
if (true) {
    var x = 10;
}
console.log(x);
/**
 * Output?
 * 10
 * Why?
 * Because
 * var
 *  ↓
 * Function Scope
 * NOT
 *  ↓
 * Block Scope
 *
 * Ye bahut important hai.
 */