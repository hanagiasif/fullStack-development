/**
 * React Connection
 * Tum React Developer ho. Ye dekho.
 */
import React from "react";
export function App() {
    let user = "Asif";
    return (
        <button onClick={() => alert(user)}>
            Click
        </button>
    );
}
/**
 * Question:
 * Button click hone par
 * user kaise mil gaya?
 * Answer
 * Closure.
 * Arrow function ne user ko remember kiya.
 */

/**
 * Another React Example
 */

export function UserList() {
    const users = [
        { id: 1, name: "Asif" },
        { id: 2, name: "Ali" },
        { id: 3, name: "Ahmed" }
    ];

    function deleteUser(id) {
        console.log("Delete User:", id);
    }

    return (
        <>
            {users.map(user => (
                <button
                    key={user.id}
                    onClick={() => deleteUser(user.id)}
                >
                    Delete
                </button>
            ))}
        </>
    );
}
/**
 * Har button apna alag
 * user.id remember karta hai.
 * Ye bhi closure hai.
 */
/**
 * Step 1 - map() kya karta hai?
 * map() array ke har element ke liye ek baar callback function chalata hai.
 * Ye internally kuch aisa hota hai:
 * First Iteration
 * user = {
 *     id: 1,
 *     name: "Asif"
 * }
 * Second Iteration
 * user = {
 *     id: 2,
 *     name: "Ali"
 * }
 * Third Iteration
 * user = {
 *     id: 3,
 *     name: "Ahmed"
 * }
 * Har iteration me user ki value alag hoti hai.
 */
/**
 * Step 2 - React kya banata hai?
 * First iteration:
 * <button onClick={() => deleteUser(1)}>
 *     Delete
 * </button>
 * Second iteration:
 * <button onClick={() => deleteUser(2)}>
 *     Delete
 * </button>
 * Third iteration:
 * <button onClick={() => deleteUser(3)}>
 *     Delete
 * </button>
 * Tumhare code me user.id likha hai, lekin har button ke paas apna alag closure hota hai.
 */

/**
 * Memory Diagram
 * Socho JavaScript ne 3 alag functions banaye.
 * Button 1
 * Closure  user.id = 1
 * Button 2
 * Closure user.id = 2
 * Button 3
 * Closure user.id = 3
 * Har button apni memory ke saath bana hai.
 */

/**
 * Jab User Click karta hai
 * Agar pehle button par click kiya
 * React execute karega: () => deleteUser(user.id)
 * Ye function apne closure me dekhega: user.id = 1
 * Execute hoga: deleteUser(1)
 * Agar doosre button par click kiya
 * Closure me: user.id = 2
 * Execute hoga: deleteUser(2)
 * Agar teesre button par click kiya
 * Closure me: user.id = 3
 * Execute hoga: deleteUser(3)
 */

/**
 * Real-Life Example
 * Socho tumhare paas 3 lockers hain.
 * Locker 1
 * Key = 1
 *
 * Locker 2
 * Key = 2
 *
 * Locker 3
 * Key = 3
 *
 * Har locker ki apni key hai.
 * Tum agar Locker 2 kholo,
 * to Locker 1 ki key use nahi hogi.
 * Closure bhi exactly aisa hi hai.
 * Har button apni "key" (user.id) yaad rakhta hai.
 */

/**
 * Sabse Common Interview Question
 * Interviewer poochta hai: Ye kyun nahi likhte?
 * onClick={deleteUser(user.id)}
 * Ye galat hai.
 * Kyun? Render ke time React isko turant execute karega.
 * Internally:
 * deleteUser(1);
 * deleteUser(2);
 * deleteUser(3);
 * Matlab page load hote hi saare users delete ho jayenge.
 * Sahi Tarika
 * onClick={() => deleteUser(user.id)}
 * Ye function ko pass karta hai.
 * React sirf function ko store karta hai.
 * Execute tab karega jab user click karega.
 */

/**
 * Interview Answer
 * Why do we use an arrow function in onClick?
 * We pass a function reference instead of executing the function during render.
 * The arrow function creates a closure that remembers the correct user.id for that specific button.
 * When the user clicks the button, React executes that function, and the closure provides the correct value.
 */

/**
 * Sabse Simple React Example
 */
export function HelloExample() {
    let name = "Asif";
    function sayHello() {
        alert(name);
    }
    return (
        <button onClick={sayHello}>
            Click
        </button>
    );
}
/**
 * Question:
 * Jab component render ho gaya,
 * to App() function finish ho gaya na?
 * Phir button click karne par alert(name); kaise chal gaya?
 * name delete kyun nahi hua?
 * Chalo Timeline dekhte hain
 * Render React call karta hai App();
 * Memory
 * App()
 * name = "Asif"
 * sayHello = function
 * Ab React button bana deta hai.
 * <button onClick={sayHello}>
 * Ab App() function finish ho gaya.
 * Normally memory delete honi chahiye.
 * Lekin…
 * JavaScript Check karti hai Kya koi function sayHello abhi bhi name use karta hai?
 * Answer YES
 * To JavaScript name = "Asif" ko preserve kar leti hai.
 * Ye preserved memory hi Closure hai.
 */