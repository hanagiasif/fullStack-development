/**
 * Arrow Function
 * Arrow function ka rule bilkul alag hai.
 * Arrow functions do not have their own this. They use (borrow) the this from the surrounding scope (lexical scope).
 * Ye line Day 3 ki sabse important line hai.
 *
 * Real Life Example
 * Arrow function employee nahi.
 * Ye chhota bachcha hai.
 * Ye bolta hai: "Main apna boss khud decide nahi karunga. Mere papa jiska boss hai, mera bhi wahi boss hai."
 * Matlab: Arrow function khud ka this nahi banata. Wo outer function ka this use karta hai.
 */

/**
 * Example 1
 */
const user = {
    name: "Asif",
    greet: () => {
        console.log(this);
    }
};
user.greet();
/**
 * Question: Kya output hoga?
 * Bahut log bolte hain: user
 * Wrong.
 * WHY?
 * Arrow function me this khud ka nahi hota. Wo bahar dekhta hai.
 * Question:
 * Arrow function ke bahar kya hai?
 * const user = {
 * Object?
 * Nahi.
 * Object scope create hi nahi karta.
 * Object sirf ek object literal hai.
 * Arrow function ka outer scope hai global/module scope.
 * React/modern JS me us scope ka this undefined hota hai.
 * Isliye: console.log(this); prints undefined (React / ES modules)
 */

/**
 * Memory Picture
 * Module Scope
 * | this = undefined
 * v
 * Arrow Function
 *      ↓
 * Looks outside
 *      ↓
 * Gets module this
 *      ↓
 * undefined
 */

/**
 * Compare
 *
 * Normal Function vs Arrow Function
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
 * Output in ES Modules
 * Normal Function: Asif
 * Arrow Function: TypeError: Cannot read properties of undefined (reading 'name')
 *
 * Important correction:
 * Modern React/ES modules me console.log(this.name) undefined print nahi karega—error aayega, kyunki this hi undefined hai.
 * Agar code hota console.log(this), tab undefined dikhta.
 */

/**
 * Arrow Function:
 * Does not have its own this; it uses the this of the surrounding lexical scope.
 */