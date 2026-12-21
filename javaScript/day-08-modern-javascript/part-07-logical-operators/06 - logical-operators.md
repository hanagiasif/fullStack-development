# Logical Operators and Short-Circuiting

## Logical AND (&&)

Returns the first falsy value.

If no falsy value is found,
returns the last value.

```javascript
console.log(10 && 20);      // 20
console.log(0 && 20);       // 0
console.log(10 && 20 && 30); // 30
```

## Logical OR (||)

Returns the first truthy value.

If no truthy value is found,
returns the last value.

```javascript
console.log(10 || 20);    // 10
console.log(0 || 20);     // 20
console.log("" || "Guest"); // Guest
```

## Logical NOT (!)

Converts a value into a Boolean
and returns the opposite.

```javascript
console.log(!100); // false
console.log(!0);   // true
console.log(![]);  // false
```

## Double NOT (!!)

Converts a value into a Boolean.

```javascript
console.log(!!100); // true
console.log(!!0);   // false
console.log(!![]);  // true
```

## Comparison

| Operator | Name | Behavior |
|---|---|---|
| && | Logical AND | First falsy or last value |
| || | Logical OR | First truthy or last value |
| ! | Logical NOT | Opposite Boolean |
| !! | Double NOT | Boolean conversion |

## Return Types

- && returns an operand value.
- || returns an operand value.
- ! always returns a Boolean.
- !! always returns a Boolean.

## Short-Circuit Evaluation

JavaScript stops evaluating a logical
expression once its result is determined.

### AND Example

```javascript
function test() {
    console.log("Function Called");
}

false && test();
```

The function is not executed because
the first operand is falsy.

### OR Example

```javascript
function test() {
    console.log("Function Called");
}

true || test();
```

The function is not executed because
the first operand is truthy.

## React Conditional Rendering

```jsx
{isLoggedIn && <Dashboard />}
```

Dashboard is evaluated only when
isLoggedIn is truthy.

## Interview Mnemonic

- AND  → First Falsy
- OR   → First Truthy
- NOT  → Reverse Boolean
- !!   → Convert to Boolean

## Golden Rule

AND and OR return actual operand values,
not necessarily true or false.