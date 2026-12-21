/**
 * Day 9 - Part 3
 *
 * Promise Utility Methods
 *
 * Interview Questions
 */


/**
 * Question 1:
 *
 * Which Promise method rejects
 * when any input promise rejects?
 *
 * Answer:
 *
 * Promise.all()
 */


/**
 * Question 2:
 *
 * Which Promise method provides
 * all outcomes regardless of
 * individual promise rejections?
 *
 * Answer:
 *
 * Promise.allSettled()
 */


/**
 * Question 3:
 *
 * Does Promise.race() consider
 * fulfillment and rejection?
 *
 * Answer:
 *
 * Yes.
 *
 * It settles with the first settled promise.
 */


/**
 * Question 4:
 *
 * When does Promise.any() reject?
 *
 * Answer:
 *
 * When every input promise rejects.
 *
 * It rejects with an AggregateError.
 *
 * It also rejects for an empty iterable.
 */


/**
 * Question 5:
 *
 * Homework - Predict the output.
 */

{
    Promise.all([
        Promise.resolve(1),
        Promise.resolve(2)
    ]).then(console.log);

    // [1, 2]
}


/**
 * Question 6:
 *
 * Predict the output.
 */

{
    Promise.all([
        Promise.resolve(1),
        Promise.reject("Error"),
        Promise.resolve(3)
    ]).catch(console.log);

    // Error
}


/**
 * Question 7:
 *
 * Predict the output.
 */

{
    Promise.any([
        Promise.reject("A"),
        Promise.resolve("B"),
        Promise.resolve("C")
    ]).then(console.log);

    // B
}


/**
 * Question 8:
 *
 * Predict the output.
 */

{
    Promise.race([
        new Promise(resolve => {
            setTimeout(() => resolve("One"), 2000);
        }),

        new Promise(resolve => {
            setTimeout(() => resolve("Two"), 500);
        })
    ]).then(console.log);

    // Two
}


/**
 * Question 9:
 *
 * Does Promise.all() preserve input order?
 */

{
    const p1 = new Promise(resolve => {
        setTimeout(() => resolve("A"), 2000);
    });

    const p2 = new Promise(resolve => {
        setTimeout(() => resolve("B"), 500);
    });

    Promise.all([p1, p2])
        .then(console.log);

    // ["A", "B"]
}

/**
 * Even though p2 finishes first,
 * the output follows input order.
 */


/**
 * Question 10:
 *
 * Promise.race() vs Promise.any()
 */

{
    const p1 = Promise.reject("Error");

    const p2 = Promise.resolve("Success");

    Promise.race([p1, p2])
        .catch(console.log);

    // Error

    Promise.any([p1, p2])
        .then(console.log);

    // Success
}

/**
 * Promise.race():
 *
 * First settled promise.
 *
 * Promise.any():
 *
 * First fulfilled promise.
 */


/**
 * Question 11:
 *
 * Does Promise.all() cancel other
 * promises when one rejects?
 *
 * Answer:
 *
 * No.
 *
 * Promise.all() rejects, but the
 * other asynchronous operations
 * may continue running.
 */


/**
 * Question 12:
 *
 * Does Promise.all() start all
 * asynchronous operations?
 *
 * Answer:
 *
 * Not by itself.
 *
 * Operations such as fetch() calls
 * start when their functions are invoked.
 *
 * Promise.all() observes and combines
 * the resulting promises.
 */


/**
 * Question 13:
 *
 * What happens if every promise
 * passed to Promise.any() rejects?
 */

{
    Promise.any([
        Promise.reject("Error A"),
        Promise.reject("Error B")
    ]).catch(error => {
        console.log(error.name);
        console.log(error.errors);
    });

    // AggregateError
    // ["Error A", "Error B"]
}


/**
 * Question 14:
 *
 * What happens with empty arrays?
 */

{
    Promise.all([])
        .then(console.log);

    // []

    Promise.allSettled([])
        .then(console.log);

    // []

    console.log(Promise.race([]));

    // Promise { <pending> }

    Promise.any([])
        .catch(error => {
            console.log(error.name);
        });

    // AggregateError
}


/**
 * Question 15:
 *
 * Mini Challenge (React Interview)
 *
 * Suppose we have three API calls:
 *
 * /users
 * /posts
 * /comments
 *
 * Which Promise method should we use?
 */


/**
 * Case 1:
 *
 * All API requests must succeed.
 *
 * Answer:
 *
 * Promise.all()
 *
 * Reason:
 *
 * The combined operation succeeds only
 * when every input promise fulfills.
 */


/**
 * Case 2:
 *
 * We need all outcomes, even when
 * some API requests fail.
 *
 * Answer:
 *
 * Promise.allSettled()
 *
 * Reason:
 *
 * It provides the status of each promise,
 * including failed promises.
 */


/**
 * Case 3:
 *
 * We need the first settled response.
 *
 * Answer:
 *
 * Promise.race()
 *
 * Reason:
 *
 * It settles when the first input settles,
 * whether fulfilled or rejected.
 */


/**
 * Case 4:
 *
 * We need the first successful response.
 *
 * Answer:
 *
 * Promise.any()
 *
 * Reason:
 *
 * It ignores individual rejections and
 * fulfills with the first successful value.
 */

/**
 * 30-Second Interview Answer
 * What is the difference between Promise.all(), Promise.allSettled(), Promise.race() and Promise.any()?
 * Promise.all() requires all input promises to fulfill.
 * Promise.allSettled() provides the outcome of every input promise.
 * Promise.race() settles with the first settled input promise.
 * Promise.any() fulfills with the first successfully fulfilled promise.
 */

/**
 * Golden Rule
 * all()        => All Successful
 * allSettled() => All Outcomes
 * race()       => First Settled
 * any()        => First Successful
 */