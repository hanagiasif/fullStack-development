# slice() vs splice()

## Definition

### slice()

slice() original array ko bina change kiye
uska ek portion return karta hai.

### splice()

splice() original array ko modify karta hai.

It is used to insert, delete or replace elements.

## Syntax

```javascript
array.slice(start, end);

array.splice(start, deleteCount, ...newItems);
```

## Difference

| Feature | slice() | splice() |
|---|---|---|
| Modifies original array | No | Yes |
| Returns | Selected elements | Removed elements |
| Second argument | End index | Delete count |
| Inserts elements | No | Yes |
| Removes elements from original | No | Yes |
| Mutating method | No | Yes |

## Example: slice()

```javascript
const arr = [10, 20, 30, 40];

const result = arr.slice(1, 3);

console.log(result); // [20, 30]
console.log(arr);    // [10, 20, 30, 40]
```

## Example: splice()

```javascript
const arr = [10, 20, 30, 40];

const result = arr.splice(1, 2);

console.log(result); // [20, 30]
console.log(arr);    // [10, 40]
```

## Interview Answer

slice() returns a shallow copy of a portion
of an array without modifying the original array.

splice() modifies the original array by removing,
inserting or replacing elements and returns
the removed elements.

## Interview Mnemonic

- SLICE → Copy a piece.
- SPLICE → Change the original.

## Golden Rule

slice() does not mutate.

splice() mutates.