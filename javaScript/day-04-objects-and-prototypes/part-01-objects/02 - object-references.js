/**
 * Object Memory (Very Important)
 * Ye interview me bahut kaam aata hai.
 */
const user = {
    name: "Asif",
    age: 30
};
/**
 * Memory me approximately aisa hota hai:
 * Stack Memory
 * user
 *   |
 *   v
 * 0x100
 * Heap Memory
 * 0x100
 * {
 *     name: "Asif",
 *     age: 30
 * }
 * Question: Variable user me object store hota hai?
 * Nahi.
 * Ye bahut important point hai.
 * Kya Store Hota Hai?
 * Variable me store hota hai: Reference (Address)
 * Object store hota hai: Heap Memory
 */

/**
 * Example
 */
const user1 = {
    name: "Asif"
};
const user2 = user1;
/**
 * Step 1 - Object Create Hua
 * Heap Memory
 * Object banata hai.
 * Heap
 * 0x100
 * ------------------
 * name: "Asif"
 * ------------------
 * Stack Memory
 * Variable user1 ke andar object nahi rakhta. Sirf address rakhta hai.
 * Stack
 * user1
 *   |
 *   v
 * 0x100
 */

/**
 * Step 2
 * const user2 = user1;
 * Ab bahut log sochte hain: user2 = new object
 * Ye galat hai.
 * JavaScript naya object nahi banata. Wo sirf address copy karta hai.
 * Memory ab aisi hogi:
 * Stack
 * user1 ------> 0x100
 * user2 ------> 0x100
 * Heap
 * 0x100
 * {
 *     name: "Asif"
 * }
 * Dhyan do.
 * Object kitne hain?
 * 1
 * Variables kitne hain?
 * 2
 * Reference kitne hain?
 * 2
 */

/**
 * Real Life Example
 * Socho ek ghar hai.
 * Address hai House No. 101
 * Asif ke paas address likha hua hai.
 * Asif
 *   ↓
 * House No.101
 * Ahmed ke paas bhi wahi address hai.
 * Ahmed
 *   ↓
 * House No.101
 * Ab Ahmed ghar ka color change kar deta hai.
 * Kya Asif ke ghar ka color bhi badlega?
 * Haan.
 * Kyunki ghar ek hi hai. Owner do hain.
 * Yehi object reference hai.
 */

/**
 * Step 3
 */
user2.name = "Ahmed";
/**
 * Question: JavaScript kya karta hai?
 * Pehle user2 dekhta hai.
 * user2
 *   ↓
 * 0x100
 * Ab
 * 0x100 par jata hai. Aur object ko update karta hai.
 * 
 * Heap
 * Before
 * 0x100
 * {
 *     name: "Asif"
 * }
 * After
 * 0x100
 * {
 *     name: "Ahmed"
 * }
 * Notice JavaScript ne object replace nahi kiya. Sirf property update ki.
 */

/**
 * Step 4
 */
console.log(user1.name);
/**
 * Ab user1 kahan point kar raha hai?
 * 0x100
 * Heap me kya hai?
 * {
 *     name: "Ahmed"
 * }
 * To output Ahmed
 */

/**
 * Sabse Common Misconception
 * Bahut beginners sochte hain: const user2 = user1;
 * iska matlab Copy Object Galat.
 * Ye hota hai: Copy Reference
 * Isliye isko Reference Assignment bolte hain.
 */

/**
 * Interview Answer
 * Why does user1.name become "Ahmed" after changing user2.name?
 * Because objects are stored by reference. user1 and user2 both point to the same object in heap memory. 
 * Updating the object through one reference changes the same object, so the change
 * is visible through the other reference as well.
 */