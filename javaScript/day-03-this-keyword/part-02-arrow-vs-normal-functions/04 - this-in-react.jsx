import React, { useState } from "react";

/**
 * Sabse Important React Example
 * Ab dekhte hain arrow functions React me itne popular kyun hain.
 */
export function App() {
    const name = "Asif";
    const show = () => {
        console.log(name);
    };
    return (
        <button onClick={show}>
            Click
        </button>
    );
}
/**
 * Question: Ye kaise kaam kar raha hai?
 * Answer: Closure.
 * Arrow function ne name ko outer scope se le liya.
 * Yahan this ka koi role hi nahi.
 * Isliye React Functional Components me hum mostly arrow functions use karte hain.
 */

/**
 * Ek Aur Example
 */
export function Counter() {
    const [count, setCount] = useState(0);
    const increment = () => {
        setCount(count + 1);
    };
    return (
        <>
            <h1>{count}</h1>
            <button onClick={increment}>
                +
            </button>
        </>
    );
}
/**
 * Question: count kaise mil gaya?
 * Answer: Closure.
 * this nahi.
 * Ye bahut important difference hai.
 */

/**
 * Interview Question
 * Interviewer:
 * Why do React Functional Components rarely use this?
 * Best Answer:
 * Because functional components are just JavaScript functions.
 * They don't create component instances like class components.
 * State and props are accessed through variables and closures, not through this.
 */

/**
 * Real Reason React me Arrow Functions itne use kyun hote hain?
 * React me bahut callbacks hote hain.
 * setTimeout()
 * setInterval()
 * fetch()
 * Promise.then()
 * map()
 * filter()
 * addEventListener()
 * Agar normal function use karoge,
 * to this lose ho sakta hai.
 * Arrow function use karoge,
 * to parent ka this mil jayega.
 * Isi wajah se React aur modern JavaScript me arrow functions bahut common hain.
 */