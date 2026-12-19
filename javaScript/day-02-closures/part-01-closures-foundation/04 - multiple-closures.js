/**
 * Ek Important Question
 * Ab tum socho.
 */

function outer() {
    let count = 0;
    return function () {
        count++;
        console.log(count);
    };
}
const c1 = outer();
const c2 = outer();
c1();
c1();
c2();
c1();
c2();
/**
 * Final Output
 * 1
 * 2
 * 1
 * 3
 * 2
 *
 * Step 1
 * const c1 = outer();
 * outer() execute hua.
 * Memory:
 * Closure 1  * count = 0 * Return hua:
 * function () {
 *     count++;
 *     console.log(count);
 * }
 * Ab c1 ke paas apna Closure 1 hai.
 * Step 2
 * const c2 = outer();
 * Ye naya function call hai.
 * Is baar JavaScript dobara outer() execute karti hai.
 * Ek naya Execution Context banta hai.
 * Ek naya count create hota hai.
 * Closure 2 * count = 0
 * Ab c2 ke paas apna alag closure hai.
 * Memory Diagram
 * Global
 * c1
 *  |
 *  v
 * Closure 1
 * count = 0
 * -------------------
 * c2
 *  |
 *  v
 * Closure 2
 * count = 0
 * Notice: Dono closures completely alag hain.
 */

/**
 * Execution
 * First
 * c1();
 * Closure 1
 * count = 0
 *      ↓
 * count++
 *      ↓
 * 1
 * Output: 1
 * Second
 * c1();
 * Closure 1
 * count = 1
 *      ↓
 * count++
 *      ↓
 * 2
 * Output: 2
 * Third
 * c2();
 * Closure 2
 * count = 0
 *      ↓
 * count++
 *      ↓
 * 1
 * Output: 1
 * Dhyan do: c2 ko c1 ke baare me kuch nahi pata.
 * Fourth
 * c1();
 * Closure 1
 * count = 2
 *      ↓
 * count++
 *      ↓
 * 3
 * Output: 3
 * Fifth
 * c2();
 * Closure 2
 * count = 1
 *      ↓
 * count++
 *      ↓
 * 2
 * Output: 2
 */

/**
 * Real-Life Example
 * Socho tum ek bank app bana rahe ho.
 * const asifAccount = createAccount();
 * const aliAccount = createAccount();
 * Memory:
 * Asif Account  * balance = 0
 * Ali Account * balance = 0
 * Agar Asif ₹500 deposit karta hai to Ali ka balance change hoga?
 * Nahi.
 * Kyuki dono ke paas alag account hai.

 * Closure bhi exactly aise hi kaam karta hai.
 * Har baar outer() call hota hai, ek nayi private memory banti hai.
 *
 * Interview Question
 * Why doesn't c2 continue from count = 2?
 * Best Answer:
 * Because every call to outer() creates a new Execution Context and a new Lexical Environment.
 * Each returned function gets its own independent closure, so c1 and c2 do not share the same
 * count variable.
 */