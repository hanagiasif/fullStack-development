# Object vs Array Destructuring

## Definition

Destructuring is an ES6 feature that allows us
to extract values from objects or arrays into
separate variables using a shorter and cleaner syntax.

## Object Destructuring

```javascript
const user = {
    name: "Asif",
    age: 30
};

const { name, age } = user;

console.log(name); // Asif
console.log(age);  // 30
```

## Array Destructuring

```javascript
const arr = [10, 20, 30];

const [a, b] = arr;

console.log(a); // 10
console.log(b); // 20
```

## Difference

| Feature | Object | Array |
|---|---|---|
| Syntax | {} | [] |
| Access based on | Property name | Position |
| Order matters | No | Yes |
| Default values | Supported | Supported |
| Variable naming | Property name or alias | Any valid variable name |
| Skipping values | Omit properties | Use commas |

## Object Renaming

```javascript
const user = {
    name: "Asif"
};

const { name: fullName } = user;

console.log(fullName); // Asif
```

## Array Skipping

```javascript
const arr = [10, 20, 30];

const [first, , third] = arr;

console.log(first); // 10
console.log(third); // 30
```

## Real-World React Examples

### Object Destructuring

```javascript
const { name, age } = props;
```

### Array Destructuring

```javascript
const [count, setCount] = useState(0);
```

## Golden Rule

Object destructuring works using property names.

Array destructuring works using positions.