# Parallel vs Sequential API Calls

## Sequential API Calls

Sequential execution means executing
asynchronous operations one after another.

The next operation waits for the previous
required operation to complete.

```javascript
const users = await fetch("/users");

const posts = await fetch("/posts");

const comments = await fetch("/comments");
```

Assuming each API takes 2 seconds:

- Users: 2 seconds
- Posts: 2 seconds
- Comments: 2 seconds

Total time: approximately 6 seconds.

## Parallel API Calls

Independent asynchronous operations
are initiated together without waiting
for each previous operation to complete.

```javascript
const result = await Promise.all([
    fetch("/users"),
    fetch("/posts"),
    fetch("/comments")
]);
```

Assuming each API takes 2 seconds,
the ideal total time is approximately
2 seconds.

## Comparison

| Feature | Sequential | Parallel |
|---|---|---|
| Execution | One by one | Concurrent |
| Suitable for | Dependent operations | Independent operations |
| Execution time | Sum of durations | Ideally near the longest duration |
| Next operation | Waits for previous operation | Can start immediately |
| Common syntax | Individual await calls | Promise.all() |

## When to Use Sequential Calls

Use sequential execution when one API
depends on the result of another API.

Example:

```javascript
const login = await fetch("/login");

const user = await login.json();

const profile = await fetch(`/profile/${user.id}`);
```

The profile request requires the user ID
from the first response.

## When to Use Parallel Calls

Use concurrent requests when APIs
do not depend on each other.

```javascript
const [users, posts, products] =
    await Promise.all([
        fetch("/users"),
        fetch("/posts"),
        fetch("/products")
    ]);
```

## Parsing Multiple Responses

response.json() also returns a Promise.

```javascript
const [usersResponse, postsResponse] =
    await Promise.all([
        fetch("/users"),
        fetch("/posts")
    ]);

if (!usersResponse.ok || !postsResponse.ok) {
    throw new Error("Request Failed");
}

const [users, posts] = await Promise.all([
    usersResponse.json(),
    postsResponse.json()
]);
```

## Handling Partial Failures

Use Promise.allSettled() when independent
API results should remain available
even if some requests fail.

## Important Interview Points

- Promise.all() does not initiate requests itself.
- Requests start when fetch() is called.
- Multiple await statements do not necessarily
  mean strictly sequential operations.
- Promise.all() preserves input order.
- Promise.all() does not cancel other requests
  when one request fails.
- Concurrent API calls do not mean JavaScript
  code executes on multiple threads automatically.

## Interview Answer

Promise.all() allows us to wait for multiple
independent asynchronous operations together.

Initiating those operations concurrently
can reduce the total execution time and
improve application performance.

## Interview Mnemonic

- Sequential → One by One
- Parallel → All Together

## Golden Rule

Dependent operations should execute
in the necessary order.

Independent operations can execute concurrently
when server and application constraints allow it.