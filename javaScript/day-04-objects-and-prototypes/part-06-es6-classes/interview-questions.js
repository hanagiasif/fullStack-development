/**
 * Day 4 — Part 6
 * ES6 Classes — Interview Questions
 */

// Q1 — Predict the Output
{
    class User {
        constructor(name) {
            this.name = name;
        }
    }

    const u1 = new User("Asif");

    console.log(u1.name); // Asif

    /**
     * WHY?
     * The constructor initializes the name property on the newly created object.
     */
}

// Q2 — hasOwnProperty()
{
    class User {
        constructor(name) {
            this.name = name;
        }

        sayHi() {
            console.log("Hi");
        }
    }

    const u1 = new User("Asif");

    console.log(u1.hasOwnProperty("sayHi")); // false

    /**
     * WHY?
     * sayHi() har object ke andar copy nahi hota.
     * Ye automatically User.prototype me store hota hai.
     * It is an inherited method, not an own property.
     */
}

// Q3 — Prototype Comparison
{
    class User {
        constructor(name) {
            this.name = name;
        }
    }

    const u1 = new User("Asif");

    console.log(u1.__proto__ === User.prototype); // true

    /**
     * WHY?
     * new keyword newly created object ko User.prototype se link karta hai.
     * Dono same object ko point karte hain.
     */

    // Recommended alternative
    console.log(
        Object.getPrototypeOf(u1) === User.prototype
    ); // true
}

/**
 * Homework — 3 Questions
 * Answer bina code run kiye dena.
 */
{
    class User {
        constructor(name) {
            this.name = name;
        }

        sayHi() {
            console.log("Hi");
        }
    }

    const u1 = new User("Asif");

    // Q1
    console.log(u1.hasOwnProperty("name")); // true

    /**
     * WHY?
     * name is an own property of u1. It is initialized inside the constructor.
     */

    // Q2
    console.log(u1.hasOwnProperty("sayHi")); // false

    /**
     * WHY?
     * sayHi() is inherited from User.prototype.
     */

    // Q3
    console.log(User.prototype.hasOwnProperty("sayHi")); // true
    /**
     * WHY?
     * Class methods are automatically stored on the class prototype.
     * sayHi() is an own property of User.prototype.
     */
}