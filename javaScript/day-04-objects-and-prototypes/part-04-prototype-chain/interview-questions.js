/**
 * Day 4 — Part 4
 *
 * Prototype Chain — Interview Questions
 */


// Q1 — Search order?

{
    const arr = [1, 2, 3];

    console.log(arr.push); // Function: push

    /**
     * Search Order
     *
     * arr
     *   ↓
     * Array.prototype
     *   ↓
     * push — Found
     */
}


// Q2 — Search order?

{
    const str = "Asif";

    console.log(str.hasOwnProperty); // Function: hasOwnProperty

    /**
     * Search Order
     *
     * String wrapper
     *   ↓
     * String.prototype
     *   ↓
     * Object.prototype
     *   ↓
     * hasOwnProperty — Found
     */
}


// Q3 — Interview Favorite

{
    const obj = {};

    console.log(obj.toString); // Function: toString

    /**
     * Search Order
     *
     * obj
     *   ↓
     * Object.prototype
     *   ↓
     * toString — Found
     */
}


// Q4 — Predict the Output

{
    const arr = [1, 2, 3];

    console.log(arr.xyz); // undefined

    /**
     * Output: undefined
     *
     * Search Order
     *
     * arr
     *   ↓
     * Array.prototype
     *   ↓
     * Object.prototype
     *   ↓
     * null
     */
}


// Q5 — Concept Check

{
    const arr = [1, 2, 3];

    console.log(arr.hasOwnProperty("length")); // true

    /**
     * Question:
     *
     * 1. length property array ke andar hai
     *    ya Array.prototype me?
     *
     * 2. hasOwnProperty() kahan se mila?
     *
     * Answer:
     *
     * 1. length is an own property of the array.
     *
     * 2. hasOwnProperty() is inherited from
     *    Object.prototype.
     */
}


// Q6 — Mini Quiz

{
    const arr = [1, 2, 3];

    console.log(arr.hasOwnProperty("push")); // false

    /**
     * WHY?
     *
     * push() is inherited from Array.prototype.
     * It is not an own property of arr.
     */
}


// Q7 — Mini Quiz

{
    const arr = [1, 2, 3];

    console.log(arr.hasOwnProperty("0")); // true

    /**
     * WHY?
     *
     * Array index 0 is an own property of arr.
     */
}


// Q8 — Mini Quiz

{
    const arr = [1, 2, 3];

    console.log(arr.hasOwnProperty("map")); // false

    /**
     * WHY?
     *
     * map() is inherited from Array.prototype.
     * It is not an own property of arr.
     */
}