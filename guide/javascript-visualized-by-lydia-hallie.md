# JavaScript Visualized by Lydia Hallie

## Event Loops Summarized

JavaScript is single-threaded; it can only handle one task at a time. We can use web APIs to interact with the features leveraged by the browser, and some of these APIs allow us to initiate async tasks in the background. The function call that initiates an async task like that is still added to the call stack, but this is just to hand it off to the browser. The actual async task is handled in the background, so it does not block the call stack.

The task queue is used by callback-based web APIs to enqueue the callback once the asynchronous task has completed. Then we have the microtask queue, which is only used by promise handlers, the async function bodies after an `await` keyword, the `queueMicrotask()` callbacks, and the new `MutationObserver` callbacks. This queue has priority over the task queue, and the event loop ensures that this queue is entirely empty before moving on to the task queue. After handling each task from the task queue, the event loop again checks the microtask queue to ensure that nothing has been added in the meantime.

---

## Why is "café" not always equal to "café"?

What is going on in this code snippet? Sometimes comparing the string "café" to "café" returns `true`, then it returns `false`. The length returns `4`, and then it returns `5`. This actually happens due to the way that strings are represented under the hood.

JavaScript and many other programming languages represent strings as sequences of UTF-16 code units, which encode Unicode code points. JavaScript sees this "café" string as a sequence of individual UTF-16 code units. Normally, a single Unicode code point maps to exactly one UTF-16 code unit. We can see this happen with `c`, `a`, and `f`, but the accented `é` is where it gets interesting.

Unicode actually provides two ways to represent this character:

* **The Composed Form:** One way is by using a single code point to represent this character.
* **The Decomposed Form:** Another way is by using the decomposed form. In that case, the single character is actually made up of two characters: the regular `e` and also the accent character, which together create this accented `é`.

We perceive this as a single character. There's no way of knowing visually if it is composed or decomposed. The important thing here is that JavaScript string methods are based on the individual code units and not on the user-perceived characters. Comparing two strings only returns `true` if their code units are exactly the same, whether they are composed or decomposed, as long as they are identical.

When we compare the composed version with the decomposed version, their code units are not identical, so this returns `false` even though they look identical to us. The same thing happens for the `length` method because the `length` method returns the amount of code units in a string and not the user-perceived characters. For the composed version, this returns `4` because we have four code units. For the decomposed version, this returns `5` because we have five code units.

This can be pretty tricky to work with because, from just seeing this string, there is no way of knowing if we're working with the composed or the decomposed version. This could lead to issues with comparison, validation, and preventing duplicates in datasets. To avoid these issues, it is best to normalize strings first. In JavaScript, we can use the `normalize()` method for this. With `normalize()`, we can explicitly convert strings to either their composed or their decomposed version. This allows us to really control the output and ensure that internally they are represented consistently. But we didn't normalize the strings in the original code snippet, so that is why whenever we compare these identical-looking strings it returned `false`—because we were working with a composed version and a decomposed version.

---

## Why does this return "Sarah"?

Why does logging the name of the `user1` property on the user's object return `"Sarah"`, even though we explicitly assigned the `user1` object with the name `"Lydia"`?

This happened because, in JavaScript, object keys are either a string or a symbol. Whenever we pass a different value—in this case, we are passing an object here for `user1` and `user2`—it automatically converts this into a string. By default, converting an object to a string results in the string `"[object Object]"`. Because of this, whenever we use an object as a key, we're actually creating a new property whose key is the string `"[object Object]"`.

So on this line, we're creating a new property with the `"[object Object]"` key, and it has assigned a new object that includes the properties from the `user1` object as well as a new ID property. Now, the issue is that on the next line, we are doing the exact same thing. We are again passing an object as the key, which is stringified into the string `"[object Object]"`.

The user object already has a property called `"[object Object]"`, so instead of creating a new property, this action actually overwrites that already existing property. Whenever we try to log `user1` to the console, JavaScript again converts this object into a string, which results in the string `"[object Object]"`. So we are accessing the property whose key is `"[object Object]"`, and we have that property—it just no longer references the properties from the `user1` object. It now references the properties from the `user2` object. So now when we access the name of this property, it returns `"Sarah"`.

---

## Why is it sorted in this "random" order?

Why does sorting this array with the numbers `[4, 11, 2, 23]` result in this array with `[11, 2, 23, 4]`, which seems completely random?

The issue here is just how the `sort()` method works in JavaScript. We can pass an optional comparison function to the `sort()` method, but if we don't—which in this case we didn't—it treats the elements in our array as strings and then sorts them based on their UTF-16 code unit values. UTF-16 code units are just the numerical representation of these characters.

In this case, our array is stringified:

* `4` becomes the string `"4"`, which maps to `52`.
* `11` is treated as two characters, both mapping to the code unit of `49`.
* `2` maps to the code unit of `50`.
* `23` is also two characters, `"2"` and `"3"`, which map to `50` and `51`.

To sort these characters, JavaScript compares these values character by character. First, it compares `"4"` (`52`) with the first character from `"11"` (`49`). Since `49` is smaller, `11` comes before `4`. It doesn't care about the total value of `11`; it just cares about that first individual character code in the string `"11"`. This process continues for all the elements until the entire array has been sorted.

The original array is now also updated to reflect this updated order based on the string comparisons, but the array elements themselves still hold these numeric values. The sorting here happened based on the character codes and not their numerical values. That is why the end result doesn't really make sense for numbers.

If we do want to sort the array numerically, we have to pass a comparison function, for example:

```javascript
array.sort((a, b) => a - b);

```

This comparison function subtracts `b` from `a`. If the result is negative, `a` comes before `b`, and if it is positive, `b` comes before `a`. This ensures ascending numerical sorting.

But why would JavaScript default to stringifying elements if this seems so unintuitive? Well, the reason is that JavaScript arrays can hold mixed data types within the same array. We can have numbers, strings, booleans, and so on. By converting everything to strings, JavaScript avoids throwing type errors whenever we want to sort an array. However, it's always good practice to just pass your own comparison function when working with `sort()` to avoid these kinds of surprises.

---

## What are Weak Maps?

You may have heard of a weak map, but what really are weak maps? To understand this better, we first have to look at regular maps.

### Regular Maps

A map is a special type of object that allows us to create key-value entries, but the key can be of any data type, including objects. In JavaScript, objects are handled by reference, so whenever we use an object as a key in a map, this key is essentially just a pointer to that object's location in memory.

Using a map can be incredibly useful for adding some additional metadata to an object without directly modifying that object. For example, here we have a `tokens` map and a `user` object. Then we create a new entry with the `user` object as the key. This key now contains a pointer to that `user` object in memory, and the value is a string with the session token. This works perfectly; we can now retrieve this token by using the `get()` method and passing that `user` object. But the issue here is with garbage collection.

