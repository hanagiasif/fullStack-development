"use strict";

/**
 * Question 1 Predict the output.
 */
const obj = {
    name: "Asif",
    normal: function () {
        console.log(this.name);
    },
    arrow: () => {
        console.log(this.name);
    }
};
obj.normal();
// obj.arrow();
/**
 * Output in ES modules:
 * Asif
 * TypeError
 * WHY?
 * First Call
 * obj.normal();
 * Caller obj
 *      ↓
 * this = obj
 *      ↓
 * this.name = "Asif"
 * Output Asif
 * Second Call
 * obj.arrow();
 * Arrow function ka apna this nahi hota. Wo outer scope ka this leta hai.
 * React/ES Module me this = undefined  this.name throws TypeError.
 */

/**
 * Question 2
 */
{
    const person = {
        name: "Ali",
        say: function () {
            const inner = () => {
                console.log(this.name);
            };
            inner();
        }
    };
    person.say();
}
/**
 * Output: Ali
 * WHY?
 * Arrow function ka apna this nahi hota. Wo say() ka this use karega.
 */

/**
 * Question 3
 */
{
    const person = {
        name: "Ahmed",
        say: function () {
            function inner() {
                console.log(this.name);
            }
            inner();
        }
    };
    // person.say();
}
/**
 * Output: TypeError
 * WHY?
 * inner() kisi object ke through call nahi hua.
 * Strict mode me this = undefined.
 */

/**
 * Question 4
 * Chhota Test
 */
{
    const obj = {
        name: "Asif",
        test() {
            const a = () => {
                console.log(this.name);
            };
            const b = function () {
                console.log(this.name);
            };
            a();
            // b();
        }
    };
    obj.test();
}
/**
 * Execution
 * Step 1
 * obj.test();
 * Caller?  obj
 * So
 * this = obj
 * Step 2
 * Arrow Function
 * const a = () => {
 *     console.log(this.name);
 * }
 * Arrow function apna this nahi banata. Wo parent (test()) ka this use karta hai.
 * Parent ka this kya tha?  obj
 * Output Asif
 * Step 3
 * const b = function () {
 *   console.log(this.name);
 * }
 * Ab call hua
 * b();
 * Question Caller kaun hai?
 * b();
 * Kya obj.b(); likha hai?
 * Nahi.
 * To ye normal function call hai.
 * Strict mode me this = undefined
 * Output  TypeError
 */

/**
 * Question 5 Ek Last Interview Question
 */
{
    const obj = {
        name: "Asif",
        test: () => {
            const inner = () => {
                console.log(this.name);
            };
            inner();
        }
    };
    // obj.test();
}
/**
 * Questions:
 * 1. Output?
 * 2. Outer arrow function ka this kya hoga?
 * 3. Inner arrow function ka this kya hoga?
 * 4. WHY?
 * Chalo step by step dekhte hain.
 * 
 * Step 1
 * Object create hua.
 * Question: Kya object scope create karta hai?
 * Nahi.
 * Ye bahut important point hai.
 * Object sirf ek object literal hai.
 * 
 * Step 2
 * obj.test();
 * Ab tum sochoge: Caller obj hai, to this = obj.
 * Nahi!
 * Kyun?
 * Kyunki test ek arrow function hai.
 * Arrow function ka rule kya tha?
 * Arrow functions ignore the caller.
 * 
 * Step 3
 * Arrow function ka parent scope kya hai?
 * Kya object?
 * Nahi.
 * Object scope create nahi karta.
 * Parent hai global/module scope.
 * Modern React/ES modules me: this = undefined
 * To outer arrow function ka: this = undefined
 * 
 * Step 4
 * Ab andar ek aur arrow function hai.
 * const inner = () => {
 *     console.log(this.name);
 * }
 * Question: Ye apna this banayega?
 * Nahi.
 * Wo parent arrow function ka this use karega.
 * Parent arrow function ka this kya tha?
 * undefined
 * To
 * inner this = undefined
 *
 * Step 5
 * Ab ye execute hua.
 * console.log(this.name);
 * Result?
 * TypeError
 * Cannot read properties of undefined(reading 'name')
 */