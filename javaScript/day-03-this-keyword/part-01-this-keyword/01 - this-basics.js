"use strict";

/**
 * Topic 1 - What is this?
 * Definition
 * this is a special keyword whose value is decided at runtime based on how a function is called.
 * Is definition ko yaad mat karo, samjho.
 * Sabse Important Rule
 * this ko function define hone se nahi, function call hone se value milti hai.
 * Ye line pura topic ka foundation hai.
 *
 * Real Life Example
 * Maan lo tumhara naam Asif hai.
 * Tum ghar par ho.
 * Mummy bolti hain: "Tum chai le aao."
 * Yahan "tum" ka matlab Asif hai.
 * Office me boss bolta hai: "Tum report bhejo."
 * Yahan bhi "tum" hai.
 * Lekin person context ke hisab se identify hota hai.
 * this bhi aisa hi hai.
 * this ka matlab fixed nahi hota.
 * Wo depend karta hai: Function kisne call kiya?
 */

/**
 * Example 1
 */
function show() {
    console.log(this);
}
show();
/**
 * Question:
 * this kya hoga?
 * Answer browser aur strict mode par depend karta hai.
 * Abhi output yaad mat karo.
 * Sirf ye yaad rakho: show() kisi object ne call nahi kiya.
 * * Strict Mode Output: undefined
 */

/**
 * Example 2
 */
const user = {
    name: "Asif",
    show() {
        console.log(this);
    }
};
user.show();
/**
 * Question:
 * Is baar function kisne call kiya?
 * user.show();
 * Caller kaun hai? * user
 * To
 * this kis taraf point karega?
 * user
 * Rule No. 1
 * Normal function me this us object ko refer karta hai jis object ne function ko call kiya.
 */