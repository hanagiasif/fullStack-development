/**
 * Day 4 — Part 6: ES6 Classes
 *
 * Classes are just Syntax Sugar.
 * JavaScript me Classes originally nahi thi.
 * ES6 (2015) se pehle Constructor Functions aur Prototype use hote the.
 * ES6 ke baad JavaScript ne class introduce kiya.
 * 
 * Interview Point:
 * JavaScript classes are just syntactic sugar over constructor functions and prototypes.
 * Matlab internally class bhi constructor function aur prototype ka mechanism use karti hai.
 */

// Example 1 — Constructor Function
{
    function User(name, age) {
        this.name = name;
        this.age = age;
    }

    User.prototype.sayHello = function () {
        console.log("Hello " + this.name);
    };

    const user1 = new User("Asif", 30);

    user1.sayHello(); // Hello Asif
}

// Example 2 — Ab Wahi Code Class Me
{
    class User {
        constructor(name, age) {
            this.name = name;
            this.age = age;
        }

        sayHello() {
            console.log("Hello " + this.name);
        }
    }

    const user1 = new User("Asif", 30);

    user1.sayHello(); // Hello Asif
}

/**
 * Same output.
 * Constructor Kya Hai?
 * Class ke andar:
 * constructor(name, age) {
 *     this.name = name;
 *     this.age = age;
 * }
 * Ye wahi initialization ka kaam karta hai jo pehle constructor function karta tha.
 */

/**
 * Methods Kahan Store Hote Hain?
 * Ye bahut important interview question hai.
 */

// Example 3 — Prototype Methods
{
    class User {
        constructor(name) {
            this.name = name;
        }

        sayHello() {
            console.log(this.name);
        }
    }

    const user1 = new User("Asif");
    const user2 = new User("Ahmed");

    user1.sayHello(); // Asif
    user2.sayHello(); // Ahmed

    /**
     * Question:
     * Kya sayHello() har object ke andar copy hota hai?
     * Nahi.
     * Ye automatically User.prototype me store hota hai.
     * Matlab JavaScript internally kuch aisa karta hai:
     * function User(name) {
     *     this.name = name;
     * }
     * User.prototype.sayHello = function () {
     *     console.log(this.name);
     * };
     * Ek hi function. Memory save.
     */

    console.log(user1.sayHello === user2.sayHello); // true

    console.log(user1.hasOwnProperty("sayHello")); // false

    console.log(User.prototype.hasOwnProperty("sayHello")); // true
}

// Example 4 — Constructor Function Without new
/**
 * Browser (Non-Strict Mode) me bug aa sakta hai.
 */
/*
function User(name) {
    this.name = name;
}
User("Asif");
*/

// Example 5 — Class Without new
{
    class User {
        constructor(name) {
            this.name = name;
        }
    }

    // User("Asif");

    /**
     * Output: TypeError: Class constructor User cannot be invoked without 'new'
     * Classes tumhe ye galti karne hi nahi deti.
     */
}

// Example 6 — Inheritance
{
    class Animal {
        speak() {
            console.log("Animal");
        }
    }

    class Dog extends Animal {

    }

    const d = new Dog();

    d.speak(); // Animal

    /**
     * Ye inheritance hai.
     * Internally prototype chain hi use hoti hai.
     * Search Order
     * d
     *   ↓
     * Dog.prototype
     *   ↓
     * Animal.prototype
     *   ↓
     * speak() — Found
     */
}

/**
 * Interview Question
 * Is JavaScript an object-oriented language?
 * Answer:
 * JavaScript supports object-oriented programming through prototype-based inheritance.
 * ES6 introduced the class keyword, but internally classes are built on top of prototypes.
 */