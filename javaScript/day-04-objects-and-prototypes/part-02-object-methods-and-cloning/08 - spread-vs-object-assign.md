# Spread Operator vs Object.assign()

## Comparison

| Spread (...) | Object.assign() |
|--------------|-----------------|
| Modern syntax | Older syntax |
| React me sabse zyada use hota hai | Legacy projects me milta hai |
| Shallow copy | Shallow copy |
| Easy to read | Thoda verbose |

## Spread Operator

```javascript
const copy = {
    ...user
};
```

## Object.assign()

```javascript
const copy = Object.assign({}, user);
```

Dono ka result?

- New object
- Different reference
- Shallow copy

## Important Difference

```javascript
Object.assign({}, user);
```

Aur

```javascript
Object.assign(user);
```

Same nahi hain.

Object.assign(user) same object return kar deta hai.

## React Example

Instead of:

```javascript
const newUser = Object.assign({}, user, {
    age: 31
});
```

Aajkal log likhte hain:

```javascript
const newUser = {
    ...user,
    age: 31
};
```

Ye zyada readable hai.

Isliye React community spread operator prefer karti hai.

## Interview Question

**Which one do you prefer in React: Spread Operator or Object.assign()?**

### Best Answer

I prefer the spread operator because it is more readable, concise, and is the standard approach in modern React applications.

Both create a shallow copy, but spread syntax is more commonly used in the React ecosystem.

## Important Conclusion

Dono me kya common hai?

- New outer object
- Nested objects shared by reference
- Deep copy nahi banta

## Golden Rule

Last property wins.