/**
 * What is TDZ?
 * Definition:
 * The Temporal Dead Zone (TDZ) is the time between entering a scope and executing the let or const declaration.
 *
 * Simple English:
 * Variable memory me exist karta hai. Lekin use use nahi kar sakte.
 */

{
    // console.log(a);
    let a = 10;
}
/**
 * Scope Start
 *      ↓
 * a exists (TDZ)
 *      ↓
 * console.log(a)
 *      ↓
 * Error
 *      ↓
 * let a = 10
 *      ↓
 * TDZ Ends
 *      ↓
 * a = 10
 * Real-Life Example
 * Movie theatre me tumhari seat book ho gayi. Seat exist karti hai.
 * Lekin movie shuru hone se pehle tum andar nahi ja sakte.
 * Seat hai. Access nahi.
 * Ye hi TDZ hai.
 */

/**
 * Example 1
 */
{
    function test() {
        console.log(a);
        let a = 10;
    }
    // test();
}
/**
 * Memory Phase
 * Function
 * a → TDZ
 * Execution
 * console.log(a);
 * Current scope me a mil gaya. Lekin a → TDZ 
 * Abhi initialize nahi hua.
 * Result * ReferenceError
 */

/**
 * Example 2
 */
{
    function test() {
        let a = 10;
        console.log(a);
    }
    test();
}
/**
 * Execution
 * let a = 10;
 * Pehle initialize hua.
 * Fir
 * console.log(a);
 * Output * 10
 * Koi error nahi.
 */

/**
 * Ek aur Example
 */
let x = 10;
function demo() {
    console.log(x);
}
demo();
/**
 * Output? * 10
 * Error kyun nahi?
 * Kyuki * Global * x = 10 * already initialize hai.
 */
{
    function demo() {
        console.log(x);
        let x = 10;
    }
    // demo();
}
/**
 * Output? * ReferenceError
 * Kyuki current scope me x mil gaya, lekin wo abhi TDZ me hai.
 * Golden Rule
 * Kabhi bhi ye mat sochna: "let use kiya hai to TDZ aayega."
 * Galat.
 * Sahi rule:
 * let hamesha TDZ create karta hai, lekin error sirf tab aata hai jab tum initialization
 * se pehle us variable ko access karte ho.
 *
 * Interview Rule
 * When does JavaScript throw ReferenceError for let?
 * Answer:
 * JavaScript throws a ReferenceError when a let or const variable is accessed after
 * entering its scope but before its declaration has been executed.
 * During this time, the variable exists in the Temporal Dead Zone (TDZ).
 */