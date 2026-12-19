/**
 * Biggest Myth
 * Bahut log bolte hain:
 * "this function ke andar jis object me likha hai usko point karta hai."
 * Galat.
 * Ye dekho.
 */
const user = {
    name: "Asif",
    show() {
        console.log(this.name);
    }
};
const another = {
    name: "Ahmed"
};
another.show = user.show;
another.show();
/**
 * Question Output?
 * Agar this function define hone ke time decide hota, to output hota Asif
 * Lekin actual output Ahmed
 * Kyun?
 * Kyuki function ko call kisne kiya?
 * another.show();
 * Caller another
 * To
 * this = another
 * Golden Rule
 * Never ask: "Where was the function defined?"
 * Always ask: "Who called the function?"
 * Ye hi this ka rule hai.
 */

/**
 * Chhota Test
 */
{
    const user = {
        name: "Asif",
        greet() {
            console.log(this.name);
        }
    };
    const admin = {
        name: "Ahmed",
        greet: user.greet
    };
    admin.greet();
}
/**
 * Output Ahmed
 * Step 1
 * greet: user.greet
 * Yahan kya hua?
 * Sirf function ka reference copy hua.
 * JavaScript ne function ke andar kuch change nahi kiya.
 * Ab internally ye aisa ho gaya:
 * const admin = {
 *     name: "Ahmed",
 *     greet: function () {
 *         console.log(this.name);
 *     }
 * };
 * Step 2
 * Function call hua.
 * admin.greet();
 * Question: Caller kaun hai?
 * admin
 * To
 * this = admin
 * Step 3
 * console.log(this.name); =  console.log(admin.name);
 * Output Ahmed
 */