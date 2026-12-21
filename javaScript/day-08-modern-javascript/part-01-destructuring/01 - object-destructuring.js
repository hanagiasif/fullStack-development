/**
 * Object Destructuring
 * Destructuring is an ES6 feature that allows us to extract values from objects or arrays
 * into separate variables using a shorter and cleaner syntax.
 */

/**
 * Example 1: Without Destructuring
 */
{
    const user = {
        name: "Asif",
        age: 30,
        city: "Bijapur"
    };

    const name = user.name;
    const age = user.age;

    console.log(name); // Asif
    console.log(age);  // 30
}

/**
 * Example 2: With Object Destructuring
 */
{
    const user = {
        name: "Asif",
        age: 30,
        city: "Bijapur"
    };

    const { name, age } = user;

    console.log(name); // Asif
    console.log(age);  // 30
}
/**
 * Internally Kya Hota Hai?
 * const { name, age } = user;
 * JavaScript performs equivalent operations:
 * const name = user.name;
 * const age = user.age;
 * Yaani destructuring sirf shortcut syntax hai.
 */

/**
 * Example 3: Property Name Rule
 */
{
    const user = {
        name: "Asif"
    };

    const { name } = user;

    console.log(name); // Asif
}
/**
 * Object destructuring mein property name match hona chahiye.
 * Variable ka naam alag rakhne ke liye rename syntax use kar sakte hain.
 */

/**
 * Example 4: Incorrect Property Name
 */
{
    const user = {
        name: "Asif"
    };

    const { firstName } = user;

    console.log(firstName); // undefined
}
/**
 * Kyun?
 * Kyuki object mein firstName naam ki property hi nahi hai.
 * firstName variable create hua, lekin uski value undefined hai.
 */

/**
 * Example 5: Renaming Variables
 */
{
    const user = {
        name: "Asif"
    };

    const { name: userName } = user;

    console.log(userName); // Asif
}
/**
 * Dhyan do: const { name: userName } = user;
 * name     => Object ki property
 * userName => Variable ka naam
 * Internally equivalent to: const userName = user.name;
 */

/**
 * Example 6: Multiple Properties
 */
{
    const user = {
        name: "Asif",
        age: 30,
        city: "Bijapur"
    };

    const { name, city } = user;

    console.log(name); // Asif
    console.log(city); // Bijapur
}

/**
 * Example 7: Default Values
 */
{
    const user = {
        name: "Asif"
    };

    const { age = 18 } = user;

    console.log(age); // 18
}
/**
 * Kyun?
 * user.age undefined tha.
 * To default value use hui.
 */

/**
 * Example 8: Property Already Exists
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const { age = 18 } = user;

    console.log(age); // 30
}
/**
 * Default value ignore ho gayi because age property already exists with a defined value.
 */

/**
 * Example 9: Does Order Matter?
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const { age, name } = user;

    console.log(name); // Asif
    console.log(age);  // 30
}

/**
 * Object destructuring works using property names.
 * Order does not matter.
 */

/**
 * Important Interview Point:
 * Default values are used only when the property value is undefined.
 * They are not used for null, false, 0 or an empty string.
 */

{
    const user = {
        age: null
    };
    const { age = 18 } = user;
    console.log(age); // null
}