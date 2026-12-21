/**
 * Loose Equality Operator (==)
 * Definition:
 * == performs loose equality comparison and may convert types before comparison.
 * == value compare karta hai aur zarurat padne par type coercion bhi karta hai.
 */

/**
 * Example 1: Number vs String
 */
{
    console.log(5 == "5"); // true
}
/**
 * Question: Ek number hai aur ek string.
 * Fir bhi true kyun?
 * Internally:
 * 5 == Number("5")
 * 5 == 5
 * Result: true
 */

/**
 * Example 2: Boolean vs Number
 */
{
    console.log(true == 1);  // true
    console.log(false == 0); // true
}
/**
 * Internally:
 * true  => 1
 * false => 0
 * 1 == 1 => true
 * 0 == 0 => true
 */

/**
 * Example 3: null vs undefined
 * Important Interview Question
 */
{
    console.log(null == undefined); // true
}
/**
 * This is a special rule of JavaScript.
 * null and undefined are loosely equal to each other.
 */

/**
 * Example 4: null vs Number
 */
{
    console.log(null == 0); // false
}
/**
 * Important:
 * Even though Number(null) is 0, loose equality does not convert null into a number in this comparison.
 * Equality conversion rules are different from arithmetic conversion rules.
 */

/**
 * Example 5: Empty String vs Boolean
 */
{
    console.log("" == false); // true
}
/**
 * Dry Run:
 * "" == false
 * false => 0
 * "" == 0
 * "" => 0
 * 0 == 0
 * Result: true
 */

/**
 * Example 6: Empty Array vs Boolean
 * Classic Interview Trap
 */
{
    console.log([] == false); // true
}
/**
 * Dry Run:
 * [] == false
 * false => 0
 * [] == 0
 * [] => ""
 * "" == 0
 * "" => 0
 * 0 == 0
 * Result: true
 */

/**
 * Example 7: Empty Array vs Empty String
 */
{
    console.log([] == ""); // true
}
/**
 * Internally:
 * [] => ""
 * "" == ""
 * Result: true
 */

/**
 * Example 8: Array vs Number
 */
{
    console.log([1] == 1); // true
}
/**
 * Internally:
 * [1] => "1"
 * "1" == 1
 * 1 == 1
 * Result: true
 */

/**
 * Example 9: Comparing Objects
 */
{
    const obj1 = {
        name: "Asif"
    };

    const obj2 = {
        name: "Asif"
    };

    console.log(obj1 == obj2); // false
}
/**
 * Kyun?
 * Objects are compared by reference.
 * Both objects contain the same properties and values, but their references differ.
 */

/**
 * Example 10: Same Object Reference
 */
{
    const obj1 = {
        name: "Asif"
    };

    const obj2 = obj1;

    console.log(obj1 == obj2); // true
}
/**
 * Both variables point to the same object.
 */

/**
 * Example 11: Comparing Arrays
 */
{
    console.log([1, 2] == [1, 2]); // false
}
/**
 * Arrays are also objects.
 * They are compared by reference when both operands are objects.
 */

/**
 * Golden Rule
 * == performs loose equality.
 * It may perform type coercion.
 * Objects and arrays are compared by reference when both operands are objects.
 */