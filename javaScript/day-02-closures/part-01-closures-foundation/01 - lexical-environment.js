/**
 * Topic 1 - Lexical Environment
 * Ye word bahut sunoge.

 * Interviewer pooch sakta hai:
 * "What is a Lexical Environment?"
 * Pehle "Lexical" ka meaning samajho.
 * Lexical = Where the code is written
 * (its physical location in the source code).
 *
 * Matlab JavaScript dekhti hai: "Ye function code me kis function ke andar likha gaya hai?"
 * Ye nahi dekhti ki function ko kahan se call kiya gaya.
 * Ye line bahut important hai.
 *
 * Example 1
 */
let company = "TCS";
function outer() {
    let department = "Insurance";
    function inner() {
        console.log(company);
        console.log(department);
    }
    inner();
}
outer();
/**
 * Question:
 * inner() ko department kaise mila?
 * Answer: Kyuki inner() outer() ke andar likha gaya hai.
 * Question: company kaise mila?
 * Kyuki outer() Global Scope ke andar likha gaya hai.
 * Lexical Structure
 * Global Scope
 * |
 * ├── company
 * |
 * └── outer()
 *       |
 *       ├── department
 *       |
 *       └── inner()
 * Ye structure code likhne ke time hi decide ho jata hai.
 * Isliye ise Lexical kehte hain.
 */

/**
 * Interview Question
 * Kya JavaScript call location dekhti hai?
 * Example:
 */
let name = "Asif";
function printName() {
    console.log(name);
}

function execute() {
    printName();
}

execute();
/**
 * Question: printName() ko kis scope ka access milega?
 * 1. execute() ka?
 * 2. Global ka?
 * Answer:
 * Global.
 * Kyun?
 * Kyuki printName() Global me define hua tha, execute() ke andar nahi.
 * Sabse Important Rule
 * JavaScript uses the place where a function is defined, not where it is called.
 * Isko hum bolte hain: Lexical Scope
 */