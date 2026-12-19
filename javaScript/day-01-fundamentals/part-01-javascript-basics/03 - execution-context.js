/**
 * Topic 3 - Execution Context
 * Definition
 * Execution Context is the environment where JavaScript code is executed.
 *
 * Simple language:
 * Whenever JavaScript starts running code, it creates a workspace.
 * Is workspace ko bolte hain Execution Context.
 *
 * Real Life Example
 * Imagine
 * Tum office join karte ho.
 * Company tumhare liye
 * - Laptop
 * - ID Card
 * - Table
 * - Chair
 * ready karti hai.
 * Uske baad tum kaam start karte ho.
 *
 * Execution Context bhi exactly waise hi hai.
 * Pehle workspace banega.
 * Fir code execute hoga.
 *
 * 
 * There are mainly three execution contexts.
 */
// 1 Global Execution Context
// Automatically banta hai. Sirf ek baar.
let firstName = "Asif";
console.log(firstName);
// Yahan Global Execution Context create hota hai.

// 2 Function Execution Context
// Har function call pe naya execution context banta hai.
function greet() {
    console.log("Hello");
}
greet();
/**
 * Yahan
 *
 * Global Execution Context
 *          ↓
 * Function Execution Context
 *
 * create hoga.
 *
 
 // 3 Eval Execution Context
 * Interview ke liye bas naam yaad rakho.
 * Real projects me almost kabhi use nahi hota.
 *
 * 
 * 
 * Visualization
 *
 * Global Execution Context
 *          ↓
 * function login()
 *          ↓
 * Function Execution Context
 *          ↓
 * function validate()
 *          ↓
 * Another Function Execution Context
 *
 * Har function ka apna execution context hota hai.
 */