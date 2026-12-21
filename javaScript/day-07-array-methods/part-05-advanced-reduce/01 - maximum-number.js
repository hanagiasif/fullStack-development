/**
 * Finding Maximum Number using reduce()
 * reduce() sirf sum calculate karne ke liye nahi hai.
 * Hum iska use maximum aur minimum number find karne ke liye bhi kar sakte hain.
 */

const arr = [15, 8, 30, 22, 10];

const max = arr.reduce((acc, curr) => {
    if (curr > acc) {
        return curr;
    }

    return acc;
});

console.log(max); // 30
/**
 * Dry Run
 * Initial accumulator = 15
 * Iteration    acc    curr    return
 * ----------------------------------
 * 1            15     8       15
 * 2            15     30      30
 * 3            30     22      30
 * 4            30     10      30
 * ----------------------------------
 * Final Result = 30
 */

/**
 * Shorter Version
 */
const maximum = arr.reduce((acc, curr) => {
    return curr > acc ? curr : acc;
});

console.log(maximum); // 30