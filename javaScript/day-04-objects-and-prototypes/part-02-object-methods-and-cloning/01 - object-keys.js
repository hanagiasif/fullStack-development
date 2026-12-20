/**
 * Part 1 - Object.keys()
 * Sabse pehle question.
 * Object hai.
 */

const user = {
    name: "Asif",
    age: 30,
    city: "Bijapur"
};

/**
 * Question: Agar mujhe sirf keys chahiye to?
 * name
 * age
 * city
 * JavaScript ne diya Object.keys()
 * Syntax Object.keys(object)
 * Example
 */

console.log(Object.keys(user));

/**
 * Output ["name", "age", "city"]
 * Notice.
 * Return kya hua?  Object nahi
 * Array WHY Array?
 * 
 * Question.
 * Agar return object hota
 * {
 *     name,
 *     age,
 *     city
 * }
 * To loop kaise lagate?
 * Isliye JavaScript array return karta hai.
 * Ab easily
 * Object.keys(user).map(...)
 * React me ye bahut use hota hai.
 */

/**
 * Real React Example
 */
const errors = {
    name: "Required",
    email: "Invalid Email"
};

Object.keys(errors).map((key) => {
    console.log(key);
});
/**
 * Output
 * name
 * email
 * React forms me bahut common hai.
 */