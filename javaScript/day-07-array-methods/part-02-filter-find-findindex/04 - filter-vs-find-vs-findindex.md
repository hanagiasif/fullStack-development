# filter() vs find() vs findIndex()

## 1. filter()

filter() returns a new array containing all
elements that satisfy the condition.

### Example

```javascript
const arr = [5, 10, 15];

const result = arr.filter((num) => {
    return num > 7;
});

console.log(result);
```

Output:

```text
[10, 15]
```

## 2. find()

find() returns only the first matching element.

### Example

```javascript
const arr = [5, 10, 15];

const result = arr.find((num) => {
    return num > 7;
});

console.log(result);
```

Output:

```text
10
```

## 3. findIndex()

Ye find() jaisa hi hai.

Difference:

Element nahi.

Uska index return karta hai.

### Example

```javascript
const arr = [5, 10, 15];

const result = arr.findIndex((num) => {
    return num > 7;
});

console.log(result);
```

Output:

```text
1
```

## Difference

| Method | Return |
|---|---|
| map() | New transformed array |
| filter() | New filtered array |
| find() | First matching element |
| findIndex() | Index of first matching element |

## Agar Koi Match Hi Na Mile?

```javascript
const arr = [2, 4, 6];

console.log(arr.filter(x => x > 10));
console.log(arr.find(x => x > 10));
console.log(arr.findIndex(x => x > 10));
```

Output:

```text
[]
undefined
-1
```

Ye interview me bahut common question hai.

## Summary

| Method | Return Type | Match Na Mile To |
|---|---|---|
| map() | New Array | Not applicable; same length array |
| filter() | New Array | [] |
| find() | Single Element | undefined |
| findIndex() | Number | -1 |

## Iteration Behavior

| Method | Stops After First Match? |
|---|---|
| filter() | No |
| find() | Yes |
| findIndex() | Yes |

## Interview Tip

Ek line me yaad rakho:

- map() → Transform
- filter() → Select many
- find() → Select one
- findIndex() → Select one's index

## Interview Question

**What is the difference between filter() and find()?**

filter() returns a new array containing all elements
that satisfy the condition, whereas find() returns
only the first matching element.

## Golden Rule

- filter() → All matching elements.
- find() → First matching element.
- findIndex() → First matching element's index.