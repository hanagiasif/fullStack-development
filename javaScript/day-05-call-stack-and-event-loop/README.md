# Day 5 — Call Stack and Event Loop

## Overview

This module covers JavaScript execution flow, Call Stack,
synchronous and asynchronous JavaScript, Browser Web APIs,
Callback Queue, Event Loop, and Microtask Queue.

The goal is to understand how JavaScript handles asynchronous
operations while being single-threaded, and how Promises
and setTimeout callbacks are scheduled and executed.

## Part 1 — Call Stack

- [Call Stack](./part-01-call-stack/call-stack.js)
- [LIFO — Last In, First Out](./part-01-call-stack/lifo.md)
- [Nested Function Calls](./part-01-call-stack/nested-function-calls.js)
- [Interview Questions](./part-01-call-stack/interview-questions.js)

## Part 2 — Synchronous vs Asynchronous JavaScript

- [Synchronous JavaScript](./part-02-synchronous-vs-asynchronous/synchronous.js)
- [Asynchronous JavaScript](./part-02-synchronous-vs-asynchronous/asynchronous.js)
- [Browser Web APIs](./part-02-synchronous-vs-asynchronous/web-apis.js)
- [setTimeout()](./part-02-synchronous-vs-asynchronous/set-timeout.js)
- [Interview Questions](./part-02-synchronous-vs-asynchronous/interview-questions.js)

## Part 3 — Callback Queue and Event Loop

- [Callback Queue](./part-03-callback-queue-and-event-loop/callback-queue.js)
- [Event Loop](./part-03-callback-queue-and-event-loop/event-loop.js)
- [Callback Execution Flow](./part-03-callback-queue-and-event-loop/callback-execution-flow.js)
- [Interview Questions](./part-03-callback-queue-and-event-loop/interview-questions.js)

## Part 4 — Microtask Queue (Promise Queue)

- [Microtask Queue](./part-04-microtask-queue/microtask-queue.js)
- [Microtask vs Macrotask](./part-04-microtask-queue/microtask-vs-macrotask.md)
- [Promise Priority](./part-04-microtask-queue/promise-priority.js)
- [Execution Order](./part-04-microtask-queue/execution-order.js)
- [Promises Inside setTimeout](./part-04-microtask-queue/promises-inside-set-timeout.js)
- [Interview Questions](./part-04-microtask-queue/interview-questions.js)

## Key Takeaways

- JavaScript executes code on a single thread per execution agent.
- Call Stack follows LIFO (Last In, First Out).
- Task queues follow FIFO (First In, First Out) within the same queue.
- Browser Web APIs handle operations such as timers and network requests.
- The Event Loop coordinates asynchronous callback execution.
- Promise callbacks are scheduled in the Microtask Queue.
- Timer callbacks are scheduled as macrotasks.
- Pending microtasks execute before the next macrotask.
- setTimeout(callback, 0) does not execute immediately.
- Microtasks cannot interrupt a currently executing synchronous function.
- After a macrotask finishes, pending microtasks are processed.

## Execution Priority

1. Current synchronous code
2. Microtask Queue
3. Next macrotask

## Quick Revision

| Concept | Responsibility |
|---|---|
| Call Stack | Function execution |
| Web APIs | Runtime operations |
| Callback Queue | Pending callback tasks |
| Microtask Queue | Promise callbacks and other microtasks |
| Event Loop | Coordinates scheduled task execution |
| setTimeout() | Schedules a timer callback |
| Promise.then() | Schedules a Promise reaction when ready |

## Progress

- [x] Call Stack
- [x] LIFO and FIFO
- [x] Nested Function Calls
- [x] Synchronous JavaScript
- [x] Asynchronous JavaScript
- [x] Browser Web APIs
- [x] Callback Queue
- [x] Event Loop
- [x] Microtask Queue
- [x] Microtask vs Macrotask
- [x] Promise Priority
- [x] Execution Order
- [x] Promises Inside setTimeout
- [x] Interview Questions

## Next

Day 6 — Promises (Detailed)