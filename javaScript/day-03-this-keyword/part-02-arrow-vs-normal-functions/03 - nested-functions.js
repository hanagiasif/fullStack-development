"use strict";

/**
 * Example 1
 * Arrow Function inside Normal Function
 */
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
/**
 * Step by Step
 * Call
 * person.say();
 * Caller  person
 *      ↓
 * this = person
 * Ab say() ke andar:
 * const inner = () => {
 *     console.log(this.name);
 * };
 * Arrow function ka apna this nahi hota.
 * Wo say() ka this use karega.
 * Aur say() ka this kya tha?
 * person
 * To
 * inner()
 *    ↓
 * this = person
 *      ↓
 * this.name = "Ali"
 * Output Ali
 */

/**
 * Visual Memory
 * person.say()
 *      ↓
 * this = person
 *      ↓
 * Arrow Function
 *      ↓
 * Doesn't create new this
 *      ↓
 * Uses parent's this
 *      ↓
 * person
 *   ↓
 * Ali
 */

/**
 * Example 2 Normal Function inside Normal Function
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
 * Ye sabse famous interview question hai.
 * Step 1
 * person.say();
 * Caller person
 *      ↓
 * this = person Ab tak sab sahi.
 * Step 2
 * Ab andar ye call hua: inner();
 * Question: inner() ko kisne call kiya?
 * inner();
 * Kya person.inner() likha hai?
 * Nahi.
 * Sirf
 * inner();
 * Isliye ye ek normal function call hai.
 * Strict mode (React / modern JS) me this = undefined
 * To
 * this.name try karega. 
 * Result: TypeError Cannot read properties of undefined (reading 'name')
 */

/**
 * Sabse Important Difference
 * Arrow Function
 * Own this - No
 * Parent ka this use karta hai
 * 
 * Normal Function
 * Own this - Yes
 * Caller se this milta hai
 *
 * Interview Trick
 * Why do developers use arrow functions inside object methods?
 * Best Answer:
 * Because arrow functions don't create  their own this.
 * They inherit the this of the surrounding method, 
 * which helps preserve the object context in callbacks.
 */

/**
 * Example 3
 * Normal Function with setTimeout
 */
{
    const person = {
        name: "Asif",
        say() {
            setTimeout(function () {
                console.log(this.name);
            }, 1000);
        }
    };
    person.say();
}
/**
 * Step 1
 * person.say();
 * Caller? person
 * To
 * this = person
 * Ab tak sab sahi.
 * Step 2
 * Ab ye line execute hoti hai.
 * setTimeout(function () {
 *     console.log(this.name);
 * }, 1000);
 * Question: Is function ko call kaun karega?
 * Kya person.function() likha hai?
 * Nahi.
 * Ye callback hai.
 * Is callback ko person call nahi karta.
 * Browser (ya runtime) baad me call karta hai.
 * Output depends on the runtime.
 * Browser: window.name, usually empty string.
 * Node.js: undefined (normally).
 */

/**
 * Example 4
 * Arrow Function with setTimeout
 */
{
    const person = {
        name: "Asif",
        say() {
            setTimeout(() => {
                console.log(this.name);
            }, 1000);
        }
    };
    person.say();
}
/**
 * Step 1
 * person.say();
 * Caller person
 *      ↓
 * this = person
 * Step 2
 * Arrow Function
 * () => {
 *     console.log(this.name);
 * }
 * Question: Arrow function apna this banata hai?
 * Nahi.
 * Wo parent ka this use karta hai.
 * Parent kaun hai?
 * say()
 * Aur say() ka this kya tha?
 * person
 * To
 * Arrow Function
 *      ↓
 * this = person
 *      ↓
 * this.name
 *      ↓
 * Asif
 *
 * Ek Rule Yaad Rakho
 * Normal Function: "Who called me?"
 * Arrow Function: "Who is my parent?"
 */