# Rest vs Spread Operator

## Introduction

Both Rest and Spread use the same (...) syntax,
but their behavior depends on the context.

- Spread = Expand
- Rest = Collect

## Spread Operator

Spread operator expands arrays or objects
into individual elements or properties.

### Example

```javascript
const arr = [10, 20, 30];

console.log(...arr);

// 10 20 30
```

## Rest Operator

Rest operator collects multiple values
into a single array or object.

### Example

```javascript
function demo(...numbers) {
    console.log(numbers);
}

demo(10, 20, 30);

// [10, 20, 30]
```

## Difference

| Feature | Spread | Rest |
|---|---|---|
| Syntax | ... | ... |
| Purpose | Expand | Collect |
| Direction | One to many | Many to one |
| Array usage | Copy and merge | Collect remaining values |
| Object usage | Copy and merge | Collect remaining properties |
| Function usage | Function arguments | Function parameters |

## Interview Trick

### Example 1

```javascript
const arr = [1, 2, 3];

const copy = [...arr];
```

This is Spread because the array is expanded.

### Example 2

```javascript
function demo(...args) {
    console.log(args);
}
```

This is Rest because the arguments are collected.

### Example 3

```javascript
const arr = [10, 20];

function demo(a, b) {
    console.log(a, b);
}

demo(...arr);

// 10 20
```

This is Spread because the array is expanded
into individual arguments.

## 30-Second Interview Answer

The spread operator expands arrays or objects
into individual elements or properties.

The rest operator collects multiple values
into a single array or object.

Although both use the same (...) syntax,
their behavior depends on the context.

## Interview Mnemonic

- Spread → Expand
- Rest → Collect

## Golden Rule

If (...) is expanding values, it is Spread.

If (...) is collecting values, it is Rest.