Imagine that a user logs out. For this demo, we'll just set the `user` variable to `null`. Setting `user` to `null` removes that strong reference that the `user` variable had to the user object in memory. However, the `tokens` map still holds a reference to this user object through its key.

### Garbage Collection

The issue is that JavaScript engines use a garbage collection technique that checks which objects are still referenceable from the global scope. In this case, the `tokens` map is still reachable from the global scope, and this, in turn, still references that user object. Therefore, this user object will not get garbage collected.

Now we're kind of in this awkward position because we've lost that original variable reference to the user object. There is no way for us to retrieve this entry from the map anymore, but it is still taking up memory. This is where a weak map comes in.

### Weak Reference

Weak maps also allow us to use objects as the keys for their entries, but this time, they hold a **weak reference** to that object. Weak references are ignored by the garbage collector when it tries to decide which objects are still reachable from the global scope. If an object is only referenced through a weak reference, it is fully eligible for garbage collection.

When we nullify the `user` variable, we remove that strong reference that the variable had to the user object in memory.

### Removing Weak Reference

Now, the only reference remaining to this user object is through that weak reference from our weak map. It is now eligible for garbage collection and it will eventually be removed by the collector. The nice thing is that whenever a key object is removed, the corresponding entry in the weak map is automatically removed as well.

### Conclusion

Because of this behavior, we cannot iterate over or get the size of a weak map. Because the garbage collector can run at any moment—even during iteration—entries might disappear at any time, which would make iteration highly unreliable. Using a weak map is perfect if you want to temporarily associate additional data with an object, as weak maps help to prevent memory leaks by letting objects be garbage collected naturally.

---

## JavaScript's V8 Engine

I'm Lydia Hallie, and today I'm going to give you a pretty high-level walkthrough of basically everything that happens going from our human-friendly JavaScript file all the way down to something that computers can understand.

There are so many parts to this process, but for now, I'm only going to focus on two things, namely the browser side of things and the V8 side of things. V8 is the JavaScript engine used in Chromium-based browsers and in Node.js as well.

## Parser

First, let's go all the way back to the beginning. We're trying to load a website that uses a small `calc.js` script. As we're trying to load the website, the HTML parser encounters a script tag and tries to fetch the `calc.js` file from either the network, the cache, or perhaps a service worker that prefetched the file. Either way, a stream of bytes gets returned that gets sent to the byte stream decoder.

The lexer is part of the parser that takes care of decoding the stream of bytes and generating tokens based on the data received. For example, it sees that the bytes decode to `f-u-n-c-t-i-o-n`. It generates a token saying, "Hey, I know this! `function` is a keyword in JavaScript," and it creates a token based on that. It'll just continue to do so for the rest of the stream as well.

## Syntax Tree

As it's generating these tokens, it's actually sending them all down to the parser. The parser then goes ahead and creates nodes based on the tokens that match a certain syntax rule in JavaScript—for example, a variable declaration or a function statement. Based on these nodes, a parser generates an Abstract Syntax Tree (AST) that represents our program.

Now, this representation is very much simplified because, in real life, it also contains some extra information about our program, but for now, this will suffice. Also, while it's doing that, it's checking for syntax errors because the tokens themselves may be valid, but they may not actually match a certain syntax rule.

Finally, it's time for the JavaScript engine to do its work because this AST is actually sent down to V8's Ignition interpreter. This interpreter is responsible for generating the bytecode based on the AST that it received.

## The Engine

We can actually see the bytecode that gets generated with the `--print-bytecode` flag in Node.js. For example, the bytecode for our `calc` function, if we invoke it with an object containing an `x`, `y`, and `z` key, it would look something like this.

This may seem like a lot of data, but there are actually only two parts here that are really important. Ignition uses registers in order to execute the bytecode. There are registers like `r0` and `r1`, but there's also an accumulator register that the bytecodes use for their input, output, or both. Then there are also registers like `a0` that are used for the values that got passed to the function. This makes more sense as we're walking through the bytecode, don't worry!

In this case, we passed an object containing an `x`, `y`, and `z` key to the function. This is where the second part of the generated output is important because `a0` points to a shape table that contains information on where to find those properties on the object that we passed to the function.

All right, so let's see what those bytecodes actually do. In the very first line, we see the `LdaNamedProperty` bytecode. `Lda` specifies that a value gets loaded into the accumulator, and that the value is the named property from the object that we passed to the function, stored in `a0`. The property itself can be found on index zero. We see that the value on index zero maps to `x`, so we load the value of the `x` property of the object that we passed to the function—so the numeric value `10` in this case.

Then we multiply the current value in the accumulator by the small integer `50`.

Next, `Star r0` specifies that the current value of the accumulator has to get stored in register `r0`.

Then again, we load a property and store this into the accumulator, but this time it's from the second index, which points to `y`. `y` has a value of `20`, so the value of the accumulator is now `20`.

`Star r2` specifies again that the current value of the accumulator has to get stored in register `r2`.

We again load a named property from `a0` into the accumulator—the value on the third index this time, which maps to `z` and has a value of `30`.

We multiply the current value of the accumulator with the value that's currently stored in register `r2`.

One more step: we have to add the value stored in register `r0` to the current value of the accumulator. This means that we're adding `500 + 600`, which is `1100`. Finally, we return the value of the accumulator, which is `1100`.

## Optimizations

The bytecode that is generated by the bytecode generator also goes through some smaller optimizations, after which the bytecode actually gets executed, and it's possible to run this on our machines. So finally, we have something that our machines can work with.

Now, you may have noticed that I skipped some things in the bytecode, so let's see what's up with them. This is actually part of V8's optimizations because when we pass an object to V8, such as the `x`, `y`, and `z` object in this case, it creates a "shape" for that specific object structure. If you're reading documentation or blog posts, this is also referred to as a hidden class or a map. But it's kind of confusing because we also have classes in JavaScript and we have maps in JavaScript, but it's not a JavaScript class or a JavaScript map. So, "shape" is the way to go because we don't have those natively in JavaScript.

A shape is basically just the structure of that object, and this shape contains pointers to the offsets on which we can find the values of the properties on the object. Even though we only specify the `x`, `y`, and `z` properties, there are many, many more built-in properties in objects that also all have their location somewhere stored in memory.

So, when we're trying to access a property on the object, for example, `x`, it can now just get it quicker by checking, "Okay, does this object have the same shape? Yeah, it does. Okay, cool. Now I want to get `x`, so I know the offset."

