# Promise Utility Methods

## Overview

JavaScript provides Promise utility methods
to manage multiple asynchronous operations.

- Promise.all()
- Promise.allSettled()
- Promise.race()
- Promise.any()

All four methods return a Promise.

## Promise.all()

Waits for all input promises to fulfill.

Rejects if any input promise rejects.

```javascript
Promise.all([
    Promise.resolve("A"),
    Promise.resolve("B")
]).then(console.log);

// ["A", "B"]
```

## Promise.allSettled()

Waits for all input promises to settle.

Returns the outcome of every promise,
whether fulfilled or rejected.

```javascript
Promise.allSettled([
    Promise.resolve("A"),
    Promise.reject("Error")
]).then(console.log);
```

Output:

```javascript
[
    { status: "fulfilled", value: "A" },
    { status: "rejected", reason: "Error" }
]
```

## Promise.race()

Settles with the outcome of the first
input promise to settle.

```javascript
Promise.race([
    Promise.reject("Error"),
    Promise.resolve("Success")
]).catch(console.log);

// Error
```

## Promise.any()

Fulfills with the first successful promise.

Rejects with AggregateError if all
input promises reject.

```javascript
Promise.any([
    Promise.reject("Error"),
    Promise.resolve("Success")
]).then(console.log);

// Success
```

## Comparison Table

| Method | Waits For | Rejection Behavior | Fulfilled Value |
|---|---|---|---|
| Promise.all() | All fulfill | Any input rejects | Array of values |
| Promise.allSettled() | All settle | Individual failures do not reject it | Array of outcomes |
| Promise.race() | First settled | First settlement may be rejection | First fulfilled value, if fulfillment wins |
| Promise.any() | First fulfilled | All inputs reject | First fulfilled value |

## Empty Array Behavior

| Method | Result |
|---|---|
| Promise.all([]) | Fulfills with [] |
| Promise.allSettled([]) | Fulfills with [] |
| Promise.race([]) | Remains pending |
| Promise.any([]) | Rejects with AggregateError |

## Result Order

Promise.all() and Promise.allSettled()
preserve input order.

They do not arrange results according
to completion time.

## Important Interview Points

- All four methods return a Promise.
- Promise.all() rejects when any input rejects.
- Promise.allSettled() provides all outcomes.
- Promise.race() considers fulfillment and rejection.
- Promise.any() waits for the first fulfillment.
- These methods do not automatically cancel other operations.
- They do not independently start API requests.

## Real-World Use Cases

### Promise.all()

Load multiple mandatory API resources.

### Promise.allSettled()

Display independent dashboard widgets even
when some API requests fail.

### Promise.race()

Implement timeout patterns or obtain
the first settled result.

### Promise.any()

Obtain the first successful response
from equivalent data sources.

## Interview Mnemonic

- all()        → Sab pass hone chahiye.
- allSettled() → Sabka result chahiye.
- race()       → Jo pehle finish kare.
- any()        → Pehla successful banda.