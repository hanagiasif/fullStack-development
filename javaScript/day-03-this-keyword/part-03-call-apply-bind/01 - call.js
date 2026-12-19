"use strict";

/**
 * Topic: call(), apply(), bind()
 * Asif, agar tum this samajh gaye ho, to ye topic bahut easy lagega.
 * Sabse Pehle Question Ye code dekho.
 */

{
    const person1 = {
        name: "Asif"
    };

    const person2 = {
        name: "Ahmed"
    };

    function greet() {
        console.log(this.name);
    }

    person1.greet = greet;
    person2.greet = greet;

    person1.greet(); // Asif
    person2.greet(); // Ahmed
}
/**
 * Question:
 * Agar main greet() ko bina object me add kiye hi person1 ke context me chalana chahu to?
 * Kya har baar person1.greet = greet; karna padega?
 * Nahi.
 * Isi problem ko solve karne ke liye JavaScript ne diye:
 * - call()
 * - apply()
 * - bind()
 */

/**
 * Part 1 - call()
 * Syntax
 * functionName.call(thisValue, arg1, arg2, arg3);
 * Matlab: "Ye function chalao aur this ko main khud decide karunga."
 * Example 1
 */
{
    const person = {
        name: "Asif"
    };

    function greet() {
        console.log(this.name);
    }

    greet.call(person);
}
/**
 * Output? Asif
 * Step by Step
 * Normally
 * greet();
 * Caller? Koi object nahi.
 * To
 * this = undefined
 * Lekin greet.call(person);
 * JavaScript internally lagbhag aisa sochti hai:
 * person.greet = greet;
 * person.greet();
 * Important: Ye actual implementation nahi hai, sirf concept samajhne ke liye socho.
 * Caller ban gaya
 * person
 * To
 * this = person
 * Output Asif
 */

/**
 * Example 2
 */
{
    const person1 = {
        name: "Asif"
    };

    const person2 = {
        name: "Ahmed"
    };

    function greet() {
        console.log(this.name);
    }

    greet.call(person1);

    greet.call(person2);
}
/**
 * Output
 * Asif
 * Ahmed
 */

/**
 * Example 3 (Arguments)
 */
{
    const person = {
        name: "Asif"
    };

    function greet(city, country) {
        console.log(
            this.name,
            city,
            country
        );
    }

    greet.call(person, "Bijapur", "India");
}
/**
 * Output
 * Asif Bijapur India
 * Rule: First parameter
 * person
 *   ↓
 * becomes
 * this
 * Remaining parameters
 *      ↓
 * Normal function arguments.
 *

/**
 * Real Life Example
 * Socho ek employee hai.
 * function work() {
 *     console.log(this.name);
 * }
 * Ab manager bolta hai.
 * Aaj tum Company A ke employee ho.
 * work.call(companyA);
 * Kal
 * work.call(companyB);
 * Same function.
 * Different this.
 */

/**
 * Interview Definition
 * call() invokes the function immediately and allows us to explicitly set the value of this.
 * Ye line yaad rakhna.
 * Definition
 * call() immediately invokes the function and allows us to explicitly set the value of this.
 * Arguments are passed one by one.
 *
 * Simple Version
 * call() runs the function immediately with a custom this value.
 */