Shapes are really useful for an optimization technique that V8 uses, namely inline caching. With inline caching, we basically store the results from previous operations so that the next time we call the exact same operation, we already know the result. Each time we do a property lookup, it can just simply store the results for the offset that it found the last time it did a lookup. In the future, when we're trying to perform the exact same action, it can simply just get the result from the inline cache instead.

These inline caches are not only beneficial for the interpreter, but they also generate really valuable feedback for the TurboFan optimizer. Finally, we can go back to the bytecode example because these values are actually references to a feedback vector slot where it stores information about the execution of the function. This includes information from arithmetic operations, such as the fact that, so far, we've only added numbers which result in a numeric value.

One useful example of this is the fact that, in JavaScript, you can also concatenate strings with the plus operator, which would have to be handled way differently internally. But so far it knows, "Okay, I've only had numerical values, that's fine."

Now, let's say that we're invoking the `calc` function hundreds of times. This function is now considered "hot" because although the bytecode is already really fast, V8 actually uses the TurboFan optimizer in order to generate machine code that's even faster. Based on the bytecode and the generated feedback for specific code blocks, it can generate optimized, architecture-specific machine code that can run directly on your machine. The next time that we invoke the function, it can just skip over the bytecode and immediately execute the machine code instead.

## Dynamically Typed Objects

However, there is one problem in JavaScript, namely that it's dynamically typed. We can invoke the `calc` function with the same object hundreds and thousands of times, but there is absolutely no guarantee that this will always be the case in the future.

For example, we can also invoke the `calc` function with an empty object, or just with an `x` key, or just an `x` and `y` key. I don't know why you would do it, but it's possible! For all those different types of objects, V8 generates a new shape that contains the new, different properties.

Previously, we saw that the inline cache contained a field with a value of the shape of the object and then the corresponding offset. However, if we passed multiple objects so multiple shapes got generated, we also have to update the inline cache in order for it to point to multiple shapes and their offsets.

Now, when we're trying to load a property from a specific object, it first has to walk through all the possible shapes in order for it to find the object that contains that specific property. This could result in a linear search, which is not very optimal.

Previously, we generated machine code for the `calc` function when it had only gotten invoked with one type of object, namely the object with the `x`, `y`, and `z` keys. However, if we call the `calc` function again but with a different shape, TurboFan's shape check fails, in which case we can no longer use this optimized machine code and we actually have to de-optimize back to the generated bytecode. This is a pretty expensive operation that you mostly want to avoid.

The inline cache of the `calc` function is also updated to say, "Hey, it's actually got multiple shapes now." The `calc` function can get hot and optimized again even after de-optimization, although TurboFan has to handle it a little bit differently when it's encountered multiple shapes.

These inline caches actually also have multiple states. If an inline cache has only seen one type of object, it's considered **monomorphic**, which is pretty much the best-case scenario because in that case, we can just generate optimized machine code and assume that in the future, this function will just get invoked with the same object shape.

If a cache has seen two to four different shapes, it's considered **polymorphic**.

If we're continuously just invoking it with whatever random types, it's considered **megamorphic**, in which case it's like, "You know what? Never mind, I won't try to optimize it."

So as you can see, although it's pretty nice for us sometimes as developers that JavaScript is dynamically typed, it's not so great for the compiler. It can really only work with speculations and just assume that in the future, we will use the same type of data.

Even though I had to walk through this pretty quickly, we went all the way down from loading the script in our browser all the way down to running optimized machine code on your machine. I just want to quickly mention that there are so many great resources out there if you want to know more about the internals of V8, and it's open-source, so you can just check out the source code if you want! Anyways, thank you so much for watching, and have fun coding!

---

## Promises

Promises in JavaScript are known to be a little daunting, intimidating, or annoying—I don’t know whatever negative thing you want to say about them. But I promise you that once you understand what happens behind the scenes, under the hood, they’re actually not that complicated.

So today, I want to walk you through promise execution and see what happens behind the scenes when we interact and work with promises.

### Promise Constructor

One way to create a promise is by using the `new Promise` constructor, and this constructor receives an executor function. Now, when the `new Promise` constructor is executed, a new promise object is created in memory. This object contains some internal slots like the `[[PromiseState]]`, `[[PromiseResult]]`, `[[PromiseFulfillReactions]]`, `[[PromiseRejectReactions]]`, and `[[PromiseIsHandled]]`.

We also get some additional functionality to either resolve or reject this promise. We can resolve this promise by calling `resolve()`, which is made available to us by the executor function. When we call `resolve()`, the promise state is set to `"fulfilled"` and the promise result is set to the value that we pass to `resolve()`—so the string `"done"` in this case.

Similarly, we can reject the promise by calling `reject()`, in which case the promise state is set to `"rejected"` and the promise result is set to the value that we passed to `reject()`—so the string `"fail"`.

Cool, nothing special here. We’re just calling a function to change some object properties. So, what’s so special about promises?

Well, that’s actually in those two fields that we skipped so far: the `PromiseFulfillReactions` and the `PromiseRejectReactions`. These fields contain something called Promise Reaction Records. We can create a promise reaction record by chaining a `.then()` or a `.catch()` method to the promise. Whenever we chain `.then()`, the `then` method is responsible for creating that promise reaction record. Among many other fields, this reaction record contains a handler, and that handler contains the code from the callback that we passed to `.then()`.

Now, what happens is that whenever we resolve the promise, `resolve()` is added to the call stack. The promise state is set to `"fulfilled"`, the promise result is set to the value that we pass to `resolve()`, and the promise reaction record's handler receives that promise result (the string `"done"` in this case). The handler is now added to the microtask queue.

This is where the asynchronous part of promises comes into play. Just as a quick refresher: whenever the call stack is empty, the event loop first checks the microtask queue. Only whenever this queue is empty does it go to the task queue (also called the callback queue or macrotask queue, whatever you want to call it). What's important here is that the microtask queue gets priority.

So far, I've only been calling `resolve()` and `reject()` synchronously, right in the promise constructor. But usually, you want to initiate some kind of asynchronous task in this constructor. By an asynchronous task, I mean anything off the main thread—so reading something from a file system, a network request, or something as simple as a timer. Whenever they return that data, we can use their callback function to either resolve with the data they returned or reject if an error occurred.

Just to keep it simple, let’s see how the execution goes for this promise constructor setup where we have a `setTimeout` and a `.then()` handler. Let’s just go through it step by step and see what happens:

1. First, the `new Promise` constructor is added to the call stack, and this creates the promise object.
2. The executor function is called, and on the first line, we have a `setTimeout`.
3. `setTimeout` is added to the call stack, and this one is responsible for scheduling that timer (in this case, 100 milliseconds). This holds the callback that we passed to `setTimeout`—the function that eventually calls `resolve()`.
4. On the next line, we have the `.then()` handler. So, `then` is added to the call stack, and this is responsible for creating that promise reaction record with the callback that we provided as its handler.
5. Then, `then` is popped off the call stack.

