# Day 7 — JavaScript Array Methods

## Overview

Day 7 covers important JavaScript array methods
used for iteration, transformation, filtering,
searching, aggregation, sorting and flattening arrays.

The focus is on understanding method behavior,
callback execution, return values, array mutation,
real-world use cases and interview questions.

## Topics Covered

### Part 1 — forEach() and map()

- forEach()
- map()
- Callback parameters
- forEach() vs map()
- Using map() in React

### Part 2 — filter(), find() and findIndex()

- filter()
- find()
- findIndex()
- Return values and differences
- Real-world use cases

### Part 3 — some() and every()

- some()
- every()
- Short-circuiting behavior
- some() vs every()

### Part 4 — reduce()

- reduce() basics
- Accumulator
- Current value
- Initial value
- Step-by-step execution

### Part 5 — Advanced reduce()

- Finding maximum number
- Frequency counter
- Grouping objects
- Array to object conversion
- Implementing map() using reduce()
- Implementing filter() using reduce()

### Part 6 — Other Array Methods

- sort()
- Ascending and descending order
- Comparator function
- slice()
- splice()
- slice() vs splice()
- flat()
- flatMap()
- flat() vs flatMap()

## Quick Reference

| Method | Purpose | Return Value |
|---|---|---|
| forEach() | Iterate | undefined |
| map() | Transform | New array |
| filter() | Select multiple elements | New array |
| find() | Find first matching element | Element or undefined |
| findIndex() | Find matching index | Index or -1 |
| some() | Check if at least one matches | Boolean |
| every() | Check if all match | Boolean |
| reduce() | Aggregate | Accumulated value |
| sort() | Sort elements | Original array |
| slice() | Extract a portion | New array |
| splice() | Insert, delete or replace | Removed elements |
| flat() | Flatten nested arrays | New array |
| flatMap() | Transform and flatten | New array |

## Important Concepts

- Difference between iteration and transformation.
- Difference between filter() and find().
- Short-circuiting in some() and every().
- Understanding accumulator and initial value.
- Understanding sort() comparator.
- Mutating vs non-mutating array methods.
- Shallow copying arrays using the spread operator.

## Mutating Methods

- sort()
- splice()

These methods modify the original array.

## Non-Mutating Methods

- forEach()
- map()
- filter()
- find()
- findIndex()
- some()
- every()
- reduce()
- slice()
- flat()
- flatMap()

These methods do not directly modify the original
array, although their callbacks may cause mutations.

## Key Takeaways

- Use map() for transformation.
- Use filter() for selecting multiple elements.
- Use find() for finding the first matching element.
- Use some() and every() for condition checking.
- Use reduce() for aggregation and grouping.
- Avoid directly mutating state arrays in React.
- Choose the appropriate method for better readability.

## How to Run

Navigate to this directory and execute any
JavaScript example using Node.js.

```bash
node part-06-sort-slice-splice-flat/sort.js
```

## Learning Status

Day 7 completed.

## Next

Day 8 — Modern JavaScript (ES6+)