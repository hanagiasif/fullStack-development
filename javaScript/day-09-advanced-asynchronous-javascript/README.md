# Day 9 — Advanced Asynchronous JavaScript

## Overview

Day 9 focuses on advanced asynchronous JavaScript,
API communication, JSON handling, Promise utility
methods, error handling and performance optimization.

These concepts are widely used in React,
React Native and production applications.

## Topics Covered

### Part 1 — APIs, HTTP Methods and Fetch API

- What is an API?
- HTTP Request and Response
- HTTP Methods (GET, POST, PUT, PATCH, DELETE)
- fetch()
- Response Object
- HTTP Status Codes
- response.status
- response.ok

### Part 2 — JSON and HTTP Requests

- JavaScript Object vs JSON
- JSON.stringify()
- JSON.parse()
- response.json()
- GET Requests
- POST Requests
- Request Body and Headers
- Response Object vs Parsed Data

### Part 3 — Promise Utility Methods

- Promise.all()
- Promise.allSettled()
- Promise.race()
- Promise.any()
- AggregateError
- Promise Result Ordering
- Handling Multiple API Requests
- Promise Methods Comparison

### Part 4 — Error Handling

- try
- catch
- throw
- finally
- Error Object
- Custom Errors
- Error Handling with async/await
- Handling Network Errors
- Handling HTTP Errors
- Loading State Management

### Part 5 — Parallel vs Sequential API Calls

- Sequential API Calls
- Parallel API Calls
- Independent vs Dependent Requests
- Performance Comparison
- Concurrent JSON Parsing
- Mixed Sequential and Parallel Execution
- Real-World Dashboard API Handling

## Promise Utility Methods

| Method | Purpose |
|---|---|
| Promise.all() | All input promises must fulfill |
| Promise.allSettled() | Get all promise outcomes |
| Promise.race() | Get first settled result |
| Promise.any() | Get first successful result |

## HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Submit data |
| PUT | Create or replace resource |
| PATCH | Partially update resource |
| DELETE | Remove resource |

## Error Handling

| Keyword | Purpose |
|---|---|
| try | Execute potentially risky code |
| catch | Handle exceptions |
| throw | Manually raise an exception |
| finally | Perform cleanup |

## Important Concepts

- fetch() returns a Promise.
- await fetch() provides a Response object.
- response.json() also returns a Promise.
- HTTP 404 and 500 do not automatically reject fetch().
- response.ok should be checked for HTTP errors.
- JSON.stringify() converts serializable JavaScript data to JSON.
- Promise.all() preserves input order.
- Promise.allSettled() provides successful and failed outcomes.
- Promise.race() considers fulfillment and rejection.
- Promise.any() waits for the first fulfillment.
- Dependent APIs must execute in the required order.
- Independent APIs can execute concurrently.
- finally is useful for cleanup and resetting loading states.

## Real-World Applications

- API integration
- Dashboard data loading
- Authentication flows
- Multiple API requests
- Partial failure handling
- Loading and error state management
- Application performance optimization

## How to Run

Use Node.js 18 or newer.

Navigate to this directory and execute
individual JavaScript examples.

```bash
node part-01-api-and-fetch/fetch-basics.js
```

```bash
node part-05-parallel-vs-sequential/performance-comparison.js
```

An internet connection is required for
examples that make external API calls.

## Learning Status

Day 9 completed.

## Next

Day 10 — Functional JavaScript