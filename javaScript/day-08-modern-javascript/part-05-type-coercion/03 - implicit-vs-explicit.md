# Implicit vs Explicit Type Conversion

## Type Coercion

Type Coercion is the automatic conversion
of one data type into another by JavaScript.

## Implicit Conversion

JavaScript automatically converts one type
into another.

```javascript
console.log("5" + 2); // "52"

console.log("5" - 2); // 3
```

## Explicit Conversion

The developer intentionally converts
the data type using conversion functions.

```javascript
console.log(Number("10")); // 10

console.log(String(10)); // "10"

console.log(Boolean(10)); // true
```

## Difference

| Feature | Implicit | Explicit |
|---|---|---|
| Conversion | Automatic | Manual |
| Performed by | JavaScript | Developer |
| Uses | Operators and conditions | Conversion functions |
| Readability | Can be confusing | Usually clearer |
| Example | "10" - 5 | Number("10") - 5 |

## Type Coercion Summary

| Expression | Output | Reason |
|---|---|---|
| "5" + 2 | "52" | String concatenation |
| "5" - 2 | 3 | Numeric conversion |
| "5" * 2 | 10 | Numeric conversion |
| "10" / 2 | 5 | Numeric conversion |
| true + 1 | 2 | true becomes 1 |
| false + 1 | 1 | false becomes 0 |
| null + 5 | 5 | null becomes 0 |
| undefined + 5 | NaN | undefined becomes NaN |
| "" + 5 | "5" | String concatenation |
| "" - 5 | -5 | Empty string becomes 0 |
| [] + [] | "" | Array-to-string conversion |

## Numeric Conversion Summary

| Value | Number Conversion |
|---|---|
| true | 1 |
| false | 0 |
| null | 0 |
| undefined | NaN |
| "" | 0 |
| "10" | 10 |
| "abc" | NaN |
| [] | 0 |

## Interview Answer

Implicit conversion, also called Type Coercion,
is when JavaScript automatically converts one
data type into another.

Explicit conversion is when a developer
intentionally converts a value using functions
like Number(), String(), or Boolean().

## Best Practice

Prefer explicit conversions when working with
user input, API responses and calculations
where data types may be uncertain.

## Golden Rule

+ can perform addition or string concatenation.

-, *, and / perform numeric operations.