# Day 03 - this Keyword, Arrow Functions, call(), apply(), bind()

> JavaScript Learning Journey | Day 3 of 11

## Introduction

Day 3 focuses on understanding the behavior of the `this` keyword in JavaScript, the differences between normal and arrow functions, and how to explicitly control the value of `this` using call(), apply(), and bind().

---

## Part 1 - this Keyword

- [this Keyword Basics](./part-01-this-keyword/this-basics.js)
- [this in Object Methods](./part-01-this-keyword/this-in-object-methods.js)
- [Method Borrowing](./part-01-this-keyword/method-borrowing.js)
- [Detached Methods](./part-01-this-keyword/detached-methods.js)
- [Interview Questions](./part-01-this-keyword/interview-questions.js)

## Part 2 - Arrow Function vs Normal Function

- [Normal Functions](./part-02-arrow-vs-normal-functions/normal-functions.js)
- [Arrow Functions](./part-02-arrow-vs-normal-functions/arrow-functions.js)
- [Nested Functions](./part-02-arrow-vs-normal-functions/nested-functions.js)
- [this in React](./part-02-arrow-vs-normal-functions/this-in-react.jsx)
- [Interview Questions](./part-02-arrow-vs-normal-functions/interview-questions.js)

## Part 3 - call(), apply(), bind()

- [call()](./part-03-call-apply-bind/call.js)
- [apply()](./part-03-call-apply-bind/apply.js)
- [bind()](./part-03-call-apply-bind/bind.js)
- [call() vs apply() vs bind()](./part-03-call-apply-bind/call-vs-apply-vs-bind.md)
- [Interview Questions](./part-03-call-apply-bind/interview-questions.js)

---

## What is this?

`this` is a special keyword whose value is determined at runtime based on how an ordinary function is called.

Arrow functions do not have their own `this`. They inherit it from the surrounding lexical scope.

### Example

```javascript
const user = {
    name: "Asif",

    greet() {
        console.log(this.name);
    }
};

user.greet(); // Asif
```

---

## Normal Function vs Arrow Function

| Feature | Normal Function | Arrow Function |
|---------|-----------------|----------------|
| Own this | Yes | No |
| this binding | Call-site dependent | Lexical |
| Object method calls | Object receiver | Enclosing this |
| Nested callbacks | May lose object context | Preserves enclosing this |
| call(), apply(), bind() | Can control this | Cannot change lexical this |
| Constructor support | Ordinary function declarations and expressions | No |

---

## call() vs apply() vs bind()

| Feature | call() | apply() | bind() |
|---------|--------|---------|--------|
| Immediate execution | Yes | Yes | No |
| Explicit this | Yes | Yes | Yes |
| Arguments | Separate | Array or array-like | Separate |
| Returns | Function result | Function result | New function |

### Example

```javascript
const person = {
    name: "Asif"
};

function greet(city, country) {
    console.log(this.name, city, country);
}

greet.call(person, "Bijapur", "India");

greet.apply(person, ["Bijapur", "India"]);

const fn = greet.bind(person, "Bijapur", "India");

fn();

// Output:
// Asif Bijapur India
// Asif Bijapur India
// Asif Bijapur India
```

---

## Golden Rules

- Normal Function: Who called me?
- Arrow Function: What is my enclosing lexical this?
- call(): Call Now
- apply(): Apply Array
- bind(): Bind for Later

## Key Takeaways

- Ordinary function this depends on how the function is called.
- Object literals do not create a new lexical this binding.
- Detached methods can lose their original object context.
- Arrow functions do not have their own this.
- Arrow functions inherit this from the surrounding lexical scope.
- React functional components access state and props through variables and closures.
- call() and apply() execute functions immediately.
- bind() returns a new function without executing the original function immediately.
- Strict mode and non-strict mode can produce different this values.
- Accessing a property on undefined throws a TypeError.

---

## Learning Progress

- [x] this Keyword
- [x] Caller Concept
- [x] Object Methods
- [x] Method Borrowing
- [x] Detached Methods
- [x] Normal Functions
- [x] Arrow Functions
- [x] Nested Functions
- [x] Lexical this
- [x] React Connection
- [x] call()
- [x] apply()
- [x] bind()
- [ ] Interview Practice and Revision

---

## How to Run

Make sure Node.js is installed.

```bash
node part-03-call-apply-bind/call.js
```

For examples requiring ES module behavior:

```bash
node --input-type=module < part-02-arrow-vs-normal-functions/arrow-functions.js
```

React JSX examples require a React project.

## Reference

Complete JavaScript Learning - Day 1 to Day 11

Chapter 3 - The this Keyword, Arrow Functions, call(), apply(), bind() (Pages 253–320)

---

[Previous Day - Closures](../day-02-closures/README.md) | [Main Repository](../README.md) | [Next Day - Objects and Prototypes](../day-04-objects-and-prototypes/README.md)