// Question 1 — Variable Shadowing
let a = 10;
function one() {
    let a = 20;
    function two() {
        console.log(a);
    }
    two();
}
one();
/**
 * WHY?
 *
 * Memory:
 * Global * a = 10
 * one() * a = 20
 * two() * No variable
 * Ab two() me a nahi mila. JavaScript Parent Scope me gayi.
 * one() * a = 20 * Mil gaya.* Search stop.
 * Output * 20
 *
 * Interview Answer
 * two() doesn't have its own a, so it searches its parent scope through the scope chain.
 * It finds a = 20 in one(), which shadows the global variable a = 10.
 */

// Question 2 — Scope Chain and Initialization
{
    let a = 10;
    function one() {
        function two() {
            console.log(a);
        }
        let a = 20;
        two();
    }
    one();
}
/**
 * Output * 20
 * Lekin ye question tricky hai.
 * Tum shayad soch rahe hoge: "Function two() pehle bana tha, let a = 20 baad me aaya."
 * Ye common confusion hai.
 * Chalo Step by Step
 * Memory Phase of one()
 * JavaScript scan karegi.
 * Usse milega
 * function two(){}
 * Aur
 * let a;
 * let bhi memory me create hota hai.
 * Lekin uski value initialize nahi hoti.
 * Ab Execution
 * let a = 20;
 * Ab
 * a = 20
 * Fir
 * two();
 * Execute hua.
 * Ab two() me a ?
 * Current scope * Nahi 
 * Parent * a = 20 * Mil gaya.
 * Output * 20
 *
 * Very Important Point
 * Function kab create hua usse zyada important hai: Function kab execute hua?
 * Execution ke time a = 20 already assign ho chuka tha.
 * Isliye output 20.
 */

// Question 3 — Nested Scope Chain
{
    let a = 100;
    function one() {
        let b = 200;
        function two() {
            let c = 300;
            console.log(a);
            console.log(b);
            console.log(c);
        }
        two();
    }
    one();
}
/**
 * Variable Lookup
 * console.log(a)
 * Current Scope - Not Found
 * Parent - Not Found
 * Global - 100
 * console.log(b)
 * Current - Not Found
 * Parent - 200
 * console.log(c)
 * Current - 300
 * Output
 * 100
 * 200
 * 300
 */

// Question 4 — Shadowing with Temporal Dead Zone
{
    let a = 10;
    function one() {
        console.log(a);
        let a = 20;
    }
    // one();
}

/**
 * Correct Answer
 * ReferenceError: Cannot access 'a' before initialization
 * Ab question hai… "Global me to a = 10 hai, fir error kyun?"
 * Yehi TDZ ka concept hai.
 * Chalo Step by Step
 * Global Memory
 * let a = 10;
 * Execution ke baad:
 * Global * a → 10
 * one() Call Hua
 * Ab Function Execution Context banega.
 * Memory Creation Phase
 * JavaScript scan karti hai: let a = 20;
 * To function ke andar ek local a create ho gaya.
 * Lekin… let ko var ki tarah undefined nahi milta.
 * Wo uninitialized state me rehta hai.
 * Memory ko aise socho: Function Scope a → Not initialized yet
 * Is state ko bolte hain: Temporal Dead Zone (TDZ)
 *
 * Execution Phase
 * First line
 * console.log(a);
 * JavaScript poochti hai:
 * Current Scope me a hai?
 * Haan.
 * Uski value kya hai?
 * Initialize hi nahi hua.
 * Isliye JavaScript bahar (Global) nahi jaati.
 * Seedha error.
 * ReferenceError
 */

// Question 5 — Block Scope and TDZ
{
    let a = 10;
    function one() {
        if (true) {
            console.log(a);
            let a = 30;
        }
    }
    // one();
}
/**
 * Output:
 * ReferenceError:
 * Cannot access 'a' before initialization
 *
 * Step 1: Global Memory
 * Global Scope * a = 10
 * one = function
 *
 * Step 2: one() Execute
 * if block aaya.
 * JavaScript block me enter karti hai.
 * Block Memory Phase
 * JavaScript pehle scan karti hai.
 * let a = 30;
 * To block ke liye ek naya a create ho gaya.
 * Block Scope
 * a = TDZ
 * Dhyan do:
 * Global * a = 10
 *     ↓
 * Block * a = TDZ
 * Dono variables exist karte hain.
 *
 * Step 3: Execution
 * Pehli line:
 * console.log(a);
 * JavaScript poochti hai: Current Block me a hai?
 * Haan.
 * Kya initialize hua?
 * Nahi.
 * To kya Global me jayegi?
 * Nahi.
 * Seedha: ReferenceError
 */