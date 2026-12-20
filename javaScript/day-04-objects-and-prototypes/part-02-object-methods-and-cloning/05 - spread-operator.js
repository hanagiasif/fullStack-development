/**
 * Topic: Spread Operator (...)
 *
 * Ye React ka daily use hone wala concept hai.
 * Agar tumne ye samajh liya to setState, Redux, Context API aur immutability sab easy ho jayega.
 * Sabse Pehle Ek Question
 * Dekho ye object.
 */

{
    const user = {
        name: "Asif",
        age: 30
    };

    const copy = user;
}
/**
 * Question:
 * Agar mujhe iska ek copy banana ho to kaise banaunga?
 * Bahut beginners ye karte hain.
 * const copy = user;
 * 
 * Question:
 * Kya ye copy hai?
 * Nahi.
 * 
 * Ye sirf reference copy hai.
 * Memory
 * Stack
 * user ------> 0x100
 * copy ------> 0x100
 * Heap
 * 0x100
 * {
 *     name: "Asif",
 *     age: 30
 * }
 * Dono same object ko point kar rahe hain.
 */

/**
 * Problem
 */
{
    const user = {
        name: "Asif"
    };
    const copy = user;
    copy.name = "Ahmed";
    console.log(user.name);
}
/**
 * Output? Ahmed
 * Kyun?
 * Kyuki dono same object ko point kar rahe hain.
 * 
 * To Actual Copy Kaise Banaye?
 * JavaScript me diya gaya
 * ...  Isko bolte hain Spread Operator
 */

/**
 * First Example
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const copy = {
        ...user
    };

    console.log(copy);
}
/**
 * Output
 * {
 *     name: "Asif",
 *     age: 30
 * }
 * Lekin Difference Kya Hai?
 * Memory
 * Stack
 * user ------> 0x100
 * copy ------> 0x200
 * Heap
 * 0x100
 * {
 *     name: "Asif",
 *     age: 30
 * }
 * 0x200
 * {
 *     name: "Asif",
 *     age: 30
 * }
 * Dhyan se dekho. Pehle 0x100 ek hi tha.
 * Ab 0x100 0x200 Do alag objects hain.
 */

/**
 * Proof
 */
{
    const user = {
        name: "Asif"
    };

    const copy = {
        ...user
    };

    copy.name = "Ahmed";

    console.log(user.name);

    console.log(copy.name);
}
/**
 * Output
 * Asif
 * Ahmed
 * WHY?
 * Kyuki dono alag objects hain.
 * JavaScript Engine Kya Karta Hai?
 * Ye code
 * const copy = {
 *     ...user
 * };
 * Conceptually aisa socho:
 * const copy = {
 *     name: user.name,
 *     age: user.age
 * };
 * Ye actual implementation nahi hai. Sirf samajhne ke liye. JavaScript har property ko read karta hai.
 * Fir naye object me daal deta hai. Isliye naya reference banta hai.
 */

/**
 * Real Life Example
 * Socho tumhare paas ek notebook hai.
 * Original
 * Notebook A
 * Math
 * Science
 * English
 * Spread operator kya karta hai?
 * Ek nayi notebook banata hai.
 * Aur saare pages copy kar deta hai.
 * Notebook B
 * Math
 * Science
 * English
 * Ab Notebook B me kuch likho. Notebook A par koi effect nahi padega.
 */

/**
 * Add New Property
 */
{
    const user = {
        name: "Asif"
    };

    const copy = {
        ...user,
        city: "Bijapur"
    };

    console.log(copy);
}
/**
 * Output
 * {
 *     name: "Asif",
 *     city: "Bijapur"
 * }
 */

/**
 * Override Property
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    const copy = {
        ...user,
        age: 31
    };

    console.log(copy);
}
/**
 * Output
 * {
 *     name: "Asif",
 *     age: 31
 * }
 *
 * Question:
 * WHY 31?
 * Kyuki JavaScript left se right padhta hai.
 * Pehle age = 30
 * Fir age = 31
 * Last value wins.
 */

/**
 * Interview Question
 * Predict the output.
 */
{
    const obj = {
        a: 1,
        b: 2,
        a: 3
    };

    console.log(obj);
}
/**
 * Output?
 * {
 *     a: 3,
 *     b: 2
 * }
 * Same reason. Last value wins.
 */

/**
 * React Example
 * Suppose state hai.
 */
{
    const user = {
        name: "Asif",
        age: 30
    };

    // Wrong
    // user.age = 31;

    // Right

    const newUser = {
        ...user,
        age: 31
    };

    console.log(newUser);
}

/**
 * React me hum existing state ko mutate nahi karte.
 * Hum new object banate hain. Isi wajah se Spread Operator React me itna important hai.
 * Most Important Interview Concept Kya Spread Operator Deep Copy Banata Hai?
 * Answer NO
 * Ye Shallow Copy banata hai.
 */

/**
 * Interview Definition
 * The spread operator (...) creates a new object by copying the enumerable properties of an existing object.
 * It creates a shallow copy, not a deep copy.
 */