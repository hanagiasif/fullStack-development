/**
 * Arrays Have Their Own Prototype
 * Question: map() kahan se aaya?
 * Current array me? Nahi.
 * Search
 * arr
 *   ↓
 * map — Not Found
 *   ↓
 * Array.prototype
 *   ↓
 * map — Found
 */

// Example 1 — Array Prototype
{
    const arr = [10, 20, 30];
    console.log(arr.map(num => num * 2)); // [20, 40, 60]
    /**
     * Prototype Chain
     * arr
     *   ↓
     * Array.prototype
     *   ↓
     * Object.prototype
     *   ↓
     * null
     * WHY?
     * Kyuki Array bhi ek Object hai.
     * Isliye agar Array.prototype me method nahi mila, JavaScript Object.prototype me search karega.
     */
}

// Example 2 — toString()
{
    const arr = [1, 2, 3];
    console.log(arr.toString()); // "1,2,3"
    /**
     * Array.prototype has its own toString() method.
     * Lekin maan lo nahi hota. JavaScript fir bhi search karta.
     * arr
     *   ↓
     * Array.prototype
     *   ↓
     * Object.prototype
     *   ↓
     * null
     * Yehi chain hai.
     */
}

// Example 3 — Array Length
{
    const arr = [1, 2, 3];
    console.log(arr.hasOwnProperty("length")); // true
    /**
     * Step 1
     * JavaScript dekhta hai:
     * arr.hasOwnProperty("length")
     *
     * Question:
     * hasOwnProperty() kahan milega?
     * Current Array object me?
     * Nahi.
     * JavaScript search karta hai:
     * arr
     *   ↓
     * hasOwnProperty — Not Found
     *   ↓
     * Array.prototype
     *   ↓
     * hasOwnProperty — Not Found
     *   ↓
     * Object.prototype
     *   ↓
     * hasOwnProperty — Found
     * Ab function mil gaya.
     */

    /**
     * Step 2
     * Ab ye function check karega "length".
     *
     * Question: Kya length arr ki own property hai?
     * Answer: Yes
     */
}

/**
 * Ye Bahut Important Hai
 * Jab tum array banate ho: const arr = [1, 2, 3];
 * Conceptually array ki own properties kuch aisi hain:
 * {
 *     0: 1,
 *     1: 2,
 *     2: 3,
 *     length: 3
 * }
 * length har array object ki apni (own) property hoti hai.
 */

// Example 4 — length Property
{
    const arr = [1, 2, 3];
    console.log(arr.length); // 3
    /**
     * JavaScript pehle current object me dekhta hai.
     * arr
     *   ↓
     * length — Found
     * Isliye Prototype me jane ki zarurat hi nahi padti.
     */
}

// Example 5 — push() Method
{
    const arr = [1, 2, 3];
    arr.push(4);
    console.log(arr); // [1, 2, 3, 4]
    /**
     * Search
     * arr
     *   ↓
     * push — Not Found
     *   ↓
     * Array.prototype
     *   ↓
     * push — Found
     */
}

/**
 * Difference
 * Property           Kahan Hoti Hai?
 * ----------------------------------------------
 * length             Current Array Object
 * push()             Array.prototype
 * map()              Array.prototype
 * filter()           Array.prototype
 * hasOwnProperty()   Object.prototype
 * ----------------------------------------------
 */

/**
 * Interview Tip
 * Is length a property or a method?
 * Answer:
 * length is an own property of every array object,
 * while methods like push(), pop(), map(), and filter() are inherited from Array.prototype.
 */