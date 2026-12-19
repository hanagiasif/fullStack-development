"use strict";

/**
 * Topic: Arrow Function vs Normal Function (this)
 * Ye React interviews ka sabse important this question hai.
 * Pehle Rule Yaad Karo
 * Normal Function
 */
const obj = {
    show() {
        console.log(this);
    }
};
obj.show();
/**
 * Rule: this depends on who called the function.
 * Real Life Example
 * Normal Function
 * Socho ek employee hai.
 * Har company me job change karega to uska boss change hoga.
 * Company A
 * Boss = A
 * Company B
 * Boss = B
 * Normal function bhi aisa hi hai.
 * Jo call karega, wahi this ban jayega.
 */

/**
 * Example
 */
const user = {
    name: "Asif",
    greet: function () {
        console.log(this.name);
    }
};
user.greet();
/**
 * Output? Asif
 * Kyun?
 * Normal function.
 * Caller
 * user.greet();
 * To
 * this = user
 */

/**
 * Normal Function: Has its own this.
 * Who called me?
 */