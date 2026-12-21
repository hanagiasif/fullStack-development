# flat() vs flatMap()

## Definition

### flat()

flat() nested arrays ko flatten karta hai.

### flatMap()

flatMap() pehle elements ko map karta hai
aur phir resulting arrays ko ek level
tak flatten karta hai.

## Difference

| Feature | flat() | flatMap() |
|---|---|---|
| Flattens nested arrays | Yes | Yes |
| Transforms elements | No | Yes |
| Accepts callback | No | Yes |
| Supports depth parameter | Yes | No |
| Default flattening depth | 1 | 1 |
| Returns new array | Yes | Yes |
| Modifies original array | No | No |

## Example: flat()

```javascript
const arr = [1, [2, 3], [4, 5]];

console.log(arr.flat());

// [1, 2, 3, 4, 5]
```

## Example: flatMap()

```javascript
const arr = [1, 2, 3];

const result = arr.flatMap(num => [num, num * 2]);

console.log(result);

// [1, 2, 2, 4, 3, 6]
```

## Interview Question

What is the difference between flat() and flatMap()?

## Interview Answer

flat() is used to flatten nested arrays
up to a specified depth.

flatMap() applies a mapping function to each
element and then flattens the result by one level.

## Interview Mnemonic

- flat() → Flatten
- flatMap() → Transform + Flatten

## Golden Rule

For ordinary mapping operations:

array.flatMap(callback)

Produces the same result as:

array.map(callback).flat(1)