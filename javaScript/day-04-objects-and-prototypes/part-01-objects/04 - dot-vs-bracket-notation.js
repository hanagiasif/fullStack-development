const user = {
    name: "Asif",
    age: 30
};

/**
 * Dot Notation
 */
// Read property.
console.log(user.name);
// Update
user.age = 31;
// Add
user.city = "Bijapur";
// Delete
delete user.city;

/**
 * Bracket Notation
 */
console.log(user["name"]);
/**
 * Same output.
 * Question Bracket notation kab use karte hain?
 *
 * Example
 */
const key = "name";
console.log(user[key]);
// Output Asif
// Agar likhte:
console.log(user.key);
/**
 * Output? undefined
 * WHY?
 * Kyuki JavaScript literally "key" naam ki property dhoondhega, variable key ki value nahi.
 * Isliye dynamic property access ke liye bracket notation use hoti hai.
 */

/**
 * Interview Question
 */
{
    const key = "age";
    const user = {
        age: 30
    };
    console.log(user[key]);
}
/**
 * Output?
 * 30
 */
/**
 * Common Mistake
 * user.name
 * user["name"]
 * Ye dono same hain.
 * Lekin
 * const x = "name";
 * Ab
 * user[x] ≠ user.x
 * Ye bahut important difference hai.
 */

/**
 * Practice Question
 */
{
    const key = "city";
    const user = {
        city: "Delhi"
    };
    console.log(user.key);
    console.log(user[key]);
}
/**
 * Output
 * undefined
 * Delhi
 * WHY?
 * First
 * user.key
 * JavaScript literally property dhoondhta hai: "key"
 * Object me key naam ki property hai? Nahi.
 * Output undefined
 *
 * Second
 * user[key]
 * Yahan pehle variable evaluate hota hai.
 * key
 *  ↓
 * "city"
 * Ab JavaScript execute karta hai user["city"]
 * Output Delhi
 */