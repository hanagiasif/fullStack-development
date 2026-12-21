/**
 * Day 8 - Part 8
 * Optional Chaining and Nullish Coalescing
 * Interview Questions
 */

/**
 * Question 1:
 *
 * What will be the output?
 */
{
    const user = {};

    console.log(user?.name); // undefined
}

/**
 * Question 2:
 *
 * What will be the output?
 */
{
    console.log(0 || 100); // 100
    console.log(0 ?? 100); // 0
}

/**
 * Question 3:
 *
 * Predict the output.
 */
{
    console.log("" || "Guest"); // Guest
    console.log("" ?? "Guest"); // ""
}

/**
 * Question 4:
 *
 * Homework (Interview Level)
 */
{
    const user = {
        name: "Asif"
    };

    console.log(user?.address?.city); // undefined

    const age = 0;

    console.log(age || 18); // 18
    console.log(age ?? 18); // 0

    const city = null;

    console.log(city ?? "Delhi"); // Delhi
    console.log(city || "Delhi"); // Delhi
}

/**
 * Question 5:
 *
 * Why does optional chaining not throw
 * an error for missing intermediate properties?
 *
 * Answer:
 *
 * Optional chaining checks whether
 * the value being accessed is null
 * or undefined.
 *
 * If it is, JavaScript stops evaluating
 * the chain and returns undefined.
 */

/**
 * Question 6:
 *
 * What is the exact difference
 * between || and ???
 *
 * Answer:
 *
 * || uses a fallback for any falsy value.
 *
 * ?? uses a fallback only for
 * null and undefined.
 */

/**
 * Question 7:
 *
 * Mini Challenge (Real Interview)
 */
{
    const user = {
        profile: null
    };

    console.log(
        user?.profile?.name ?? "Guest"
    );

    // Guest

    const score = 0;

    console.log(score || 100); // 100
    console.log(score ?? 100); // 0
}
/**
 * Dry Run:
 *
 * Step 1:
 *
 * user?.profile
 *
 * null
 *
 *
 * Step 2:
 *
 * user?.profile?.name
 *
 * undefined
 *
 * Optional chaining stops evaluation
 * because profile is null.
 *
 *
 * Step 3:
 *
 * undefined ?? "Guest"
 *
 * Guest
 *
 *
 * Final Output:
 *
 * Guest
 * 100
 * 0
 */

/**
 * Question 8:
 *
 * Why is ?? safer than || for certain
 * default value scenarios?
 */
{
    const price = 0;

    console.log(price || 100); // 100
    console.log(price ?? 100); // 0
}
/**
 * || treats 0 as falsy.
 *
 * ?? preserves 0 because it is a
 * valid non-nullish value.
 */

/**
 * Question 9:
 *
 * Does optional chaining work
 * with arrays?
 */
{
    const arr = [10, 20];

    console.log(arr?.[0]); // 10
    console.log(arr?.[5]); // undefined
}

/**
 * Question 10:
 *
 * Does optional chaining work
 * with functions?
 */
{
    const user = {};

    console.log(user.greet?.()); // undefined
}

/**
 * Question 11:
 *
 * Can optional chaining prevent
 * all property-access errors?
 */
{
    const user = {};

    // console.log(user?.address.city);

    // TypeError

    console.log(user?.address?.city);

    // undefined
}
/**
 * Optional chaining must be used at
 * the appropriate potentially nullish
 * points of the chain.
 */

/**
 * Question 12:
 *
 * What happens when we use ??
 * with false and NaN?
 */
{
    console.log(false ?? true); // false

    console.log(NaN ?? 100); // NaN
}
/**
 * false and NaN are falsy values.
 *
 * But neither is nullish.
 *
 * Therefore, neither is replaced
 * by the default value.
 */

/**
 * Question 13:
 *
 * Will the function execute?
 */
{
    function getDefault() {
        console.log("Function Called");

        return 100;
    }

    console.log(0 ?? getDefault());

    // 0
}
/**
 * The function is not executed.
 *
 * The left operand is not nullish.
 */

/**
 * 30-Second Interview Answer
 *
 * What is Optional Chaining?
 *
 * Optional chaining allows us to safely
 * access properties or call optional methods
 * when an intermediate value may be null
 * or undefined.
 *
 * It short-circuits and returns undefined
 * instead of attempting the guarded access.
 */

/**
 * 30-Second Interview Answer
 *
 * What is Nullish Coalescing?
 *
 * Nullish coalescing provides a fallback
 * value only when the original value is
 * null or undefined.
 *
 * Unlike the logical OR operator,
 * it preserves valid falsy values such
 * as 0, false and empty strings.
 */

/**
 * Golden Rule
 * ?. => Safe property access
 * ?? => Default only for null and undefined
 * || => Default for any falsy value
 */