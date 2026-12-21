/**
 * Truthy Values
 * Definition:
 * A truthy value is a value that evaluates to true when converted to a Boolean.
 * Jab JavaScript kisi condition ko check karta hai, to internally us value ko Boolean mein convert karta hai.
 */

/**
 * Example 1: Boolean Conversion
 */
{
    if (100) {
        console.log("Hello");
    }

    // Hello
}
/**
 * Question:
 * 100 to true nahi hai. Fir if kyun chala?
 * Kyunki Boolean conversion gives: Boolean(100)
 * Result: true
 */

/**
 * Example 2: Non-Zero Numbers
 */
{
    console.log(Boolean(100)); // true
    console.log(Boolean(1));   // true
    console.log(Boolean(-10)); // true
}

/**
 * Example 3: Non-Empty String
 */
{
    if ("Asif") {
        console.log("Hello");
    }

    // Hello

    console.log(Boolean("Asif")); // true
}

/**
 * Example 4: Empty Array
 * Important Interview Question
 */
{
    if ([]) {
        console.log("Hello");
    }

    // Hello

    console.log(Boolean([])); // true
}
/**
 * Empty array truthy hota hai.
 * Bahut common mistake: Log sochte hain array empty hai, to false hoga.
 * Galat.
 * Array ek object hai.
 * Ordinary objects are truthy.
 */

/**
 * Example 5: Empty Object
 */
{
    if ({}) {
        console.log("Hello");
    }

    // Hello

    console.log(Boolean({})); // true
}
/**
 * Empty object bhi truthy hai.
 */

/**
 * Example 6: String "0"
 */
{
    if ("0") {
        console.log("Hello");
    }

    // Hello

    console.log(Boolean("0")); // true
}
/**
 * Kyun?
 * Ye string hai.
 * Empty string nahi hai.
 * Boolean(0)   => false
 * Boolean("0") => true
 */

/**
 * Example 7: String "false"
 */
{
    if ("false") {
        console.log("Hello");
    }

    // Hello

    console.log(Boolean("false")); // true
}
/**
 * "false" ek non-empty string hai.
 * Ye Boolean false nahi hai.
 * Therefore, it is truthy.
 */

/**
 * Example 8: String Containing Space
 */
{
    if (" ") {
        console.log("Hello");
    }

    // Hello

    console.log(Boolean(" ")); // true
}
/**
 * Space wali string empty nahi hoti.
 * Its length is 1.
 */
console.log(" ".length); // 1

/**
 * Example 9: Other Truthy Values
 */
{
    console.log(Boolean(true));        // true
    console.log(Boolean([1, 2, 3]));   // true
    console.log(Boolean({ name: "" })); // true
    console.log(Boolean(function () { })); // true
    console.log(Boolean(Infinity));    // true
    console.log(Boolean(-Infinity));   // true
    console.log(Boolean(1n));          // true
}

/**
 * Important:
 * Truthiness does not mean that a value is strictly equal to true.
 */
{
    console.log(Boolean(100)); // true
    console.log(100 === true); // false

    console.log(Boolean([])); // true
    // console.log([] === true); false
}

/**
 * Golden Rule
 * Non-zero numbers are truthy, except NaN.
 * Non-empty strings are truthy.
 * Arrays and ordinary objects are truthy, even when they are empty.
 */