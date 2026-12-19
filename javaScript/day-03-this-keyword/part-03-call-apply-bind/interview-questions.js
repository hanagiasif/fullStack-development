/**
 * Practice Questions
 * Q1
 */
{
    const person = {
        name: "Asif"
    };

    function greet() {
        console.log(this.name);
    }

    greet.call(person);
}
/**
 * Output?  WHY?
 * Answer: Asif
 * call() immediately executes greet() with this = person.
 */

/**
 * Q2
 */
{
    const person = {
        name: "Ali"
    };

    function greet(city) {
        console.log(
            this.name,
            city
        );
    }

    greet.apply(person, ["Delhi"]);
}
/**
 * Output? WHY?
 * Answer: Ali Delhi
 * apply() immediately executes greet() with this = person and arguments passed in an array.
 */

/**
 * Q3
 */
{
    const person = {
        name: "Ahmed"
    };

    function greet() {
        console.log(this.name);
    }

    const fn = greet.bind(person);

    console.log("Before");

    fn();

    console.log("After");
}

/**
 * Output?  WHY?
 * Answer:
 * Before
 * Ahmed
 * After
 * bind() does not immediately execute greet().
 * It returns a new function with this  bound to person.
 * When fn() is called, greet() executes.
 */

/**
 * Homework
 * Answer har question is format me dena:
 * this
 *  ↓
 * Output
 *   ↓
 * WHY?
 */