/**
 * Question 1
 */

function outer() {
    let name = "Asif";
    function inner() {
        console.log(name);
    }
    return inner;
}
const fn = outer();
fn();
/**
 * Output: Asif
 * outer() execute hota hai.
 * Function ke andar: let name = "Asif";
 * Memory:
 * outer()
 * name → "Asif"
 * Phir
 * return inner;
 * inner function return ho jata hai.
 * Lekin important question: outer() to khatam ho gaya.
 * To name delete kyun nahi hua?
 * Kyuki inner function abhi bhi name ko use karta hai.
 * JavaScript dekhti hai: "Is variable ki abhi bhi kisi function ko zarurat hai."
 * To wo us memory ko preserve karti hai. Is preserved memory ko hi Closure kehte hain.
 * Ab
 * fn(); execute hota hai.
 * inner() ko yaad hai: name = "Asif"
 * Output: Asif
 */

/**
 * Question 2
 */
function test() {
    let x = 100;
    return function () {
        console.log(x);
    };
}
const demo = test();
demo();
/**
 * Output: 100
 * Ye anonymous function sirf return nahi hua.
 * Ye apne saath ek hidden reference bhi lekar gaya:
 * Closure
 * x = 100
 * Ab demo(); execute hua.
 * JavaScript x ko dhoondhti hai.
 * Current scope me nahi milta. Closure me milta hai.
 * Output 100
 */

/**
 * Question 3
 * Ab ek tricky question.
 */

{
    function outer() {
        let x = 10;
        return {
            increment() {
                x++;
            },
            getValue() {
                console.log(x);
            }
        };
    }
    const obj1 = outer();
    const obj2 = outer();
    obj1.increment();
    obj1.increment();
    obj2.increment();
    obj1.getValue();
    obj2.getValue();
}
/**
 * Homework
 *
 * Predict:
 *
 * 1. Output?
 *
 * 2. Kitne closures banenge?
 *
 * 3. obj1 aur obj2 x share karenge
 *    ya alag-alag rakhenge?
 *
 * 4. WHY?
 */