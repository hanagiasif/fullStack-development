/**
 * Day 5 — Part 3
 * Callback Queue and Event Loop
 * 
 * Interview Questions
 * Run each question separately.
 */

// Q1 — Predict the Output
function question1() {
    console.log("1");

    setTimeout(() => {
        console.log("2");
    }, 0);

    console.log("3");

    /**
     * Question:
     * 1. Output?
     * 2. Why isn't 2 printed before 3?
     * Output:
     * 1
     * 3
     * 2
     * WHY?
     * setTimeout(..., 0) does not execute immediately.
     * Synchronous code executes first.
     * Callback Queue ka callback tab execute hoga jab Call Stack empty ho aur runtime us task ko select kare.
     */
}

// Q2 — Callback Queue
function question2() {
    console.log("Start");

    setTimeout(() => {
        console.log("Timer");
    }, 1000);

    console.log("End");

    /**
     * Question:
     * Timer complete hone ke baad callback
     * pehle kahan jayega?
     * - Call Stack
     * - Callback Queue
     * - Global Memory
     * Answer:
     * Callback Queue.
     * Output:
     * Start
     * End
     * Timer
     */
}

// Q3 — True or False?
/**
 * Event Loop callback ko Call Stack me bhej sakta hai jab Call Stack busy ho.
 * Answer: False.
 * Event Loop callback ko tabhi Call Stack me bhejta hai jab current synchronous execution complete ho jaye aur Call Stack empty ho.
 */

// Q4 — Homework
function question4() {
    function one() {
        console.log("One");
    }

    console.log("Start");

    setTimeout(() => {
        console.log("Timeout");
    }, 0);

    one();

    console.log("End");

    /**
     * Questions:
     * 1. Output?
     * 2. Call Stack sequence?
     * 3. Callback Queue me kya jayega?
     * 4. Event Loop callback ko kab move karega?
     * Answer 1 — Output:
     * Start
     * One
     * End
     * Timeout
     *
     * Answer 2 — Call Stack Sequence:
     * Global
     * question4()
     *    ↓
     * setTimeout()
     * question4()
     * Global
     *    ↓
     * question4()
     * Global
     *    ↓
     * one()
     * question4()
     * Global
     *    ↓
     * question4()
     * Global
     *    ↓
     * Empty after synchronous code completes
     *    ↓
     * callback()
     *    ↓
     * Empty
     *
     * Answer 3 — Callback Queue:
     * () => {
     *     console.log("Timeout");
     * }
     *
     * Answer 4:
     * Event Loop callback ko tab move karega jab:
     * - Timer complete ho gaya ho.
     * - Call Stack empty ho gaya ho.
     * - Runtime callback task execute karne ke liye select kare.
     */
}

// Run one question at a time.
question1();
// question2();
// question4();

/**
 * Interview Question
 * Why does setTimeout(callback, 0) not execute immediately?
 * Answer:
 * setTimeout schedules a callback through the runtime environment.
 * When the timer completes, the callback is scheduled in the Callback Queue.
 * The callback executes only after the current synchronous code completes and the event loop selects its task.
 */

/**
 * Important
 * Abhi tak humne sirf Callback Queue (Macrotask Queue) dekhi hai.
 * Lekin Promises ke .then(), .catch() aur .finally() handlers is queue me nahi jate.
 * Wo jate hain: Microtask Queue (Promise Queue).
 * Aur wahi sabse bada interview trap hai.
 */