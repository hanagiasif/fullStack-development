/**
 * Day 5 — Part 2: Browser Web APIs
 *
 * Browser Ke Paas Extra Features Hain.
 * Browser sirf JavaScript Engine nahi hai.
 * Browser ke paas aur bhi cheezein hoti hain.
 * Browser
 * ├── JavaScript Engine
 * ├── Timer API
 * ├── DOM API
 * ├── Fetch API
 * ├── Local Storage
 * └── Event Listeners
 * Ye sab Browser provide karta hai.
 */

// Example 1 — Browser Timer API
{
    setTimeout(() => {
        console.log("Hello");
    }, 5000);

    /**
     * Question:
     * Kya JavaScript Engine timer chalata hai?
     * Nahi.
     * Browser chalata hai.
     */
}

/**
 * Execution Flow
 * JavaScript
 *     ↓
 * setTimeout()
 *     ↓
 * Browser Timer
 *     ↓
 * 5 sec
 *     ↓
 * Callback Ready
 * Callback direct Call Stack me nahi aata.
 * Ye baad me Event Loop ke topic me samjhenge.
 */

/**
 * Important Point
 * Asynchronous operations like timers and network requests are handled by the runtime environment.
 * Browser provides Web APIs. 
 * Node.js provides its own runtime APIs.
 */