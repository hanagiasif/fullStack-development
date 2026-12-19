"use strict";
/**
 * Ab Ek Trick Question
 * Ab tak sab easy tha. Ab dekhte hain.
 */
const user = {
    name: "Asif",
    greet() {
        console.log(this.name);
    }
};
const fn = user.greet;
// fn();
/**
 * Question Output?
 * Step 1
 * const fn = user.greet;
 * Yahan kya hua?
 * user.greet function ka reference fn me store ho gaya.
 * Ab fn sirf ek normal function hai.
 * Step 2
 * fn();
 * Ab question: Function ko kisne call kiya?
 * fn();
 * Kisi object ne?
 * Nahi.
 * Ye sirf ek normal function call hai.
 * Isliye this kya hoga?
 * Yahan environment matter karta hai:
 * Browser (non-strict mode):
 * this === window
 * Strict mode (ES modules / React / modern JavaScript):
 * this === undefined
 * Isliye: this === undefined
 * Ab JavaScript try karti hai: this.name
 * Lekin this = undefined
 * To result:
 * TypeError: Cannot read properties
 * of undefined (reading 'name')
 * Ye modern React/ES module environment ka result hai.
 */

/**
 * Simple Rule
 * Case 1
 */
user.greet();
/**
 * Caller?  user
 * So: this = user
 * Output: Asif
 */

/**
 * Case 2
 */
// fn();
/**
 * Caller? Koi object nahi
 * So: this = undefined (strict mode)
 * 
 * Real-Life Example
 * Socho tum office me ho.
 * user.greet();
 * Matlab: "User ne greet ko bulaya."
 * To this = user.
 * Ab
 * const fn = user.greet;
 * fn();
 * Matlab greet ko office se nikal kar alag rakh diya.
 * Ab kisi ne bas bola: "Function chalao."
 * Ab function ko nahi pata uska owner kaun tha.
 * Isliye this ka context chala gaya.
 * 
 * Interview Rule
 * Kabhi ye mat sochna: "this function ka hai."
 * Hamesha ye sochna: "Is function ko kisne call kiya?"
 * Ye question hi this ka answer de deta hai.
 */