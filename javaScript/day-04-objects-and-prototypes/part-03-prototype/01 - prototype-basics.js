/**
 * Day 4 - Part 3: Prototype (From Basics)
 * Target: Prototype ko itna clearly samajhna ki interviewer agar puche "What is Prototype?",
 * to tum real-life example ke saath explain kar sako.
 * Sabse Pehle Question Dekho ye code.
 */

const user = {
    name: "Asif"
};

console.log(user.name);
/**
 * Question: name property kisne di?
 * Answer:
 * const user = {
 *     name: "Asif"
 * };
 * Humne. Simple.
 * Ab ye dekho.
 */

console.log(user.toString());

/**
 * Question: Humne object me toString likha tha?
 * Nahi.
 * Phir bhi output aa gaya. WHY?
 */

/**
 * Ek aur example.
 */
const arr = [1, 2, 3];
console.log(
    arr.map(num => num * 2)
);
/**
 * Question: Humne map() kab likha?
 * Kabhi nahi.
 * Phir bhi arr.map() kaam kar raha hai.
 * Aur ye bhi.
 */
const str = "Asif";
console.log(str.toUpperCase());
/**
 * Question: toUpperCase() kisne diya?
 * Humne?  Nahi.
 * JavaScript me Magic nahi hota. 
 * JavaScript ke paas ek mechanism hai.
 * Uska naam hai Prototype
 */

/**
 * Real Life Example
 * Socho tum ek company me kaam karte ho. Har employee ka apna data hota hai.
 * Employee 1
 * Name
 * Age
 * Salary
 * Aur company sab employees ko ek common ID card deti hai.
 * ID Card
 * Login()
 * Logout()
 * Attendance()
 * Har employee ke paas ye functions alag-alag copy nahi hote.
 * Sab ek common place se use karte hain. Prototype bhi kuch aisa hi hai.
 */

/**
 * Object Example
 * const user = {
 *     name: "Asif"
 * };
 * Memory
 * user
 *   ↓
 * {
 *     name: "Asif"
 * }
 * Hum dekhte hain user.name Mil gaya.
 * Ab JavaScript dekhta hai user.toString() Object me toString hai?
 * Nahi.
 * To JavaScript kya karta hai?
 * Ye object ke Prototype me dekhta hai. Wahan mil gaya. To use kar leta hai.
 */

/**
 * Visualize
 * user
 *   ↓
 * {
 *     name: "Asif"
 * }
 *         |
 *         |
 *         v
 * Prototype
 * {
 *     toString()
 *     hasOwnProperty()
 *     valueOf()
 *     ...
 * }
 * JavaScript pehle object me search karta hai. 
 * Nahi mila.
 * Prototype me chala jata hai.
 */

/**
 * Interview Definition
 * Prototype is an object from which another object can inherit properties and methods.
 * Simple language:
 * Prototype ek backup object hai jahan JavaScript common methods store karta hai.
 * Agar current object me property ya method nahi milta, to JavaScript prototype me search karta hai.
 */

/**
 * Another Example
 */
arr.push(4);
console.log(arr);
/**
 * Question: Array ke andar push likha hai?
 * Nahi.
 * JavaScript search karta hai
 * Array
 *   ↓
 * push
 *   ↓
 * Not Found
 *   ↓
 * Array Prototype
 *   ↓
 * Found
 */

/**
 * String Example
 */
const name = "Asif";
console.log(name.toUpperCase());
/**
 * JavaScript
 * String
 *   ↓
 * toUpperCase
 *   ↓
 * Not Found
 *   ↓
 * String Prototype
 *   ↓
 * Found
 */

/**
 * Important Rule
 * JavaScript property ko search karte waqt ye order follow karta hai:
 * Current Object
 *       ↓
 * Prototype
 *       ↓
 * Prototype of Prototype
 *       ↓
 * ...
 *       ↓
 * null
 * Is complete process ko Prototype Chain kehte hain.
 */