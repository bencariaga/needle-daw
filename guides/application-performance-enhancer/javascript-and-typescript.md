# JavaScript & TypeScript

## Summary

This guide covers TypeScript compiler performance, V8 engine optimizations, object pooling vs spreading overhead, multi-threading with Node worker threads, shared memory, and benchmarking.

---

## Avoid This TypeScript Performance Killer

If your TypeScript suddenly is building really slow, then watch this video.

Let's take a look at this example. Here is a common helper type called `DeepPartial` in `recursion.ts`.

```typescript
// This recursive type is slow
type DeepPartial<T> = {
    [K in keyof T]: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
```

It makes every property in an object optional. And then if the property is an object itself, it goes deeper and deeper and deeper recursively. For deeply nested types, TypeScript can spend seconds trying to resolve all levels, and that's where performance suffers. And here's a smarter way.

```typescript
// This recursive type is now faster
type DeepPartial<T, D extends number = 5> =
    D extends 0 ? T : {
        [K in keyof T]: T[K] extends object ? DeepPartial<T[K], [-1, 0, 1, 2, 3, 4][D]> : T[K];
    };
```

You can limit how deep the recursion can go. This version adds a second generic `D`, which starts at five and then decreases every time when we recurse. And when it hits zero, it will stop going deeper.

Now, the issue with that fixed array trick `[-1, 0, 1, 2, 3, 4][D]` is that it's hardcoded. If you want a depth of 10 or 20 to handle crazy nested API responses, it completely breaks down. It's like hardcoding a loop limit in a PHP script—we just don't do that.

To make this truly dynamic without hardcoding an array of numbers, we can use TypeScript's tuple length trick to handle the subtraction. We build a tuple dynamically and count its length to decrement the depth counter.

Here is the clean, complete, and completely dynamic version of your `DeepPartial` type.

```typescript
type Decrement<N extends number, T extends any[] = []> = 
    T['length'] extends N ? T extends [infer Head, ...infer Tail] ? Tail['length'] : never : Decrement<N, [...T, any]>;

type DeepPartial<T, D extends number = 5> = 
    D extends 0 ? T : {
        [K in keyof T]?: T[K] extends object ? DeepPartial<T[K], Decrement<D>> : T[K];
    };
```

### What Changed Here?

- **The `Decrement` Helper:** This utility type acts as a dynamic math engine. If you pass in `5`, it constructs a tuple of length 5, peels one element off using variadic tuple types (`...infer Tail`), and returns the new length, which is `4`. No hardcoded arrays needed.
- **The Optional Operator (`?`):** In the original snippet from the video, the `?` was actually missing in the mapping `[K in keyof T]`. Since the whole point of a partial type is to make properties optional, I added that right in so it actually behaves like `Partial`.
- **Infinite Depth Support:** Now, if you have a massive object and need to pass `DeepPartial<MyType, 15>`, TypeScript will handle it dynamically up to its maximum instantiation depth.

And if you find it helpful, then follow me for more TypeScript tips.

---

## Nameless HTML Tags in React.js (React Fragments)

Just like any well-maintained library, React has evolved over time, and one great feature that it got is the support for fragments. So in this lesson, we will look at what is the motivation for this feature and how it works in React. So let's go.

### Without React Fragments

Here is the JSX code:

```jsx
export default function App() {
    return (
        <>
            <div>
                Hello Fam!
            </div>
            <div>
                How are you today?
            </div>
        </>
    );
}
```

Because what our component wants to render is a return value within JavaScript, conventionally it must be a single value. For example, it can be a single `div` containing some simple text. However, if you want two `div`s side by side for this particular component, we cannot do that because then we would be returning two values. You could return an array, but two values by themselves are not something that makes sense and therefore are a compile error.

Now, a simple solution can be to wrap it in another container, and that's what people used to do before fragments. So we could contain these two `div`s within another `div`, and now we are back to returning a single element. Now, of course, if we were to inspect the running application right now, you can see that the two `div`s "hello fam" and "how are you today" are being wrapped by this new container `div`. This wrapping in other containers is not ideal because this can break existing CSS selectors, and that is why fragments were introduced.

### With React Fragments

This JSX code can be refactored in 3 ways:

#### 1. Using React.Fragment

```jsx
import React from 'react';

export default function App() {
    return (
        <React.Fragment>
            <div>
                Hello Fam!
            </div>
            <div>
                How are you today?
            </div>
        </React.Fragment>
    );
}
```

#### 2. Using Fragment

```jsx
import { Fragment } from 'react';

export default function App() {
    return (
        <Fragment>
            <div>
                Hello Fam!
            </div>
            <div>
                How are you today?
            </div>
        </Fragment>
    );
}
```

#### 3. Using Nameless HTML Tags (Recommended)

```jsx
export default function App() {
    return (
        <>
            <div>
                Hello Fam!
            </div>
            <div>
                How are you today?
            </div>
        </>
    );
}
```

The fragment is a special component provided by React which we can bring in from the `react` module. Then, instead of wrapping the two `div`s with another `div`, we can wrap them in this `Fragment` component. Now within the DevTools, you can see that that annoying container `div` goes away, and our component is rendering two simple `div`s as we wanted to do initially.

Now, this is actually such a useful and powerful feature that there is a special syntax in JSX for this purpose. We can actually get rid of the `Fragment` component that we just imported and create JSX tags without any element names (`<>` and `</>`). This is an implicit import to the `Fragment` component that we saw previously. So this is exactly the same at runtime as the code before, but this is just the more conventional, neat shorthand syntax for creating fragments.

---

## Memory Leaks in JavaScript

A memory leak is a programming language term used when a program holds on to memory that it doesn't intend to use anymore. Just like a water leak wastes water, a memory leak wastes memory. A memory leak can slow down a program as it continues to request more and more system resources, and over time it can lead to an out of memory error, causing the program to crash. To demonstrate a memory leak, consider a simple `function` that allocates a lot of memory.

```javascript
function allocate() {
    const result = [];
    for (let i = 0; i < 2500; i++) result.push({heavy: new Array(100_000).fill('💥')});
    return result;
}
```

It creates an `array` of 2500 items, where each item is a heavy item, which itself is an `array` of a hundred thousand items filled with the bank Emoji. Allocating memory by itself is not going to be a memory leak, but holding on to a value after you are done with it is a memory leak. For example, if all that we cared about was to read the `length` of the result, after we are done with that reading, we should get rid of the result as we no longer need that value anymore. If we don't do that and just keep creating more variables for more local locations and not getting rid of those variables, then we will eventually run out of memory. Let's demonstrate that by executing this code.

```javascript
function allocate() {
    const result = [];
    for (let i = 0; i < 2500; i++) result.push({heavy: new Array(100_000).fill('💥')});
    return result;
}

let result = allocate();
console.log(result.length);

let another1 = allocate();
console.log(another1.length);

let another2 = allocate();
console.log(another2.length);

let another3 = allocate();
console.log(another3.length);

let another4 = allocate();
console.log(another4.length);
```

You can see that we can allocate memory and we can read the `length` of the results.

