/**
 * Interview Question
 * Give a real-world use case of Closures.
 * Answer:
 * - Data Privacy (Private Variables)
 * - Event Handlers
 * - React Components
 * - Timers (setTimeout)
 * - Callbacks
 * - Memoization
 * - Module Pattern
 */

/**
 * Q1
 *
 * Predict the output.
 */
function createCounter() {
    let count = 0;
    return function () {
        count++;
        console.log(count);
    };
}
const c1 = createCounter();
const c2 = createCounter();
c1();
c2();
c1();
c2();
/**
 * Output:
 * 1
 * 1
 * 2
 * 2
 */

/**
 * Q2
 */
function test() {
    let x = 10;
    return {
        increase() {
            x++;
        },
        print() {
            console.log(x);
        }
    };
}
const obj = test();
obj.increase();
obj.increase();
obj.print();
/**
 * Output:
 * 12
 * WHY?
 * Both methods reference the same lexical environment.
 */

/**
 * Sabse Important Rule
 * Closure tab banta hai jab ek function kisi outer variable ko use karta hai.
 *
 * Example:
 */
function exampleOne() {
    let name = "Asif";
    function hello() {
        console.log(name);
    }
    return hello;
}
/**
 * Yahan closure banega.
 * Kyunki hello ko name chahiye.
 */

/**
 * Example 2
 */
function exampleTwo() {
    let name = "Asif";
    function hello() {
        console.log("Hello");
    }
    return hello;
}
/**
 * Ab hello() sirf: console.log("Hello"); chala raha hai.
 * Wo name use hi nahi kar raha.
 * To JavaScript ko name preserve karne ki zarurat nahi.
 *
 * Ek Important Clarification
 * Books me tum padhoge: "Every function forms a closure.
 * Ye statement thoda confusing hota hai.
 * Technically, har function ka lexical environment hota hai.
 * Lekin interview aur practical point of view se jab hum "closure" bolte hain, to hum usually
 * us case ki baat karte hain jahan function outer scope ke variables ko capture karta hai.
 *
 * Isliye hamari discussion me: console.log(name) → useful closure
 * console.log("Hello") → koi outer variable capture nahi hua
 */

/**
 * Last Example
 */
function exampleThree() {
    let name = "Asif";
    let age = 30;
    function hello() {
        console.log(name);
    }
    return hello;
}
/**
 * Questions:
 * 1. Kya closure banega?
 * 2. Closure me kya store hoga?
 *    - name
 *    - age
 *    - Dono
 * 3. WHY?
 * Better Answer
 * Closure stores a reference to name, not a copy of name.
 * Ye difference bahut important hai.
 * hello() ko sirf name ki zarurat hai.
 * To closure approximately aisa hoga:
 * Closure
 * name -----> "Asif"
 * age ko capture karne ki zarurat hi nahi.
 */

/**
 * Kyun?
 * Socho ye code hai:
 */
function outer() {
    let count = 0;
    return {
        increment() {
            count++;
        },
        print() {
            console.log(count);
        }
    };
}
const counter = outer();
counter.increment();
counter.increment();
counter.print();
/**
 * Output: 2
 * Agar closure ne copy store ki hoti,
 * to count = 0 hi rehta.
 * Lekin output 2 aaya.
 * Iska matlab closure copy nahi, same variable ka reference rakhta hai.
 */