Let’s just imagine that those 100 milliseconds are up now. The callback that we passed to `setTimeout` is now added to the task queue. There’s nothing on the call stack anymore and the script is finished, so it can now go from the task queue to the call stack.

This callback now calls `resolve()`. This changes the promise state to `"fulfilled"`, the promise result to the string `"done"`, and it schedules that handler to the microtask queue. `resolve()` is now done and popped off the call stack, and so is the callback.

There’s again nothing on the call stack, so the event loop first checks the microtask queue. While our handler is waiting there, the handler is added to the call stack, and this then console logs the promise result, which is the string `"done"`.

The nice thing about the fact that it’s added to the microtask queue is that, in the meantime, our script can just keep running. It can just keep performing important tasks and stay interactive. Only when the call stack is empty—when there’s like nothing important to do—does it get added to the call stack from the microtask queue. This means that we can handle the promise result in a non-blocking way.

### Chaining thens

Another cool thing is that `.then()` itself also returns a promise. Besides just creating that promise reaction record, it also creates a promise object, and this allows us to chain those `.then()` methods to each other and handle incremental promise results.

Let’s just see what happens when we have this code snippet:
First, we have the `new Promise` constructor, which creates that promise object. This immediately resolves with `1`, so the state is set to `"fulfilled"` and the promise result is `1`.

Then we call the first `.then()` handler. This creates a promise reaction record with the handler being the result, and then it returns `result * 2`. The `result` being that promise result, which is the number `1`. But it also creates a promise object, and this is now set to `"fulfilled"` because we returned `result * 2`. Since the initial result was `1`, `1 * 2` is `2`.

We do the same on the next line. We have another `.then()`, which creates a promise reaction record again with the exact same handler logic (`result * 2`). This time, the incoming result is `2`, so `2 * 2` is `4`. This promise result is now `4`.

Then we have one more `.then()`, and this one just logs that value. Again, the state is set to `"fulfilled"`. In this case, the returned result is `undefined` because we didn’t return a value—we’re only logging it—but in the console, you will see `4`.

So that’s just something to keep in mind: we can chain those `.then()` methods together and incrementally handle that promise result in a non-blocking way. Of course, in a real application, you won’t just use numbers like this. Instead, you might want to incrementally handle a promise result where, maybe, you have some kind of image that you first want to resize, then add a filter to, and then change the format of. I don’t know what you want to do with an image, but you can do all that by chaining `.then()` in a non-blocking way. That’s pretty cool and pretty powerful.

### This Topic's Challenge

All right, so let’s see how well you understand promises, or at least how well I explained it! Pause this video real quick and see if you know how these numbers get logged.

All right, so if you guessed `1`, `3`, `2`, then congrats! You understood it perfectly (or it was a lucky guess, I don’t know). But let’s see how this happened:

1. First, we have the `new Promise` constructor again added to the call stack, and a new promise object is created.
2. Then we have the executor function, which gets added to the call stack. On the very first line, we have `console.log(1)`. This gets added to the call stack and logs `1`.
3. Then we call `resolve(2)`. So now, the promise state is changed to `"fulfilled"` and the promise result is set to `2`. We don’t have a promise fulfill reaction yet; that only happens on the next line. `resolve()` is popped off the call stack, and so is the executor function and the `new Promise` constructor.
4. On the next line, we finally hit `.then()`. This creates that promise reaction record. It doesn’t get added to an internal pending list because the promise is already resolved (doing so would just take up unnecessary memory), but it still has access to that promise result. So, this promise reaction record has a handler with the result being `2`, executing `console.log(result)`. This is immediately added to the microtask queue. It’s important to remember that it’s not immediately executed; no, it is immediately *scheduled* to the microtask queue.
5. Then we go to the next line because our script isn’t done yet and the call stack isn’t empty yet. There, we just call `console.log(3)` in a normal, synchronous way. This is added to the call stack and logs `3`. So now, we have printed `1` and `3`.
6. Finally, our main script is done and there’s nothing left on the call stack. The first task in the microtask queue is pulled and added to the call stack, which is that `.then()` handler. This handler then console logs the result, which is `2`.

So now, finally, `2` gets logged.

---

Hopefully, my explanation kind of helped to demystify promises, at least a little bit. I also have a written blog post in the description if you prefer to just read it. I also added a link to the ECMAScript specification if you’re like me and like to just read the raw specification for the technologies that we’re working with.

If you want more questions like this, I have a Frontend Masters course also linked below where I have a bunch of questions about JavaScript internals alongside explanations just like this one, so you can test your JavaScript knowledge and maybe learn something new. Thanks, and have fun coding!

---

## Event Loops, Web APIs, Task Queues, Microtask Queues

The event loop is a pretty notorious topic in JavaScript, but when we zoom out, it's just a tiny component within the JavaScript runtime. We also have the call stack, web APIs, the task queue, the microtask queue, and then eventually, the event loop.

To be a little more technically accurate here, we actually have the JavaScript engine, in which we have the call stack and also the memory heap. But to keep my slides a little organized, I'll just be showing the call stack here. All these components together allow us to use asynchronous tasks in a non-blocking way in JavaScript. This is important because JavaScript itself is single-threaded.

### Call Stack

We're only working with a single call stack, so the call stack manages the execution of our program. If we have the following script, we first have `console.log(1)`. A new execution context is created, pushed onto the call stack, which is then evaluated and logs `1`.

Then we have `console.log(2)`. Same story: an execution context is created, pushed onto the call stack, evaluated, and logs `2`.

Then on line 14, we invoke another function, `logThreeAndFour()`. Within this function body, we invoke yet another function, `logThree()`, and within `logThree()`, we invoke another function, `console.log(3)`. Eventually, it logs `3`.

Then on the second line within the `logThreeAndFour()` function body, we `console.log(4)`. `4` gets logged, and now the `logThreeAndFour` execution context is popped off the call stack as well.

### Single-Threaded Problem

Something important to remember here again is that JavaScript can handle a single task at a time. If we, for example, had this long-running task in which we have a pretty heavy computation, it takes a while before JavaScript can continue with the rest of our program. The `console.log("long task done")` is only logged after a couple of seconds, and this is not what we want because, in the meantime, our entire program is frozen.

We want to avoid these long-running tasks, but in a real-life application, we often have to use them—like a network request, or anything based on user input, or timers. What happens then? Is our entire call stack just blocked until we get the data back?

No, because we're actually using web APIs in those cases.

