# ES6 Classes vs Constructor Functions

## Definition

JavaScript classes are just syntactic sugar over
constructor functions and prototypes.

ES6 introduced the class keyword, but internally
classes are built on top of prototypes.

## 1. Constructor Function

```javascript
function User(name, age) {
    this.name = name;
    this.age = age;
}

User.prototype.sayHello = function () {
    console.log("Hello " + this.name);
};

const user1 = new User("Asif", 30);

user1.sayHello(); // Hello Asif
```

## 2. ES6 Class

```javascript
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    sayHello() {
        console.log("Hello " + this.name);
    }
}

const user1 = new User("Asif", 30);

user1.sayHello(); // Hello Asif
```

Same output.

## Difference

| Constructor Function | Class |
|---|---|
| `function User() {}` | `class User {}` |
| Prototype methods manually add karna padta hai | Methods automatically prototype me jate hain |
| Purana syntax | Modern syntax |
| Dono new use karte hain | Dono new use karte hain |
| Can be called without new | Cannot be called without new |

## Without new

### Constructor Function

```javascript
function User(name) {
    this.name = name;
}

User("Asif");
```

Browser (non-strict mode) me bug aa sakta hai.

### Class

```javascript
class User {
    constructor(name) {
        this.name = name;
    }
}

User("Asif");
```

Output:

```text
TypeError: Class constructor User cannot be invoked without 'new'
```

Classes tumhe ye galti karne hi nahi deti.

## Interview Question

**Explain the difference between Constructor Functions
and Classes.**

Both are used to create objects. Constructor functions
use the older function syntax, while classes provide
a cleaner ES6 syntax.

Internally, both rely on prototypes.

Prototype methods in both cases are shared by all
instances.

One key difference is that classes must be called
with new, while constructor functions can technically
be called without new, which may cause bugs.

## Interview Question

**Is JavaScript an object-oriented language?**

JavaScript supports object-oriented programming through
prototype-based inheritance.

ES6 introduced the class keyword, but internally
classes are built on top of prototypes.

## Golden Rule

Classes provide modern syntax for JavaScript's
prototype-based object-oriented programming.