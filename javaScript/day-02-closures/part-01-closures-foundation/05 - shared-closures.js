function outer() {
    let x = 10;
    return {
        increment() {
            x++;
            console.log(x);
        },
        decrement() {
            x--;
            console.log(x);
        }
    };
}
const obj = outer();
obj.increment();
obj.increment();
obj.decrement();
obj.increment();
/**
 * Output:
 * 11
 * 12
 * 11
 * 12
 * Step 1 - Global Memory Creation Phase
 * Memory:
 * Global
 * outer → function
 * obj → uninitialized
 * Step 2 - Execution Phase
 * const obj = outer();
 * JavaScript outer() execute karti hai.
 * Function Memory:
 * outer()
 * x → 10
 * Ab outer() return karta hai:
 * {
 *     increment(){...},
 *     decrement(){...}
 * }
 *
 * Question:
 * outer() khatam ho gaya.
 * To x delete kyun nahi hua?
 * Kyuki dono methods (increment aur decrement) x ko use kar rahe hain.
 * JavaScript sochti hai: "Is variable ki abhi bhi zarurat hai."
 * Isliye x ko memory me preserve karti hai.
 *
 * Memory Diagram
 * obj
 *  |
 *  v
 * Closure
 * x = 10
 * increment()
 * decrement()
 * Notice: increment() aur decrement() dono same closure share karte hain.
 * Ye bahut important point hai.
 */

/**
 * Execution
 * First
 * obj.increment();
 * x = 10
 *    ↓
 * x++
 *    ↓
 * 11
 * Output: 11
 * Second
 * obj.increment();
 * x = 11
 *    ↓
 * x++
 *    ↓
 * 12
 * Output: 12
 * Third
 * obj.decrement();
 * x = 12
 *    ↓
 * x--
 *    ↓
 * 11
 * Output: 11
 * Fourth
 * obj.increment();
 * x = 11
 *    ↓
 * x++
 *    ↓
 * 12
 * Output: 12
 */

/**
 * Sabse Important Concept
 * Pichle example me:
 * const c1 = outer();
 * const c2 = outer();
 * Do baar outer() call hua tha.
 * Isliye:
 * Closure 1
 * count
 * Aur
 * Closure 2
 * count
 * Dono alag the.
 * Lekin is example me:
 * const obj = outer();
 * Sirf ek baar outer() call hua.
 * Usne return kiya:
 * {
 *     increment,
 *     decrement
 * }
 * Dono functions ek hi x ko share karte hain.
 * Isliye agar increment() value badalta hai, to decrement() bhi wahi updated value dekhega.
 *
 * Interview Question
 * Do increment() and decrement() have different closures?
 * Answer: No.
 * Dono same closure share karte hain, because they were created during the same
 * execution of outer() and both reference the same lexical environment.
 */