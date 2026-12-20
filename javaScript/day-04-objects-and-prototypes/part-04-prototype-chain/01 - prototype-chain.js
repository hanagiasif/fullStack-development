/**
 * Day 4 — Part 4: Prototype Chain
 *
 * Definition
 * Prototype Chain is the process JavaScript uses to search for a property or method through an object's prototype until it reaches null.
 *
 * Simple language:
 * JavaScript ek jagah nahi, chain me search karta hai.
 */

/**
 * Visual Diagram
 * Current Object
 *      ↓
 * Prototype
 *      ↓
 * Prototype of Prototype
 *      ↓
 * Prototype of Prototype of Prototype
 *      ↓
 * null
 * Jab tak property mil nahi jati, search continue hoti hai.
 * Mil gayi? Search stop.
 * Nahi mili? null tak jayega.
 * Fir undefined return karega.
 */

// Example 1 — Own Property
{
    const user = {
        name: "Asif"
    };
    console.log(user.name); // Asif
    /**
     * Search
     * user
     *   ↓
     * name
     *   ↓
     * Found
     */
}

// Example 2 — Inherited Method
{
    const user = {
        name: "Asif"
    };
    console.log(user.toString()); // [object Object]
    /**
     * Search
     * user
     *   ↓
     * toString — Not Found
     *   ↓
     * Object.prototype
     *   ↓
     * toString — Found
     */
}

// Example 3 — Property Not Found
{
    const user = {
        name: "Asif"
    };
    console.log(user.xyz); // undefined
    /**
     * Search
     * user
     *   ↓
     * xyz — Not Found
     *   ↓
     * Object.prototype
     *   ↓
     * xyz — Not Found
     *   ↓
     * null
     *
     * Return: undefined
     */
}

/**
 * Real Life Example
 * Socho tum office me ho.
 * Question pucha gaya.
 * Tumhe answer nahi pata.
 *      ↓
 * Manager se pucho.
 *
 * Manager ko nahi pata.
 *      ↓
 * Director se pucho.
 *
 * Director ko nahi pata.
 *      ↓
 * CEO se pucho.
 *
 * CEO ko bhi nahi pata.
 *      ↓
 * Answer: Not Found
 * Exactly Prototype Chain bhi aise hi kaam karti hai.
 */

/**
 * Interview Definition
 * Prototype Chain is the chain of prototype objects that JavaScript follows while looking for a property or method.
 * The search continues until the property is found or the chain ends at null.
 */