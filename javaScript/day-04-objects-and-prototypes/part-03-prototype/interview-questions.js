/**
 * Q1
 */

{
    const user = {
        name: "Asif"
    };

    console.log(
        user.hasOwnProperty("name")
    );
}

/**
 * Question:
 *
 * Humne hasOwnProperty object me likha?
 *
 * Yes / No?
 *
 * Aur agar nahi likha to JavaScript ko
 * ye method kahan mila?
 *
 * Output:
 *
 * true
 *
 * WHY?
 *
 * hasOwnProperty() method Object.prototype
 * se inherit hota hai.
 */


/**
 * Q2
 */

{
    const arr = [1, 2, 3];

    arr.pop();

    console.log(arr);
}

/**
 * Question:
 *
 * pop() method kahan se aaya?
 *
 * Answer:
 *
 * Array.prototype
 *
 * Output:
 *
 * [1, 2]
 */


/**
 * Q3
 */

{
    const str = "Hello";

    console.log(str.includes("H"));
}

/**
 * Question:
 *
 * includes() method kisne diya?
 *
 * Answer:
 *
 * String.prototype
 *
 * Output:
 *
 * true
 */


/**
 * Q4 - Function Reference vs Function Invocation
 *
 * Homework (Interview Level)
 *
 * Sirf output nahi.
 *
 * Reason bhi batana.
 */

{
    const user = {
        name: "Asif"
    };

    console.log(user.toString);
}

/**
 * Dhyan se.
 *
 * Maine
 *
 * toString()
 *
 * nahi likha.
 *
 * Sirf
 *
 * toString
 *
 * likha hai.
 *
 * Output kya hoga?
 *
 * WHY?
 *
 *
 * Step 1
 *
 * JavaScript pehle user object me dekhega.
 *
 * Kya toString property hai?
 *
 * Nahi.
 *
 * Step 2
 *
 * Ab JavaScript prototype me jayega.
 *
 * Prototype me ye method already hota hai.
 *
 * Object.prototype
 *
 * {
 *     toString: function() { ... }
 * }
 *
 * JavaScript ko mil gaya.
 *
 * Step 3
 *
 * Ab dhyan se dekho.
 *
 * Tumne likha hai:
 *
 * user.toString
 *
 * Aur nahi likha:
 *
 * user.toString()
 *
 * Ye dono alag hain.
 *
 * toString kya hai?
 *
 * Ye ek function hai.
 *
 * JavaScript us function ka reference return karega.
 *
 * Output kuch aisa dikhega
 * (browser/Node ke hisaab se thoda alag ho sakta hai):
 *
 * [Function: toString]
 *
 * ya
 *
 * function toString() { [native code] }
 */


/**
 * Agar () laga dete
 */

{
    const user = {
        name: "Asif"
    };

    console.log(user.toString());
}

/**
 * To function call hota.
 *
 * Aur output hota:
 *
 * [object Object]
 */


/**
 * Real Life Example
 *
 * Socho tumhare phone me Contacts app hai.
 *
 * Agar main puchhun:
 *
 * "Contacts app kahan hai?"
 *
 * Tum sirf app dikhaoge.
 *
 * Ye hua:
 *
 * user.toString
 *
 * Lekin agar main bolun:
 *
 * "Contacts app open karo."
 *
 * Tab app execute hogi.
 *
 * Ye hua:
 *
 * user.toString()
 */


/**
 * Ek Aur Example
 */

function greet() {
    console.log("Hello");
}

console.log(greet);

/**
 * Output
 *
 * [Function: greet]
 *
 * Kyunki function ko sirf print kiya.
 *
 * Aur
 */

greet();

/**
 * Output
 *
 * Hello
 *
 * Kyunki function call kiya.
 *
 *
 * Interview Rule
 *
 * Without (), you get the function itself
 * (its reference).
 *
 * With (), you execute the function
 * and get its return value.
 */


/**
 * React Connection
 *
 * user.toString -> function milta hai.
 *
 * user.toString() -> function execute hota hai.
 *
 * Ye difference React me bhi bahut important hai.
 *
 * Example:
 *
 * onClick={handleClick}
 *
 * vs
 *
 * onClick={handleClick()}
 *
 * Ye interview me frequently pucha jata hai.
 */


/**
 * Q5 - Own Property Priority
 */

{
    const user = {
        name: "Asif",

        toString() {
            return "Hello";
        }
    };

    console.log(user.toString());
}

/**
 * Output
 *
 * Hello
 *
 * WHY?
 *
 * JavaScript pehle current object check karta hai.
 *
 * Yahan toString() mil gaya.
 *
 * To Prototype me jane ki zarurat hi nahi.
 *
 * Search:
 *
 * Current Object
 *       ↓
 * toString()
 *       ↓
 * Found
 *       ↓
 * Return "Hello"
 */


/**
 * Q6 - Missing Property
 */

{
    const user = {
        name: "Asif"
    };

    console.log(user.xyz);
}

/**
 * Output
 *
 * undefined
 *
 * JavaScript internally kya karta hai?
 *
 * Step 1
 *
 * Current Object
 *
 * {
 *     name: "Asif"
 * }
 *
 * xyz hai?
 *
 * Nahi.
 *
 *       ↓
 *
 * Step 2
 *
 * Object.prototype
 *
 * xyz hai?
 *
 * Nahi.
 *
 *       ↓
 *
 * Step 3
 *
 * Prototype Chain end
 *
 * null
 *
 * Yahan search stop hoti hai.
 *
 * Iske baad JavaScript bolta hai:
 *
 * "Property nahi mili."
 *
 * Aur return karta hai:
 *
 * undefined
 *
 *
 * Important Difference
 *
 * null output nahi hai.
 *
 * null sirf Prototype Chain ka end point hai.
 *
 * Ye difference interview me bahut important hai.
 */


/**
 * Q7 - Prototype Reference
 */

{
    const user = {
        name: "Asif"
    };

    console.log(
        user.__proto__ === Object.prototype
    );
}

/**
 * Output
 *
 * true
 *
 * WHY?
 *
 * user.__proto__ points to Object.prototype.
 */


/**
 * Mini Quiz
 */

{
    const user = {
        name: "Asif"
    };

    console.log(user.hasOwnProperty);

    const arr = [1, 2, 3];

    console.log(arr.push);

    const str = "Hello";

    console.log(str.toUpperCase);
}

/**
 * Output
 *
 * [Function: hasOwnProperty]
 * [Function: push]
 * [Function: toUpperCase]
 *
 * WHY?
 *
 * We are accessing function references,
 * not invoking the functions.
 */