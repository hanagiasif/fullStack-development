# Promises vs async/await

## Introduction

async/await Promise ka replacement nahi hai.

Ye Promise-based asynchronous code likhne ka
modern syntax hai.

## Difference

| Promise (.then) | async/await |
|---|---|
| Chain banani padti hai | Normal synchronous code jaisa lagta hai |
| Long chains can be harder to read | Sequential operations can be easier to read |
| .then(), .catch() | try/catch use karte hain |
| Promise based | Promise ke upar hi built hai |

## Example 1 — Promise

```javascript
const promise = new Promise((resolve) => {
    console.log("1");
    resolve("2");
});

promise.then((data) => {
    console.log(data);
});

console.log("3");
```

Output:

```text
1
3
2
```

### Explanation

Promise executor function immediately execute hota hai.

.then() callback Microtask Queue me jata hai.

Main script complete hone ke baad
.then() callback execute hota hai.

## Example 2 — async/await Version

```javascript
async function demo() {

    console.log("1");

    const data = await Promise.resolve("2");

    console.log(data);
}

demo();

console.log("3");
```

Output:

```text
1
3
2
```

### Explanation

Async function start hota hai.

console.log("1") immediately execute hota hai.

await async function ko pause karta hai.

Main script continue karti hai.

console.log("3") execute hota hai.

Main script complete hone ke baad
async function resume hota hai.

console.log(data) executes.

## Important Difference

Ye dono code similar output dete hain,
lekin internally same nahi hain.

### Promise

```javascript
new Promise((resolve) => {
    console.log("Hello");
    resolve();
});
```

Executor function synchronous hota hai.

### await

```javascript
await Promise.resolve();
```

Ye current async function ko pause karta hai.

Chahe Promise already fulfilled hi kyu na ho.

## With await

```javascript
const data = await Promise.resolve("2");
```

data contains:

"2"

## Without await

```javascript
const data = Promise.resolve("2");
```

data contains:

Promise {<fulfilled>: "2"}

## Interview Definition

async makes a function always return a Promise.

await pauses the execution of an async function
until the awaited Promise settles.

The remaining code resumes asynchronously.

## Golden Rule

- Promise executor executes synchronously.
- Promise handlers execute as microtasks.
- async functions always return a Promise.
- await pauses only the current async function.
- await continuation executes through a microtask.
- async/await does not block the JavaScript thread.