```bash
[Running] "index.js"
2500
2500
2500

<--- Last few GCs --->
[92155:0x140008000]      9370 ms: Mark-sweep (reduce) 3133.3 (3211.1) -> 3133.3 (3210.1) MB, 447.1 / 0.0 ms  (average mu = 0.009, current mu = 0.005) last resort; GC in old space requested
[92155:0x140008000]      9817 ms: Mark-sweep (reduce) 3133.3 (3210.1) -> 3133.3 (3210.1) MB, 447.2 / 0.0 ms  (average mu = 0.005, current mu = 0.000) last resort; GC in old space requested

<--- JS stacktrace --->
FATAL ERROR: Ineffective mark-compacts near heap limit Allocation failed - JavaScript heap out of memory
FATAL ERROR: CALL_AND_RETRY_LAST Allocation failed - JavaScript heap out of memory

----- Native stack trace -----
 1: 0xe15218 node::OOMErrorHandler(char const*, v8::OOMDetails const&) [node]
 2: 0x11ab5cc v8::Utils::ReportOOMFailure(v8::internal::Isolate*, char const*, v8::OOMDetails const&) [node]
 3: 0x11ab77c v8::internal::V8::FatalProcessOutOfMemory(v8::internal::Isolate*, char const*, v8::OOMDetails const&) [node]
 4: 0x13d137c  [node]
 5: 0x13d13ac  [node]
 6: 0x13e8d90  [node]
 7: 0x13eb97c  [node]
 8: 0x1bd2844  [node]
16: 0x108070eb8
17: 0x10fe8c918
18: 0x10fe8c918
19: 0x10fe8c918
20: 0x10806cc78
21: 0x1080678d0
22: 0x10805f85c
23: 0x10fe8c918
24: 0x10fe8c918
25: 0x10fe8c918
26: 0x10fe8c918
27: 0x10fe8c918
28: 0x10fe8c918
29: 0x10fe8c918
30: 0x10fe8c918
31: 0x10fe8c918
32: 0x10fe8c918
33: 0x10fe8c918
34: 0x10fe8a7e8
35: 0x10fe8ab4c
36: 0x10fe8a7e8
37: 0x1134fe8f4 v8::internal::Execution::Call(v8::internal::Isolate*, v8::internal::Handle<v8::internal::Object>, v8::internal::Handle<v8::internal::Object>, int, v8::internal::Handle<v8::internal::Object>*) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
38: 0x1134fe160 v8::internal::Execution::Call(v8::internal::Isolate*, v8::internal::Handle<v8::internal::Object>, v8::internal::Handle<v8::internal::Object>, int, v8::internal::Handle<v8::internal::Object>*) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
39: 0x113400ec8 v8::Function::Call(v8::Local<v8::Context>, v8::Local<v8::Value>, int, v8::Local<v8::Value>*) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
40: 0x117622398 node::EmitAsyncDestroy(node::Environment*, node::async_context) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
41: 0x117623384 node::EmitAsyncDestroy(node::Environment*, node::async_context) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
42: 0x117623254 node::EmitAsyncDestroy(node::Environment*, node::async_context) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
43: 0x1175e2cc4 node::LoadEnvironment(node::Environment*, std::__1::function<v8::MaybeLocal<v8::Value>(node::StartExecutionCallbackInfo const&)>) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
44: 0x112092e50 node::FreeArrayBufferAllocator(node::ArrayBufferAllocator*) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
45: 0x111eff2e0 ElectronInitializeICUAndStartNode [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
46: 0x1a9073e50 start [/usr/lib/dyld]
[Done] exited with code=null
```

However, now you can see that the JavaScript runtime is struggling and in fact it will exit with an out of memory error. If we scroll up a bit, you can see the error that we crashed with: it is JavaScript heap out of memory.

### Fixing Simple Leaks

As we saw in our garbage collection tutorial, JavaScript manages memory for us, so fixing a memory leak is a simple mirror of letting go of resources that you no longer intend to use. For example, scoping your variables only to functions where you use them, or even setting a variable to `null` when you are done with its value.

```javascript
function allocate() {
    const result = [];
    for (let i = 0; i < 2500; i++) result.push({heavy: new Array(100_000).fill('💥')});
    return result;
}

let result = allocate();
console.log(result.length);

result = allocate();
console.log(result.length);

result = allocate();
console.log(result.length);

result = allocate();
console.log(result.length);

result = allocate();
console.log(result.length);

result = allocate();
console.log(result.length);

result = allocate();
console.log(result.length);

result = allocate();
console.log(result.length);
```

In this simple example, as soon as we assign `results` to a different value, the previous value is available for garbage collection. So we can allocate as much memory as we want and store that into different `results`, and once we are done reading its `length`, we can reuse that variable for something else. And now if we execute this code, even though it is allocating a lot more memory than it was before, all that memory that we do not use anymore can be garbage collected.

```bash
[Running] "index.js"
2500
2500
2500
2500
2500
2500
2500
2500
[Done] exited with code=0
```

The program runs to completion successfully.

### Closures Cause Memory Leaks

It can be argued that the key reason for the success of JavaScript is its support for closures, but sadly it's also the number one reason for a memory leak in JavaScript. This is because functions can have implicit strong references to variables outside of the scope, which prevents the garbage collection. Here's an example of a simple `function` that takes a value and then wants to keep a strong reference to it because it intends to use it in a local `function`.

```javascript
function closure(value) {
    const getLength = () => value.length;
    return getLength;
}

const fn1 = closure(allocate());
console.log(fn1()); // 2500

const fn2 = closure(allocate());
console.log(fn2()); // 2500

const fn3 = closure(allocate());
console.log(fn3()); // 2500

const fn4 = closure(allocate());
console.log(fn4()); // 2500
```

We `return` the `getLength` `function` from our closure, and as long as this `getLength` `function` is in scope, the original value is also going to stay in scope. So we invoke `closure` with some memory allocated for the value, and as long as the `return` `function` `fn1` is going to be in scope, the original value is going to be in scope. We can see that because we can use `fn1` to read the `length` of the original value. So every single time we invoke the `closure` `function` with a value, the `return` `function` is going to hold on to that value. If we do it a few too many times and execute this code, it will eventually really run out of memory and the program will crash with an out of memory error.

```bash
[Running] "index.js"
2500
2500
2500
...
41: 0x116f23384 node::EmitAsyncDestroy(node::Environment*, node::async_context) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
42: 0x116f23254 node::EmitAsyncDestroy(node::Environment*, node::async_context) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
43: 0x116ee2cc4 node::LoadEnvironment(node::Environment*, std::__1::function<v8::MaybeLocal<v8::Value> (node::StartExecutionCallbackInfo const&)>) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
44: 0x111992e50 node::FreeArrayBufferAllocator(node::ArrayBufferAllocator*) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
45: 0x1117ff2e0 ElectronInitializeICUAndStartNode [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
46: 0x1a9073e50 start [/usr/lib/dyld]
[Done] exited with code=null
```

Now, of course, our particular functions are holding on to very big values, but I wanted to make clear the fact that a `function` can increase the lifetime of a value. So essentially until we get rid of the `function`, that value is going to stay around in memory.

### Fixing Function Memory Leaks

The solution for values being held by closures is the same as any other memory leak: you need to think about which values you don't need anymore. For example, you can discard the `function` or discard the references to the data within the `function`. As an example, instead of keeping a reference to the value, what we could do is we could note down the `length` of the value by itself, and then within the `function` that we are `return`ing, we only reference a `length` and there are no more references to `value`.

```javascript
function closure(value) {
    const length = value.length;
    const getLength = () => length;
    return getLength;
}

const fn1 = closure(allocate());
console.log(fn1()); // 2500

const fn2 = closure(allocate());
console.log(fn2()); // 2500

const fn3 = closure(allocate());
console.log(fn3()); // 2500

const fn4 = closure(allocate());
console.log(fn4()); // 2500
```

Once this particular `function` returns, so now if we run this code again, even though we are holding on to the `function` `getLength`, it is not referencing `value`; it's referencing a simple number.

```bash
[Running] "index.js"
2500
2500
2500
2500
[Done] exited with code=0
```

Therefore the `value` itself can be garbage collected and our program executes without any issues.

### Event Handlers and Memory Leaks

We've seen that functions hold on to memory for external variables they reference due to closures, but it will not make your program crash as long as you don't store too many functions. But we can end up in this illustration by mistake when we are adding event listeners on some interaction but not removing the event listeners that are no longer relevant. Consider the simple example of a Photoshop style application: when the user clicks on the page tool, we want to add an event listener that handles all cursor moves.

```javascript
// onPaintClick
addEventListener(handlers.onMove);

// onPaintClick
addEventListener(handlers.onMove);

// onPaintClick
addEventListener(handlers.onMove);

// onPaintClick
addEventListener(handlers.onMove);
```

If we add an event listener every single time the user clicks on the pinch tool, then we will end up with lots of event listeners, each with their own memory preventing garbage collection.

```bash
[Running] "index.js"
listener added
listener added
listener added
...
44: 0x11904f384 node::EmitAsyncDestroy(node::Environment*, node::async_context) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
45: 0x11904f254 node::EmitAsyncDestroy(node::Environment*, node::async_context) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
46: 0x11900ecc4 node::LoadEnvironment(node::Environment*, std::__1::function<v8::MaybeLocal<v8::Value> (node::StartExecutionCallbackInfo const&)>) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
47: 0x113abee50 node::FreeArrayBufferAllocator(node::ArrayBufferAllocator*) [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
48: 0x11392b2e0 ElectronInitializeICUAndStartNode [/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework]
49: 0x1a9073e50 start [/usr/lib/dyld]
[Done] exited with code=null
```

