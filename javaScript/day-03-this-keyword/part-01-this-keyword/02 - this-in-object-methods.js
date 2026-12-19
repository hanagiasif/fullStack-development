/**
 * Example
 */
const user = {
    name: "Asif",
    sayName() {
        console.log(this.name);
    }
};
user.sayName();
/**
 * Execution
 * user.sayName();
 * Caller: user
 * To
 * this = user
 * Ab
 * this.name = user.name
 * Output Asif
 */

/**
 * Memory Picture
 * user
 * |
 * ├── name = "Asif"
 * |
 * └── sayName()
 *
 * Call
 * user.sayName();
 * JavaScript internally sochti hai:
 * this
 *   |
 *   v
 * user
 * Ab
 * this.name mil gaya.
 */

/**
 * Example 2
 */
const user1 = {
    name: "Asif"
};
const user2 = {
    name: "Ahmed"
};
function showName() {
    console.log(this.name);
}
user1.show = showName;
user2.show = showName;
user1.show();
user2.show();
/**
 * Question: Output?
 * Execution
 * First
 * user1.show();
 * Caller user1
 * Output Asif
 * Second
 * user2.show();
 * Caller user2
 * Output Ahmed
 * Notice:
 * Same function
 * Different callers. Different this.
 */