### Web APIs

Web APIs provide a set of interfaces that allow us to interact with the browser's features. This includes functionality that we often use, like the Document Object Model (DOM), `fetch`, `setTimeout`, and so many more. The browser is a very powerful platform with a lot of features. Some of these features are required, like the rendering engine or the networking stack, but we also have access to some cooler ones like device sensors, cameras, geolocation, and so on.

Okay, cool, but what does this have to do with long-running tasks?

Well, some of these web APIs allow us to offload long-running tasks to the browser. When we invoke such an API, we're kind of just initiating that offloading. Web APIs that expose these asynchronous capabilities are either callback-based or promise-based.

### Callback-based APIs

First, let's focus on the callback-based APIs, and I'm just going to use the Geolocation API because it's fun. I could have used any other callback-based API, but let's say that we want to get the user's location. For this, we can use the `getCurrentPosition()` method exposed by the Geolocation API, and this receives two callbacks. First, we have the success callback in case everything goes well, the user allows us to get the location, and we actually get it from the browser. Second, we have the error callback in case anything goes wrong.

Let's see what happens when we actually use this in our script:
First, the `getCurrentPosition` invocation gets added to the call stack. However, this is just to register those callbacks and initiate that async task. After doing that, it can get popped off the call stack immediately, so it doesn't wait for any data.

In the background, the browser starts some kind of process that eventually shows the user a popup. Of course, we don't know when the user is going to interact with this popup, but that's not a problem because this is not happening on the call stack. Our entire website is still responsive in case other tasks need to run instead.

Finally, the user clicks on "Allow." The API receives the data from the browser and uses the success callback to handle this result. However, it can't just push that callback straight back onto the call stack. This could disrupt an already running task and just create very unpredictable behavior. Instead, the callback gets pushed to the task queue.

### Task Queue

The task queue is also called the callback queue for this exact reason. The task queue holds web API callbacks and event handlers to be able to get executed at some point later in the future.

This is where we finally get to the event loop. It's the event loop's responsibility to check if the call stack is empty. If that's the case—meaning nothing else is currently running—it then gets the first available task from the task queue and moves this to the call stack where it's executed. So now, finally, we handle the results, and the user's location is logged to the console.

### setTimeout

Another very popular callback-based web API is `setTimeout`. `setTimeout` also receives a callback and a delay. Let's see how that works:

First, we encounter a `setTimeout`, and this again gets added to the call stack. But all it does, once again, is register that callback and the delay with the Timers API. In the background, the browser will actually handle that timer.

Then we have another `setTimeout`, and again, it registers the callback and the delay. While our timers are still running, we hit a `console.log("end of script")`. This just gets added to the call stack and logs `"end of script"`. Nothing asynchronous here.

Now, after 100 milliseconds, the browser is like, "Hey, 100 milliseconds expired!" So now, that callback moves onto the task queue. There's nothing on the call stack right now, so this moves onto the call stack where, eventually, it logs `"100 milliseconds"`.

Next, 2,000 milliseconds are up. Again, same story: the callback is pushed onto the task queue. The call stack is empty, so it moves onto the call stack where it logs `"2,000 milliseconds"`.

It's just very important to remember that when you have a `setTimeout` with a delay, it's not the delay until it gets moved onto the call stack. No, it's the delay until it gets moved to the *task queue*. This means that the delay that we specify might not actually be the exact delay to execution. If the call stack was still very full with other tasks that ran for many more seconds, the callback would still have to wait in the task queue until the call stack became empty. So, that's just something to keep in mind.

Long story short: the callbacks provided by web APIs are pushed onto the task queue when the asynchronous task completes.

### Microtask Queue

So, what about the promise-based ones? Whenever we work with promises, we're working with the microtask queue.

The microtask queue is a special queue dedicated to `.then()`, `.catch()`, and `.finally()` callbacks, function body execution after an `await` keyword, the `queueMicrotask()` callback, and the `MutationObserver` callback. Only those callbacks or those function body parts get pushed onto the microtask queue, so it's very specific.

However, the event loop prioritizes the microtask queue. Whenever the call stack is empty, the event loop first ensures that the microtask queue is entirely empty. It gets all the tasks from the microtask queue, moves them onto the call stack where they get executed, and *only then* will it move to the task queue. Furthermore, after each individual task in the task queue, it again checks the microtask queue.

A popular promise-based web API is `fetch`. Let's see what happens behind the scenes when we invoke `fetch`:

Whenever we call `fetch`, it's added to the call stack. This is just responsible for creating a promise object, which by default is pending, the result is `undefined`, and we don't have any promise reactions just yet. It also initiates that background network request that's handled by the browser.

Then we move on to the next line. We have the `.then()` handler, and this creates a promise reaction record where we have our callback: `res => console.log(res)`. The server still hasn't responded, by the way, but we get to line four, where we have a synchronous `console.log("end of script")`. So now, `"end of script"` is logged to the console.

Then, finally, the server returns some data. Now, the promise state is set to `"fulfilled"`, and the promise result is now the response object with the data that we got from the server. The promise reaction handler is now also pushed to the microtask queue because it's a `.then()` callback.

The call stack is empty, so the event loop checks the microtask queue, moves this callback to the call stack, where it eventually logs the result that we got from the server.

Something to keep in mind with microtasks is that a microtask can also schedule another microtask. This means that if you aren't careful, the event loop will just constantly handle microtasks and can never actually get to the task queue—it would just have to wait indefinitely. We're essentially creating an infinite microtask loop, freezing our entire program. I believe in Node.js you can set something like a maximum tick depth which prevents this exact thing from happening, but just make sure that you don't accidentally end up doing that in your code.

### Promisifying Callbacks

We can also promisify a callback-based API. For example, we can wrap `getCurrentPosition` with a `new Promise` constructor, and for the success callback and the error callback, we just pass `resolve` and `reject`. This can be a pretty nice solution just to improve the readability within your codebase a bit.

### These Topics' Challenge

All right, a little quiz to see if you kind of understand it! We have a `Promise.resolve()` with a `.then()` handler, a `setTimeout`, a `queueMicrotask()` call in which we have another nested `queueMicrotask()`, and then we have a synchronous `console.log(5)`.

It's up to you to see what gets logged. Pause the video now, and let's see if you got it right!

And the right answer is: `5`, `1`, `3`, `4`, `2`.

Let's see why:

1. First, we have the `Promise.resolve()`, and this just creates a new promise object that's instantly resolved.
2. Then on the next line, we have the `.then()` handler. The promise is already resolved, so in the background, it does create that promise reaction, but the handler callback is immediately pushed to the microtask queue.
3. Then we have `setTimeout`, which is responsible for initiating that timer. The callback and the delay get passed to the API, and in the background, the browser starts some sort of timer.
4. Then we have `queueMicrotask()`. The call is added to the call stack, and this cues that callback directly to the microtask queue.
5. Then we have the synchronous `console.log(5)`. This gets pushed to the call stack and logs `5`.

In the meantime, let's say the 10 milliseconds are up, so the callback from `setTimeout` is pushed to the task queue because this was a callback-based API.

Our initial script execution is done and the call stack is empty, so the event loop checks the microtask queue. First in line is the promise handler callback, and this eventually calls `console.log(1)`. So, `1` is logged to the console.

Next in the microtask queue, we have the first `queueMicrotask` callback. Within this callback, we call `console.log(3)`, so `3` is logged to the console. Then we call another `queueMicrotask()`, and this cues *another* microtask callback to the microtask queue.

However, remember that the event loop has to ensure that the microtask queue is *entirely empty* before moving on to the task queue. Therefore, that brand-new callback is immediately moved onto the call stack next, and it logs `4`.

Now, finally, the call stack is empty and the microtask queue is completely empty. The first available task from the task queue is moved onto the call stack, which is our `setTimeout` callback, and this eventually logs `2`.

So now we have our final output: `5`, `1`, `3`, `4`, `2`.

### Recap

Let's just recap what we've covered so far:

* **JavaScript is single-threaded:** It can only handle one task at a time.
* **Web APIs:** We can use web APIs to interact with the features leveraged by the browser, and some of these APIs allow us to initiate async tasks in the background. The function call that initiates an async task like that is still added to the call stack, but this is just to hand it off to the browser. The actual async task is handled in the background, so it does not block the call stack.
* **The Task Queue:** The task queue is used by callback-based web APIs to enue the callback once the asynchronous task has completed.
* **The Microtask Queue:** This queue is only used by promise handlers, async function bodies after an `await`, `queueMicrotask()` callbacks, and `MutationObserver` callbacks. This queue has absolute priority over the task queue. The event loop ensures that this queue is entirely empty before moving on to the task queue, and after handling each individual task from the task queue, the event loop again checks the microtask queue to ensure nothing has been added in the meantime.

---

You often come across asynchronous JavaScript, and if you aren't entirely sure why things execute a certain way, it might just be very discouraging. But I hope that my explanation for the task queue, the microtask queue, and the event loop kind of helped you understand why certain parts of our code execute at a certain time.

Of course, as always, if you have any specific questions, feel free to reach out! But I also highly recommend that you kind of just play around with it yourself. Try using `setTimeout`, try using `queueMicrotask`, just to get a better sense of like, "Oh yeah, okay, I understand why this runs at this time and why this doesn't execute over there." Good luck, and have fun coding!

---

## Execution Contexts, Environmental Records, Hoisting, Scope Chain, Closures

Whenever we load a script or invoke a function, a new execution context is created and pushed onto the call stack—which is actually just an execution context stack. But what exactly is an execution context?

### Execution Context Overview

Execution contexts essentially define the environment in which our code is executed, and it contains many internal components that the engine uses to keep track of the execution flow of that piece of code.

Execution contexts use environment records to keep track of and maintain the identifier bindings that have been created for variable declarations, function declarations, and all the values within that context. To see how it works, let's use this script as an example and see what happens behind the scenes whenever we run it.

First, as the script is loaded, the global execution context is created. Every execution context goes through two phases:

* **The Creation Phase:** In this phase, memory space is set up for the variable declarations, function declarations, and so on within that context.
* **The Execution Phase:** In this phase, the execution context is on the call stack and the code is actually executed.

But first, we have the creation phase. Let's see what happens there. The global execution context has many components, but for now, I just want to focus on the realm, the lexical environment, and also the variable environment just to make it complete.

### Realm

The realm points to a realm record, and a realm is essentially an isolated environment in which our code runs. For example, in browsers, a new realm is created whenever we open a new tab, refresh a page, or spin up service workers, web workers, and iframes. It's essentially just the isolated environment, and a realm consists of several components, including the intrinsics, the global object, and the global environment record.

### Intrinsics

The intrinsics provide all the standard built-in objects and functions that are foundational for executing JavaScript, like `Array`, `Function`, `SyntaxError`, and so on.

### Global Object

Then we have the global object, which contains several types of properties:

* **Specification-defined properties:** These essentially just expose the intrinsics. `Array`, `Function`, and all the native JavaScript stuff live here on the global object.
* **Host-defined properties:** In a browser environment, these are things like `fetch`, `setTimeout`, and the `document`. That's also all made available through the global object.
* **User-defined properties:** As developers, we can either explicitly add properties to the global object, or we do it implicitly whenever we declare a function or a variable with the `var` keyword in the global scope. These are also added to the global object and are now available, ready to use, throughout the entire script.

### Global Execution Context

Lastly, we have the global environment record. Again, environment records manage the identifier bindings within that context. In the case of the global environment record, these values are accessible throughout our entire script.

The global environment record contains an object record. The object record is essentially just a direct reference to the global object, which is used by variables with the `var` keyword and function declarations on the global scope.

It also contains a declarative record, and this stores all identifier bindings that aren't variables with a `var` keyword or function declarations—essentially everything except for those two.

Environment records also contain the value of the `this` keyword—the notorious `this` keyword—which, in the case of the global environment record, is the `globalThis` value. In most cases, this just points to the global object.

Finally, it also has an `outerEnv` (or outer environment) property. In the case of the global environment record, this is `null`. But later, we will see why this is a very important property when we talk about scope, the scope chain, and so on.

Okay, so finally we're done with the realm! We were only at the very first component. Next, we have the lexical environment, and the lexical environment just points to the environment record that contains the bindings for everything except for variables with the `var` keyword—so, in this case, that is the global environment record. Then we have the variable environment, and this points to the environment record that stores the bindings for the variables declared with the `var` keyword, which in this case is also the global environment record.

Now, this all looks a bit visually overwhelming, so for the rest of this video, I'll just be merging these all together into the global environment record.

### Script Walk-through

Let's take a look at our script. When parsing this code in the creation phase, it first encounters the variable `firstName`. This is declared with the `const` keyword, so it uses the execution context's lexical environment, which points to the global environment record. This, in turn, uses the declarative record to handle the identifier bindings created with the `const` keyword.

Something to know about variables created with the `const` and `let` keywords (and also classes) is that they are uninitialized. This means that memory space is set up and they are hoisted, but they don't have a value yet. They are uninitialized. They are only initialized during the execution phase of the execution context. So, memory is allocated for them, but they have no value yet.

