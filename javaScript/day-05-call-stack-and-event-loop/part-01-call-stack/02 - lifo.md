# LIFO — Last In, First Out

## Stack Kya Hota Hai?

Stack follows LIFO.

LIFO = Last In, First Out

## Real Life Example

Socho plates ka stack.

    Plate 3   ← Sabse upar
    Plate 2
    Plate 1

Agar plate nikalni hai to kaunsi niklegi?

Plate 3

Last aayi thi.

Isi liye:

Last In → First Out

## Stack Operations

| Operation | Description |
|---|---|
| Push | Add an element to the top of the stack |
| Pop | Remove an element from the top of the stack |

## JavaScript Call Stack

JavaScript me bhi wahi hota hai.

When a function is called, its execution context is
pushed onto the Call Stack.

When the function finishes executing, its execution
context is popped off the Call Stack.

## Golden Rule

Last function pushed onto the Call Stack is the first
function to complete and get removed.