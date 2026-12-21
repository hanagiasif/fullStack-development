# Day 6 — Promises and async/await

## Overview

This module covers JavaScript Promises, Promise states,
Promise lifecycle, Promise chaining, error handling,
and async/await.

The goal is to understand how JavaScript handles
asynchronous operations, how data flows through Promise
chains, and how async/await works internally.

## Part 1 — Promise Basics

- [Promise Basics](./part-01-promise-basics/promise-basics.js)
- [Promise States](./part-01-promise-basics/promise-states.md)
- [resolve() and reject()](./part-01-promise-basics/resolve-and-reject.js)
- [Promise Lifecycle](./part-01-promise-basics/promise-lifecycle.js)
- [Interview Questions](./part-01-promise-basics/interview-questions.js)

## Part 2 — then(), catch(), finally()

- [then()](./part-02-then-catch-finally/then.js)
- [catch()](./part-02-then-catch-finally/catch.js)
- [finally()](./part-02-then-catch-finally/finally.js)
- [then vs catch vs finally](./part-02-then-catch-finally/then-vs-catch-vs-finally.md)
- [Promise Executor](./part-02-then-catch-finally/promise-executor.js)
- [Interview Questions](./part-02-then-catch-finally/interview-questions.js)

## Part 3 — Promise Chaining

- [Promise Chaining](./part-03-promise-chaining/promise-chaining.js)
- [Returning Values](./part-03-promise-chaining/returning-values.js)
- [Returning Promises](./part-03-promise-chaining/returning-promises.js)
- [Chaining vs Separate then()](./part-03-promise-chaining/chaining-vs-separate-then.js)
- [Interview Questions](./part-03-promise-chaining/interview-questions.js)

## Part 4 — Promise Error Handling

- [Error Propagation](./part-04-promise-error-handling/error-propagation.js)
- [throw vs reject](./part-04-promise-error-handling/throw-vs-reject.js)
- [Error Recovery](./part-04-promise-error-handling/error-recovery.js)
- [Interview Questions](./part-04-promise-error-handling/interview-questions.js)

## Part 5 — async/await

- [Async Functions](./part-05-async-await/async-functions.js)
- [await Keyword](./part-05-async-await/await-keyword.js)
- [Multiple await](./part-05-async-await/multiple-await.js)
- [Promises vs async/await](./part-05-async-await/promises-vs-async-await.md)
- [Async Execution Order](./part-05-async-await/async-await-execution-order.js)
- [Interview Questions](./part-05-async-await/interview-questions.js)

## Key Takeaways

- A Promise represents the eventual completion or failure
  of an asynchronous operation.
- A Promise has three states: pending, fulfilled, and rejected.
- Once settled, a Promise cannot change its state.
- Promise executor functions execute synchronously.
- Promise handlers execute through the Microtask Queue.
- Every then() returns a new Promise.
- Returned values flow through the Promise chain.
- Returning a Promise causes the chained Promise to adopt its result.
- Errors propagate through a Promise chain.
- catch() can recover a rejected Promise chain.
- finally() executes after its Promise settles.
- Async functions always return a Promise.
- await suspends only the current async function.
- async/await does not block the JavaScript thread.

## Progress

- [x] Promise Basics
- [x] Promise States
- [x] Promise Lifecycle
- [x] resolve() and reject()
- [x] then(), catch(), finally()
- [x] Promise Executor
- [x] Promise Chaining
- [x] Returning Values
- [x] Returning Promises
- [x] Promise Flattening
- [x] Error Propagation
- [x] Error Recovery
- [x] async/await
- [x] Async Execution Order
- [x] Interview Questions

## Next

Day 7 — JavaScript Array Methods