/**
 * Part 2 - apply()
 * Question
 * Ye code dekho.
 * greet.call(
 *     person,
 *     "Bijapur",
 *     "India"
 * );
 * Agar arguments array me ho to?
 * const details = [
 *     "Bijapur",
 *     "India"
 * ];
 * Tab?
 * Isi liye
 * apply()
 * Syntax
 * functionName.apply(
 *     thisValue,
 *     [arg1, arg2]
 * );
 * Example
 */

const person = { name: "Asif" };
function greet(city, country) {
    console.log(
        this.name,
        city,
        country
    );
}

greet.apply(
    person,
    ["Bijapur", "India"]
);
/**
 * Output Asif Bijapur India
 * Difference sirf itna.
 * call
 *  ↓
 * Arguments separately
 * apply
 *  ↓
 * Arguments inside array
 * Bas.
 */

/**
 * Definition
 * apply() immediately invokes the function and allows us to explicitly set the value of this.
 * The only difference is that arguments are passed as an array.
 *
 * Simple Version
 * apply() runs the function immediately with a custom this value, but arguments are passed in an array.
 */