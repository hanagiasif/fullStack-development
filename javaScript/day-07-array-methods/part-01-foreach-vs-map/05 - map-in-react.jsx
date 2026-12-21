/**
 * React me map() Kyun Use Hota Hai?
 */

import React from "react";

const users = ["Asif", "Ahmed", "Ali"];

function App() {
    return (
        <>
            {users.map((user) => (
                <h1 key={user}>{user}</h1>
            ))}
        </>
    );
}

export default App;
/**
 * Output:
 * Asif
 * Ahmed
 * Ali
 * React ko har user ke liye ek naya JSX element banana hota hai.
 * Isliye React me map() use karte hain.
 * forEach() directly use nahi karte, kyunki wo array return hi nahi karta.
 */

/**
 * Interview Tip
 * Question: Agar map() ke callback me return bhool gaye to kya hoga?
 * Answer:
 * map() fir bhi naya array return karega,
 * lekin un elements ki value undefined hogi jinke callbacks ne kuch return nahi kiya.
 * Agar React me JSX return karna bhool gaye to render hone ke liye valid JSX elements nahi milenge.
 */

/**
 * Incorrect Example:
 * users.map((user) => {
 *     <h1>{user}</h1>
 * });
 *
 * Yahan return missing hai.
 * 
 * Correct Example — Explicit Return:
 * users.map((user) => {
 *     return <h1 key={user}>{user}</h1>;
 * });
 *
 * Correct Example — Implicit Return:
 * users.map((user) => (
 *     <h1 key={user}>{user}</h1>
 * ));
 */

/**
 * Important:
 * React uses the key prop to identify elements in a rendered list.
 * Use stable and unique keys.
 */