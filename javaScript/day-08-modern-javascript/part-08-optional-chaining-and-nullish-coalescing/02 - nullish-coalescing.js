/**
 * Nullish Coalescing Operator (??)
 * Introduced in ES2020.
 * Definition:
 * The nullish coalescing operator returns the right-hand operand only when the left-hand operand is null or undefined.
 * Otherwise, it returns the left-hand operand.
 */

/**
 * Example 1: Problem with Logical OR
 */
{
    const age = 0;

    console.log(age || 18); // 18
}
/**
 * Lekin age to 0 thi.
 * Kyun?
 * 0 is falsy.
 * Logical OR returns the first truthy value.
 * Therefore, 18 is returned.
 */

/**
 * Example 2: ES2020 Solution
 */
{
    const age = 0;

    console.log(age ?? 18); // 0
}
/**
 * ?? treats only two values as missing:
 * - null
 * - undefined
 * 0 is neither null nor undefined.
 * Therefore, 0 is returned.
 */

/**
 * Example 3: null
 */
{
    const age = null;

    console.log(age ?? 18); // 18
}

/**
 * Example 4: undefined
 */
{
    const age = undefined;

    console.log(age ?? 18); // 18
}

/**
 * Example 5: Empty String
 */
{
    const name = "";

    console.log(name ?? "Guest"); // ""
}
/**
 * Empty string is not null or undefined.
 * Therefore, the original value is returned.
 */

/**
 * Example 6: Boolean false
 */
{
    const isActive = false;

    console.log(isActive ?? true); // false
}

/**
 * Example 7: NaN
 */
{
    const value = NaN;

    console.log(value ?? 100); // NaN
}
/**
 * NaN is falsy, but it is not nullish.
 * Therefore, the fallback is not used.
 */

/**
 * Example 8: OR vs Nullish Coalescing
 */
{
    const value = 0;

    console.log(value || 100); // 100
    console.log(value ?? 100); // 0
}

/**
 * Example 9: Empty String Comparison
 */
{
    const value = "";

    console.log(value || "Guest"); // Guest
    console.log(value ?? "Guest"); // ""
}

/**
 * Example 10: null Comparison
 */
{
    const value = null;

    console.log(value || "Guest"); // Guest
    console.log(value ?? "Guest"); // Guest
}

/**
 * Example 11: false Comparison
 */
{
    const value = false;

    console.log(value || true); // true
    console.log(value ?? true); // false
}

/**
 * Example 12: Combining Optional Chaining and Nullish Coalescing
 */
{
    const user = {
        profile: {
            name: "Asif"
        }
    };

    console.log(user?.profile?.name);

    // Asif

    const city = user?.profile?.city ?? "Unknown";

    console.log(city); // Unknown
}

/**
 * Dry Run:
 * user?.profile?.city
 * undefined
 * undefined ?? "Unknown"
 * Result: Unknown
 * No error.
 */

/**
 * Example 13: Multiple Nullish Values
 */
{
    console.log(null ?? undefined ?? "Guest");
    // Guest
}
/**
 * First value is null.
 * Second value is undefined.
 * Third value is not nullish.
 * Result: Guest
 */

/**
 * Example 14: Short-Circuit Evaluation
 */
{
    function getDefault() {
        console.log("Function Called");

        return 100;
    }

    const count = 0;

    const result = count ?? getDefault();

    console.log(result); // 0
}
/**
 * getDefault() is not executed.
 * Because 0 is not null or undefined.
 */

/**
 * Example 15: Mixing Logical Operators
 * Important Interview Rule
 */

// console.log(null ?? false || true);
// SyntaxError

{
    console.log((null ?? false) || true); // true
    console.log(null ?? (false || true)); // true
}
/**
 * JavaScript does not allow direct mixing of ?? with || or && without parentheses.
 * Use explicit parentheses for grouping.
 */

/**
 * Golden Rule
 * || checks falsy values.
 * ?? checks only null and undefined.
 * Use ?? when 0, false or an empty string are valid values that must be preserved.
 */