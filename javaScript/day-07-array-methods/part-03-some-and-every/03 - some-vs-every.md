# some() vs every()

## Introduction

Ye dono methods interviews me isliye puchhe jaate hain
kyunki ye boolean (true / false) return karte hain
aur validation logic me bahut use hote hain.

## 1. some()

### Definition

some() checks whether at least one element
satisfies the condition.

Simple Hindi:

Agar ek bhi element condition satisfy karta hai,
to true.

### Example

```javascript
const numbers = [2, 4, 7, 8];

const result = numbers.some((num) => {
    return num % 2 !== 0;
});

console.log(result);
```

Output:

```text
true
```

### Rule

some() returns true as soon as one element matches.

## 2. every()

### Definition

every() checks whether all elements satisfy
the condition.

Simple Hindi:

Sabhi elements condition satisfy karne chahiye.

### Example

```javascript
const numbers = [2, 4, 7, 8];

const result = numbers.every((num) => {
    return num % 2 === 0;
});

console.log(result);
```

Output:

```text
false
```

### Rule

every() returns false as soon as one element
fails the condition.

## Difference

| Method | Meaning |
|---|---|
| some() | At least one match? |
| every() | All match? |

## Detailed Comparison

| some() | every() |
|---|---|
| Checks at least one matching element | Checks all elements |
| Returns a boolean | Returns a boolean |
| Stops at the first true condition | Stops at the first false condition |
| No match returns false | Any failed condition returns false |
| Empty array returns false | Empty array returns true |

## Visual Memory Trick

Suppose:

[2, 4, 7, 8]

### some(isOdd)

2 → false

4 → false

7 → true

Stop

Result: true

### every(isEven)

2 → true

4 → true

7 → false

Stop

Result: false

## Real React Example

```javascript
const users = [
    { active: true },
    { active: true },
    { active: false }
];

const allActive = users.every((user) => user.active);

const hasInactive = users.some((user) => !user.active);

console.log(allActive);
console.log(hasInactive);
```

Output:

```text
false
true
```

## Interview Tip

Ek line me yaad rakho:

- some() → "Kya ek bhi hai?"
- every() → "Kya sabhi hain?"

Ye dono methods React me forms, permissions, validation
aur API data checks me bahut use hote hain.

## Golden Rule

some() returns true if at least one element matches.

every() returns true if all elements satisfy
the condition.