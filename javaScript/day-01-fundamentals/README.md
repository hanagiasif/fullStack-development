# Day 01 - JavaScript Fundamentals

> JavaScript Learning Journey | Day 1 of 11

## Introduction

Day 1 focuses on understanding the core fundamentals of JavaScript, including how JavaScript works internally, execution context, variables, scope, scope chain, shadowing, hoisting, and the Temporal Dead Zone (TDZ).

The goal is to understand not only what happens, but also why it happens.

---

## Part 1 - JavaScript Basics

- [What is JavaScript?](./part-01-javascript-basics/what-is-javascript.md)
- [How JavaScript Works](./part-01-javascript-basics/how-javascript-works.md)
- [Execution Context](./part-01-javascript-basics/execution-context.js)
- [Memory Creation Phase](./part-01-javascript-basics/memory-creation-phase.js)
- [Code Execution Phase](./part-01-javascript-basics/code-execution-phase.js)
- [Call Stack](./part-01-javascript-basics/call-stack.js)

## Part 2 - Variables

- [Variables, Declaration, Initialization and Assignment](./part-02-variables/variables.js)
- [var Keyword](./part-02-variables/var.js)
- [let Keyword](./part-02-variables/let.js)
- [const Keyword](./part-02-variables/const.js)
- [var vs let vs const](./part-02-variables/var-let-const.js)
- [Interview Questions](./part-02-variables/interview-questions.js)

## Part 3 - Scope, Scope Chain and Shadowing

- [Scope](./part-03-scope/scope.js)
- [Scope Chain](./part-03-scope/scope-chain.js)
- [Variable Shadowing](./part-03-scope/shadowing.js)
- [Interview Questions](./part-03-scope/interview-questions.js)

## Part 4 - Hoisting and Execution Context

- [Hoisting](./part-04-hoisting/hoisting.js)
- [Temporal Dead Zone](./part-04-hoisting/temporal-dead-zone.js)
- [Function Hoisting](./part-04-hoisting/function-hoisting.js)
- [Execution Context - Deep Dive](./part-04-hoisting/execution-context.js)
- [Interview Questions](./part-04-hoisting/interview-questions.js)

---

## var vs let vs const

| Feature | var | let | const |
|---------|-----|-----|-------|
| Scope | Function | Block | Block |
| Redeclaration in same scope | Yes | No | No |
| Reassignment | Yes | Yes | No |
| Hoisting | Yes | Yes | Yes |
| Initial State | undefined | TDZ | TDZ |
| Requires Initializer | No | No | Yes |

---

## Key Takeaways

- JavaScript uses execution contexts to manage code execution.
- Every function call creates a new Function Execution Context.
- The Call Stack follows the LIFO principle.
- var is function-scoped, while let and const are block-scoped.
- Scope chain lookup starts from the current lexical scope.
- Shadowing allows an inner variable to hide an outer variable.
- Hoisting does not physically move declarations.
- Accessing an uninitialized let or const binding throws a ReferenceError.
- const prevents reassignment, not object mutation.

---

## Learning Progress

- [x] Part 1 - JavaScript Basics
- [x] Part 2 - Variables
- [x] Part 3 - Scope, Scope Chain and Shadowing
- [x] Part 4 - Hoisting and Execution Context
- [ ] Interview Practice and Revision

---

## How to Run

Make sure Node.js is installed.

```bash
node part-01-javascript-basics/call-stack.js
```

## Reference

Complete JavaScript Learning - Day 1 to Day 11

Chapter 1 - JavaScript Fundamentals (Pages 31–182)

---

[Back to Main Repository](../README.md) | [Next Day - Closures](../day-02-closures/README.md)