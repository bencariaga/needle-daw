# Asynchronous JavaScript

## Version 1

**Legend:**

* `Pending`: Pending promises can become either...
* `value`: Fulfilled with a value...
* `error`: Rejected with an error.
* `outcome`: Either way, they are settled with an outcome.

---

### Combining promises

* **`Promise.all`**: Use `.all()` to turn an array of promises into a promise of an array.
  * `Promise.all([value1, value2, value3])` → `[value1, value2, value3]`
* **If any promise is rejected**: The error will be passed through.
  * `Promise.all([value1, error, value3])` → `error`
* **`Promise.race`**: Use `race()` instead to pass through the first settled promise.
  * `Promise.race([error, value])` → `error` (if it settles first), or `value` (if it settles first).

---

### async/await

* Calling an async function always returns a promise.
  * `(async () => value)()` → `value`
  * `(async () => outcome)()` → `outcome`
  * `(async () => throw error)()` → `error`
* `await` waits for a promise to be fulfilled, then returns its value.

  * ```javascript
        async function() {
          try {
            let value = await outcome
            // ...
          } catch (error) {
            // ...
          }
        }
        ```

* You can pass non-promise values to `await`.

  * ```javascript
        const fn = async () => {
          let value = await value
          // ...
        }
        ```

* *Note:* `await` may only be used within async functions.

* *Note:* `await` will wait until at least the next tick before returning, even when awaiting already-fulfilled promises or non-promise values.

---

### promise.then(onFulfilled, onRejected)

* **Calls `onFulfilled` once the promise is fulfilled.**
  * `value.then(value => nextValue, ...?)` → `nextValue`
  * `value.then(value => outcome, ...?)` → `outcome`
  * `value.then(value => throw error, ...?)` → `error`
* **Calls `onRejected` if the promise is rejected.**
  * `error.then(..., error => value)` → `value`
  * `error.then(..., error => outcome)` → `outcome`
  * `error.then(..., error => throw nextError)` → `nextError`
* Passes errors through if `onRejected` is undefined.
  * `error.then(...)` → `error`

---

### promise.catch(onRejected)

* Behaves identically to `.then(undefined, onRejected)`.
  * `error.catch(onRejected)` ⇔ `error.then(..., onRejected)`
* Passes fulfilled values through.
  * `value.catch(...)` → `value`

---

### promise.finally(onFinally)

* Calls `onFinally` with no arguments once any outcome is available. Passes through input promise.
  * `outcome.finally(() => ...)` → `outcome`
* *Note:* The `onFulfilled`, `onRejected`, and `onFinally` functions will not be executed until at least the next tick, even for promises that already have an outcome.

---

### Making promises

* The function passed to `new Promise` will be executed synchronously.

  * ```javascript
        new Promise((resolve, reject) => {
          doImportantStuff((error, value) => {
            if (error) reject(error)
            else resolve(value)
          })
        })
        ```

* Use `resolve()` or `reject()` to create promises from values.

  * `Promise.resolve(value)` → `value`
  * `Promise.reject(error)` → `error`
* If you put a fulfilled promise into a fulfilled promise, they'll collapse into one.
  * `Promise.resolve(value)` → `value`
* Sometimes you might not need `reject`, or might not resolve to a value.

  * ```javascript
        function delay(milliseconds) {
          return new Promise(resolve =>
            setTimeout(resolve, milliseconds)
          )
        }
        ```

---

Frontend Armory - frontarm.com

---

## Version 2

A quick reference for using `async/await` and promises in JavaScript.

---

## Async / Await Basics

An asynchronous function is created with the `async` keyword before the function name (or before parentheses for arrow functions).  
An `async` function **always returns a promise**.

```javascript
function helloWorld() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('Hello World!');
    }, 2000);
  });
}

// Async function expression
const msg = async function() {
  const message = await helloWorld();
  console.log('Message:', message);
};

// Async arrow function
const msg1 = async () => {
  const message = await helloWorld();
  console.log('Message:', message);
};

msg();   // Message: Hello World! (after 2 seconds)
msg1();  // Message: Hello World! (after 2 seconds)
```

The `await` operator pauses the execution of the async function until the operand promise resolves, and then returns the resolved value.

---

## Concurrent Execution with `Promise.all()`

If you have multiple asynchronous operations that can run concurrently and you need all their resolved values, use `Promise.all()` to avoid unnecessary blocking.

```javascript
let promise1 = Promise.resolve(5);
let promise2 = 44;
let promise3 = new Promise(function(resolve, reject) {
  setTimeout(resolve, 100, 'foo');
});

Promise.all([promise1, promise2, promise3]).then(function(values) {
  console.log(values);  // Array [5, 44, "foo"]
});
```

**Note:** When using `await` inside an async function, each `await` halts that function's execution. To take advantage of concurrency, you can initiate multiple promises without `await` and then `await` them later when their values are needed.

---

## Async Function Forms

| Form                 | Syntax                                  |
| -------------------- | --------------------------------------- |
| Function declaration | `async function name() { ... }`         |
| Function expression  | `const name = async function() { ... }` |
| Arrow function       | `const name = async () => { ... }`      |
| Method (object)      | `{ async method() { ... } }`            |

---

## Error Handling with `try...catch`

Async functions use `try...catch` for error handling, which works for both synchronous and asynchronous code.

```javascript
let json = '{ "age": 30 }'; // incomplete data

try {
  let user = JSON.parse(json); // no error here
  alert(user.name);           // missing property, but no exception
} catch (e) {
  alert("Invalid JSON data!");
}
```

For promise‑based errors, you can use `try`/`catch` around `await`:

```javascript
async function fetchData() {
  try {
    const response = await fetch('url');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Fetch failed:', error);
  }
}
```

---

## Advantages of `async...await`

* More readable and maintainable code compared to chaining `.then()`.
* Closer resemblance to synchronous code, making it easier to follow.
* Enables concurrency by initiating promises without `await`, then awaiting later.

---

## Summary

| Concept         | Description                                                                    |
| --------------- | ------------------------------------------------------------------------------ |
| `async`         | Marks a function as asynchronous; always returns a promise.                    |
| `await`         | Pauses execution until a promise settles; returns the resolved value.          |
| `Promise.all()` | Waits for all promises to resolve and returns an array of results.             |
| `try...catch`   | Used inside async functions to catch both synchronous and asynchronous errors. |

---

> **Tip:** Always handle errors in async functions to avoid unhandled promise rejections.
