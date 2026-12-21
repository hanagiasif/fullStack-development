/**
 * flatMap()
 * Naam dekho: flat + map
 * Yaani pehle map(), phir flat().
 * flatMap() maps each element using a callback and flattens the resulting arrays by one level.
 */

/**
 * Example 1: Splitting Words into Characters
 */
{
    const arr = ["hello", "world"];
    const result = arr.flatMap(word => word.split(""));
    console.log(result);
    /**
     * Output:
     * [
     *     "h", "e", "l", "l", "o",
     *     "w", "o", "r", "l", "d"
     * ]
     */
}
/**
 * Step-by-Step Execution
 * Step 1: map()
 * [
 *     ["h", "e", "l", "l", "o"],
 *     ["w", "o", "r", "l", "d"]
 * ]
 *
 * Step 2: flat()
 * [
 *     "h", "e", "l", "l", "o",
 *     "w", "o", "r", "l", "d"
 * ]
 */

/**
 * Example 2: Without flatMap()
 */
{
    const arr = ["hello", "world"];
    const result = arr
        .map(word => word.split(""))
        .flat();
    console.log(result);
}
/**
 * Ye bhi same output dega.
 * flatMap() combines mapping and one-level flattening into a single method.
 */

/**
 * Example 3: Returning Multiple Elements
 */
{
    const arr = [1, 2, 3];
    const result = arr.flatMap(num => [num, num * 2]);
    console.log(result); // [1, 2, 2, 4, 3, 6]
}
/**
 * Step 1: map()
 * [
 *     [1, 2],
 *     [2, 4],
 *     [3, 6]
 * ]
 *
 * Step 2: flat()
 * [1, 2, 2, 4, 3, 6]
 */

/**
 * Example 4: Real-World API Response
 * Suppose we have an array of users.
 * Har user ke paas skills ka array hai.
 * Humein sabhi skills ek single array mein chahiye.
 */
{
    const users = [
        {
            name: "Asif",
            skills: ["React", "JS"]
        },
        {
            name: "Ali",
            skills: ["Node", "MongoDB"]
        }
    ];
    const skills = users.flatMap(user => user.skills);
    console.log(skills);
    // ["React", "JS", "Node", "MongoDB"]
}

/**
 * Important:
 * flatMap() flattens only one level.
 * Unlike flat(), it does not accept a depth parameter.
 * It does not mutate the original array.
 */

/**
 * Golden Rule
 * flat()    => Flatten nested arrays.
 * flatMap() => Transform + Flatten one level.
 */