Then on line two, pretty similarly, we have the `lastName` variable. This time we use the `let` keyword, so it again uses the lexical environment, which points to the global environment record, which again uses the declarative record to store this binding. Similar to `const`, it is uninitialized until the execution phase.

Then we have the function `greet()`. Function declarations are managed by the object record. In contrast to the two previous variables, functions are fully initialized during the creation phase. A new function object is created for `greet`. Function objects contain many properties, two of which are the `[[Environment]]` property (which points to the environment record in which the function was declared—in this case, the global environment record) and the `[[Call]]` method, which gets called whenever we invoke the function.

All right, there are no other variables or function declarations here, so we move on to the next phase: the execution phase.

Now, the global execution context is added to the call stack and is executed. On the first line, we have the `firstName` variable, so now this variable gets initialized with the value of the string `"Lydia"`. Then on the second line, we have the `lastName` variable, so similar to the first one, it now gets initialized with the string `"Hallie"`. Then we have the `greet` function, but this is already initialized in memory, so nothing needs to be done here.

On line nine, we actually invoke this function. The `call` method on the function object is triggered, and this in turn creates a new function execution context. As you may have guessed, this execution context also goes through two phases: the creation phase and the execution phase.

In this case, the lexical environment contains a brand-new function environment record. This manages the identifier bindings for the parameters, variables, and function declarations within this function. It also has an `outerEnv` property—again, the outer environment—which points to the environment of the function object, which in this case is the global environment record.

Unlike the global execution context, we now have to deal with function parameters—in this case, named `greetName`. These are immediately added to the function environment record, and they are immediately initialized with the value that we pass—so, the string `"Lydia"`.

Next, we declare `fullName` with a `const` keyword. This is also added to the function environment record, but it remains uninitialized until we get to the execution phase.

Now that we've allocated memory for the parameters and the variables, it's time for the execution phase. The function execution context is added onto the call stack. First, we have the `fullName` variable, and this uses both the `greetName` parameter value but also the `lastName` variable.

The function environment record itself doesn't have a binding for `lastName`. So instead, it uses the `outerEnv` property on the environment record to search through the chain of environments—the scope chain—to see if the outer environment does have the binding for this. In this case, that is the global environment record. And yes, this one does have `lastName`, which is `"Hallie"`. So now, `fullName` is equal to the string `"Lydia Hallie"`. Then the function returns `"Hello Lydia Hallie"`.

As it returns, the function execution context is removed from the call stack, and the topmost execution context becomes the currently running execution context again, which is the global one. Now, there's nothing else to do in our script, so the global execution context is also removed from the call stack, which marks the end of our script.

### Hoisting

During this explanation, we actually covered three important topics, namely hoisting, the scope chain, and closures.

Hoisting happens during the creation phase of an execution context. Variables declared with the `const` and `let` keywords, classes, and imports are hoisted—meaning memory is allocated for them—but they remain uninitialized. They are only initialized during the execution phase when their actual declaration is reached in the code. When we try to access these values before they're declared, this will result in the good old `ReferenceError`. The period from the start of the block until they are officially declared is called the Temporal Dead Zone (TDZ). In this zone, trying to access any of these values will result in a reference error.

Then we have variables with the `var` keyword. During the creation phase of the execution context, these are also hoisted and initialized, but with the value of `undefined`. These variables get redefined with their actual values during the execution phase whenever their declaration is reached within the code.

Lastly, we have functions, including async functions, generator functions, and so on. These are already fully initialized during the creation phase with their actual function object. This means that we can invoke a function before its declaration and it will be totally fine, because the function object is already in memory.

### Scope Chain

The scope chain refers to the mechanism made available through the `outerEnv` property on environment records. Whenever we try to access a property that is not available in the current context's environment record, the engine will traverse the chain of environments—the scope chain—until it finds the binding.

### Closures

Closures in JavaScript are formed whenever an inner function keeps a reference to its outer function's environment record. This is made possible through the function object's internal `[[Environment]]` property.

For example, if we refactor this code a bit so it returns the inner function object instead of the returned value from the inner execution, when we invoke `getFullName()`, a new function execution context is created that has a brand-new function environment record. This function environment record's `outerEnv` property points to the environment property on the function object, which in this case is the outer function's environment record.

Within the inner function, we still have access to the `lastName` variable because it'll traverse the scope chain via `outerEnv` pointing to the outer function's environment record, which contains the binding for `lastName`.

---

In another video, I'll cover scope, hoisting, closures, and so on in a lot more detail, but for now, I just wanted to give a high-level overview of execution contexts, environment records, and how it all pieces together under the hood.

I hope you enjoyed this video! If you want to support my channel, I do have a Patreon link below so I can hopefully make more free content like this on YouTube. Thank you so much, and have fun coding!

---

## Deep Dive Into Closures

As JavaScript developers, we often have to deal with closures, but have you ever wondered what they actually are behind the scenes? Well, on this video, I'll try to explain just that. But before you watch this one, I highly recommend that you also watch my previous video on execution contexts and environment records, because I'll just be assuming some basic knowledge in this video.

## Execution Contexts and Environment Records Recap

The most important things I wanted you to remember from that video is that a new function execution context gets created whenever we invoke a function, and also a new function environment record. I will not go into that much detail in this video, but long story short: environment records are used to manage the identifier bindings within a certain context—so the variables, parameters, function declarations, and so on.

During the creation phase of the execution context, memory space is allocated for all these values. During the execution phase, the execution context is then pushed onto the call stack and the code is executed. Now, after returning from a function, the execution context is removed from the call stack and is eventually garbage collected.

Normally—so not talking about closures here—it is only the function execution context that holds a reference to the function environment record. So, when the function execution context has been garbage collected, there are no other references to this environment record, which is a sign for the garbage collector to then also collect *that* as garbage; it's also destroyed. This means that we lose access to these variables, functions, and everything within that environment record. But that makes sense, because in this case, if `outer` has finished executing, we no longer have to use this `count` variable anywhere outside of `outer`. It would just be a waste of memory to keep this around.

## Function Objects

However, it is possible to retain a reference to this function environment record, in which case it does not get garbage collected and we still get to use the variables within `outer`. The first step to make this happen is to have a nested function, for example, `inner`. In that case, a new inner function object gets created.

Function objects contain an internal `[[Environment]]` property, and this holds a reference to the environment record in which they are defined, which in this case is the `outer` function environment record. So, the inner function object's `[[Environment]]` property is a reference to the `outer` function environment record.

Now, we have a reference between the inner function object and the `outer` function environment record, but just having this reference isn't enough. Whenever `outer` finishes executing, if there are no other references to the inner function object, it also just gets garbage collected because we cannot reference it from anywhere within our code. This then again leaves that environment record without any references, so it also gets garbage collected. We show no mercy!

