/**
 * Ab Prototype Ka Real Use
 */
// Example 1 — Shared Prototype Method
{
    function User(name) {
        this.name = name;
    }

    User.prototype.sayHello = function () {
        console.log("Hello " + this.name);
    };

    const user1 = new User("Asif");
    const user2 = new User("Ahmed");

    user1.sayHello(); // Hello Asif
    user2.sayHello(); // Hello Ahmed

    /**
     * Question: Kya sayHello dono objects me copy hua?
     * Nahi.
     * Search
     * user1
     *   ↓
     * sayHello — Not Found
     *   ↓
     * User.prototype
     *   ↓
     * sayHello — Found
     * Isi wajah se prototype powerful hai.
     */
    console.log(user1.sayHello === user2.sayHello); // true
    /**
     * Dono same method share karte hain. Ek hi function object.
     */
}

/**
 * Agar Prototype Na Hota
 */

// Example 2 — Method Inside Constructor
{
    function User(name) {
        this.name = name;

        this.sayHello = function () {
            console.log(this.name);
        };
    }

    const user1 = new User("Asif");
    const user2 = new User("Ahmed");
    const user3 = new User("Ali");

    user1.sayHello(); // Asif
    user2.sayHello(); // Ahmed
    user3.sayHello(); // Ali
    /**
     * Kitni functions banengi?
     * 3
     * Har object ke andar alag function.
     * Waste of memory (when sharing is sufficient).
     */

    console.log(user1.sayHello === user2.sayHello); // false
    console.log(user1.hasOwnProperty("sayHello")); // true
}

/**
 * Prototype Wala Solution
 */
// Example 3 — Method Inside Prototype
{
    function User(name) {
        this.name = name;
    }

    User.prototype.sayHello = function () {
        console.log(this.name);
    };

    const user1 = new User("Asif");
    const user2 = new User("Ahmed");
    const user3 = new User("Ali");

    user1.sayHello(); // Asif
    user2.sayHello(); // Ahmed
    user3.sayHello(); // Ali

    /**
     * Ab 1000 objects banao.
     * Function kitni?
     * 1
     * Sab share karenge.
     */
    console.log(user1.sayHello === user2.sayHello); // true

    console.log(user1.hasOwnProperty("sayHello")); // false

    console.log(User.prototype.hasOwnProperty("sayHello")); // true
}