# Loose Equality vs Strict Equality

## Loose Equality (==)

== performs loose equality comparison
and may convert types before comparison.

```javascript
console.log(5 == "5");

// true
```

## Strict Equality (===)

=== performs strict equality comparison
without type coercion.

```javascript
console.log(5 === "5");

// false
```

## Difference

| Feature | == | === |
|---|---|---|
| Name | Loose Equality | Strict Equality |
| Type coercion | Yes, when required | No |
| Compares values | Yes | Yes |
| Different types | May return true | Returns false |
| Object comparison | Reference | Reference |
| Production preference | Specific use cases | Generally recommended |

## Comparison Summary

| Expression | Result |
|---|---|
| 5 == "5" | true |
| 5 === "5" | false |
| false == 0 | true |
| false === 0 | false |
| null == undefined | true |
| null === undefined | false |
| "" == false | true |
| "" === false | false |
| [] == false | true |
| [] === false | false |
| [] == "" | true |
| [] === "" | false |
| [1] == 1 | true |
| [1] === 1 | false |
| null == 0 | false |
| NaN === NaN | false |
| {} == {} | false |

## Object Comparison

Objects are compared by reference,
not by their internal properties.

```javascript
const obj1 = { name: "Asif" };
const obj2 = { name: "Asif" };
const obj3 = obj1;

console.log(obj1 === obj2); // false
console.log(obj1 === obj3); // true
```

## Inequality Operators

```javascript
console.log(5 != "5");  // false
console.log(5 !== "5"); // true
```

- != performs loose inequality.
- !== performs strict inequality.

## Interview Answer

== performs loose equality and may convert
types before comparison.

=== performs strict equality without
type coercion.

Therefore, === is generally recommended
in JavaScript.

## Interview Mnemonic

- ==  → May convert, then compare.
- === → Compare without conversion.

## Golden Rule

Prefer === and !== in production code
unless loose comparison is intentional.