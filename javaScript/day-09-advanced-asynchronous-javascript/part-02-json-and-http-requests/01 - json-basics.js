/**
 * JSON  Full Form: JavaScript Object Notation
 * JSON is a standard text-based format used for data exchange between applications.
 * Server normally data JSON format mein bhejta hai.
 */

/**
 * Example 1: JavaScript Object
 */
{
    const user = {
        id: 1,
        name: "Asif",
        age: 30
    };

    console.log(user);
    console.log(typeof user); // object
}

/**
 * Example 2: JSON String
 */
{
    const user = '{"id":1,"name":"Asif","age":30}';

    console.log(user);
    console.log(typeof user); // string
}
/**
 * Dhyan do: JSON is a text format.
 * JSON aur JavaScript object same nahi hain.
 * JSON Rules:
 * - Property names must use double quotes.
 * - String values must use double quotes.
 * - Comments are not allowed.
 * - Trailing commas are not allowed.
 * - Functions and undefined are not valid JSON values.
 */

/**
 * Example 3: JSON.stringify()
 * Converts a JavaScript value into JSON text.
 */
{
    const user = {
        name: "Asif"
    };

    const result = JSON.stringify(user);

    console.log(result);

    // {"name":"Asif"}

    console.log(typeof result); // string
}
/**
 * Object
 * JSON.stringify()
 * JSON String
 */

/**
 * Example 4: JSON.parse()
 * Converts valid JSON text into a JavaScript value.
 */
{
    const user = '{"name":"Asif","age":30}';

    const result = JSON.parse(user);

    console.log(result);

    // { name: "Asif", age: 30 }

    console.log(typeof result); // object

    console.log(result.name); // Asif
}
/**
 * JSON String
 * JSON.parse()
 * JavaScript Object
 */

/**
 * Example 5: Array to JSON
 */
{
    const users = [
        { id: 1, name: "Asif" },
        { id: 2, name: "Ali" }
    ];

    const result = JSON.stringify(users);

    console.log(result);

    // [{"id":1,"name":"Asif"},{"id":2,"name":"Ali"}]

    console.log(typeof result); // string
}

/**
 * Example 6: JSON to Array
 */
{
    const json =
        '[{"id":1,"name":"Asif"},{"id":2,"name":"Ali"}]';

    const users = JSON.parse(json);

    console.log(users);

    console.log(Array.isArray(users)); // true

    console.log(users[0].name); // Asif
}

/**
 * Example 7: Invalid JSON
 */
// JSON.parse("{name: 'Asif'}");
// SyntaxError
/**
 * JSON property names and string values must use double quotes.
 */

/**
 * Memory Trick
 * JSON.stringify()
 * JavaScript Value => JSON String
 * JSON.parse()
 * JSON String => JavaScript Value
 */

/**
 * Golden Rule
 * JSON is a data exchange format.
 * JavaScript objects are values that exist in JavaScript memory.
 * JSON.stringify() serializes data.
 * JSON.parse() parses data.
 */