/**
 * Day 7 — Part 2: filter()
 * Problem
 * Maan lo hamare paas ye array hai: const numbers = [10, 15, 20, 25, 30];
 * Question: Sirf even numbers chahiye.
 * Expected output: [10, 20, 30]
 * Kya map() use karenge?
 * Nahi.
 * Kyunki map() elements remove nahi karta.
 * Iske liye use hota hai: filter()
 */

/**
 * filter() Kya Hai?
 * Definition:
 * filter() ek naya array return karta hai jisme sirf woh elements hote hain jinke liye callback truthy value return karta hai.
 *
 * Simple Hindi:
 * Condition true → element rakho
 * Condition false → element hata do
 * Original array directly modify nahi hota.
 */

// Example 1 — Filter Even Numbers
{
    const numbers = [10, 15, 20, 25, 30];

    const result = numbers.filter((num) => {
        return num % 2 === 0;
    });

    console.log(result); // [10, 20, 30]
    /**
     * Step-by-Step
     * Iteration 1
     * num = 10
     * Condition: 10 % 2 === 0
     * true
     * Result: [10]
     *
     * Iteration 2
     * num = 15
     * Condition: 15 % 2 === 0
     * false
     * Skip.
     *
     * Iteration 3
     * num = 20
     * true
     * Result: [10, 20]
     *
     * Iteration 4
     * num = 25
     * false
     * Skip.
     *
     * Iteration 5
     * num = 30
     * true
     * Final Output: [10, 20, 30]
     */
}

/**
 * Important Rule
 * filter() callback ke result ko boolean ki tarah evaluate karta hai.
 * return true;
 * → Include
 * return false;
 * → Exclude
 * Truthy values include the element.
 * Falsy values exclude the element.
 */

// Example 2 — Filter Adults
{
    const users = [
        { name: "Asif", age: 30 },
        { name: "Ali", age: 17 },
        { name: "Ahmed", age: 25 }
    ];

    const adults = users.filter((user) => {
        return user.age >= 18;
    });

    console.log(adults);
    /**
     * Output:
     * [
     *     { name: "Asif", age: 30 },
     *     { name: "Ahmed", age: 25 }
     * ]
     * React me ye bahut common hai.
     */
}

// Example 3 — Interview Trick
{
    const arr = [1, 2, 3, 4];

    const result = arr.filter((num) => {
        return num > 2;
    });

    console.log(result); // [3, 4]
    /**
     * Kyun?
     * filter() saare matching elements return karta hai.
     * Agar yahi find() hota: 3
     * Sirf pehla matching element.
     */
}

// Example 4 — No Matching Element
{
    const arr = [2, 4, 6];

    const result = arr.filter((num) => num > 10);

    console.log(result); // []
    /**
     * Agar koi match hi na mile,
     * filter() empty array return karta hai.
     */
}
/**
 * Golden Rule
 * filter() returns a new array containing all elements that satisfy the condition.
 */