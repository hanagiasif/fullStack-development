/**
 * Nested Function Calls
 * Thoda Interesting Example
 */

{
    function one() {
        console.log("One");
        two();
    }

    function two() {
        console.log("Two");
    }

    one();
    /**
     * Output:
     * One
     * Two
     * Lekin Call Stack dekho.
     * Start
     * ┌──────────────┐
     * │ Global       │
     * └──────────────┘
     * one()
     * ┌──────────────┐
     * │ one()        │
     * ├──────────────┤
     * │ Global       │
     * └──────────────┘
     * Print: One
     * Ab one() ke andar: two();
     * Stack:
     * ┌──────────────┐
     * │ two()        │
     * ├──────────────┤
     * │ one()        │
     * ├──────────────┤
     * │ Global       │
     * └──────────────┘
     * Print: Two two() finish.
     * ┌──────────────┐
     * │ one()        │
     * ├──────────────┤
     * │ Global       │
     * └──────────────┘
     * one() finish.
     * ┌──────────────┐
     * │ Global       │
     * └──────────────┘
     * Program end.
     */
}

/**
 * Real Life Example
 * Socho tum office me ho. Boss bolta hai: Ek report banao.
 * Report banate-banate HR call karta hai. Tum pehle HR ka kaam complete karte ho.
 * Phir report continue karte ho. Exactly waise hi.
 * Global
 *    ↓
 * one()
 *    ↓
 * two()
 *    ↓
 * Back to one()
 *    ↓
 * Back to Global
 */