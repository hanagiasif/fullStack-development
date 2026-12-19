/**
 * Topic 2 - Private Variables
 * Closure ka sabse common real-world use.
 * Example
 */

function createCounter() {
    let count = 0;
    return {
        increment() {
            count++;
        },
        getCount() {
            return count;
        }
    };
}
const counter = createCounter();
counter.increment();
console.log(counter.getCount());
/**
 * Output
 * 1
 *
 * Question:
 * Can we do this?
 */
console.log(counter.count);
/**
 * Output? undefined
 * WHY?
 * Kyunki count object ki property nahi hai.
 * Wo closure ke andar private variable hai.
 * Sirf
 * increment()
 * aur
 * getCount()
 * use access kar sakte hain.
 * 
 * Real-Life Example
 * ATM Machine
 * Tum directly ATM ke andar ka balance variable change nahi kar sakte.
 * Tumhe
 * Deposit
 * Withdraw
 * Check Balance
 * jaise functions use karne padte hain.
 * Exactly closure bhi aisa hi karta hai.
 */