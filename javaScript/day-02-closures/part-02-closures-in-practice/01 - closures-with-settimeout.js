/**
 * Topic 1 - Closure with setTimeout
 * Ye JavaScript ka most famous interview question hai.
 * Example 1
 */
for (var i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
/**
 * Interview Question
 * Output kya hoga?
 * 3
 * 3
 * 3
 * Question: 3 baar 3 hi kyun print hua?
 * Step 1 - Global Memory
 * Memory:
 * Global
 * i → undefined
 * Step 2 - Execution
 * Loop start hota hai.
 * First Iteration
 * i = 0
 * setTimeout() ko ek callback function diya gaya.
 * () => {
 *     console.log(i);
 * }
 * Question: Kya callback abhi execute hua?
 * Nahi.
 * JavaScript sirf callback ko browser (Web API) ko de deti hai.
 * Second Iteration
 * i = 1
 * Ek aur callback register.
 * Third Iteration
 * i = 2
 * Ek aur callback register.
 * Loop khatam.
 * Ab i = 3 Ho gaya.
 * Ek hi variable tha.
 * Uski final value i = 3
 */

/**
 * 1 second baad
 * Pehla callback execute.
 * Wo poochta hai: i ?
 * Closure dekhta hai
 * Global i = 3
 * Output 3
 * Dusra callback
 * i = 3
 * Output 3
 * Teesra callback
 * i = 3
 * Output 3
 * Final Output
 * 3
 * 3
 * 3
 *
 * Most Important Concept
 * Closure value copy nahi karta. Closure variable ka reference rakhta hai.
 * Ye line bahut important hai. 
 * Agar closure value copy karta, to output hota
 * 0
 * 1
 * 2
 * Lekin aisa nahi hota.
 */

/**
 * Real-Life Example
 * Socho tumhare paas ek whiteboard hai.
 * Teen logon ko bola: "1 ghante baad whiteboard dekhna."
 * Ab tum whiteboard par likhte ho 0
 * Phir badal kar 1
 * Phir 2
 * Aur end me 3
 * Ek ghante baad teeno log aaye. Unhone kya dekha?
 * 3
 * Kyunki sabne same whiteboard dekha.
 * Yehi closure ka reference behavior hai.
 */

/**
 * Example 2 (let)
 */
for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
/**
 * Output
 * 0
 * 1
 * 2
 * Question: Ab kya badal gaya?
 * Answer let block scoped hai.
 * Har iteration me JavaScript ek naya i create karti hai.
 * Socho loop aise chal raha hai:
 * Iteration 1
 * i = 0
 * Iteration 2
 * i = 1
 * Iteration 3
 * i = 2
 * Har callback apna alag i remember karta hai.
 * Memory Diagram
 * Callback 1
 * i = 0
 * Callback 2
 * i = 1
 * Callback 3
 * i = 2
 * Isliye output
 * 0
 * 1
 * 2
 *
 * Interview Question
 * Why does let work?
 * Best Answer:
 * let is block scoped. In a for loop, JavaScript creates a new binding for each iteration.
 * Each callback closes over its own i, so every timeout prints a different value.
 */