/**
 * Day 4 - Part 2.2 : Object.assign()
 * Ye topic interview me bahut pucha jata hai.
 * Sabse Pehle
 *
 * Question: Spread operator aane se pehle log object copy kaise karte the?
 * JavaScript ne ek method diya tha.
 * Object.assign()
 * Syntax
 * Object.assign(target, source);
 * Ab ye target aur source kya hai?
 * Isko example se samajhte hain.
 */

/**
 * Example 1
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const copy = Object.assign({}, user);

    console.log(copy);
}
/**
 * Output
 * {
 *     name: "Asif",
 *     age: 30
 * }
 * Step by Step
 *
 * Question:
 * Ye {} kyun diya?
 * Object.assign({}, user);
 * JavaScript internally aisa sochta hai:
 * const target = {};
 * target.name = user.name;
 * target.age = user.age;
 * Final
 * {
 *     name: "Asif",
 *     age: 30
 * }
 * Memory
 * user ------> 0x100
 * copy ------> 0x200
 * Notice
 * Different reference.
 * Exactly same as
 * const copy = {
 *     ...user
 * };
 */

/**
 * Proof
 */
{
    const user = {
        name: "Asif"
    };

    const copy = Object.assign({}, user);

    copy.name = "Ahmed";

    console.log(user.name);

    console.log(copy.name);
}
/**
 * Output
 * Asif
 * Ahmed
 * WHY? Different objects.
 */

/**
 * Example 2
 * Object Merge
 */
{
    const user = {
        name: "Asif"
    };

    const details = {
        city: "Bijapur"
    };

    const result = Object.assign(
        {},
        user,
        details
    );

    console.log(result);
}
/**
 * Output
 * {
 *     name: "Asif",
 *     city: "Bijapur"
 * }
 * JavaScript ne dono objects merge kar diye.
 */

/**
 * Example 3
 * Overwriting Properties
 */
{
    const obj1 = {
        age: 30
    };

    const obj2 = {
        age: 35
    };

    const result = Object.assign(
        {},
        obj1,
        obj2
    );

    console.log(result);
}
/**
 * Output
 * {
 *     age: 35
 * }
 * WHY?
 * Rule yaad hai?
 * Last value wins.
 * Pehle
 * age = 30
 * Fir
 * age = 35
 * To final
 * 35
 * Bilkul spread operator ki tarah.
 */

/**
 * Dangerous Mistake Bahut log ye likhte hain.
 */
{
    const user = {
        name: "Asif"
    };

    const copy = Object.assign(user);

    copy.name = "Ahmed";

    console.log(user.name);
}
/**
 * Output
 * Ahmed
 * Important Difference
 * Ye code
 * Object.assign({}, user);
 * Aur
 * Object.assign(user);
 * Same nahi hain. Ye interview me bahut puchte hain.
 *
 * Bahut log sochte hain
 * Object.assign(user);
 * matlab copy ban gayi.
 * Nahi.
 * Object.assign() ka syntax yaad hai?
 * Object.assign(target, source1, source2...)
 * Yahan humne sirf ek argument diya:
 * Object.assign(user);
 * To
 * Target = user
 * Aur
 * Source = koi nahi
 * Isliye Object.assign() same object return kar deta hai.
 * Yani internally ye lagbhag aisa hai: const copy = user;
 * Memory
 * user ------> 0x100
 * copy ------> 0x100
 * Dono same object ko point kar rahe hain.
 * Isliye
 * copy.name = "Ahmed";
 * karne par
 * user.name
 * bhi "Ahmed" ho jata hai.
 */

/**
 * Multiple Sources
 */
{
    const obj1 = {
        a: 1
    };

    const obj2 = {
        b: 2
    };

    const obj3 = {
        a: 5
    };

    const result = Object.assign(
        {},
        obj1,
        obj2,
        obj3
    );

    console.log(result);
}
/**
 * Output
 * {
 *     a: 5,
 *     b: 2
 * }
 * Reason?
 * JavaScript left se right copy karta hai.
 * Step 1
 *     {}
 *      ↓
 * {
 *     a: 1
 * }
 *      ↓
 * {
 *     a: 1,
 *     b: 2
 * }
 *      ↓
 * {
 *     a: 5,
 *     b: 2
 * }
 * Rule: Last property wins.
 */

/**
 * Interview Question
 * Predict the output.
 */
{
    const user = {
        name: "Asif",
        address: {
            city: "Bijapur"
        }
    };

    const copy = Object.assign({}, user);

    copy.address.city = "Delhi";

    console.log(user.address.city);

    console.log(copy.address.city);
}
/**
 * Output
 * Delhi
 * Delhi
 * Reason: Inner object copy nahi hoga, same as spread.
 * Memory Visualization
 * user ------> 0x100
 * copy ------> 0x300
 * Heap
 * 0x100
 * {
 *     name: "Asif",
 *     address ------> 0x200
 * }
 * 0x300
 * {
 *     name: "Asif",
 *     address ------> 0x200
 * }
 * Notice: address ka reference same hai.
 * user.address
 *     ↓
 * 0x200
 * copy.address
 *     ↓
 * 0x200
 * 
 * Important Conclusion
 * Spread Operator
 * const copy = {
 *     ...user
 * };
 * Shallow Copy
 *
 * Object.assign()
 * const copy = Object.assign({}, user);
 * Shallow Copy
 * Dono me kya common hai?
 * - New outer object
 * - Nested objects shared by reference
 * - Deep copy nahi banta
 */