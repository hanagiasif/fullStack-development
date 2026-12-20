/**
 * Primitive vs Object
 * Primitive
 */
let a = 10;
let b = a;
b = 20;
/**
 * Memory
 * a = 10
 * b = 20
 * Output
 */
console.log(a);
/**
 * 10 Different copies.
 */

/**
 * Object
 */
const user1 = {
    name: "Asif"
};
const user2 = user1;
user2.name = "Ahmed";
console.log(user1.name);
/**
 * Output Ahmed Same reference.
 */

/**
 * Compare with Primitive
 * let a = 10;
 * let b = a;
 * b = 20;
 * console.log(a);
 * Output 10
 * Kyun? Primitive me value copy hoti hai.
 * Object me const obj2 = obj1;
 * Value copy nahi hoti. Reference copy hota hai.
 */