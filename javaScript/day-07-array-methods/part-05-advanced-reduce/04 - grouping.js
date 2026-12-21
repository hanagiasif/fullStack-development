/**
 * Grouping Objects using reduce()
 * Suppose we have an array of users.
 * Humein users ko unki age ke according group karna hai.
 */

const users = [
    { name: "Asif", age: 30 },
    { name: "Ali", age: 25 },
    { name: "Ahmed", age: 30 }
];

const result = users.reduce((acc, user) => {
    if (!acc[user.age]) {
        acc[user.age] = [];
    }
    acc[user.age].push(user.name);
    return acc;
}, {});
console.log(result);
/**
 * Output:
 * {
 *     25: ["Ali"],
 *     30: ["Asif", "Ahmed"]
 * }
 */

/**
 * Step-by-Step Execution
 * Initial Value:
 * acc = {}
 *
 * Iteration 1:
 * user = { name: "Asif", age: 30 }
 * acc[30] = undefined
 * !undefined = true
 * Therefore: acc[30] = []
 * Then: acc[30].push("Asif")
 * acc = {
 *     30: ["Asif"]
 * }
 *
 * Iteration 2:
 * user = { name: "Ali", age: 25 }
 * acc[25] = undefined
 * Therefore: acc[25] = []
 * Then: acc[25].push("Ali")
 * acc = {
 *     25: ["Ali"],
 *     30: ["Asif"]
 * }
 *
 * Iteration 3:
 * user = { name: "Ahmed", age: 30 }
 * acc[30] already exists.
 * Therefore, if condition is false.
 * Existing array is not recreated.
 * acc[30].push("Ahmed")
 *
 * Final Result:
 * {
 *     25: ["Ali"],
 *     30: ["Asif", "Ahmed"]
 * }
 */

/**
 * Why do we need this condition?
 * if (!acc[user.age]) {
 *     acc[user.age] = [];
 * }
 * Because initially acc is an empty object.
 * If the property doesn't exist, its value will be undefined.
 * We cannot call push() on undefined.
 * It will throw a TypeError.
 */

/**
 * Important Concept:
 * if condition true hone ka matlab function execution stop hona nahi hai.
 * if block execute hone ke baad remaining statements bhi execute hote hain.
 * Only return statement stops the current function execution.
 */