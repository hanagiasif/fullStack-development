/**
 * Q1
 */
{
    const user1 = {
        name: "Asif"
    };
    const user2 = user1;
    user2.name = "Ahmed";
    console.log(user1.name);
}
/**
 * Output? Ahmed
 * WHY?
 * Objects are stored by reference. user1 and user2 point to the same object,
 * so changing one reference changes the original object as well.
 */

/**
 * Q2
 */
{
    let a = {
        value: 10
    };
    let b = a;
    b.value = 20;
    console.log(a.value);
}
/**
 * Output? 20
 * Reason bhi same.
 * a ----> 0x200
 * b ----> 0x200
 * Dono same object.
 */

/**
 * Q3
 */
{
    const key = "city";
    const user = {
        city: "Delhi"
    };
    console.log(user.key);
    console.log(user[key]);
}
/**
 * Output?
 * undefined
 * Delhi
 * user.key searches for the literal property "key".
 * user[key] evaluates the variable key to "city".
 */

/**
 * Q4
 */
{
    const obj1 = {
        name: "Asif"
    };
    const obj2 = {
        name: "Asif"
    };
    console.log(obj1 === obj2);
}
/**
 * Output? false
 * WHY?
 * Both object references are different.
 */

/**
 * Q5
 */
console.log({} == {});
// console.log({} === {});
/**
 * Output
 * false
 * false
 * Both expressions compare different objects.
 */

/**
 * Q6
 */
{
    let user1 = {
        name: "Asif"
    };
    let user2 = user1;
    user2 = {
        name: "Ahmed"
    };
    console.log(user1.name);
    console.log(user2.name);
}
/**
 * Output
 * Asif
 * Ahmed
 * WHY?
 * Reassignment creates a different object reference for user2.
 * user1 still points to the original object.
 */