# Day 02 - Closures

> JavaScript Learning Journey | Day 2 of 11

## Introduction

Day 2 focuses on understanding JavaScript closures, lexical environments, lexical scope, private variables, and how closures work internally.

It also covers practical applications of closures in React, including event handlers, asynchronous callbacks, and stale closures.

The goal is to understand when and why JavaScript preserves variables from an outer scope.

---

## Part 1 - Closures Foundation

- [Lexical Environment](./part-01-closures-foundation/lexical-environment.js)
- [Lexical Scope](./part-01-closures-foundation/lexical-scope.js)
- [Closure Basics](./part-01-closures-foundation/closure-basics.js)
- [Multiple Closures](./part-01-closures-foundation/multiple-closures.js)
- [Shared Closures](./part-01-closures-foundation/shared-closures.js)
- [Interview Questions](./part-01-closures-foundation/interview-questions.js)

## Part 2 - Closures in Practice and React

- [Closures with setTimeout](./part-02-closures-in-practice/closures-with-settimeout.js)
- [Private Variables](./part-02-closures-in-practice/private-variables.js)
- [Closures in React](./part-02-closures-in-practice/closures-in-react.jsx)
- [Stale Closures](./part-02-closures-in-practice/stale-closures.jsx)
- [Interview Questions](./part-02-closures-in-practice/interview-questions.js)

---

## What is a Closure?

A closure is created when an inner function remembers and can access variables from its outer function even after the outer function has finished executing.

### Example

```javascript
function outer() {
    let count = 0;

    return function inner() {
        count++;
        console.log(count);
    };
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
```

---

## Multiple Closures vs Shared Closures

| Feature | Multiple Closures | Shared Closures |
|---------|-------------------|-----------------|
| Outer function calls | Multiple | Single |
| Captured bindings | Independent | Shared |
| State changes | Independent | Shared |
| Example | Separate counters | Increment and decrement |

## var vs let with setTimeout

| Feature | var | let |
|---------|-----|-----|
| Scope | Function | Block |
| Loop binding | Shared binding | New binding per iteration |
| Output | 3, 3, 3 | 0, 1, 2 |

---

## Real-World Applications

- Private variables and data encapsulation
- Event handlers
- Timers and asynchronous callbacks
- React components
- React Hooks
- Memoization
- Module Pattern

## Key Takeaways

- JavaScript uses lexical scope, not the function's call location.
- Closures preserve access to outer lexical bindings.
- Closures reference variables rather than copying their values.
- Each outer function call creates a separate lexical environment.
- Multiple functions can share the same captured binding.
- Closures enable private variables.
- React event handlers rely on closures.
- Stale closures can reference state from previous React renders.

---

## Learning Progress

- [x] Lexical Environment
- [x] Lexical Scope
- [x] Closure Basics
- [x] Multiple Closures
- [x] Shared Closures
- [x] Closures with setTimeout
- [x] var vs let in Closures
- [x] Private Variables
- [x] React Event Handlers
- [x] Stale Closures - Introduction
- [ ] Interview Practice and Revision

---

## How to Run

Make sure Node.js is installed.

```bash
node part-01-closures-foundation/closure-basics.js
```

React JSX examples require a React project.

## Reference

Complete JavaScript Learning - Day 1 to Day 11

Chapter 2 - Closures (Pages 183–252)

---

[Previous Day - JavaScript Fundamentals](../day-01-fundamentals/README.md) | [Main Repository](../README.md) | [Next Day - this Keyword](../day-03-this-keyword/README.md)