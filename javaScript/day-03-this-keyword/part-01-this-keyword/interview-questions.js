"use strict";

/**
 * Q1
 * Predict the output.
 */
const user = {
    name: "Asif",
    greet() {
        console.log(this.name);
    }
};
user.greet();

/**
 * WHY?
 * Caller:user.greet();
 * Caller = user
 * Isliye
 * this = user
 * Aur
 * this.name = user.name
 * Output Asif
 */

/**
 * Q2
 */
const person = {
    name: "Ali"
};

function print() {
    console.log(this.name);
}

person.say = print;
person.say();
/**
 * WHY?
 * Question: Kisne function call kiya?
 * person.say();
 * Caller person
 * To
 * this = person
 * Output Ali
 */

/**
 * Q3
 */
{
    const user = {
        name: "Asif",
        greet() {
            console.log(this);
        }
    };
    user.greet();
}
/**
 * Question: this me exactly kya print hoga?
 * Object?
 * Function?
 * Window?
 * Answer
 * Object
 * Actually console me kuch aisa dikhega:
 * {
 *     name: "Asif",
 *     greet: function
 * }
 * Ye pura user object print hoga.
 */

/**
 * Q4 - Ek Trick Question
 * Ab thoda level badhate hain.
 */
{
    const user = {
        name: "Asif",
        greet() {
            console.log(this.name);
        }
    };
    const admin = {
        name: "Ahmed"
    };
    const fn = user.greet;
    admin.greet = fn;
    // fn();
    admin.greet();
}
/**
 * Question
 * Output kya hoga?
 * Format:
 * fn()
 *   ↓
 * Output?
 * WHY?
 * ----------------
 * admin.greet()
 *   ↓
 * Output?
 * WHY?
 * Is question me do alag function calls hain.
 * Har call ke liye sirf ek hi rule lagana hai: Who called the function?
 */