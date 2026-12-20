/**
 * Chhota Concept Check
 * Ab ye predict karo:
 */

{
    const user1 = {
        name: "Asif"
    };
    const user2 = user1;
    // user2 = {
    //     name: "Ahmed"
    // };
    console.log(user1.name);
}
/**
 * Code ko dhyan se dekhna.
 * Is baar maine user2.name change nahi kiya.
 * Maine poora object hi replace kar diya.
 * 1. Output kya hoga?
 * 2. Memory me kya hoga?
 * 3. Ye pichle example se alag kyun hai?
 * 
 * const ko initialize kiya gaya hai.
 * Dekho:
 * const user2 = user1;
 * Yahan user2 initialize ho chuka hai.
 * Problem initialization ki nahi hai. Problem reassignment ki hai.
 * Step 1
 * const user2 = user1;
 * Memory:
 * Stack
 * user1 ------> 0x100
 * user2 ------> 0x100
 * Heap
 * 0x100
 * {
 *     name: "Asif"
 * }
 * Sab sahi hai.
 *
 * Step 2
 * Ab ye line aayi:
 * user2 = {
 *     name: "Ahmed"
 * };
 * JavaScript kya sochta hai? "User2 ka reference change kar do."
 * Lekin user2 kis type ka variable hai?
 * const
 * Rule: const variable ka reference change nahi kar sakte.
 * To JavaScript turant error de deta hai.
 * TypeError: Assignment to constant variable.
 */

/**
 * Ye kyun allow hai?
 */
const user = {
    name: "Asif"
};
user.name = "Ahmed";
/**
 * Ye chal jata hai.
 * Kyun?
 * Kyuki hum reference change nahi kar rahe.
 * Hum sirf object ke andar ki property change kar rahe hain.
 * Reference abhi bhi wahi hai.
 * user
 *   ↓
 * 0x100
 * Bas object update hua.
 */

/**
 * Ye kyun nahi chalega?
 */
// user = {
//     name: "Ahmed"
// };
/**
 * Error.
 * Kyun?
 * Pehle
 * user
 *   ↓
 * 0x100
 * Ab JavaScript chahta hai
 * user
 *   ↓
 * 0x200
 * Yani reference hi badalna. const me ye allowed nahi hai.
 */

/**
 * Ek Rule Yaad Rakho const object ke liye: Allowed
 */
user.name = "Ahmed";
user.age = 30;
delete user.name;
/**
 * Not Allowed
 */
// user = {};
// user = anotherObject;

/**
 * Interview Question (Bahut Famous)
 * Ab isko solve karo.
 */
{
    let user1 = {
        name: "Asif"
    };

    let user2 = user1;

    user2 = {
        name: "Ahmed"
    };

    console.log(user1.name);
    console.log(user2.name);
}
/**
 * Is baar const ki jagah let hai.
 * Batao:
 * 1. Output?
 * 2. Memory diagram?
 * 3. Is baar previous example se kya difference hua?
 */