/**
 * Object.prototype Kya Hai?
 * Ye JavaScript ka ek common object hai. Iske andar common methods hote hain.
 *
 * Example:
 * Object.prototype
 * toString()
 * valueOf()
 * hasOwnProperty()
 * isPrototypeOf()
 * ...
 * Har ordinary object literal ka prototype
 * by default Object.prototype hota hai.
 */

/**
 * Visual Diagram
 * user
 *   ↓
 * {
 *     name: "Asif"
 * }
 *        |
 *        | [[Prototype]]
 *        v
 * Object.prototype
 *       ↓
 * toString()
 * hasOwnProperty()
 * valueOf()
 */
const user = {
    name: "Asif"
};
console.log(user.toString());
/**
 * Ab samajh aaya?
 * Jab hum likhte hain user.toString() JavaScript:
 * Step 1
 * Object me dekhta hai.
 * name Hai. 
 * toString Nahi.
 *
 * Step 2
 * Prototype me jata hai.
 * Object.prototype
 *       ↓
 * toString()  Found
 * Execute.
 * Output: [object Object]
 */

/**
 * Ek Aur Example
 */
{
    const user = {
        name: "Asif",

        toString() {
            return "Custom";
        }
    };

    console.log(user.toString());
}
/**
 * Question:
 * Output kya hoga?
 * Prototype wala toString() chalega ya hamara?
 * Answer: Custom
 * WHY?
 * JavaScript ka rule hai: Current object ko highest priority milti hai.
 * Search order:
 * Current Object
 *       ↓
 * Prototype
 *       ↓
 * Prototype of Prototype
 *       ↓
 * null
 * 
 * Rule Yaad Rakho
 * JavaScript kabhi bhi pehle Prototype me nahi jata.
 * Hamesha pehle current object check karta hai.
 */

/**
 * hasOwnProperty() Example
 */
console.log(
    user.hasOwnProperty("name")
);
/**
 * Output true
 *
 * Interview Answer
 * hasOwnProperty() method Object.prototype se inherit hota hai.
 * JavaScript current object me method nahi milne par prototype me search karta hai.
 */

/**
 * Interview Definition
 * Every JavaScript object has an internal reference ([[Prototype]]) that points to
 * another object called its prototype, or is null.
 * 
 * When a property or method is not found on the current object, JavaScript follows
 * this link to search in the prototype.
 */