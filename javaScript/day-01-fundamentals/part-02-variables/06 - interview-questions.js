/**
 * Practice Questions (Don't Run the Code)
 * Q1
 */
var a = 10;
var a = 20;
console.log(a);
/**
 * Output * 20
 * var allows re-declaration and re-assignment in the same scope.
 */

/**
 * Q2
 */
// let b = 10;
// let b = 20;
/**
 * Output * SyntaxError
 * Dhyan se dekho.
 * Yahan re-assignment nahi ho raha.
 * Yahan re-declaration ho rahi hai.
 * Interviewer jaan-boojhkar ye trap
 * question poochta hai.
 */

/**
 * Q3
 */
const c = 10;
// c = 30;
/**
 * Output * TypeError: Assignment to constant variable.
 * const variables cannot be reassigned because they create a constant binding.
 * Once the variable is assigned a value, it cannot point to another value.
 */

/**
 * Q4 - Most Important
 */
const user = {
    name: "Asif"
};
user.name = "Ahmed";
console.log(user);
/**
 * Output
 * {
 *     name: "Ahmed"
 * }
 *
 * Question:
 * Why doesn't this throw an error?
 * Answer
 * const object ko immutable nahi banata.
 * Ye sirf object ke reference (memory address) ko constant banata hai.
 *
 * In Memory
 * user
 *   |
 *   v
 * 0x101
 * Aur memory address 0x101 par object hai:
 * {
 *     name: "Asif"
 * }
 * Jab tum likhte ho:
 * user.name = "Ahmed";
 * To memory address wahi rehta hai (0x101).
 * Sirf object ke andar ki property change hoti hai.
 * Isliye error nahi aata.
 */

/**
 * Interview Gold Question
 *
 * PDF Pages 73-79
 *
 * Predict the Output
 */

for (var i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
/**
 * Correct Output
 *
 * 3
 * 3
 * 3
 */
/**
 * Question 2
 */
for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
/**
 * Output
 *
 * 0
 * 1
 * 2
 *
 * WHY?
 * Ye interview ka actual question hai.
 * let block-scoped hai. Har iteration me JavaScript ek naya i create karti hai.
 * Iteration 1
 * i = 0
 * Iteration 2
 * i = 1
 * Iteration 3
 * i = 2
 * Teen alag memory locations.
 * i1 → 0
 * i2 → 1
 * i3 → 2
 *
 * Interview Answer
 * Why does var print 3 3 3 while let prints 0 1 2?
 * "var is function-scoped, so all callbacks share the same variable.
 * By the time setTimeout callbacks execute, the loop has finished and i is 3, so every
 * callback prints 3.
 *
 * let is block-scoped, and JavaScript creates a new binding for i in each iteration,
 * so each callback remembers its own value and prints 0, 1, and 2."
 */