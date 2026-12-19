/**
 * Part 3 - bind()
 * Ye sabse important hai. Question.
 * Ye code dekho.
 */

const person = { name: "Asif" };

function greet() {
    console.log(this.name);
}

/**
 * Question
 * Main function ko abhi execute nahi karna chahta.
 * Sirf ek new function banana chahta hoon.
 * Jab baad me call karu tab chale. Isi liye
 * bind()
 * Example
 */

const fn = greet.bind(person);
fn();

/**
 * Output Asif
 * Difference
 * greet.call(person); Immediately execute.
 * const fn = greet.bind(person);
 * Execute?
 * Nahi. Sirf naya function bana.
 * Baad me fn(); Tab execute hua.
 */

/**
 * Memory Picture
 * greet
 *  ↓
 * bind(person)
 *  ↓
 * New Function
 *  ↓
 * fn
 *  ↓
 * fn()
 *  ↓
 * Asif
 */

/**
 * React Connection
 * Suppose tum class component me ho.
 * class App extends React.Component {
 *     constructor() {
 *         super();
 *         this.handleClick =
 *             this.handleClick.bind(this);
 *     }
 *     handleClick() {
 *         console.log(this);
 *     }
 * }
 * Purane React class components me bind() bahut use hota tha.
 * Aaj functional components me iski zarurat bahut kam padti hai.
 */

/**
 * Definition
 * bind() does not execute the function immediately.
 * It returns a new function with the this value permanently bound.
 * The returned function can be called later.
 *
 * Simple Version
 * bind() creates and returns a new function with a fixed this value.
 * It does not run the function immediately.
 */