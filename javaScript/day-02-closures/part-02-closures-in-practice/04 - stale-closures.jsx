import React, { useState, useEffect } from "react";
/**
 * Stale Closure
 *
 * Isme Closure + React State + setTimeout tino ka combination hai.
 */

export function App() {
    const [count, setCount] = useState(0);

    return (
        <>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
            <button
                onClick={() => {
                    setTimeout(() => {
                        console.log(count);
                    }, 5000);
                }}
            >
                Log After 5 Seconds
            </button>
        </>
    );
}
/**
 * Ab question hai:
 * 1. Initial count = 0
 * 2. Tum Log After 5 Seconds button click karte ho.
 * 3. Uske turant baad Increment button 3 baar click kar dete ho.
 * 4. Screen par count 3 dikh raha hai.
 * 5. 5 seconds baad console.log(count) kya print karega?
 * Bahut log bolte hain: 3
 * Galat.
 * Actual output: 0
 */

/**
 * WHY?
 * Ye hai Closure ka magic.
 * Jab tumne ye click kiya:
 * onClick={() => {
 *     setTimeout(() => {
 *         console.log(count);
 *     }, 5000);
 * }}
 * Us moment par count ki value thi: 0
 * Arrow function ne us render ka closure capture kar liya.
 * Closure count = 0
 * Ab setTimeout wait kar raha hai.
 * Is beech tumne: setCount(count + 1); 3 baar kiya.
 * React ne naye renders banaye.
 * Render 2:
 * count = 1
 *
 * Render 3:
 * count = 2
 *
 * Render 4:
 * count = 3
 *
 * Lekin jo callback 5 second pehle bana tha, wo purane render ka closure use kar raha hai.
 * Uske paas abhi bhi: count = 0
 * Isliye output: 0
 */

/**
 * Definition:
 *
 * A stale closure happens when a callback captures values from an older render and
 * later uses those outdated values instead of the latest state.
 *
 * Interview Question
 * Why did it print 0 instead of 3?
 * Best Answer:
 * Because React creates a new render whenever state changes.
 * The setTimeout callback was created during the first render when count was 0.
 * Due to JavaScript closures, the callback  remembers the count from that render,
 * not the latest state. Therefore, after 5 seconds it prints 0.
 */

/**
 * Question for You
 */
export function StaleClosureExample() {
    const [count, setCount] = useState(0);

    return (
        <>
            <h1>{count}</h1>

            <button
                onClick={() => {
                    setTimeout(() => {
                        console.log(count);
                    }, 5000);

                    setCount(count + 1);
                }}
            >
                Click
            </button>
        </>
    );
}
/**
 * Button sirf ek baar click kiya.
 * 1. UI me count kitna dikhega?
 * 2. 5 seconds baad console me kya print hoga?
 * 3. WHY?
 * Output: UI → 1
 * Console (after 5 sec) → 0
 * Step by Step
 * Initial Render
 * count = 0
 * Button click hua.
 * Step 1
 * JavaScript pehle ye callback create karti hai.
 * () => {
 *     console.log(count);
 * }
 * Is callback ka closure: count = 0
 * Step 2
 * Ab
 * setCount(count + 1); execute hota hai.
 * React state update karta hai.
 * Naya render.
 * count = 1
 * UI update ho jati hai. 1
 * Step 3
 * 5 seconds baad callback execute hota hai.
 * Question: Ye callback latest render dekhega?
 * Nahi.
 * Ye dekhega: Closure count = 0
 * Output 0
 */

/**
 * Ye React me itna important kyun hai?
 * Kyuki isi wajah se log useEffect me bugs kar dete hain.
 *
 * Example:
 */
export function EffectExample() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const id = setInterval(() => {
            console.log(count);
        }, 1000);
        return () => clearInterval(id);
    }, []);
    return (
        <>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </>
    );
}
/**
 * Bahut log expect karte hain ki count hamesha latest print hoga.
 * Lekin agar dependency array [] hai, to callback sirf first render ka count yaad rakhega.
 * 
 * Isliye React interviews me poochte hain: "What is a stale closure, and how do you fix it?"
 * Hum iska solution (useRef, functional state updates, correct dependency arrays)
 * React Hooks me detail me padhenge.
 */