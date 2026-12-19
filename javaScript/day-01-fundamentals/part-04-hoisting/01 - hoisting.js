/**
 * Topic 1 - What is Hoisting?
 * Interview Definition
 * Hoisting is JavaScript's behavior of processing declarations before executing the code.
 *
 * Simple English:
 * JavaScript code execute karne se pehle declarations ko memory me register karti hai.
 *
 * Bahut log bolte hain:
 * "JavaScript variables ko upar le jati hai."
 * Ye technically sahi explanation nahi hai.
 *
 * Reality:
 * JavaScript variables ko move nahi karti.
 * Sirf Memory Creation Phase me unke liye memory allocate karti hai.
 */

/**
 * Example 1 (var)
 */
console.log(a);
var a = 10;
/**
 * Step 1 - Memory Creation Phase
 * JavaScript scan karti hai.
 * var a;
 * Memory:
 * Global Memory * a → undefined
 *
 * Step 2 - Execution Phase
 * First line * console.log(a);
 * Current value * a → undefined
 * Output * undefined
 * Next line
 * var a = 10;
 * Memory update * a → 10
 * Final Output * undefined
 *
 * Interview Question
 * Why doesn't JavaScript throw an error?
 * Answer:
 * Because var is hoisted and initialized with undefined during the Memory Creation Phase.
 */

/**
 * Example 2 (let)
 */
{
    // console.log(a);
    let a = 10;
}
/**
 * Memory Phase
 * JavaScript scan karti hai.
 * let a;
 * Memory * a → TDZ
 * Dhyan do. Ye undefined nahi hai.
 * Ye Temporal Dead Zone me hai.
 *
 * Execution
 * console.log(a);
 * JavaScript dekhti hai
 * Current Scope
 * a exists
 *      ↓
 * Not initialized
 * Output * ReferenceError:
 * Cannot access 'a' before initialization
 *
 * Difference
 * var  * Memory * a → undefined  * Accessible? * Yes
 * let  * Memory * a → TDZ  * Accessible? * No
 */

/**
 * Example 3 (const)
 */
{
    // console.log(a);
    const a = 10;
}
/**
 * Output * ReferenceError
 * Exactly same as let.
 * 
 * Is let hoisted?
 * No * Wrong Answer
 * Correct Answer
 * Yes. let is hoisted, but it stays in the Temporal Dead Zone until its declaration is executed.
 */