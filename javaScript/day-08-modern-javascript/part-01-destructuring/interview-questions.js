/**
 * Day 8 - Part 1
 * Destructuring - Interview Questions
 */

/**
 * Question 1: What will be the output?
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const { name } = user;

    console.log(name); // Asif
}

/**
 * Question 2: What will be the output?
 */
{
    const user = {
        name: "Asif"
    };

    const { age = 25 } = user;

    console.log(age); // 25
}

/**
 * Question 3: What will be the output?
 */
{
    const arr = [10, 20, 30];

    const [a, , c] = arr;

    console.log(a, c); // 10 30
}

/**
 * Question 4: Predict the output.
 */
{
    const user = {
        name: "Asif",
        age: 30,
        city: "Bijapur"
    };

    const {
        name: fullName,
        age,
        country = "India"
    } = user;

    console.log(fullName); // Asif
    console.log(age);      // 30
    console.log(country);  // India
}
/**
 * Explanation:
 * name: fullName ka matlab hai object ki name property ko fullName variable mein store karna.
 * Equivalent to:
 * const fullName = user.name;
 * country property does not exist.
 * Therefore, default value "India" is used.
 */

/**
 * Question 5:
 * Interview Trap
 * What will be the output?
 */
{
    const user = {
        name: "Asif"
    };

    const { name: fullName } = user;

    console.log(fullName); // Asif

    // console.log(name);
    // ReferenceError: name is not defined
}
/**
 * Why ReferenceError?
 * const { name: fullName } = user;
 * Equivalent to:
 * const fullName = user.name;
 * Memory: fullName = "Asif"
 * name naam ka koi variable bana hi nahi.
 * Therefore, accessing name throws a ReferenceError if no such binding exists in an enclosing scope.
 */

/**
 * Question 6: When do we get undefined?
 */
{
    const user = {
        name: "Asif"
    };

    const { age } = user;

    console.log(age); // undefined
}
/**
 * age variable create hua hai.
 * Bas uski value undefined hai.
 * Equivalent to: const age = user.age;
 */

/**
 * Question 7: ReferenceError or undefined?
 */
// Case 1: Variable does not exist
// console.log(x);
// ReferenceError: x is not defined

// Case 2: Variable exists with undefined value
{
    const x = undefined;

    console.log(x); // undefined
}

/**
 * Question 8: What will be the output?
 */
{
    const user = {
        name: "Asif"
    };

    const { name } = user;

    console.log(name); // Asif

    // console.log(fullName);
    // ReferenceError: fullName is not defined
}

/**
 * Question 9: Swap two variables without using a temporary variable.
 */
{
    let a = 10;
    let b = 20;

    [a, b] = [b, a];

    console.log(a); // 20
    console.log(b); // 10
}

/**
 * Question 10: Does destructuring default value work with null?
 */
{
    const user = {
        age: null
    };

    const { age = 25 } = user;

    console.log(age); // null
}
/**
 * Default values work only with undefined, not with null.
 */

/**
 * 30-Second Interview Answer
 * What is Destructuring?
 * Destructuring is an ES6 feature that allows us to extract values from objects or arrays
 * into separate variables using a shorter and cleaner syntax.
 * Object destructuring works using property names, whereas array destructuring works using positions.
 */

/**
 * Golden Rule
 * Variable does not exist: ReferenceError
 * Variable exists with undefined value: undefined
 * Destructuring default value: Applied only when the extracted value is undefined.
 */