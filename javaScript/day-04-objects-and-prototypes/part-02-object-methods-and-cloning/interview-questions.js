/**
 * Q1 - Object.keys()
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    console.log(Object.keys(user));
}
// Output: ["name", "age"]
// Returns: Array

/**
 * Q2 - Object.values()
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    console.log(Object.values(user));
}
// Output: ["Asif", 30]
// Returns: Array

/**
 * Q3 - Object.entries()
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    console.log(Object.entries(user));
}
// Output: [["name", "Asif"], ["age", 30]]
// Returns: Array

/**
 * Q4 - Object.hasOwn()
 */
{
    const user = {
        name: "Asif"
    };

    console.log(
        Object.hasOwn(user, "city")
    );
}
// Output: false
// Returns: Boolean

/**
 * Q5 - Reference Comparison
 */
{
    const user = {
        name: "Asif"
    };

    const copy = {
        ...user
    };

    console.log(user === copy);
}
/**
 * Output false
 * WHY? Both user and copy have different references.
 */

/**
 * Q6 - Spread Copy
 */
{
    const user = {
        name: "Asif"
    };

    const copy = {
        ...user
    };

    copy.name = "Ahmed";

    console.log(user.name);

    console.log(copy.name);
}
/**
 * Output
 * Asif
 * Ahmed
 * Spread creates a shallow cop and different reference.
 */

/**
 * Q7 - Spread Order
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const copy = {
        age: 35,
        ...user
    };

    console.log(copy);
}
/**
 * Output
 * {
 *     age: 30,
 *     name: "Asif"
 * }
 * WHY?
 * JavaScript left se right execute karta hai. Last property wins.
 */

/**
 * Q8 - Nested Object
 */
{
    const user = {
        name: "Asif",
        address: {
            city: "Bijapur"
        }
    };

    const copy = {
        ...user
    };

    copy.address.city = "Delhi";

    console.log(user.address.city);

    console.log(copy.address.city);
}
/**
 * Output
 * Delhi
 * Delhi
 * WHY?
 * Spread creates a shallow copy. Nested objects are shared by reference.
 */

/**
 * Q9 - Object.assign() Reference
 */
{
    const user = {
        name: "Asif"
    };

    const copy = Object.assign({}, user);

    console.log(user === copy);
}
/**
 * Output false
 * Both user and copy have different references.
 */

/**
 * Q10 - Object.assign() Trick
 */
{
    const user = {
        name: "Asif"
    };

    const copy = Object.assign(user);

    copy.name = "Ahmed";

    console.log(user.name);
}
/**
 * Output Ahmed
 * Target = user
 * Source = koi nahi
 * Isliye Object.assign() same object
 * return kar deta hai.
 */

/**
 * Q11 - Object.assign() Multiple Sources
 */
{
    const obj1 = {
        a: 1
    };

    const obj2 = {
        b: 2
    };

    const obj3 = {
        a: 5
    };

    const result = Object.assign(
        {},
        obj1,
        obj2,
        obj3
    );

    console.log(result);
}
/**
 * Output
 * {
 *     a: 5,
 *     b: 2
 * }
 * Last property wins.
 */