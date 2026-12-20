/**
 * JavaScript me Object kya hota hai?
 * Bahut log interview me bolte hain:
 * "Object is a collection of key-value pairs."
 * Ye definition sahi hai, lekin incomplete hai.
 * Senior interviewer ko impress karne ke liye tumhe thoda aur explain karna chahiye.
 * Interview Definition
 * An object is a non-primitive data type used to store related data and behavior
 * together in the form of properties and methods.
 *
 * Simple English me:
 * An object groups related information and functions into a single unit.
 */

/**
 * Real Life Example
 * Socho tum ek person ki information store karna chahte ho.
 * Without object:
 */
const name = "Asif";
const age = 30;
const city = "Bijapur";
/**
 * Ab agar 1000 users aa gaye?
 */
const name1 = "Asif";
const age1 = 30;

const name2 = "Ahmed";
const age2 = 28;

const name3 = "Ali";
const age3 = 25;
/**
 * Ye manage karna mushkil ho jayega. Isliye JavaScript ne Object diya.
 */
const user = {
    name: "Asif",
    age: 30,
    city: "Bijapur"
};
/**
 * Ab saari related information ek hi jagah hai.
 */

/**
 * Property Kya Hoti Hai?
 */
{
    const user = {
        name: "Asif",
        age: 30
    };
}
/**
 * Yahan name aur age ko bolte hain Properties
 * Aur
 * "Asif" 30 unki values hain.
 */

/**
 * Method Kya Hota Hai?
 * Object ke andar agar value ek function ho, to usse Method bolte hain.
 */
{
    const user = {
        name: "Asif",
        greet() {
            console.log("Hello");
        }
    };
    user.greet();
}
/**
 * Yahan greet ek method hai.
 */

/**
 * Real Life Example
 * Socho mobile phone.
 * Phone ke paas
 * Properties:
 * Brand
 * RAM
 * Storage
 * Color
 *
 * Methods:
 * Call()
 * Restart()
 * TakePhoto()
 * PlayMusic()
 * Object bhi aisa hi hota hai.
 */

/**
 * Interview Summary
 * Object:
 * A non-primitive data type used to store related data and behavior together.
 * Property: A key-value pair inside an object.
 * Method: A function stored as an object property.
 */