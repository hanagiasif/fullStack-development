# Promise States

## Promise Ki 3 States

Ye bahut important hai.

                  Promise
                     |
              Pending (Initial)
                /          \
               /            \
          Fulfilled       Rejected

## 1. Pending

Operation abhi chal raha hai.

Example:

Pizza ban raha hai.

Abhi result nahi aaya.

## 2. Fulfilled

Operation successful.

Example:

Pizza deliver ho gaya.

## 3. Rejected

Operation fail.

Example:

Restaurant ne order cancel kar diya.

## Real Life Example

ATM se ₹1000 withdraw kiye.

Possible states:

### Pending

Pending
   ↓
Processing...

### Fulfilled

Fulfilled
   ↓
Cash Mil Gaya

### Rejected

Rejected
   ↓
Insufficient Balance

## Summary Table

| State | Meaning |
|---|---|
| Pending | Operation is not completed yet |
| Fulfilled | Operation completed successfully |
| Rejected | Operation failed |

## Settled Promise

A Promise is settled when it is either
fulfilled or rejected.

Pending is not a settled state.

## Important Rule

Promise ki state sirf ek baar pending
se fulfilled ya rejected ho sakti hai.

Once settled (fulfilled or rejected),
the state is immutable.

## Interview Question

**Can a Promise change its state after it
is fulfilled or rejected?**

Answer:

No.

Once settled (fulfilled or rejected),
the state is immutable.