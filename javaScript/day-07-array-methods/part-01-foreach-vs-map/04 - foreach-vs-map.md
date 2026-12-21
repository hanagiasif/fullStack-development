# forEach() vs map()

## forEach()

### Definition

forEach() executes a callback function once
for every array element.

Simple Hindi:

Array ke har element ke liye callback
function ek baar chalega.

### Example

```javascript
const arr = [1, 2, 3];

const result = arr.forEach((num) => {
    return num * 2;
});

console.log(result);
```

Output:

```text
undefined
```

## map()

### Definition

map() creates a new array by transforming
every element of the original array.

Simple Hindi:

Har element pe operation karo
aur ek naya array banao.

### Example

```javascript
const arr = [1, 2, 3];

const result = arr.map((num) => {
    return num * 2;
});

console.log(result);
```

Output:

```text
[2, 4, 6]
```

## Difference

| forEach() | map() |
|---|---|
| Iterate karta hai | Iterate karta hai |
| undefined return karta hai | Naya array return karta hai |
| Callback return value ignore karta hai | Callback return values collect karta hai |
| Side effects ke liye useful hai | Transformation ke liye useful hai |
| Cannot directly return a JSX list | Can directly return a JSX list |

## Important Rule

map() har callback ke return value se
naya array banata hai.

Agar callback me return nahi hai,
to JavaScript undefined return karta hai.

## Interview Question

**map() aur forEach() me sabse bada difference kya hai?**

### forEach()

- Sirf iterate karta hai.
- undefined return karta hai.
- Naya array nahi banata.

### map()

- Iterate karta hai.
- Har element ko transform karta hai.
- Naya array return karta hai.

## React Interview Question

**React me list render karne ke liye forEach()
ki jagah map() kyun use karte hain?**

Kyunki map() naya array return karta hai,
aur React ko list render karne ke liye
JSX elements ka array diya ja sakta hai.

forEach() sirf iterate karta hai
aur undefined return karta hai.

## Golden Rule

forEach() is used for iteration and side effects.

map() is used for transformation and returns
a new array.