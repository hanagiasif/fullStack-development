/**
 * Callback Parameters
 * forEach() callback me 3 arguments milte hain.
 * array.forEach((value, index, array) => {
 *
 * });
 * value → current element
 * index → current index
 * array → original array
 */

// Example 1 — Value and Index
{
    const fruits = ["Apple", "Banana", "Mango"];

    fruits.forEach((value, index, array) => {
        console.log(value, index);
    });
    /**
     * Output:
     * Apple 0
     * Banana 1
     * Mango 2
     */
}

// Example 2 — All Three Parameters
{
    const arr = [5, 10];

    arr.forEach((value, index, array) => {
        console.log(value);
        console.log(index);
        console.log(array);
    });
    /**
     * Output:
     * 5
     * 0
     * [5, 10]
     * 10
     * 1
     * [5, 10]
     */
}

// Example 3 — Index Before Value
{
    const arr = ["A", "B", "C"];

    arr.forEach((value, index) => {
        console.log(index, value);
    });
    /**
     * Output:
     * 0 A
     * 1 B
     * 2 C
     */
}

/**
 * map() also receives three callback arguments.
 * array.map((value, index, array) => {
 *     return transformedValue;
 * });
 * value = Current element
 * index = Current index
 * array = Original array
 */