So the memory consumption of our application will continue to go up and up, and if you have enough event listeners referencing enough values, then our program will eventually run out of memory and crash. The solution to this problem is pretty simple: whenever we are passing around functions for event handlers, we want to make sure that we unsubscribe if it is no longer relevant.

```javascript
// onPaintClick
if (fn) removeEventListener(fn);
fn = addEventListener(handlers.onMove);

// onPaintClick
if (fn) removeEventListener(fn);
fn = addEventListener(handlers.onMove);

// onPaintClick
if (fn) removeEventListener(fn);
fn = addEventListener(handlers.onMove);

// onPaintClick
if (fn) removeEventListener(fn);
fn = addEventListener(handlers.onMove);
```

This particular event listener gives us back a `function` which we can use to unsubscribe. So every single time we make a new subscription, we make sure if you already have a subscription present, we remove that using `removeEventListener`. This will ensure that `addEventListener` is not referencing functions that it no longer needs and they can be garbage collected.

```bash
[Running] "index.js"
listener added
listener removed
listener added
listener removed
listener added
listener removed
listener added
[Done] exited with code=0
```

And now if you run this code again, every single time a new subscription is added, the previous subscription is removed, which means that the previous `function` can be garbage collected and we don't have a memory leak in our code anymore.

### Final Thoughts

Here is a simple takeaway from this tutorial: don't hold on to references to data or functions which you no longer need. This allows the garbage collector to jump in from time to time to clear up any unused resources, and this will keep your JavaScript programs snipy and efficient and your users happy. As always, thank you for joining me and I will see you in the next one.

---

## How To Make JavaScript Perform Blazingly Fast?

We've all probably seen code that looks something like this, in which an `object` is created if `Ops` is not provided, and then we create this `config` option as a series of merges between a brand new empty `object`, the `default` values, and the `options` passed in. There's also other variations of this exact same thing; you can think of `prop` spreading and `React` and all that. There's always some form of `object` creation or spreading or copying that goes on in JavaScript. It's very frequent. I don't know what it is, but I emotionally can't handle seeing `objects` ever being created, even in like the medium path—not even the hot path—and let's do an entire video why that hurts me. Okay, why that hurts me deep down. And yes, you'll notice that there's some crap all over my hoodie. I was making some dough with my kids for their volcano project, okay, so this is called being a dad. Okay, this is a dad bod dad life. Just between me and you, I even get a little bit like whenever I use a `Array.map` or `filter`, because I know I'm creating a `closure`, I know I'm creating a new `array`, okay, and it does hurt me a little bit. I know it's silly, but it does; for me, it hurts.

All right, so let's actually look at this code for a quick second. So what is going on here? Well, what's actually happening is we're creating an empty `object`, then we're going to merge all the keys of our `default` values into this `object`. Now this is done obviously in C++ so it's pretty fast, but nonetheless key references and value references have to be stored now in this new `object` container, and after that all the `options` from the past and option then have to be stored in there as well and overwritten. Now this `object` has to live, but how long does it have to live? Well, V8 has this algorithm called `Mark` and `sweep`; if you want to know more about `Mark` and `sweep` and how it exactly works, you can check the description down below. And as you scroll down to that link, why aren't you hitting the like button on the way down? It's so convenient, it's there, it's like literally it's right there, so just press it, okay. Back to code—obviously we also create a `closure` here in which closes over the convict value and any other values that are above this `function` that you refer to inside of this `closure`. So that means we probably have some sort of `function` or `Arrow function` `object` that gets created; we get some sort of `closure` that's wrapping the values that is the container of the things that are created. We also get this many `objects` being created right here; all of these have to be held onto V8 and their life cycles have to be determined when they can be cleaned up. It's a lot of stuff. Now you hopefully see why `objects` and copying emotionally hurts me. But seriously, man, it's functional, you and you're functional—okay, that's what I have to say. That's not too much, is that the part that I just finally crossed the line? "I will unsubscribe from this Channel right now." Okay, do it then, re-hit that button, and you can too. Who's not even subscribed? Go ahead, press it right now.

Let's make an experiment in which we test the performance of garbage collection and creation. It's pretty darn simple. First off, this `function` just creates new `objects` either with five properties or ten properties, depending on what value I pass in up here. The fourth argument we'll tackling the fifth, given the fourth intercede argument into this program. After that, I have this little copying `function` that goes on right here that actually just passes the `props` from one of these `objects` to another `object`. So instead of just explicitly copying, I'm moving over properties one at a time. Obviously this looks way less efficient than three dots `spread`—it ship it. Lastly, I created this very simple `Object` `Store` in which if you try to `get` and there's some items left, we'll grab and use an item out of the pool, and when you're done using it, `call` this `function` and it will `return` those items one at a time back into the pool, increasing of course the length right there.

Based on Prop count, we either create an `object` `store` with the factory `function` of `object` prop 10 and we have a copying `function` `copy` 10 or `copy` five, okay, so you kind of see what's happening here. And lastly, the kind of the Crux of this experiment—even though I think lastly I set it up there but anyways—this is kind of like the Crux of the experiment: either we `spread` the prop or we cache this `object` and we keep track of its life cycle and we move the `props` over one at a time and `copy` them into new places. After that we just do something pretty dang simple: every 100 milliseconds I'm gonna go and I'm going to release all the `objects` I have created up to this point and either release them back into the `object` pool or just simply erase references to them and let garbage collection handle them later. And then right here I create about a hundred `objects` at a time and I increment my total count by 100 `objects`, and if 100 milliseconds gone by we do the thing you've already heard about that, and then we just run—we run until `collect` has been called a certain amount of times and then it will stop. Hopefully that all makes sense. I know that was quick, but there's a point to this experiment, right? Either A, I create a new `object` and then `spread` it into new `objects` over and over again, or B, I create a new `object` whenever I don't have any more inside my `object` `store` and then `spread` `props` into it one at a time via a `function` I `call` `copy` five or ten. All right, let's get to the results. Let's get to the results. I know you want to see them, so what I'm going to run here of course is going to be style zero, that means just use prop spreading. Uh, we're gonna do 200 runs through that 100 millisecond and we're going to use 10 prop `objects`. All right, so let's look at the results right here. We ran for effectively 20 seconds, we created this many `objects` and we had about 4,600 `objects` per millisecond created—that's pretty damn fast, or could be fast. All right, let's do it again except for this time let's use style one. Again we ran for an extra couple milliseconds right there, we literally created almost 10 times the amount of `objects`, or in other words reused those `objects`, which ended up meaning that we were doing about 24.6 thousand `objects` per millisecond. Yes, I do know that was a micro Benchmark ran on my computer and right now I'm listening to weed music in my headset while we were running those, but when it comes to these type of benchmarks if they were close at all I would have been a lot more worried and I would have probably re-ran them or did something, but it really shows that it doesn't matter that much. But we're talking six, seven, eight X faster, so directionally it is significantly faster to not let V8 use the garbage collection mechanism if you do not have to. So I'm actually going to rerun this again but this time with the inspector attached and we're going to do 2000 so runs for a long time—approximately 200 seconds. All right, so let's just start recording. Obviously we're on the profiler tab so we can kind of see what's happening within our program. All right, when we stop it, what you're going to see is all these little gray lines here and each one of those gray lines represent garbage collection. While garbage collection is running, your program cannot do anything. Yes, there are some scavenged and some various things that V8 can do off thread, but this part is just like "sorry, you're done, you're stopped, you can't do anything." And when you highlight over it you'll notice something that the self time of this one `function` is 19 milliseconds, but the aggregated total time of all these `functions` is almost seven seconds, and we let this thing run for like what, nine and a half seconds? That means we're only running about 22% of the time; the rest of time is garbage collection. All right, let's rerun it but this time with our little `object` pooling strategy. Jump back over here, re-record this sweetness. Yes, I'm using a mouse, don't tell my mother, okay, I don't think she would like that. Boom. What do you see here? You don't see very much garbage time. Who knows what happened right here, obviously something went wrong there, but nonetheless like very little anything is going on within the program. And look at this: a huge amount of time is spent within this right here—we spent a lot of time 500 milliseconds recollecting these `objects`, but that is certainly better than the seven seconds spent garbage collecting in the other program.

