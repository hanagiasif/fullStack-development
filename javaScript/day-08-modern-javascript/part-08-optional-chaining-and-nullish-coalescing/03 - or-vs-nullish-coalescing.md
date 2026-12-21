# Logical OR vs Nullish Coalescing

## Logical OR (||)

Returns the first truthy value.

When used for default values, it considers
all falsy values as candidates for replacement.

```javascript
const count = 0;

console.log(count || 10);

// 10
```

## Nullish Coalescing (??)

Returns the right-hand operand only when
the left-hand operand is null or undefined.

```javascript
const count = 0;

console.log(count ?? 10);

// 0
```

## Difference

| Feature | OR (||) | Nullish (??) |
|---|---|---|
| Checks | Falsy values | null and undefined |
| Preserves 0 | No | Yes |
| Preserves false | No | Yes |
| Preserves empty string | No | Yes |
| Preserves NaN | No | Yes |
| Default for null | Yes | Yes |
| Default for undefined | Yes | Yes |
| Short-circuiting | Yes | Yes |

## Examples

| Value | value \|\| 100 | value ?? 100 |
|---|---|---|
| 0 | 100 | 0 |
| false | 100 | false |
| "" | 100 | "" |
| null | 100 | 100 |
| undefined | 100 | 100 |
| NaN | 100 | NaN |
| 50 | 50 | 50 |

## Optional Chaining (?.)

Optional chaining allows safe property access
when a value is null or undefined.

```javascript
const user = {
    name: "Asif"
};

console.log(user?.address?.city);

// undefined
```

## Combining ?. and ??

```javascript
const user = {
    profile: null
};

const name = user?.profile?.name ?? "Guest";

console.log(name);

// Guest
```

## Interview Question

When should we use ?? instead of ||?

## Interview Answer

Use ?? when 0, false or an empty string
are valid values and you only want to
provide a default for null or undefined.

## Interview Mnemonic

- ?. → Safe access
- ?? → Nullish fallback
- || → Falsy fallback

## Golden Rule

Use optional chaining for safe property access.

Use nullish coalescing for default values
when only null and undefined represent
missing values.