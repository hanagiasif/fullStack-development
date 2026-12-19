# call() vs apply() vs bind()

## Summary Table

| Method | Executes Immediately? | Arguments | Returns |
|--------|-----------------------|-----------|---------|
| call() | Yes | Separate | Function result |
| apply() | Yes | Array or array-like | Function result |
| bind() | No | Separate | New function |

## Interview Mnemonic

- **CALL** — Call Now
- **APPLY** — Apply Array
- **BIND** — Bind for Later

## 1. call()

### Definition

call() immediately invokes the function and allows us to explicitly set the value of this.

Arguments are passed one by one.

## 2. apply()

### Definition

apply() immediately invokes the function and allows us to explicitly set the value of this.

The only difference is that arguments are passed as an array.

## 3. bind()

### Definition

bind() does not execute the function immediately.

It returns a new function with the this value permanently bound.

The returned function can be called later.

---

## 30-Second Interview Answer

**What is the difference between call, apply and bind?**

call(), apply(), and bind() are used to explicitly control the value of `this`.

- call() executes the function immediately and takes arguments one by one.
- apply() also executes the function immediately but takes arguments as an array.
- bind() does not execute the function immediately; instead, it returns a new function with the this value permanently bound.

## Interview Tip (Important)

**What is the purpose of call, apply, and bind?**

They are used to explicitly set or control the value of `this` in a function.

## Golden Rule

> call() and apply() execute immediately, while bind() returns a new function with a fixed this.