All right, so before you just run out there and start implementing these things, okay, I want you to hold on. Okay, I want you to hold on. I want you to listen to me for a second. Okay, listen to me. Do you see how crispy that Camel looks right here? Why do I look so blurry? Nobody even knows. I suck at AV, okay, I suck at it. So first thing you need to know is that obviously it is a lot faster, but you've got to put it in terms of something that makes more sense, right? If your program is doing a lot of stuff, is garbage collection really affecting it? So profiling it would be a very first good step. How much time proportionally are you spending in garbage collection? Is a 10% win worth some complication? It very well could be if you have hundreds of servers running in production; a 10% win is real money. But personally I would not probably do anything like this if it's not on the server or in a library, because the library you tend to know the life cycle of your `objects`; you're kind of guaranteeing that no one on the outside has access to them, you know what you're doing. Also on the server you could imagine something like `fastify`—it has these request response bodies that it's constantly dishing out; a simple caching of those `objects` could be a really good performance win for `fastify`. Somebody tweet Mateo right now, don't say it's from me—you can take credit, okay, you can take credit and give them this great idea. But again, I do want to say that this strategy is very complicated and should not be your first reach for Server performance. It should be one of your later reaches. Profile your server, find out what's slow, fix the slow; if that's not working, start looking at memory. So I actually have used this strategy more than once at Netflix. I recently improved the performance of a tool by about 50% by ditching `Promise`s which create tons of memory and instead having a series of defined `function`s as like a kind of like this step that you'd walk through, and it's because with `Promise`s I was spending about 20% of the time in garbage collection, and so by just removing that the program flew so dang fast. And of course `Promise`s there's also other problems with it and performance, but you get the idea.

I hope that you enjoyed this. I know this was a fairly technical one. Tell me what you think about it, because I often don't show that much code—do you like it? Did you hit the Subscribe button? Have you pressed the like button? Are you sending me those algorithmic signs yes or no? And have you joined the Discord? If you haven't joined the Discord, you're weak. Probably even see you on Twitch; you probably are off there flapping your gums telling me all about why Go is the greatest language. I mean it's a pretty good language, it's pretty good, I'd give it two thumbs up. The name is ThePrimeagen.

---

## How To Make TypeScript Perform Blazingly Fast?

"Blazing Fast JavaScript": the promise of every JavaScript library or framework. But you're probably asking yourself, how do you make fast that which is slow? Astute question and observation. So you can't really—I mean, technically JavaScript's slower than a lot of other languages, but you can definitely make it fast in comparison to itself. Blazingly fast!

But how do you make it faster? Well, it's actually a little bit surprising, some of the techniques you can use to make your JavaScript applications faster. So I'm going to walk you through how to actually do it—how to actually make JavaScript basically fast.

So, what did we build? And by "we," I mean me building the actual application, and of course, degenerates on Twitch explaining to me what I've done wrong and what I should be doing.

"Wow, so Zig has zero macros and zero metaprogramming, yet it's still powerful enough to express any complex program in a simple and concise manner."

What are you, a walking pamphlet? Get the hell out of here!

So, what I did build was actually a pretty simple game server that runs at 60 ticks per second, and we measured how successful we were at maintaining 60 ticks per second. The game starts off with two players. Each are given a fire rate. It's obvious that one of the fire rates is slower; therefore, one of the players is going to lose every single time. After receiving a ready up command and a play game command, the players will start firing at each other every 200 milliseconds, which means that the slower firing rate will be disadvantaged and eventually will lose the game.

The game looks like this: we start with the ready state. Once both players are ready and started firing, we enter into a loop. We check for any fire commands and create any new bullets if needed. We check for collisions and move the bullets according to how much time has passed since the last loop. Then we check for an end state to the actual game. So, this should give us a pretty robust place to be able to test out some performance improvements.

So let's get started. Let's try to make this application a bit more blazingly fast. No, Karen, "blazingly fast" is not a euphemism. I mean, I guess it kind of—I mean, I guess it kind of is. Yeah, okay, reasonable. I will stop saying that. You win, Karen. I'll update my vocabulary.

Blazingly fast. The must-do first step to improving any performance is to get a baseline measurement. What are you trying to improve? If you recall from earlier, this was our game loop. Now, every single time it runs, we may get some good loops, but sometimes we get some bad loops, meaning something happened that caused it to run a little longer than expected. And of course, we can take all these times and we can actually bucket them together. Therefore, there are seven good loops, there are two, you know, kind of exceeding ones, and then one that gets even further exceeded.

Now, with the actual data that I was capturing, I had many more buckets to fill in. And of course, we would have somewhere between 200 concurrent games to 800 concurrent games being played at once on a linode.com/prime single CPU instance so that way it was, you know, a fairly repeatable experiment. A little side note: you shouldn't run your experiments on your own computer, just because your computer has a lot of things happening. So I always have an instance that is at least more quiet and more predictable than my computer.

With the base implementation, no performance improvements at all, I had about 96.6% of the ticks actually considered good ticks within 16 to 17 milliseconds. The rest after that were comprised of mostly 19 to 20 milliseconds, after that a very small percent for anything above that. Once we increased to 400 concurrent games, or about 800 active players, the percentage dropped quite a bit. Even more so once we got up to 1200, and at 1600, less than half of the ticks even were considered good. So the TypeScript server fell apart pretty hard as it got under load.

So now we have a goal: just simply make this blue bar bigger. Again, Karen, not a euphemism. We're just trying to make a big, girthy blue bar, okay? Totally normal, totally normal.

One of the easiest ways to understand what's happening in your server is to do a flame graph. Now, with Node, it's pretty simple. You pass a simple flag, --perf-basic-profs, run perf, throw it through the little Perl script, and of course, generate the flame graph. And boom! You got yourself a flame graph.

Now, how do you read this thing? Well, effectively how perf works is it's like taking a stack trace hundreds or thousands of times a second. It takes all those stack traces, sorts them so that the x-axis isn't meaningful in a time sense—meaning you couldn't say, "Okay, this one call over here is 45 milliseconds." No. What it is instead is it's proportions. So when I look at this, I can see that right here, this is 45% of my program; I am within this function. So it's actually a really easy way to see what is taking a long time to run.

Now, when I look through a lot of these peaks, what I'm going to see is a lot of like e-poll. So probably not going to improve that part of my program. I see TCP, probably again not something I'm going to improve. Node internals when it comes to firing timers, Node internals when it comes to reading streams—all of these, I'm probably unlikely going to improve this running time. My application really consists within this stack right here.

So let's look at this top one specifically. It is called collisions. It's taking 20 percent of the time. When I can do a little control-find, I can do collisions, and in case it appears else in the stack, I've raised myself up just so you can see this down below. This says 21.5 percent of the time I am in this function. I know what function this is, and I know probably how to make this faster.
So this looks like a great place for me to try to improve. The reason being is that I just did a simple N^2 algorithm: take every single object and just compare it to the rest of them. So what I could do is break up Player 1's bullets to Player 2's bullets and only test against each other, because Player 1 bullets will never collide with each other, Player 2 bullets will never collide with each other. It's only this direction. So, easy win.

All right, so I re-ran the program, and what I see is that my collision went from 21 and a half percent of the time to only eight percent of the time. This means we should see an effect on this; we should actually see our program run faster. At least, I would assume so. At this point, I made a pretty decent-sized improvement here. You'll notice that this side of the graph actually got larger, meaning that we have more time to be able to do operations that I can't quite control their running time by reducing the amount of time that I can control.

So I re-ran the exact same experiment, and what I see is a dramatic improvement in the amount of blue ticks in both the 800 connection and the 1200 connection. Comparing it, I see about 62.4 percent of the time I'm in the blue bar section, or the well-behaved ticks (16 to 17 milliseconds) in the original server, versus 72 percent of the time. So this is definitely better.

All right, so if you don't know how to run perf, I will include the commands in the [README.md](https://github.com/ThePrimeagen/tyrone-biggums/blob/master/README.md) of my [repository](https://github.com/ThePrimeagen/tyrone-biggums). Do that free five o'clock crack giveaway again. Yes, yes, Twitch did choose the name, okay? Stop judging me. All the links will be down below.
Were you surprised at how much of an improvement we got? That was a decent 10% improvement by fixing something that was pretty trivial to fix. Often what you'll find is that you've made some pretty simple mistakes when you look at a flame graph. But let's try to improve our server, but on a completely different dimension. Something that might surprise you.

You can run Node with the --inspect flag, and you'll be able to see a memory tab in the Chrome debugger. By going to allocation sampling, you can measure, just like perf, traces of memory being created instead of CPU being used. They're identical in how to read the graphs. So this one, you read it, of course, as: this takes up a lot of memory, this takes up some memory, this takes up a lot of memory. The total amounts of memory probably don't really matter because it's not quite correct—it's a sampled amount—but it's again, you just look at portions and can you improve it proportionally.

