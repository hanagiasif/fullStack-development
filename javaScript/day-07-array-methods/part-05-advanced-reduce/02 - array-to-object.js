/**
 * Converting Array into Object using reduce()
 * reduce() ka use array ko object mein convert karne ke liye bhi kiya ja sakta hai.
 */

const users = [
    { id: 1, name: "Asif" },
    { id: 2, name: "Ali" }
];

const result = users.reduce((acc, user) => {
    acc[user.id] = user;

    return acc;
}, {});

console.log(result);
/**
 * Output:
 * {
 *     1: { id: 1, name: "Asif" },
 *     2: { id: 2, name: "Ali" }
 * }
 */
/**
 * Dry Run
 * Initial Value:
 * acc = {}
 * 
 * Iteration 1:
 * user = { id: 1, name: "Asif" }
 * acc[1] = user
 * 
 * Iteration 2:
 * user = { id: 2, name: "Ali" }
 * acc[2] = user
 */

/**
 * Real-World Use Case
 * API response se milne wale array ko object mein convert karna.
 * Isse ID ke through directly user access kar sakte hain.
 */

console.log(result[1]);
// { id: 1, name: "Asif" }

console.log(result[2]);
// { id: 2, name: "Ali" }