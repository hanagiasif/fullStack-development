/**
 * Topic 3 - Closure
 *
 * Ab main definition nahi dunga.
 * Pehle example dekhte hain.
 */
function outer() {
    let count = 0;
    function inner() {
        count++;
        console.log(count);
    }
    return inner;
}
const counter = outer();
counter();
counter();
counter();
/**
 * Question:
 * Output kya hoga?
 * 1
 * 2
 * 3
 *
 * Ab sabse important question:
 * outer() to execute hokar khatam ho gaya.
 * To count delete kyun nahi hua?
 * Function khatam hone ke baad uski memory destroy ho jani chahiye na?
 * Phir ye kaise possible hai?
 * Yehi Closure hai.
 */

/**
 * Topic 4 - Closure Definition
 * A Closure is created when an inner function remembers the variables of its outer function
 * even after the outer function has finished executing.
 *
 * Simple English:
 *
 * Inner function, outer function ki memory ko yaad rakhta hai.
 * Chahe outer function execute hokar khatam hi kyun na ho.
 *
 * Real-Life Example
 * Ye example kabhi nahi bhoologe.
 * Socho tum office me ho.
 * Manager ne tumhe ek locker diya.
 * Usne bola: "Main ghar ja raha hoon."
 * Lekin locker ki key tumhare paas chhod di. Ab manager office me nahi hai.
 * Phir bhi tum locker access kar sakte ho.
 * Exactly closure me bhi:
 * outer() = Manager
 * count = Locker
 * inner() = Employee
 * Manager chala gaya. Locker abhi bhi accessible hai.
 */

/**
 * Interview Definition of Closure
 * What is a Closure?
 * A closure is created when an inner function remembers and can access variables from
 * its outer function even after the outer function has finished executing.
 * JavaScript preserves those variables in memory as long as the returned inner function
 * still references them.
 */