You'll notice right here, that looks kind of crazy. About 33 percent of the time, we're generating all of our memory from a place called processMessage. Now, what processMessage does is it takes in a fire command from the WebSocket, creates a bullet, and adds it to the world. I was a little bit surprised seeing that, and when we look at our flame graph, only 2.7% of the time are we in this function. So it's not like it's a heavy CPU function, but it is a heavy memory generation function. Along with that, we generate a lot of memory just listening to sockets. So if we could improve that, along with how we keep stats for the game, the players we create, we could see a much better performance in our server.

So we're going to improve this by creating memory pools. Effectively, a memory pool allows you to cache an object and reuse it over and over again. Since I'm going to create literally thousands of bullets a second, I should probably just have a pool. These short-lived objects can be created once and just used over and over again, if I can just simply reset their position and their direction.
So to create a memory pool, I created a very simple ring buffer. If you're unfamiliar with the ring buffer, a ring buffer allows you to have a fixed-size array where you have two pointers: one where you need to insert at, and one where you need to remove at. And as you insert and remove, they go around. Eventually, you could have your insertion catch up to your removal. At that point, you need to create a bigger area to store your items. Or the other direction, your removal catches up to your insertion; then you just need to create a new object to be held by the memory pool.

Now, the dangerous part about doing this is you have to manage your own memory. Meaning, you can't just let the bullet be garbage collected; you need to manage its lifetime (RUST BABY!). When I create a bullet, I actually have to remove it from the pool, update all of its positions, and set its direction. And every single time I need to remove a bullet, I actually have to call the cleanUp method and make sure that the bullet re-adds itself back to its own pool. Which also means when we tear down our world, I need to remove all the bullets and go one by one through the list, along with removing the lists themselves, releasing the players, doing all of that. So this can actually become quite cumbersome, and easily you can mess this up.

But the effects are incredible. So here's the previous one. Now notice, if you look at this graph, this section pretty much over here represents ws, the blazingly fast WebSocket library, and you can see some more of it right in here as well. So about 40 percent of it is comprised of just ws memory and stuff. When we look at the new version, you'll notice that processMessage becomes nothing. I do have to JSON parse, so of course that's gonna have some effect, but on top of it, the ws memory that's being used is now like 66 percent of the program. We've really slimmed down our program to be as optimal as possible.

Now, before I show you the results, what do you think is going to happen? Will we actually be faster, or is all this memory management not gonna improve anything? Because you could defeat the compiler, right? JIT may not be able to run, I have no idea. The JavaScript engine is a very complicated piece of machinery. What you think may make it faster may make it slower.

So just to remind you, about 64.2 percent of the time we had good frames at 1200 connections in our base implementation. Now, when we look at our memory pool, we actually see that 74.7 percent of the time we have good ticks. This is actually a bigger improvement than our hot spot implementation! For me, this was kind of surprising. I did not think it would be a better improvement. It didn't really show up in flame graphs the way I thought it would. I thought the fix was kind of obvious. So for me, this was a bit surprising how good it was.

And something else that was actually kind of surprising is that you'll notice that the memory used in our base implementation was getting up over 200 megabytes at 1200 players, versus right around 110 megabytes for our memory optimization. Look at the memory—much smoother, barely grows. The average is literally twice as much for our base implementation versus our memory optimized.

All right, so for the final experiment, I played a hundred thousand games with the base implementation versus the final implementation—both the memory and the hotspot improvement—to compare the differences. Of course, when we get into the final one right here, we're looking at 46.1 percent of the frames are within our acceptable range. That means over half of the frames were 18 milliseconds or higher, which is actually pretty surprising. Like, our server was really slowing down.

All right, so let's look at the exact same graph at 100,000 games played. 54.1 percent of the time the ticks were good, which is actually an over 20 percent improvement compared to the base implementation. At 1200 connected players, it's 75 percent versus 64 percent—another huge improvement.

Okay, yeah, come on in, Twitch. Okay, yeah. Oh, okay, yeah, YouTube, yeah, you can come in too. I get it, you guys want Rustlang and GoLang. Yeah, well, here's the deal: like I said last time, give this video a like, do a little comment, let me know that you like this content. Because once again, if you guys don't interact with me, how am I supposed to measure the improvement here? Okay, come on. As you can see, I like graphs, so if you're not providing me the information, I can't graph it.

And of course, YouTube, you want to see this created live, you gotta head on over to Twitch. I mean, look at Twitch—what a nice character, huh? You like him? Well, guess what? You can hang out with Twitch all day long!

---

---

---

## Making JavaScript Multi-Threaded

JavaScript is often referred to as a high-level, single-threaded, garbage-collected, interpreted or just-in-time compiled, prototype-based, multi-paradigm, dynamic language with a non-blocking event loop. But what if we could change one of those words, like "single-threaded" to "multi-threaded"? Believe it or not, we can actually do that thanks to workers in node.js and the web workers API in the browser. In today's video, I'll show you how to unlock massive performance gains by running multi-threaded JavaScript.

But before we do that, let's talk about concurrency versus parallelism. These terms sound similar and they're related, but they're two very distinct concepts. Normally, JavaScript is a single-threaded language, which means it can only take advantage of one CPU core called the main thread. However, this one thread can execute code concurrently thanks to JavaScript's non-blocking event loop.

For example, when you have a time-consuming operation like a fetch call to an API, that code gets executed off the main thread. Then, when it completes, it goes back to the main thread and executes a callback function. A callback function is named that way for a reason—it's literally like saying, "Execute this code, then call me back when you're done." With concurrency, you're doing multiple jobs that overlap over different time periods in no specific order. It's kind of like a restaurant that only has one cook in the kitchen: you might have something on the stove, in the oven, and in the microwave all at the same time, but when it comes to preparing a plate of food, the chef can only handle one at a time.

But now let's talk about parallelism. It's also all about doing things at the same time, but instead, it utilizes multiple CPU cores to run code that would otherwise block the main thread. For the chef in the restaurant, it's like having extra cooks alongside him to prepare multiple plates of food at the same time. In practice, multi-threading is ideal when you have multiple CPU-intensive jobs going at the same time, like looping over a large array or processing a bunch of images at the same time. What it's not very useful for, though, is I/O-intensive work like reading and writing to a database, the file system, or network communication. Because in those cases, you're waiting for the disk or the network to supply the actual data, and the CPU can't do a whole lot to speed that up. So, it's important to keep in mind that multi-threading doesn't just magically speed everything up; it's just a way to distribute work across multiple CPU cores when the CPU is doing the heavy lifting.

Historically, people have criticized JavaScript as a toy language, in part because it was single-threaded, but it's actually been capable of multi-threading for many years. There are libraries like PartyTown that use web workers to run scripts in the background, and that same API is also supported in Deno. But what we're going to look at today is the workers API in node.js. To follow along, simply create an `index.js` file in your editor.

---

### Simulating a Blocked Main Thread

Now, before we get into workers, I first want to simulate a CPU-intensive task that would block the main thread. Let's imagine we have an array of jobs to simulate something that we need to compute. In this case, I'll just populate that array with the number 1,000,000,000 one hundred times. From there, we'll create a nested `for` loop that loops over each one of those jobs, then simply iterates from 0 to 1,000,000,000 until it reaches the end. Totally pointless, but it's good exercise for the CPU.

Now let's go ahead and use the performance module to grab a timestamp before and after this code runs to measure the execution time. Now we can go ahead and open up the terminal, run the node command, and wait. In my case, it took just over 40 seconds to count to 100,000,000,000. And that's a lot faster than I could do it, but not very impressive compared to a compiled language running on multiple threads.

However, contrary to popular belief, JavaScript is not slow when it's just-in-time compiled by V8. It actually performs way better than many other interpreted languages because V8, which is built with C++, compiles it to machine code before executing it. Performance will vary based on your machine, and in my case, I have an Intel i9 processor with 8 physical cores, but because it does hyper-threading, we technically have 16 cores to work with.

Just a side note: a core refers to the physical component of the CPU itself, which can only execute one task at a time, whereas a thread refers to a sequence of instructions that can be managed independently by the operating system scheduler. There's a distinction to be made there, but from a practical standpoint, the amount of node.js workers you can run in parallel is equal to the available number of CPU cores, which in this case is 16.

---

### Implementing Worker Threads

