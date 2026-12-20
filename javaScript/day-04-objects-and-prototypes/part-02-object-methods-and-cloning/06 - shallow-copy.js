/**
 * Shallow Copy
 * Ye React interview me bahut famous hai.
 * Predict the output.
 */
{
    const user = {
        name: "Asif",
        address: {
            city: "Bijapur"
        }
    };

    const copy = {
        ...user
    };

    copy.address.city = "Delhi";

    console.log(user.address.city);

    console.log(copy.address.city);
}
/**
 * Actual Output:
 * Delhi
 * Delhi
 * Tumne socha:
 * const copy = {
 *     ...user
 * };
 * Matlab poora object copy ho gaya.
 * Nahi.
 * Ye sirf first level (top level) copy karta hai. Isliye isko Shallow Copy bolte hain.
 */

/**
 * Step 1
 * Original Memory
 * Stack
 * user ------> 0x100
 * Heap
 * 0x100
 * {
 *     name: "Asif",
 *     address ------> 0x200
 * }
 * Aur
 * 0x200
 * {
 *     city: "Bijapur"
 * }
 * Dhyan do.
 * Yahan 2 objects hain.
 * Object 1
 * user
 * Object 2
 * address
 */

/**
 * Step 2
 * const copy = {
 *     ...user
 * };
 * Tum kya soch rahe the?
 * 0x100 copy
 * 0x200 copy
 * Nahi.
 * Actual me kya hota hai?
 * JavaScript sirf outer object copy karta hai.
 * Memory
 * Stack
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
 * Notice carefully.
 * address kis object ko point kar raha hai?
 * 0x200
 * User bhi.
 * 0x200
 * Copy bhi.
 * Same address.
 */

/**
 * Step 3
 * copy.address.city = "Delhi";
 * JavaScript karta hai:
 * copy
 *   ↓
 * 0x300
 *   ↓
 * address
 *   ↓
 * 0x200
 *   ↓
 * city = "Delhi"
 * Ab
 * 0x200
 * {
 *     city: "Delhi"
 * }
 */

/**
 * Step 4
 * Ab
 * console.log(user.address.city);
 * User
 *   ↓
 * 0x100
 *   ↓
 * address
 *   ↓
 * 0x200
 *   ↓
 * city
 *   ↓
 * Delhi 
 * Output Delhi
 * Final Output
 * Delhi
 * Delhi
 */

/**
 * Definition
 * Shallow Copy
 * A shallow copy creates a new outer object, but nested objects are still shared by reference.
 * Ye line interview me bahut important hai.
 */

/**
 * Real Life Example
 * Socho tumhare paas ek file hai.
 * User Folder
 * |
 * ├── Resume.pdf
 * └── Address Folder
 *       └── City.txt
 * Agar tum folder copy karte ho, lekin andar wala Address folder same reh jata hai…
 * To agar kisi ek copy me City.txt change karoge… Dono folders me change dikhai dega.
 * Exactly wahi spread operator karta hai.
 */

/**
 * Ab tumhara homework
 * Example 2
 */
{
    const user = {
        name: "Asif",
        address: {
            city: "Bijapur"
        }
    };

    const copy = {
        ...user,
        address: {
            ...user.address
        }
    };

    copy.address.city = "Delhi";

    console.log(user.address.city);

    console.log(copy.address.city);
}
/**
 * Final Output
 * Bijapur
 * Delhi
 * Reason: Because now both top and inner level objects are copied.
 * Memory
 * user ------> 0x100
 * copy ------> 0x300
 * Heap
 * 0x100
 * {
 *     name: "Asif",
 *     address ------> 0x200
 * }
 * 0x200
 * {
 *     city: "Bijapur"
 * }
 * 0x300
 * {
 *     name: "Asif",
 *     address ------> 0x400
 * }
 * 0x400
 * {
 *     city: "Delhi"
 * }
 * Notice.
 * Earlier
 * address
 *   ↓
 * 0x200
 * Dono use kar rahe the.
 * Ab
 * user.address
 *   ↓
 * 0x200
 * Aur
 * copy.address
 *     ↓
 * 0x400
 * Different objects.
 */

/**
 * Most Important Interview Point   
 * Bahut log bolte hain: "Spread operator creates a deep copy."   
 * Wrong.   
 * Ye code dekho:
 * const copy = {
 *     ...user
 * };   
 * Ye sirf outer object copy karta hai. 
 * Lekin    
 * const copy = {
 *     ...user,
 *     address: {
 *         ...user.address
 *     }
 * };   
 * Yahan hum manually nested object bhi copy kar rahe hain.
 * JavaScript automatically deep copy nahi karta.
 * Humne khud nested level par spread use kiya.
 */

/**
 * Real React Example
 * Ye React me bahut common hai.
 * Wrong: user.address.city = "Delhi";
 * Right:
 * setUser({
 *     ...user,
 *     address: {
 *         ...user.address,
 *         city: "Delhi"
 *     }
 * });
 * Ab tum samajh sakte ho ki React me itna lamba code kyun likhte hain.
 */

/**
 * Interview Question
 * Does the spread operator create a deep copy?
 * No. The spread operator creates a shallow copy. It copies only the first level of the object.
 * Nested objects are still shared by reference unless we explicitly copy them as well.
 */