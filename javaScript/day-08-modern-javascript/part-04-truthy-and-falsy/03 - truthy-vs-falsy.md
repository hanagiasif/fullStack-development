# Truthy vs Falsy Values

## Definition

A truthy value is a value that evaluates
to true in a Boolean context.

A falsy value is a value that evaluates
to false in a Boolean context.

## Boolean Conversion

JavaScript converts values to Boolean
when evaluating conditions.

```javascript
if (100) {
    console.log("Hello");
}

// Hello
```

Conceptually, the condition behaves like:

```javascript
if (Boolean(100)) {
    console.log("Hello");
}
```

## Falsy Values

JavaScript has eight standard falsy
primitive values.

| Value | Boolean Result |
|---|---|
| false | false |
| 0 | false |
| -0 | false |
| 0n | false |
| "" | false |
| null | false |
| undefined | false |
| NaN | false |

Note: document.all is a legacy browser-specific
falsy object.

## Truthy Values

| Value | Boolean Result |
|---|---|
| true | true |
| 1 | true |
| -10 | true |
| "Asif" | true |
| " " | true |
| "0" | true |
| "false" | true |
| [] | true |
| {} | true |
| Infinity | true |

## Common Interview Traps

### Empty Array

```javascript
console.log(Boolean([]));

// true
```

An empty array is still an object,
so it is truthy.

### Empty Object

```javascript
console.log(Boolean({}));

// true
```

An empty object is truthy.

### Number 0 vs String "0"

```javascript
console.log(Boolean(0));   // false
console.log(Boolean("0")); // true
```

0 is a falsy number.

"0" is a non-empty string, so it is truthy.

### false vs "false"

```javascript
console.log(Boolean(false));   // false
console.log(Boolean("false")); // true
```

"false" is a non-empty string.

### Empty String vs Space

```javascript
console.log(Boolean(""));  // false
console.log(Boolean(" ")); // true
```

A string containing a space is not empty.

## Important Difference

Truthy does not mean strictly equal to true.

Falsy does not mean strictly equal to false.

```javascript
console.log(Boolean(1)); // true
console.log(1 === true); // false

console.log(Boolean(0)); // false
console.log(0 === false); // false
```

## Interview Answer

JavaScript has eight standard falsy primitive
values: false, 0, -0, 0n, empty string,
null, undefined and NaN.

Most other values are truthy, including
empty arrays and empty objects.

## Golden Rule

Remember the falsy values.

Almost everything else is truthy.