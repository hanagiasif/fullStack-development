/**
 * Ab tak humne samjha: 
 * JavaScript pehle object me search karta hai. Nahi mila to Prototype me jata hai.
 * Ab sabse important question aata hai…
 * Prototype hai kahan?
 * Ye samajhne ke liye hume __proto__
 * aur Object.prototype samajhna hoga.
 * Aaj ka goal:
 * Prototype ko memory me visualize karna.
 */

/**
 * Step 1 - Ye Code Dekho
 */
const user = {
    name: "Asif"
};
/**
 * Question:
 * Memory me kya hai?
 * Tum bologe:
 * Stack
 * user
 *   |
 *   v
 * 0x100
 * Heap
 * 0x100
 * {
 *     name: "Asif"
 * }
 * Ye to hume already pata hai.
 */

/**
 * Lekin Actual Memory Kuch Aisi Hoti Hai
 * Stack
 * user
 *   |
 *   v
 * 0x100
 * Heap
 * 0x100
 * {
 *     name: "Asif",
 *     [[Prototype]] ------> Object.prototype
 * }
 * Question:
 * Ye prototype link kisne add kiya?
 * Humne? Nahi.
 * JavaScript Engine ne.
 * Jab bhi tum object banate ho, const user = {};
 * JavaScript automatically us object ke andar ek hidden link bana deta hai. Us link ka naam hai [[Prototype]]
 * Developer tools me ise aksar __proto__ ke naam se dekhte ho.
 * 
 * Important:
 * [[Prototype]] internal concept hai.
 * __proto__ usse dekhne ka ek legacy way hai.
 * Interview me "prototype link" ya "[[Prototype]]" bolna better hota hai.
 */

/**
 * Example
 */
console.log(user.__proto__);
/**
 * Ye kis object ko point karega?
 * Correct Answer
 * user.__proto__ point karega Object.prototype
 * Diagram
 * user
 *   ↓
 * {
 *     name: "Asif"
 * }
 *        |
 *        | [[Prototype]]
 *        v
 * Object.prototype
 * __proto__ object khud ko point nahi karta. Wo uske prototype ko point karta hai.
 */

/**
 * Ek Chhota Concept Check
 * Ab predict karo:
 */
console.log(
    user.__proto__ === Object.prototype
);
/**
 * Output
 * true
 * WHY?
 * Because the prototype of this ordinary object literal is Object.prototype.
 */

/**
 * Real Life Example
 * Socho:
 * You
 *   |
 *   v
 * Father
 *   |
 *   v
 * Grandfather
 * Agar main puchhun: "Tumhare father kaun hain?"
 * Tum apna naam nahi bataoge.
 * Tum bologe: Father
 * Exactly waise hi:
 * user
 *   ↓
 * Object.prototype
 */

/**
 * Modern JavaScript
 * Object.getPrototypeOf() is the recommended method to retrieve an object's prototype.
 */
console.log(
    Object.getPrototypeOf(user) === Object.prototype
);
// Output: true