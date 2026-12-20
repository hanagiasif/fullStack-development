/**
 * Day 4 — Part 5: new Keyword
 * Goal: Ye samajhna ki new keyword internally kya karta hai.
 * Internally 4 steps hote hain.
 * Step 1 — Empty Object Create Hota Hai
 * Step 2 — Prototype Link Set Hota Hai
 * Step 3 — Constructor Function Call Hoti Hai
 * Step 4 — Object Return Hota Hai
 */

function User(name, age) {
    this.name = name;
    this.age = age;
}
const user = new User("Asif", 30);
console.log(user); // User { name: 'Asif', age: 30 }
/**
 * Step 1 — Empty Object Create Hota Hai
 * JavaScript internally pehle ye karta hai: const obj = {};
 * Memory
 * obj
 *  ↓
 * {}
 * Abhi empty object hai.
 */

/**
 * Step 2 — Prototype Link Set Hota Hai
 * JavaScript automatically karta hai: obj.__proto__ = User.prototype;
 * Diagram
 * obj
 *  ↓
 * {}
 *  |
 *  ↓
 * User.prototype
 *
 * Question: WHY?
 * Taaki future me agar User.prototype me methods add karein, to sab objects use kar saken.
 */

/**
 * Step 3 — Constructor Function Call Hoti Hai
 * JavaScript internally lagbhag aisa karta hai:
 * User.call(obj, "Asif", 30);
 *
 * Question: this kis taraf point karega?
 * Answer: obj
 * To
 * function User(name, age) {
 *     this.name = name;
 *     this.age = age;
 * }
 * Ban jata hai:
 * obj.name = "Asif";
 * obj.age = 30;
 * Ab object:
 * {
 *     name: "Asif",
 *     age: 30
 * }
 */

/**
 * Step 4 — Object Return Hota Hai
 * Finally JavaScript karta hai: return obj;
 * Aur
 * const user1 = new User("Asif", 30);
 * me user1 ko ye object mil jata hai.
 * Note: Agar constructor explicitly koi object return karta hai, to new keyword us object ko return karta hai.
 */

/**
 * Complete Internal Working
 * Jab hum likhte hain:
 * const user = new User("Asif", 30);
 * JavaScript conceptually ye karta hai:
 * const obj = {};
 * obj.__proto__ = User.prototype;
 * User.call(obj, "Asif", 30);
 * return obj;
 * Ye exact engine code nahi hai, sirf concept samajhne ke liye.
 */

// Practical Demonstration — Without using new
{
    const obj = {};
    Object.setPrototypeOf(obj, User.prototype);
    User.call(obj, "Asif", 30);
    console.log(obj); // User { name: 'Asif', age: 30 }
    console.log(
        Object.getPrototypeOf(obj) === User.prototype
    ); // true
}

/**
 * Real Life Example
 * Socho ek Car Factory hai.
 * Factory ka blueprint:
 * Car
 * ├── Brand
 * ├── Color
 * └── Engine
 * Jab tum order dete ho:
 * New Car
 * Factory:
 * Step 1
 * Ek empty car banati hai.
 *      ↓
 * Step 2
 * Blueprint attach karti hai.
 *      ↓
 * Step 3
 * Details fill karti hai.
 *      ↓
 * Step 4
 * Car tumhe de deti hai.
 * Exactly new bhi yehi karta hai.
 */

/**
 * Interview Definition
 * The new keyword creates a new object, links it to the constructor's prototype, executes the
 * constructor with this pointing to the new object, and finally returns that object.
 * Unless the constructor explicitly returns another object.
 */