Now, to keep this code organized, I'm first going to create a new file called `worker.js`, and we can simply move the loop that does the actual work into it. The goal is to have the code in this file not run on the main thread. We could actually combine all this code in a single file because the node worker module allows you to check if you are actually on the main thread, but I think it's a lot easier to reason about when you put your worker in a separate file.

And back in the main file, I'll go ahead and import the `Worker` class from the `worker_threads` module. Then from there, I'll create a function that takes the array of jobs as an argument and then also specifies the number of concurrent workers or threads that we want to run in parallel. From there, I defined a helper function called `chunkify` that will take the initial array of jobs and then split it into an equal number of sub-arrays so that way each one of our workers is doing roughly the same amount of work. Like if we have 100 jobs and 4 CPU cores, each worker would get 25 jobs. From there, we can loop over each one of those chunks and then instantiate a new worker by pointing it to the `worker.js` file that we just created.

Now, here's where things get interesting: your workers can pass messages back and forth between the main thread. After you instantiate a worker, you'll need to pass the message telling it to get to work, and that message can also include data, which in this case would be a chunk of jobs from the initial array.

Now let's go back into the worker file and see how we can receive that message. By importing the `parentPort` from the `worker_threads` module, we can receive that message from the main thread. The message will contain the data we passed in from the main thread and allows us to execute a callback function to process that data on a completely separate thread, which is automatically allocated by your machine. Now finally, when the work is done, you'll need to notify the main thread, which is accomplished by calling `postMessage`. With this method, you can pass data back to the main thread, or in this case, we'll just simply tell it that we're done, although you could just do `process.exit()` here if you don't want to pass any data.

The final step is to listen to messages on the main thread from the workers. For each worker, we'll set up a listener for the message, at which point we'll know the worker has completed. In real life, though, you'd likely want to collect the data from the worker and do something with it on the main thread.

You might also be wondering if threads can share data while they run, and the answer is yes. There's a channel called *Code with Ryan* that has a great video about this called "Node.js is a Serious Thing Now," but I'm not going to get into it in this video because a long time ago, I tried to synchronize data across threads in Python and I ended up with so many race conditions that the doctors had to amputate my leg.

---

### Performance Results

But now it's time to find out if this showed results in any actual kind of performance gains. The last thing I'll do here is use the node.js performance module to measure the amount of time it takes for all the workers to complete. And now we're ready to fire up the V8 engine.

Remember that first run on the main thread took 44 seconds. So now let's go ahead and run two workers in parallel. Currently, my CPU usage is at about 5%, but that should change after we run this code. We see a definite increase in utilization up to about 15%, and then the total execution time was about 20 seconds—roughly twice as fast as the initial run on the main thread. And that's exactly what we would expect because we're now using two threads instead of one.

But now let's find out what happens when we give it some more juice with four workers. As expected, CPU usage goes up to about 30%, and the execution time is once again cut in half to about 10 seconds. Let's go ahead and double it again to eight workers. Now this time, CPU usage goes above 50% because that's half of our available threads, and total execution time goes down to 6.2 seconds—a definite increase, but we're now starting to get some diminishing returns.

Now finally, let's go ahead and give it everything we've got with 16 workers. This time, the CPU goes to 100% utilization and total execution time comes down to 4.7 seconds, making it a total of 10 times faster than the initial run on the main thread. Now we could continue to add more workers, like say a hundred, but there will no longer be any increase in performance because there's no available CPU cores to use those threads. Everything on the entire machine is completely blocked.

---

Now, to finish up this video, I want to show you a really cool trick related to threads. While this video is playing right now, go ahead and open up your browser DevTools. Inside the console, create a `while` loop with a condition of `true`, and then inside the brackets, just go ahead and do nothing. I'll go ahead and give you a moment to do that because it's important to run this code while the video is playing.

Remember, the browser is also single-threaded, so when you run this code, it will lock up the main thread and the page should become unresponsive. And that means you'll be stuck on this video, allowing me to achieve infinite watch time. I can now tell you anything I want and you'll never be able to click away from this video.

And I'd like to take this opportunity to invite you to become a Fireship Pro member to learn how to do all kinds of other cool stuff with JavaScript. Thanks for watching, and I will see you in the next one.

If you're still here, that means your browser is probably frozen, and I apologize for that. To fix it, all you have to do is unplug your computer and then plug it right back in, or you can right-click on the browser tab and close it, because every tab has its own thread. And if that doesn't work, just leave me a comment below the video and I'll try to troubleshoot from there.

---

---

## Node.js Is A Serious Thing Now

Over the years, I've found that Node.js is kind of strange in the world of back-end development. Let's say you wrote some code for a back-end API server and you deploy that code to a machine with four gigs of memory and two CPUs. Then, you start receiving traffic to your server over the internet. Now, this is a Node.js server, which means, well, what does that mean?

First of all, Node.js is not a programming language. JavaScript is the language, and TypeScript gets transpiled down to JavaScript. Also, Node.js is not a server; there are plenty of general-purpose apps built with Node.js that have nothing to do with servers. Node.js is a JavaScript runtime environment. It's a thing that executes JavaScript outside of the browser, and most of the time we use it to build back-end applications.

And so, since our app is written in JavaScript, that means it's a single-threaded application. It can only utilize one CPU at a time, which is a big waste of resources. This is why we typically run multiple Node.js processes, each server running on a different port, and for that to work we have to use a load balancer like Nginx. PM2 is a process manager, Kubernetes is a container manager, and then Heroku and Amazon are Cloud platforms, but all of these are solutions to the load balancer problem.

Now, what's interesting is that if we chose just about any other mainstream language, then we can use true multi-threading, meaning your application running on a single process can utilize all of the CPUs on the machine. Also, threads are a lot lighter than processes; they're faster to spin up and they take up less memory, ultimately making your application a lot more efficient. So, it's kind of a bummer that in order to achieve maximum performance with Node.js, you have to spin up multiple processes—or at least that's what I thought until recently.

Alright, ladies and gentlemen, so it turns out that there is a way to achieve multi-threading with Node.js. But I think I should demonstrate first why you would even want to use multi-threading when we have an asynchronous runtime. Right, Node.js is async; it can already handle concurrent requests, so what do you need multi-threading for?

So, here I have a little demo. I have a Fibonacci function, then I have this thing called `doFib`, which is just wrapping the Fibonacci function inside of a Promise. The goal is to make this Fibonacci function asynchronous and make it so that we can invoke it multiple times concurrently. Of course, if you have enough experience with Node, you know that we can't do this, but we're going to try it anyway. Here I have `Promise.all` and I'm running `doFib` 10 times, hopefully concurrently. Then I'm going to print all the values and let's go ahead and see what happens here. So, let's go ahead and run this.

Okay, so we can see it is invoking the function a few times. So, we see that each individual time it invoked the function, it took about 470 milliseconds, and in the end, it took about 4.7 seconds to get it all done. So obviously, it didn't actually execute all of these concurrently; it actually did it one at a time. It did it synchronously. Why? Because in JavaScript, you can't just take a synchronous function and then wrap it in an async Promise and expect it to magically become async. So, this is ultimately the big problem with single-threading: if you do any CPU-intensive calculations, it's going to block the entire event loop, which in turn is going to block your entire app—and that's especially bad in a server environment.

Okay, so this time around we're going to do the same demo, except we're going to use worker threads instead. So, we have our `doFib` function, and so inside of this `doFib` function, we're saying `worker = new Worker()`. We're going to execute `fib.js` and pass in some arbitrary parameters there. We're going to say once we receive a message from the worker, we're going to log that and then resolve the Promise, and once we receive an error, we're going to reject the Promise.

And this is how `fib.js` looks: so, we have our Fibonacci function here, we're getting the result, and we're saying `parentPort.postMessage()`. And so, this is going to send the data from the worker back up to the parent. And so, in terms of the main logic, we're doing `Promise.all` with `doFib` 10 times, same as before. And remember, before it did all of these synchronously—did them one at a time. What we're hoping is that this is going to invoke these all concurrently instead. So, let's run the code and see what happens.

Okay, boom! That was fast. So, it took about one second for each worker to complete; everything was done in about 900 milliseconds as well. So, this suggests that these did not invoke one at a time sequentially; no, they invoked all concurrently. And we know that these all invoked on a different thread of execution because it didn't block the entire app. So there you go, that's proof that worker threads do actually create new threads.

