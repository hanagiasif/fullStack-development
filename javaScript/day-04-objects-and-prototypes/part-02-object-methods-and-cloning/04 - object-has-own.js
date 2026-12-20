/**
 * Part 4 - Object.hasOwn()
 * Question.
 * Property exist karti hai ya nahi?
 * 
 * Purana tareeka
 * if(user.name)
 * Problem
 * Agar value 0 false "" null ho to?
 * Ye galat result de sakta hai.
 * Better
 * Object.hasOwn(
 *     user,
 *     "name"
 * );
 * Example
 */

const user = {
    name: "Asif"
};

console.log(
    Object.hasOwn(
        user,
        "name"
    )
);

/**
 * Output true
 */
console.log(
    Object.hasOwn(
        user,
        "age"
    )
);
/**
 * Output false
 * 
 * Interview Definition
 * Object.hasOwn() checks whether the property exists directly on the object itself.
 * Is line me directly word important hai.
 * Baad me Prototype padhte waqt samajh aayega kyun.
 */