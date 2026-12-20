/**
 * Day 4 — Part 5: Constructor Functions
 * Goal: Ye samajhna ki new keyword internally kya karta hai.
 */

// Example 1 — Object Literal
{
    const user = {
        name: "Asif",
        age: 30
    };

    console.log(user);
}

/**
 * Ye object literal hai.
 * Agar mujhe 100 users banane ho?
 */

{
    const user1 = {
        name: "Asif",
        age: 30
    };

    const user2 = {
        name: "Ahmed",
        age: 25
    };

    const user3 = {
        name: "Ali",
        age: 28
    };

    console.log(user1, user2, user3);
}

/**
 * Problem: Bahut repetitive code.
 * Solution: JavaScript ne Constructor Function ka concept diya.
 */

// Example 2 — Constructor Function

{
    function User(name, age) {
        this.name = name;
        this.age = age;
    }

    const user1 = new User("Asif", 30);
    const user2 = new User("Ahmed", 25);
    const user3 = new User("Ali", 28);

    console.log(user1); // User { name: 'Asif', age: 30 }
    console.log(user2); // User { name: 'Ahmed', age: 25 }
    console.log(user3); // User { name: 'Ali', age: 28 }
}


/**
 * Ab object banana bahut easy ho gaya.
 * Question: Ye new karta kya hai?
 * Bas object bana deta hai? 
 * Nahi.
 * Internally 4 steps hote hain.
 */