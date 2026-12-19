/**
 * Topic 6 - Call Stack
 * Ye JavaScript ka brain hai.
 *
 * JavaScript ek time pe, sirf ek kaam karti hai.
 * Isliye Call Stack use hota hai.
 *
 * Real Life Example
 * Restaurant me plates ka stack dekha hai?
 * Plate 3
 * Plate 2
 * Plate 1
 *
 * Jo sabse last me rakhi gayi, wo pehle niklegi.
 * LIFO
 * Last In First Out
 * Exactly same Call Stack.
 *
 * 
 * Example
 */

function one() {
    two();
}

function two() {
    three();
}

function three() {
    console.log("Hello");
}

one();

/**
 * Call Stack
 *
 * Global
 *   ↓
 * one()
 *   ↓
 * two()
 *   ↓
 * three()
 *   ↓
 * console.log()
 *
 * Output
 *
 * Hello
 *
 * Fir
 *
 * console.log removed
 *   ↓
 * three removed
 *   ↓
 * two removed
 *   ↓
 * one removed
 *   ↓
 * Global removed
 *
 * Ye LIFO principle follow karta hai.
 *
 * Interview Answer
 *
 * If interviewer asks
 *
 * What is Call Stack?
 * Answer
 * The Call Stack is a data structure used by JavaScript to keep track of function execution.
 * It follows the Last In, First Out (LIFO) principle. Whenever a function is called,
 * it is pushed onto the stack, and once it finishes execution, it is popped off.
 * Since JavaScript is single-threaded, only one function executes at a time through the Call Stack.
 */