/**
 * Sabse pehle yaad rakho:
 *
 * JavaScript do phases me kaam karti hai.
 *
 * 1. Memory Creation Phase
 * 2. Execution Phase
 *
 * Ye har Execution Context me hota hai.
 *
 * Global Execution Context
 * Function Execution Context
 *
 * Dono me ye 2 phases hote hain.
 *
 * Example
 */
var a = 10;
function greet() {
    var b = 20;
    console.log(b);
}
greet();
console.log(a);
/**
 * Step 1 - Global Execution Context Create Hota Hai
 * Sabse pehle Global Execution Context (GEC) banati hai.
 * Uske andar
 * Memory Creation Phase start hota hai.
 * Memory Creation Phase
 * JavaScript code execute nahi karti. Wo sirf poora code scan karti hai.
 * Jaise teacher attendance le raha ho. Wo abhi padhana shuru nahi karta.
 * Sirf dekh raha hai class me kaun-kaun hai.
 * JavaScript scan karti hai
 * Usse milta hai
 * var a;
 * Rule: var ko memory me undefined milta hai.
 * Memory
 * Global Memory
 * a → undefined
 * Ab scan continue.
 * Usse milta hai
 * function greet() {}
 * Rule: Function Declaration ko poora function memory me store kiya jata hai.
 * Memory
 * Global Memory
 * a → undefined
 * greet → Complete Function
 * Ab Memory Phase complete.
 * Dhyan do.
 * Abhi tak
 * var a = 10;
 * execute nahi hua.
 * Sirf memory allocate hui hai.
 */


/**
 * Execution Phase Start
 * Ab JavaScript line by line chalti hai.
 * Line 1
 * var a = 10;
 * Memory update
 * Global Memory
 * a → 10
 * greet → function
 * Next line
 * function greet() {} Ye already memory me hai.
 * Isliye kuch nahi hota.
 * Next line
 * greet();
 * Ab function call hua.
 * Question: Function call hote hi kya hota hai?
 * Naya Function Execution Context (FEC) create hota hai.
 * Ye bahut important point hai.
 * Ab temporarily JavaScript Global Context ko pause karti hai aur Function Context me chali jaati hai.
 */

/**
 * Function Execution Context
 * Ab function ke andar bhi wahi 2 phases honge.
 * 1. Memory Creation Phase
 * 2. Execution Phase
 * Function Memory Phase
 * Function
 * function greet() {
 *     var b = 20;
 *     console.log(b);
 * }
 * JavaScript scan karti hai.
 * Milta hai
 * var b;
 * Memory
 * Function Memory
 * b → undefined
 * Bas.
 * Memory Phase complete.
 */

/**
 * Function Execution Phase
 * First line
 * var b = 20;
 * Memory update
 * Function Memory
 * b → 20
 * Next line
 * console.log(b);
 * Output * 20
 * Function khatam.
 * Function Execution Context destroy ho gaya.
 * Function Memory Deleted
 * Ab JavaScript wapas Global Execution Context me aa gayi.
 */

/**
 * Global Execution Continue
 * Ab next line
 * console.log(a);
 * Global Memory
 * a → 10
 * Output * 10
 * Final Output
 * 20
 * 10
 */

/**
 * Real-Life Example *
 * Socho tum ek company me manager ho.
 * Ek naya employee join karta hai.
 * Memory Creation Phase
 * HR pehle employee ka record banati hai.
 * Employee Name
 * Department
 * Employee ID
 * Abhi employee ne kaam shuru nahi kiya.
 * Sirf record bana.
 * Execution Phase
 * Ab employee office aata hai.
 * Laptop leta hai.
 * Kaam karta hai.
 * Task complete karta hai.
 * Yani ab actual work start hua.
 * JavaScript bhi exactly yehi karti hai.
 * Memory Phase = Resources prepare karna
 * Execution Phase = Actual code chalana
 */