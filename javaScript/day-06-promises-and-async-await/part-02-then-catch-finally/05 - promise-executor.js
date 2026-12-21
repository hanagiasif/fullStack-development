/**
 * Promise Executor Function
 * Jab bhi hum likhte hain: new Promise(...)
 * To uske andar jo executor function hai, wo immediately execute hota hai.
 * Ye bahut important interview point hai.
 */

// Example 1 — Executor vs .then()
{
    const promise = new Promise((resolve) => {
        console.log("1");
        resolve("2");
    });

    promise.then((data) => {
        console.log(data);
    });

    console.log("3");

    /**
     * Step by Step Execution
     * Step 1
     * JavaScript Promise create karta hai.
     * Promise executor function immediately execute hota hai.
     *
     * Step 2
     * console.log("1");
     * Output: 1
     *
     * Step 3
     * resolve("2");
     * Promise Fulfilled ho gaya.
     *
     * Step 4
     * promise.then((data) => {
     *     console.log(data);
     * });
     * Yahan callback register hota hai.
     * Kyunki Promise already fulfilled hai, .then() callback Microtask Queue me add ho jata hai.
     * Microtask Queue: console.log("2")
     *
     * Step 5
     * Main script abhi bhi chal rahi hai.
     * console.log("3");
     * Output:
     * 1
     * 3
     *
     * Step 6
     * Main script complete.
     * Call Stack empty.
     * Event Loop:
     * Microtask Queue check karega .then() callback execute karega.
     * 
     * Final Output:
     * 1
     * 3
     * 2
     */
}

/**
 * Important Point
 * resolve() Promise ko fulfilled kar deta hai when called with a normal value.
 * Lekin .then() callback immediately execute nahi hota .then() callback Microtask Queue me jata hai.
 * Jab tak main script complete nahi hoti, synchronous code execute hota rehta hai.

// Example 2 — Promise Executor Execution Order
// Uncomment and run separately.

console.log("Start");

const promise = new Promise((resolve) => {
    console.log("Inside Promise");
    resolve("Done");
});

promise.then((data) => {
    console.log(data);
});

console.log("End");

*/

/**
 * Output:
 * Start
 * Inside Promise
 * End
 * Done
 *
 * Question: "Inside Promise" immediately kyun print hua?
 * Answer: Kyunki new Promise() ka executor function immediately execute hota hai.
 *
 * Question: "Done" last me kyun print hua?
 * Answer: Kyunki .then() callback synchronous code ke saath immediately execute nahi hota.
 * Wo Microtask Queue me jata hai aur main script complete hone ke baad execute hota hai.
 */

// Example 3 — resolve() Does Not Stop Execution
// Uncomment and run separately.

/*
console.log("1");

new Promise((resolve) => {
    console.log("2");
    resolve();
    console.log("3");
}).then(() => {
    console.log("4");
});

console.log("5");
*/

/**
 * Final Output:
 * 1
 * 2
 * 3
 * 5
 * 4
 * WHY?
 * Promise ka executor function immediately execute hota hai.
 * resolve() Promise ko fulfill karta hai.
 * Lekin executor function abhi bhi chal raha hai.
 * Isliye console.log("3") bhi execute hoga.
 * Executor complete hone ke baad .then() register hota hai.
 * Promise already fulfilled hai.
 * Isliye .then() callback Microtask Queue me schedule hota hai.
 * Main script console.log("5") execute karti hai.
 * Fir Microtask Queue se console.log("4")
 * execute hota hai.
 */

// Example 4 — Code After resolve()
/*
new Promise((resolve) => {
    console.log("A");
    resolve();
    console.log("B");
    console.log("C");
});
*/

/**
 * Output:
 * A
 * B
 * C
 * resolve() ke baad bhi code chalta rehta hai.
 * Jab tak executor function khatam nahi hota, uske baad ki lines bhi execute hoti hain.
 */

/**
 * Interview Tip
 * Bahut log ye galti karte hain:
 * Myth: resolve() ke baad executor function ruk jata hai.
 * Wrong.
 * Truth: resolve() executor function ko stop nahi karta.
 * Executor function tab tak chalta rehta hai jab tak uska remaining code complete na ho jaye.
 */