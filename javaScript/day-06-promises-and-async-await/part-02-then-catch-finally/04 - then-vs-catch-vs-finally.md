# then() vs catch() vs finally()

## Difference

| Method | Kab Chalta Hai? |
|---|---|
| .then() | Promise Fulfilled |
| .catch() | Promise Rejected |
| .finally() | Both Fulfilled and Rejected |

## 1. then()

### Definition

.then() is used to handle the successful result
of a Promise.

Simple Hindi:

Agar Promise Fulfilled ho gaya,
to .then() ka success callback chalega.

### Example

```javascript
const promise = Promise.resolve("Success");

promise.then((data) => {
    console.log(data);
});
```

Output:

Success

## 2. catch()

Agar Promise reject ho gaya to?

To use karte hain .catch().

### Example

```javascript
const promise = Promise.reject("Error");

promise.catch((error) => {
    console.log(error);
});
```

Output:

Error

## 3. finally()

Agar success ho ya failure,
dono case me ek hi code chalana ho?

To use karte hain .finally().

Example:

Loading spinner hide karna.

### Example

```javascript
const promise = Promise.resolve("Done");

promise
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Completed");
    });
```

Output:

Done
Completed

## Summary Table

| Method | Purpose | Receives |
|---|---|---|
| then() | Handle fulfillment | Fulfilled value |
| catch() | Handle rejection | Rejection reason |
| finally() | Cleanup operation | No arguments |

## Interview Tip

A common misconception:

```javascript
promise.then(console.log("Hello"));
```

Wrong.

Kyuki yahan console.log("Hello")
immediately execute ho jayega.

Correct:

```javascript
promise.then(() => {
    console.log("Hello");
});
```

To log the fulfilled value directly:

```javascript
promise.then(console.log);
```

## Important Rules

- Promise executor executes immediately.
- Promise handlers execute asynchronously.
- Promise handlers use the Microtask Queue.
- finally() executes after its Promise settles.
- Each method returns a new Promise.

## Golden Rule

- then() handles success.
- catch() handles failure.
- finally() handles cleanup.