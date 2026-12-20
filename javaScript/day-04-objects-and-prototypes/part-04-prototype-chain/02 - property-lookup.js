/**
 * Property Lookup
 * JavaScript property ko step by step kaise search karta hai.
 */

// Example 1 — hasOwnProperty()
{
    const user = {
        name: "Asif"
    };
    console.log(user.hasOwnProperty("name")); // true
    /**
     * Search
     * user
     *   ↓
     * hasOwnProperty — Not Found
     *   ↓
     * Object.prototype
     *   ↓
     * hasOwnProperty — Found
     * Execute.
     */
}

// Example 2 — Property Not Found
{
    const user = {
        name: "Asif"
    };
    console.log(user.randomMethod); // undefined
    /**
     * Search
     * user
     *   ↓
     * randomMethod — Not Found
     *   ↓
     * Object.prototype
     *   ↓
     * randomMethod — Not Found
     *   ↓
     * null
     * Return: undefined
     */
}

// Example 3 — Strings
{
    const str = "Hello";
    /**
     * Prototype lookup chain
     * str (temporary String wrapper)
     *   ↓
     * String.prototype
     *   ↓
     * Object.prototype
     *   ↓
     * null
     */
    console.log(str.toUpperCase()); // HELLO
}

// Example 4 — Functions
{
    function greet() { }
    /**
     * Chain
     * greet
     *   ↓
     * Function.prototype
     *   ↓
     * Object.prototype
     *   ↓
     * null
     */
    console.log(
        Object.getPrototypeOf(greet) === Function.prototype
    ); // true
}

/**
 * Standard Prototype Chains
 * Array.prototype
 *      ↓
 * Object.prototype
 *      ↓
 * null
 *
 * Function.prototype
 *      ↓
 * Object.prototype
 *      ↓
 * null
 *
 * String.prototype
 *      ↓
 * Object.prototype
 *      ↓
 * null
 * Ye JavaScript ki design hai.
 */