## What are Closures?

What we need to do is to retain a reference to the inner function object from *outside* of the `outer` function. We need something where we have a variable on, in this case, the global context that references this function object.

Luckily, this is pretty easy to do. We can achieve this by returning this function object from the `outer` function and then assigning this value to a variable outside of the `outer` function. Let's return the `inner` function declaration from `outer`—so we're returning the `inner` declaration, we're not invoking it—and then we're assigning this value to the `innerFunk` variable on the global context.

Now, whenever `innerFunk` gets initialized, `outer` gets invoked. Whenever `outer` finishes executing, the global `innerFunk` variable still holds a reference to the inner function object, and this inner function object, in turn, still references the `outer` environment record through its `[[Environment]]` property. This means that they will not get garbage collected, and even the `outer` environment record gets retained. It does not get destroyed, even though the `outer` execution context has been destroyed.

This combination of a function object with a retained environment record is called a closure. The special thing about closures is that the environment record is from a function that has already finished executing and whose execution context has already been destroyed.

Now let's see why this is actually useful. Whenever we invoke `innerFunk`—which we can do because it's just invoking the inner function object—a new function execution context is created for `inner`, as well as a new function environment record. Environment records have an internal property called `outerEnv` (or outer environment), and this holds the value of the `[[Environment]]` property of the function object for which the environment record is created.

In this case, the inner function object's `[[Environment]]` property holds a reference to the `outer` environment record. So, the `outerEnv` property on the `inner` environment record also holds a reference to the `outer` environment record. The `outerEnv` property essentially creates a linked list or chain—the scope chain—of environment records.

Whenever we try to access an identifier binding within a certain context, the engine first tries to find it within the current environment record. But when it cannot find it in the current one, it checks the environment record that is linked through the `outerEnv` property—it's going down the scope chain. In this case, within `inner`, we have an incremented `count` variable, so we're referencing `count`. There is no binding for `count` within the `inner` environment record, so it uses the environment record that `outerEnv` references, which in this case is the retained `outer` environment record. This *does* have a binding for `count`. Because of that closure, we still get to use the `count` variable even though `outer` has already finished executing.

## Closures Recap

To summarize what we just saw: a closure is a combination of a function object and a retained environment record through its `[[Environment]]` property. Whenever we invoke this closure, this retained outer environment becomes part of the scope chain, so we still get to access all the variables from that function that has already finished executing. Closures happen whenever we have a nested function and we keep a reference to that inner nested function somewhere outside of that outer function.

## Quiz

I'm editing the video now, it's like 2 a.m., but I figured I'm going to just add a little quiz to see how well I've explained closures! Pause this video and see if you know what gets logged whenever we execute this code. I'm going to give you one second, but just pause the video and you'll have infinite time. The right answer is `1`, `1`, `2`. Let's see why.

What I wanted you to see here is that we're working with two closures. I'll just start at the point where the global execution context has already been pushed onto the call stack, and we have the two uninitialized variables for `counter1` and `counter2`, and also a function object for the `createCounter` function.

Now, `counter1` gets initialized by invoking `createCounter`. This creates a new function execution context alongside a brand-new function environment record. Skipping straight to the execution phase, `count` is now initialized with the number `0`, and then we eventually return the `increment` function from this scope. Now, `counter1` holds a reference to this function object, giving us our first closure.

Now, the exact same thing happens for `counter2`. A new function execution context is created with a brand-new function environment record. Again, skipping to the execution phase, `count` gets initialized with the number `0`, and we return the `increment` function. Now, `counter2` also holds a reference to this function object. It's also a closure, but notice how they both point to a completely different environment record through their `[[Environment]]` property. It's important to remember that the outer environment record that the closure points to gets created *whenever* we invoke this outer function. We can do this multiple times, in which case we create multiple independent closures.

Now, whenever we invoke `counter1` for the first time, a new function execution context is created with a brand-new function environment record whose `outerEnv` property is a reference to the first `createCounter` environment record. `count` is now incremented, and `1` gets logged.

Whenever we invoke `counter2` for the first time, the exact same thing happens, but now `outerEnv` references that second environment record. That one was still at `0`, so `count` now gets incremented, and `1` gets logged.

You kind of get the gist now, but whenever we invoke `counter1` again, a new function execution context is created with a new function environment record whose `outerEnv` property points to that first `createCounter` environment record. This one was already at `1`, so `count` is now incremented, and `2` gets logged.

And that's how we get `1`, `1`, `2`.

## Use Cases

There are many use cases for closures, but they are excellent to retain state or context between function calls. This can really help to optimize memory but also reduce the amount of expensive function calls.

For example, here's a pretty common example with memoization: inside the `memoize` function, we've got a `cache` variable that's just an empty object for now, but eventually, we're going to store some results. We then return a function from the `memoize` function—forming a closure. This means that we're just returning a function object that still holds a reference to the `memoize` environment record through its `[[Environment]]` property. We then assign this returned function to a variable on the global context. Very similar to what we saw before, we now have a closure.

When invoking this returned function, a new execution context and a new environment record are created, and this environment record then uses the `memoize` environment record as its `outerEnv`. Through this, we still have access to `cache`. Within the function, we check if the result has already been cached or not, in which case we just return the cached result. Otherwise, we invoke this expensive function. In this case, we used a closure to maintain a centralized cache between function calls.

However, it's also very possible to accidentally create a closure over large amounts of data, stale data, a large scope, and so on. For example, here we have a function and we have a `userData` variable where we fetch all the users. If we're a little bit successful, this could be tens of thousands or even more users—just a really large object.

From this function, we return an object with a `retrieve` and an `update` function. They're arrow functions, but that doesn't matter; they're still just function objects whose `[[Environment]]` property is a reference to the `createUserManager` environment record. This environment record holds this large amount of data. That's not great, because we don't want to retain all that in memory, especially because we're not actually using any of this data in the returned functions! But because these function objects still hold a reference to the `createUserManager` environment record, it stays trapped in memory. That's not great, and we might want to refactor that a little bit.

## Outro

This is, of course, one very simple example, but what I want to show here is that it's very important to understand how functions interact with the surrounding environment records. It can really help the performance of your app to sometimes go back and check like, "Hey, do I have an accidental closure with large amounts of data, with a large scope, and so on?" If so, you might want to refactor that.

I hope this video was at least a little bit useful and that you see that a closure is really just a function object with a reference to a retained environment property, which then becomes part of the scope chain whenever we invoke this closure.

As always, if you still have any questions, feel free to reach out to me about it. Thank you so much for watching! Please don't create a closure over large amounts of data, and have fun coding!

---
