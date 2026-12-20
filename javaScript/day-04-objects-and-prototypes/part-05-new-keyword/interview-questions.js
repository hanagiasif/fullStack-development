/**
 * Day 4 — Part 5
 *
 * new Keyword — Interview Questions
 */


// Q1 — this kis object ko point karega?

{
    function User(name) {
        this.name = name;
    }

    const u1 = new User("Asif");

    console.log(u1); // User { name: 'Asif' }

    /**
     * Answer:
     *
     * this directly variable u1 ko point nahi karta,
     * balki us newly created object ko point karta hai.
     *
     * Internally JavaScript aisa karta hai:
     *
     * const obj = {};
     *
     * User.call(obj, "Asif");
     *
     * return obj;
     *
     * Baad me
     *
     * const u1 = obj;
     *
     * Isliye practically tum u1 bol sakte ho.
     */
}


// Q2 — JavaScript sayHi() ko kahan search karega?

{
    function User(name) {
        this.name = name;
    }

    User.prototype.sayHi = function () {
        console.log("Hi");
    };

    const u1 = new User("Asif");

    u1.sayHi(); // Hi

    /**
     * Search Order
     *
     * u1
     *   ↓
     * sayHi — Not Found
     *   ↓
     * User.prototype
     *   ↓
     * sayHi — Found
     *
     * Aur yahin function execute hoga.
     *
     * Method ke andar this u1 object hoga.
     */
}


// Q3 — Most Important

{
    function User(name) {
        this.name = name;
    }

    const u1 = new User("Asif");

    console.log(u1.__proto__ === User.prototype); // true

    /**
     * WHY?
     *
     * Yaad karo Step 2 of new keyword.
     *
     * JavaScript automatically karta hai:
     *
     * obj.__proto__ = User.prototype;
     *
     * Aur baad me
     *
     * const u1 = obj;
     *
     * To
     *
     * u1.__proto__
     *
     * aur
     *
     * User.prototype
     *
     * Dono same object ko point karte hain.
     *
     * Diagram
     *
     * u1
     *  ↓
     * {
     *     name: "Asif"
     * }
     *  |
     *  ↓
     * User.prototype
     *
     * Isliye output true hai.
     */

    // Recommended alternative to __proto__

    console.log(
        Object.getPrototypeOf(u1) === User.prototype
    ); // true
}


// Q4 — What Happens Without new?

/**
 * Browser (Non-Strict Mode)
 *
 * Is example ko browser ke classic script me run karein.
 * ES Modules me run nahi karein.
 */

/*

function User(name) {
    this.name = name;
}

const u1 = User("Asif");

console.log(u1);          // undefined
console.log(window.name); // Asif

*/

/**
 * Agar new nahi lagaya
 *
 * Ye call hai:
 *
 * User("Asif");
 *
 * Na ki:
 *
 * new User("Asif");
 *
 * Ab JavaScript empty object create nahi karega.
 *
 * Aur this bhi new object ko point nahi karega.
 *
 * Browser (Non-Strict Mode)
 *
 * this
 *   ↓
 * window
 *
 * To ye line
 *
 * this.name = name;
 *
 * ban jayegi
 *
 * window.name = "Asif";
 *
 * Aur function ne kuch return nahi kiya.
 *
 * Isliye u1 ki value undefined hogi.
 */


// Q5 — What Happens Without new in Strict Mode?

{
    function User(name) {
        "use strict";

        this.name = name;
    }

    // User("Asif"); // TypeError

    /**
     * Strict Mode
     *
     * Aajkal ES Modules aur React projects me
     * strict mode hota hai.
     *
     * Usme
     *
     * this
     *   ↓
     * undefined
     *
     * Aur ye line
     *
     * this.name = name;
     *
     * Error de degi:
     *
     * TypeError
     *
     * Isliye modern JavaScript me constructor function
     * ko bina new call karna bug mana jata hai.
     */
}


/**
 * Interview Question
 *
 * What happens if we forget to use new with a
 * constructor function?
 *
 * Answer:
 *
 * Without new, JavaScript does not create a new
 * object or link the prototype.
 *
 * In non-strict mode, this points to the global
 * object, which can accidentally create global variables.
 *
 * In strict mode, this is undefined, resulting
 * in a TypeError when the function tries to assign
 * a property to this.
 */