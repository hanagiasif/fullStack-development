/**
 * Important Question
 *
 * Predict the output.
 */

const obj1 = {
    name: "Asif"
};

const obj2 = {
    name: "Asif"
};

console.log(obj1 === obj2);

/**
 * Output false
 * Reason: Both object references are different.
 * Step by Step Memory
 * Stack
 * obj1 ------> 0x100
 * obj2 ------> 0x200
 * 
 * Heap
 * 0x100               0x200
 * {name:"Asif"}       {name:"Asif"}
 * Notice:
 * JavaScript ne do alag objects banaye. Chahe values same hain. Memory address alag hai.
 *
 * Step 3
 * obj1 === obj2
 * JavaScript compare karta hai: 0x100 === 0x200
 * Result false
 */

/**
 * Bahut Important Rule
 * Primitive values compare by value.
 */
console.log(10 === 10);
/**
 * Output true
 * Objects compare by reference.
 */
// console.log({} === {})
/**
 * Output false
 */

/**
 * Example
 */
// console.log([] === []);
/**
 * Output? false
 * WHY?
 * Memory
 * []
 *  ↓
 * 0x300
 * []
 *  ↓
 * 0x400
 * Different references.
 */

/**
 * Example
 */
const arr1 = [];
const arr2 = arr1;
console.log(arr1 === arr2);
/**
 * Memory
 * arr1 ---> 0x500
 * arr2 ---> 0x500
 * Output true
 * Same reference.
 */

/**
 * Interview Question (Very Famous)
 * Predict the output.
 */
console.log({} == {});
// console.log({} === {});
/**
 * Output
 * false
 * false
 * Bahut log pehle wale me confuse ho jaate hain.
 */

/**
 * Ek Important Concept
 * Aaj tak humne ye padha: 
 * Primitive
 * let a = 10;
 * let b = a;
 * Copy of value.
 *
 * Object
 * const obj2 = obj1;
 * Copy of reference.
 * Ye difference React me bahut important hai.
 *
 * Example:
 * setUser(user);
 * Aur
 * setUser({
 *     ...user
 * });
 * In dono me difference samajhne ke liye object references samajhna zaroori hai.
 */