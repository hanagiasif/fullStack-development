# Day 8 — Modern JavaScript (ES6+)

## Overview

Day 8 covers modern JavaScript features that
help developers write cleaner, more readable,
and maintainable code.

These concepts are widely used in React,
React Native, and modern JavaScript applications.

## Topics Covered

### Part 1 — Destructuring

- Object Destructuring
- Array Destructuring
- Renaming Variables
- Default Values
- Skipping Values
- Swapping Variables
- React useState() Destructuring

### Part 2 — Rest and Spread Operators

- Spread Operator (...)
- Rest Operator (...)
- Copying Arrays and Objects
- Merging Arrays and Objects
- Shallow Copy
- Function Arguments
- Rest vs Spread

### Part 3 — Default Parameters and Template Literals

- Default Parameters
- Multiple Default Parameters
- null vs undefined
- Template Literals
- String Interpolation
- Embedded Expressions
- Multi-line Strings

### Part 4 — Truthy and Falsy Values

- Truthy Values
- Falsy Values
- Boolean Conversion
- Empty Arrays and Objects
- Common Interview Traps

### Part 5 — Type Coercion

- Implicit Type Conversion
- Explicit Type Conversion
- Number(), String(), Boolean()
- Arithmetic Operators with Different Data Types
- Array-to-Primitive Conversion
- Common Type Coercion Interview Questions

### Part 6 — Equality Operators

- Loose Equality (==)
- Strict Equality (===)
- Loose Inequality (!=)
- Strict Inequality (!==)
- Equality Rules
- Reference Comparison
- Object.is()

### Part 7 — Logical Operators

- Logical AND (&&)
- Logical OR (||)
- Logical NOT (!)
- Double NOT (!!)
- Short-Circuit Evaluation
- React Conditional Rendering

### Part 8 — Optional Chaining and Nullish Coalescing

- Optional Chaining (?.)
- Safe Nested Property Access
- Optional Array Access
- Optional Function Calls
- Nullish Coalescing (??)
- Logical OR vs Nullish Coalescing
- Combining ?. and ??

## Quick Reference

| Feature | Purpose |
|---|---|
| Destructuring | Extract values from objects and arrays |
| Spread | Expand values |
| Rest | Collect values |
| Default Parameters | Provide defaults for undefined arguments |
| Template Literals | String interpolation |
| Boolean() | Boolean conversion |
| Type Coercion | Automatic type conversion |
| == | Loose equality |
| === | Strict equality |
| && | First falsy or last value |
| \|\| | First truthy or last value |
| ! | Opposite Boolean |
| !! | Boolean conversion |
| ?. | Safe nullish property access |
| ?? | Fallback for null or undefined |

## Important Concepts

- Object destructuring works using property names.
- Array destructuring works using positions.
- Spread creates a shallow copy.
- Rest collects remaining values.
- Default parameters work only with undefined.
- Empty arrays and ordinary objects are truthy.
- Loose equality may perform type coercion.
- Strict equality does not perform type coercion.
- Objects and arrays are compared by reference.
- Logical operators can return actual operand values.
- Optional chaining short-circuits on null or undefined.
- Nullish coalescing preserves 0, false and empty strings.

## Real-World Applications

- React component props
- React state management
- API response handling
- Conditional rendering
- Form validation
- Default values
- Immutable state updates
- Safe property access

## How to Run

Execute individual JavaScript examples using Node.js.

```bash
node part-01-destructuring/object-destructuring.js
```

## Learning Status

Day 8 completed.

## Next

Day 9 — Advanced Asynchronous JavaScript