And this is not the same as using `fork`, because when you fork a process, that's creating a whole new child process, which has a lot of memory overhead. It's also very slow to spin those up; if you try to spin up a bunch of processes on the fly, it's not going to be very performant. So, this is pretty awesome—the fact that we do have true multi-threading now. The API is a little bit funny, right? Passing messages around and all that, but it's not really that unusual nowadays. Message passing is kind of a popular way of doing multi-threading.

So, one of the issues with using worker threads is that it's a little bit different than traditional multi-threading. With worker threads, each thread runs in its own context; it has its own block of memory. Let's say you have a one or two-gigabyte buffer of memory and you want to pass that to a worker thread and then perform some transformations and then pass it back to the main thread. That's a lot of data transfer, especially in a server environment. So, what you generally want to do for performance is not necessarily copy the data around, but rather pass ownership of the data around. You want to share memory between threads, and fortunately, there is a way to do that with worker threads.

And so here, what we've done is create a shared buffer, and what we're going to do is fill this buffer with 5s—so `5, 5, 5, 5`. And then we're going to create a worker and we're going to pass in that shared buffer to the worker. The worker is `w.js`, right? And then once we get a message from the buffer, we're going to go ahead and print that buffer. Ultimately, the goal here is that this `w.js` file should mutate the buffer directly without needing to copy it around.

So here with `w.js`, we have the buffer, and we grab the shared buffer from the `workerData` that was passed in from the parent. And then now we're going to mutate that buffer, and we're not going to pass the data back to the parent—we're just going to tell the parent that we're done. If this works, this is the ultimate evidence that we're not actually copying data around, but we're able to mutate it between two different threads. So the goal is that by the time we get down here, the buffer should be `7, 7, 7, 7`. So, it should have started off as `5, 5, 5, 5`, we passed the shared buffer to the worker, then afterwards it's `7, 7, 7, 7`. So, let's see if this works. Let's do it and... boom!

"Buffer before modify: 5555. Buffer after modify: 7777."

So, this is undisputable proof that we can indeed share a buffer of memory between threads without needing to copy that buffer around. And this is a really great thing when it comes to performance. Let's say you want to spin off some worker threads to resize images, create thumbnails, or convert PDF files—or there's a lot of things you might want to do, and fortunately, we can do those in a very efficient way.

So there you go, ladies and gentlemen. Kind of crazy, right? JavaScript is single-threaded, but with worker threads, we can achieve multi-threading, and we can do it in a relatively efficient way. Yes, we've always had web workers on the front end, but to be able to do this stuff on the back end is kind of a new thing, and I think it is kind of a game-changer. I don't think it's necessarily going to replace other languages like Go and Rust and whatnot, but nonetheless, for folks who are already using Node.js in their stack, this is just another tool to help achieve higher performance.

So hey, if you like the video, please like and subscribe, support a little YouTuber like myself, and thank you for watching.

---

---

## JavaScript Performance Is Weird, Write Scientifically Faster Code With Benchmarking

Node.js can absolutely replicate and, in many cases, match or slightly exceed these performance results in both JS and TS without using Deno at all.

Here is why. Deno is powered under the hood by Google's **V8 engine**. Node.js runs on that exact same V8 engine! Because the underlying compiler, optimizer, and garbage collector are the same, pure ECMAScript execution (like iterating loops, using `Set`, or sorting arrays) will perform nearly identically across both runtimes.

Where runtimes differ is in their native APIs (like file system access or HTTP handling) and their built-in tooling. While Deno has `Deno.bench()` right out of the box, Node.js has fantastic, highly accurate built-in tools to do the exact same thing.

Let's look at how we can implement the exact benchmarking logic from the video using native Node.js features!

### 1. Replicating the Loop Benchmark in Node.js (in both JavaScript and TypeScript)

Node.js has a built-in `node:test` module that supports benchmarking via the `style: 'position'` or native `performance.now()`. However, for a clean, direct competitor to `Deno.bench()`, Node 22+ introduced a native benchmarking utility under `import { bench } from 'node:test';`. Alternatively, we can use the incredibly precise `performance.now()` from the built-in `perf_hooks` module to measure average execution time.

Here is the clean Node.js implementation for the loop comparison.

```javascript
import { performance } from 'node:perf_hooks';

const size = 1000000;
const array = Array.from({ length: size }, () => Math.floor(Math.random() * 100));

function testForEach(arr) {
    let sum = 0;
    arr.forEach(num => sum += num);
    return sum;
}

function testReduce(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
}

function testForOf(arr) {
    let sum = 0;

    for (const num of arr) {
        sum += num;
    }

    return sum;
}

function testTraditionalFor(arr) {
    let sum = 0;
    const len = arr.length;

    for (let i = 0; i < len; i++) {
        sum += arr[i];
    }

    return sum;
}

function runBenchmark(name, fn, arr) {
    const start = performance.now();
    fn(arr);
    const end = performance.now();
    console.log(`${name}: ${(end - start).toFixed(4)} ms`);
}

console.log("Running benchmarks...");

runBenchmark("Array.prototype.forEach", testForEach, array);
runBenchmark("Array.prototype.reduce", testReduce, array);
runBenchmark("For...of Loop", testForOf, array);
runBenchmark("Traditional For Loop", testTraditionalFor, array);
```

If you run this in Node.js, you will see the exact same architectural behavior Jeff explained: the **traditional `for` loop** wins on large datasets because it avoids function call overhead and iterator protocol abstractions.

### 2. Replicating the `Set` vs `Array.includes` Optimization

The faster performance improvement from the video isn't a Deno feature, it's a fundamental computer science concept (Algorithmic Complexity / Big O). Moving from $O(N)$ lookup in an array to $O(1)$ lookup in a Hash Table (`Set`) works identically in Node.js.

Here is how you write that benchmark natively in Node.js:

```javascript
import { performance } from 'node:perf_hooks';

const bigArray = Array.from({ length: 100000 }, (_, i) => `id-${i}`);
const searchValues = Array.from({ length: 1000 }, (_, i) => `id-${i * 2}`);

function benchmarkIncludes() {
    let found = 0;

    for (const val of searchValues) {
        if (bigArray.includes(val)) {
            found++;
        }
    }

    return found;
}

function benchmarkSet() {
    const searchSet = new Set(bigArray);
    let found = 0;

    for (const val of searchValues) {
        if (searchSet.has(val)) {
            found++;
        }
    }

    return found;
}

const startIncludes = performance.now();
benchmarkIncludes();

const endIncludes = performance.now();
console.log(`Array includes: ${(endIncludes - startIncludes).toFixed(4)} ms`);

const startSet = performance.now();
benchmarkSet();

const endSet = performance.now();
console.log(`Set lookup: ${(endSet - startSet).toFixed(4)} ms`);
```

### What about TypeScript?

To run these exact benchmarks in TypeScript without Deno, you don't even need to manually compile them using `tsc` anymore. Modern Node.js versions (Node 22 and 23+) have **native TypeScript execution support** built right in behind an experimental flag!

You can save any of the code snippets above as a `.ts` file and run them instantly like this:

```bash
node --experimental-strip-types benchmark.ts
```

The performance will match the JS execution perfectly because Node simply strips the types and feeds the clean JavaScript directly to the V8 engine.

### The Takeaway

As developers, we sometimes get distracted by shiny new tools. Deno's `Deno.bench()` is beautiful syntactic sugar, but the execution speed comes down to V8. In your studies and your coding journey, keep this in mind: **Write clean, simple code first, measure when you hit bottlenecks, and remember that good data structures win over runtime hype every single time.**

---

---

## Avoiding Premature Optimization

### Premature Optimization and the Trade-off Triangle

I truly do believe that premature optimization is the root of all evil.

Most conversations about performance are a total waste of time—not because performance isn't important, but because people feel very, very strongly about performance. I tend to think of performance as an element of this trade-off triangle:

- **Velocity:** How quickly one adds new features.
- **Adaptability:** How well the system can change to new requirements.

You might think that velocity and adaptation go hand in hand, and they do, but sometimes one can hurt the other. Focusing on pure velocity means hacking together something as fast as possible, taking the shortest path to the feature—future maintainers be damned. At the beginning, you'll gain a lot of immediate velocity as you hack things together, but as you do this, you're creating a bunch of technical debt which will weigh you down to a halt.

Adaptability is about writing the code in a way to enable changes as new requirements come in. Think creating reusable, extensible components, beautifully crafted interfaces, and configurability. With the right designs, you can increase velocity by reducing the size of changes needed to add new features. But if you make things too adaptable, you also hurt velocity. If you had a crystal ball and could see the future, you'd be able to know exactly which use cases you'd need to design for and also which ones you don't need to design for. But when you build a highly adaptable system that can adapt to a whole bunch of cases that never happen, then all of that just ends up being a big waste of time.

