/**
 * Topic 2 - Lexical Scope
 * Definition:
 * A function can access variables from the scope where it was created.
 *
 * Simple English:
 * Function ko wo variables milte hain jo uske aas-paas the jab function define hua tha.
 *
 * Example
 */
let a = 10;
function one() {
    let b = 20;
    function two() {
        console.log(a);
        console.log(b);
    }
    two();
}
one();
/**
 * Output
 * 10
 * 20
 * 
 * Question: two() ko b mila?
 * Haan.
 *
 * Question: two() ko a mila?
 * Haan.
 *
 * Question: one() ko two() ka variable mil sakta hai?
 * Nahi.
 *
 * Real-Life Example
 * Socho tum ek apartment me rehte ho.
 * Building
 * |
 * ├── Floor 1
 * |    |
 * |    ├── Flat A
 * |    └── Flat B
 *
 * Flat B wala apne floor aur building ke common area use kar sakta hai.
 * Lekin Building ka security guard Flat B ke bedroom me nahi aa sakta.
 * Yahi Scope Chain hai.
 */