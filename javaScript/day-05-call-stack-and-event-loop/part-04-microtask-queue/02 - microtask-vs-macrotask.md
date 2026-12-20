# Microtask Queue vs Macrotask Queue

## Microtask Queue

Microtask Queue stores Promise callbacks and has
higher priority than the Callback Queue.

Examples:

- Promise.then()
- Promise.catch()
- Promise.finally()
- queueMicrotask()

## Macrotask Queue

Callback Queue is a queue where callback functions
wait before they are executed.

Examples:

- setTimeout()
- setInterval()
- DOM Events

## Difference

| Microtask Queue | Macrotask Queue |
|---|---|
| Also called Promise Queue | Also called Callback Queue |
| Higher execution priority | Lower execution priority |
| Promise callbacks | Timer and event callbacks |
| FIFO | FIFO within the same task queue |
| Drained before the next macrotask | One task is selected at a time |

## Rule Yaad Rakho

Priority:

1. Call Stack
2. Microtask Queue
3. Callback Queue

## Stack vs Queue

Queue is FIFO (First In, First Out).

Ye Stack nahi hai.

Isliye jo pehle aaya, wahi pehle execute hoga
within the same queue.

### Stack

Push A
Push B

Output:

B
A

LIFO — Last In, First Out

### Queue

Enter A
Enter B

Output:

A
B

FIFO — First In, First Out

## Important Interview Point

| Component | Order |
|---|---|
| Call Stack | LIFO |
| Microtask Queue | FIFO |
| Callback Queue | FIFO within the same queue |

## Real Life Example

Airport.

VIP Passengers
       ↓
Normal Passengers

Microtask Queue = VIP

Callback Queue = Normal

Plane pehle VIP ko bithata hai.

Phir normal passengers ko.

## Golden Rule

Every time a macrotask (like setTimeout) finishes,
the Event Loop checks and completely empties the
Microtask Queue before moving to the next macrotask.

## Most Important Rule

Jab koi function execute ho raha hota hai,
uske beech me Microtask Queue interrupt nahi karti.

Sequence:

1. Current function complete karo.
2. Call Stack empty hone do.
3. Fir Microtask Queue execute karo.

## Interview Definition

Microtask Queue stores Promise callbacks and has
higher priority than the Callback Queue.

The Event Loop executes all pending microtasks
before processing the next macrotask.