With highly extensible systems, you also hurt performance. Adding lots of adaptability naturally adds more abstraction and indirection in your code, which usually has a negative impact on performance. But this trade-off is usually worth it because of the adaptability it allows.

You might think you always want something in the middle, but I actually believe this depends on the stage of your project. A feature-complete game pushing its final ship date would focus on performance. You might be okay with reducing the velocity of new changes and adaptability in order to squeeze out the last little bit of performance. But when a game is earlier in development, you might focus on getting more features out quickly or building up an extensible system that lets you tweak the game freely.

---

### The PHP Example: Facebook's Scaling Journey

When Mark Zuckerberg wrote Facebook, he did it in PHP. PHP is an awkward language, to say the least, and it gave Facebook a whole slew of scaling issues as Facebook grew. They ended up making a PHP-to-C++ compiler, and later, when that hit a performance plateau, they basically created a dialect of PHP called Hack.

But would Zuckerberg be better off if he wrote it in highly optimized C code to start? No, I don't think so. I think writing in the inconsistent, inefficient PHP was the right move because it meant that he could build Facebook quickly. Once performance became a real problem, engineers went to solve it. If he focused on choosing performance over velocity, it's not clear that Facebook would have taken off, and Zuckerberg wouldn't have had the privilege to visit Congress as much as he has.

So, the key with the triangle is that performance is a problem, but it's not usually the *first* problem, and you should be deliberate about which way you're leaning.

---

### Macro Performance vs. Micro Performance

It's useful to differentiate performance issues into two camps:

1. **Macro performance:** What I think of as design-level performance. These are system-wide performance considerations.
2. **Micro performance:** Fine-tuned performance. This could be looking at the performance of a single module or function.

Premature optimization usually occurs for micro performance. This is typically where someone comments in a code review that you should do X instead of Y because X is faster than Y.

But computers are really fast. I have some Python code that helps me generate the code animations for this series, and that Python code does some horrific stuff. Each character in my code is basically in a big array, and on every frame, I just linear search through it to find the relevant characters. And it still renders me out a video fast enough that it's not worth making it any faster.

At the end of the day, you're writing code to solve a real-world problem, and typically getting to the solution of that real-world problem faster is better than solving the problem slower with faster code.

---

### The Pre-Increment vs. Post-Increment Investigation

Let's look at a few examples of premature optimization.

In C++, there are two operators that both let you increment a variable by one. Proponents of `++i` will say it's faster because, technically, `i++` needs to make a copy of the value, since when it's part of a larger expression, the incrementation needs to happen after the expression is evaluated.

Oh man, this one gets me. You might say, "But Code Aesthetic, if it's faster, well then why don't you just do it? Why don't you just always do `++i`?" Because, sir or madam, think of the precedence! I don't know for a fact that it is indeed faster, and so should I blindly trust Daryl because he thinks it's faster? No, of course not.

So now I need to go through and do a thorough and lengthy investigation into the distinction between `i++` and `++i`. Now I gotta go and disassemble it. I write a `for` loop with the pre-increment operator and look at what it does:

```assembly
; Pre-increment assembly snippet
MOV EAX, [I]
ADD EAX, 1
MOV [I], EAX
```

Okay, here it loads the value from `i` into a register `EAX`, then adds 1 to it, and then puts the result back into the memory for `i`. Okay, seems straightforward. So let's look at post-increment.

And it's identical! You get the same code for both.

Okay, but this is just an `int`. What if it's an iterator? We have a vector, which is just the C++ version of a list, and you can access the elements of the vector through an object that overrides the two `++` operators. The post one would need to make a copy, right?

Well, let's look. Aha, gotcha! Look at the difference between these two long functions. You'll notice that this one calls the function for the post-increment, and this one calls the function for the pre-increment. And the post version of this has four extra assembly lines to make a copy of the iterator, and it calls into the other operator. So you got me—it does cost a little bit more to do `i++`.

Except when you turn on optimization, those function calls completely disappear, and you end up with identical code for both cases. So now the answer is a thorough and totally satisfying *maybe*. We must measure.

After measuring the difference on my MacBook, the speed of the slowest increment is 3.4 nanoseconds. If you notice the little counter below, this is how many worst-case increments have occurred since I started talking about this. Is my increment really going to execute this many times? Is my code going to even ship? What if the startup fails? Spent three hours on this investigation—could have spent three hours building the best dog-walking app known to humanity. Does anything really matter?

So my point with this is that you should ask yourself: is this conversation even worth it? If it brings you joy to figure out which is technically faster, go for it, but I don't think this should end up on a code review because it doesn't matter. Otherwise, I have to go through this whole thing again. I like `i++` because I think it looks prettier, and until someone tells me that we can't ship because our app is too slow, and we've measured that the solution is to change all of our `i++`s to `++i`s, I'm sticking with it.

---

### Function Extraction and Data Structures

This also applies to functions. In many of my previous videos, I've argued about using extraction to help readability. Some have argued that functions are expensive, but rarely has the cost of a function been so significant that removing the function is the solution to a performance problem. And in the rare instance that it *was* a solution, it doesn't mean that it's proof that it's worth the readability loss by default.

A big issue with making performance rules to follow is that often the rules have a lot of exceptions.

Here we have a class that keeps track of the currently logged-in users. Our first implementation just has an array which contains the list of users. Then we have this `loggedIn` method which returns whether or not the user is logged in. It has a simple `for` loop which looks through the list searching for the current user.

During a code review, someone says, "Hey, this thing is slow. You shouldn't just search the list of users like that; it's slow, and you should use a set instead—a data structure that lets you look up unique elements much faster."

But when you measure the difference, you actually find that a set is slower when you only have a few users logged in, which is normal for your system. I'd speculate this is because our integers in the array are right beside each other in memory, and the implementation of a set likely allocates objects in lots of different places in memory, reducing cache hits. But like I said before, until you've shown that this function specifically is the leading cause of your performance issues, go with what's more readable.

So, I do think that a set creates cleaner, more readable, and less bug-prone code, so I'd go with that.

---

### The Path to Proper Optimization

There are so many factors to performance that there's only one way to properly optimize: measure, try something, measure again. Measuring is critical because, like we just showed, your assumptions of what will make things faster can actually make things slower.

You can help form a hypothesis of how to make things better by doing an analysis. Data structure selection by far is the most important, and that's because choosing the right data structure can give dramatically better results over the wrong data structure. When dealing with performance issues, I tend to think in terms of 80% moves first. What are changes that could have an 80% reduction? And often, the only things that can get you that far are data structure changes. Once you've implemented them and measured the difference and still see it's not good enough, then you have to look at the smaller things.

You might not know where to start, and that's where you'd want to look at a profiler. A profiler can tell you what the hot spots of your code are. It can point out functions that are the most expensive.

There was kind of a funny story about Grand Theft Auto V Online. It was so slow to launch that one player, who goes by t0st, wanted to figure out why, even though they didn't have the source code. t0st used a profiler to figure out why it was so slow. It turned out pretty much all of the time was spent parsing and processing a JSON file. A patch to fix just that one part improved the load time by 70%. That's the funny thing with performance: sometimes when things are slow, it's just one silly thing slowing everything down. For GTA V, all someone had to do was look at their data structures and profiling.

Then you just have to start making educated guesses, thinking about how your code could be working underneath the hood and finding ways to simplify stuff. A lot of performance comes from how your code uses memory. Allocating memory, which is done whenever you make a new object or array, can slow things down in critical sections because the system has to find free chunks to put stuff. You'll get a lot of speed for having critical elements close by in memory because things are much, much faster when they're in the CPU's cache.

But again, I wouldn't worry about these things until you know you have a performance problem and have tried other things first.

---

### Summary Workflow

So when you optimize:

1. First, have a real performance problem.
2. Then, measure it.
3. Try to make 80% moves by swapping data structures or moving to a well-known, faster algorithm.
4. Profile and find hot spots.
5. Then, worst case, start thinking about what your code is doing under the hood.

What are some interesting cases you've hit while trying to make code faster?

When a video of mine is getting long, I sometimes cut sections and post them as deleted scenes on my Patreon. For this video, we talked about micro-optimization, but there's a section on my Patreon about macro-optimization strategies if you're curious.

---
