/**
 * Part 3 - Object.entries()
 * Question.
 * Mujhe key bhi chahiye Aur value bhi.
 * JavaScript Object.entries()
 * Example
 */

const user = {
    name: "Asif",
    age: 30
};

console.log(
    Object.entries(user)
);

/**
 * Output
 * [
 *     ["name", "Asif"],
 *     ["age", 30]
 * ]
 * Ye kya hai?
 * Array
 * Jiske andar arrays hain.
 * Memory
 * [
 *     ["name", "Asif"],
 *     ["age", 30]
 * ]
 */

/**
 * React Example
 */
Object.entries(user).map(
    ([key, value]) => {
        console.log(
            key,
            value
        );
    }
);
/**
 * Output
 * name Asif
 * age 30
 * Ye syntax React me bahut dikhega.
 */