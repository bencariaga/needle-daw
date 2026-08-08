# A Simpler Way To See Results

Hey YouTube! In this one, I'm going to talk about functions—specifically how Rust represents functions in the type system. We're going to talk about a mental model that helps make sense of some of Rust's design choices that might seem strange at first glance. Stick around, because we're then going to talk about some major practical implications of these design choices on your everyday code, featuring a cautionary tale from another programming language that made some different design choices from Rust. Now to be clear, this video is not going to be about Rust's three function traits (`Fn`, `FnMut`, and `FnOnce`). These are very important to know about and understand thoroughly if you want to write effective Rust code, but they're not the topic of this video. In this video, I'm going to talk about the actual types of function items like `foo` here, and I'll also talk about closures too. So let me show you what I mean:

```rust
fn foo() {
    // Function item
}
```

So let me show you how to get started by learning a bit about function types through some experimentation. First, let's meet our test subjects: the first is a function called `f` that takes a 32-bit integer and returns the result of adding that integer to itself. The second is a function called `g` that also takes a 32-bit integer and returns the result of raising it to the fourth power. Notice that these two functions have the same signature—they both take a 32-bit integer and return a 32-bit integer—but the bodies are different.

```rust
fn f(x: i32) -> i32 {
    x + x
}

fn g(x: i32) -> i32 {
    x.pow(4)
}
```

So those are our test subjects. Now let's meet some tools we'll be using for our experimentation—sort of our lab equipment. For the next few pieces of code, I'm doing a glob import of the `std::any` module. The `std::any` module has lots of interesting tools for dynamically examining the types of values and is perfect for this kind of experimentation, although I should mention that you should probably be careful using it in real code. The tools inside are very powerful for getting you out of a jam, but they're probably not good things to anchor your design around. Anyway, I'll be using them here. I'm also using this function `type_name_of_val`, which takes in a reference to a value and returns the name of its type as a string. This function is actually provided by the standard library in the `std::any` module, but as of the day I'm recording this, it's unstable, so here's a stable implementation if you need it:

```rust
use std::any::{type_name, TypeId};

fn type_name_of_val<T: ?Sized>(_val: &T) -> &'static str {
    type_name::<T>()
}
```

All right, so let's get experimenting! Here are `f` and `g`, and you remember they both have the same signature. If you're coming at this fresh, especially if you're coming from another language, you might reasonably assume that because they have the same signature, they also have the same type. So let's test that assumption: I'm going to assert that the `TypeId` of `f` is equal to the `TypeId` of `g`.

```rust
fn main() {
    assert_eq!(TypeId::of_val(&f), TypeId::of_val(&g));
}
```

If we run this code, we'll see that this assert actually fails! So we can see here that the `TypeId` of `f` is not equal to the `TypeId` of `g`. Because `f` and `g`'s type IDs are different, we can conclude that they actually don't have the same type. So let me show you what happens if we fix this assert: if `f` and `g` have different types, what are they? What's the type of `f`? Well, let's try printing it out. When I call `type_name_of_val` with `f` and print it out, I get this: the type name of `f` is `f`. By the way, I'm in a module called `example`, so that's why it's `example::f`.

```rust
fn main() {
    println!("{}", type_name_of_val(&f)); // Prints: example::f
    println!("{}", type_name_of_val(&g)); // Prints: example::g
}
```

Anyway, this is strange so far, and if we change it to `g`, we see that the type name of `g` is `g`. What we've learned so far is that `f` and `g` have different types, and the types seem to just be themselves. So let's really prove this to ourselves: if `f` and `g` are different types, that should mean that if I stick `f` in a local variable and then later try to assign that local variable to `g`, I should get a compiler error, and that's exactly what happens!

```rust
fn main() {
    let mut local = f;
    local = g; // Mismatched types error!
}
```

You see that it's saying that `local` is of type the function that is `f`, and yet we're trying to assign it to a value of type the function that is `g`. Now interestingly, the names of the types that the compiler is telling us right here are different than what we just saw from `type_name_of_val`, and the reason for that is that these types actually don't have a name. They're types that exist internally inside the compiler's understanding of our code, but they don't have a canonical representation in text. We couldn't do like `let mut local: ...` and then spell out the type of `f` after the colon, because `f` doesn't have a type that we can actually spell in our source code. So the compiler versus the standard library are rendering that type in two different ways, but it is the same type that they're talking about—it's this unknowable, unspellable type of `f` and `g` respectively.

If we look further down, you can see that the compiler is just telling us exactly what's going on: different function items have unique types even if their signatures are the same. Now this is an excellent error message, and in typical `rustc` fashion, it's teaching us Rust instead of just yelling at us. But if I were going to tweak it, I would add that it's not just signatures being the same—every single function has a different type. If I introduced another function `f_prime` that has the exact same signature and the exact same implementation as `f`, and then I tried to use that in this situation, I would get the exact same error. The compiler wanted `f`, and I gave it `f_prime`. So all functions have different types!

```rust
fn f_prime(x: i32) -> i32 {
    x + x
}

fn main() {
    let mut local = f;
    local = f_prime; // Still a mismatched types error!
}
```

So how do we get this to work? I mean, it's useful to be able to store functions in local variables kind of dynamically. Well, the way that you get it to work is by explicitly introducing indirection by annotating `local` as a function pointer type. Now `f` coerces into a function pointer type when we assign it to `local`, and then `g` does the same on the next line. Also note the lowercase `fn` here: this is the syntax for spelling out the type of a function pointer, whereas the capitalized `Fn` is the name of a trait. Make sure you know the difference between the two!

```rust
fn main() {
    let mut local: fn(i32) -> i32 = f;
    local = g; // Works perfectly!
}
```

Next, I want to make sure I mention that the exact same situation holds for closures as well. You see here that I'm assigning a closure into a variable called `local`, and then on the very next line I'm assigning the same closure into it again, but the compiler tells me that this doesn't work. It tells me again that no two closures, even if identical, have the same type.

```rust
fn main() {
    let mut local = |x: i32| x + 1;
    local = |x: i32| x + 1; // Mismatched types error!
}
```

Now the fix for this error is the same: you can annotate `local` as having a function pointer type, and then the closures will implicitly coerce into function pointers when you assign them into `local`. But beware that this only works for closures that don't capture anything in their surrounding environment!

```rust
fn main() {
    let mut local: fn(i32) -> i32 = |x| x + 1;
    local = |x| x + 2; // Works because neither closure captures environment
}
```

So you can see here that if I have a closure that captures the value of `y` that's declared right above it, in this case I get another error that tells me that closures can only be coerced into function pointer types if they do not capture any variables.

```rust
fn main() {
    let y = 10;
    let local: fn(i32) -> i32 = |x| x + y; // Error: closure captures `y`
}
```

By the way, this makes sense when you think about what you're asking for here: `local` is just a function pointer—it's just the address of some instructions to execute. But on this line, you're trying to store inside of `local` not just the address of some instructions to execute, but also the value of `y`. `local` is just a pointer; it has no place to store `y` for you, so this doesn't work. If you do want a way to abstract over closures that may or may not have captures, you need something more powerful: you need a trait object like `Box<dyn Fn(i32) -> i32>`, but that's a topic for another video.

So what's going on here? We just learned that all functions in Rust have different types. How do we make sense of that, and what does it mean? What do we gain? We'll talk about that soon, but how does it fit into our mental model of type systems and data in our program? I think the following illustration is pretty interesting and helpful. Warning: this next section contains some original thought, and it's possible that not everything I'm going to say is going to be true down to the letter of the law in Rust, but regardless, I think it's valuable food for thought.

Here are our old friends `f` and `g` as they exist in our Rust code. Before these functions run at runtime, they undergo a very important transformation: the compiler takes them and transforms them into machine code that has equivalent behavior to our Rust code. These machine code instructions end up in the final binary of our program and get loaded into memory when our program runs, at which point they are data living in memory just like all of our other data. Well, not *just* like all of our other data, because they're executable code, but they're still made of zeros and bytes, they live in memory, and they take up space. We use types to describe the shape of data that lives in memory, but if these functions and all of the bytes that make up their instructions are just bytes that live in memory, then we have to ask ourselves: what is the type of those bytes?

Well, the bytes that make up that top function `f` and those bytes at the bottom combine to form values of their respective unnamable types. If you've been paying close attention, you might realize that functions actually have types that are not nameable. So it's more like the bytes in that top function are of type *something*, and the bytes in that bottom function are of type *something else*, and then `f` and `g` are like global constants that are the one and only values of those types in our program.

What can we say about these two unnamable types? They're different types, that's for sure. They're also zero-sized (ZSTs)—which I haven't mentioned yet. They don't actually contain the instructions for your function in a physical runtime struct layout; they just kind of name them. So they're zero-sized, and in that sense, they only exist at compile time. Otherwise, they're just these kind of opaque, unknowable things that we can't really get at except through the traits that they implement, including the `Fn` traits.

If you squint, you can kind of think of the `Fn` traits as the ABI for calling a function. We don't know exactly what's inside the function, but we can call it as long as we know how to set up everything according to the calling convention. Personally, I think this is a really, really elegant design for function types. It's not like in other languages where functions are just this magical thing you can call because you just can (because they're a language feature) and then maybe there's some other abstraction for implementing your own callable things. In Rust, functions are just these weird values of opaque type that you can call because they implement the `Fn` traits. I think that's pretty cool, and it feels like a nice grand unified theory of function calling that other languages don't execute as cleanly.

What's the point? Are we just here to geek out about language design? I've been promising you a practical application, and it's time! In order to understand the practical benefits of this design, first we're going to look at another language that does things differently in a way that leads to problems, and that language is C++. To give C++ a little bit of credit, it inherited a lot of the decisions I'm going to talk about here from C, and in many ways when C++ came along, it did the best that it could, but it still ended up in a situation with some unfortunate problems.

Let's take a look: really quick, here are two functions `f` and `g` translated into C++.

```cpp
#include <type_traits>

int f(int x) { return x + x; }
int g(int x) { return x * x * x * x; }

// In C++, these have the exact same type:
static_assert(std::is_same_v<decltype(f), decltype(g)>);
```

Right off the bat, we can see that `f` and `g` have the same type, so the `static_assert` succeeds: the `decltype` of `f` is the same as the `decltype` of `g`. What is that type? Well, it's kind of a mouthful to get the name of a type at runtime in C++, but the name of the type of `f` is this `int(int)` signature representation. If you're not as used to C++ syntax, the second `int` here is the parameter of type `int`, and then the first one is the return type `int`. You can see that the type of `f` doesn't refer to `f` itself in any way—it's just this kind of abstract representation of the signature of `f`. So it makes sense that the types of `f` and `g` are the same: they're both just this `int(int)` type.

How does this become a problem? It becomes a problem when you start talking about higher-order functions—in particular, functions that take other functions as arguments. Imagine a function like this in Rust that takes in a function as a parameter, and the function has to have the same signature that we've been talking about for the whole video: `i32 -> i32`. You see that in the body we just call it five times with the numbers 0, 1, 2, 3, 4 and sum up the answers:

```rust
fn calculate<F: Fn(i32) -> i32>(func: F) -> i32 {
    (0..5).map(func).sum()
}
```

If we take this function and translate it into C++, here's what it looks like:

```cpp
template <typename F>

int calculate(F func) {
    int sum = 0;
    for (int i = 0; i < 5; ++i) {
        sum += func(i);
    }
    return sum;
}
```

In C++20, this can cause problems—particluarly performance problems—when we pass around functions naively in C++. In order to see it in action, I'm going to ask you to come with me to my favorite website: Compiler Explorer.

So here we are on Compiler Explorer! We have some C++ code on the left and we're running it through the Clang compiler, and on the right we have the x64 assembly that Clang generated. Down in `main`, I want to call `calculate` with `f`. Remember that `calculate` takes the numbers 0, 1, 2, 3, 4, calls our function with each of them, and then adds up the results. We should get 20 here because `f` basically just doubles its input, so we're basically just adding up the numbers 0, 2, 4, 6, and 8.

Look at what happens in the generated code: right off the bat, we can see that the function template `calculate` that we wrote was instantiated with a parameter of function pointer type (`int(*)(int)`). By the way, you might be curious where the pointer comes from because we didn't take the address of anything in our code. C++ has a quirk where when you pass a function by value to another function, it undergoes a process called decay where it just kind of implicitly becomes a pointer. So that's what's going on there, but already this should raise some suspicion.

The C++ compiler had to stamp out an instantiation of `calculate` that works for *any* function pointer, not just for `f`, because the type of `f` doesn't say anything about `f` itself—it only describes the signature of `f`. So when we pass it to `calculate`, the compiler substitutes in the types and then it has to generate code that works for any function with that signature. As a result, you can see that inside of the body there are `call` instructions where the operand is a register like `rbx`. What that means is that we are calling into some unknown code whose address lives in the register `rbx` because that's where our function pointer parameter ended up.

This is called an indirect call because we're calling into code where we don't know what it does or even where it is ahead of time. This prevents your CPU from doing clever things like instruction prefetching, but perhaps more importantly, it prevents the compiler from being able to see inside the function that it's calling so that it can do optimizations like inlining—so that it can collapse the body of `calculate` into something much simpler. Think about it: we're passing in a specific function by name to `calculate`, but because of C++'s type system, the compiler has to generate code that's as if it has no idea what function we're passing in!

Notice also that the compiler has to generate code for the function `f`, even if we mark `f` as `static`, which among other things tells the compiler that `f` doesn't really have to appear in the final binary and it's okay if it's optimized out completely. But it *can't* be optimized out completely because we need to be able to take its address to pass it into `calculate` here. This all stems from the fact that in C++, function types don't contain any information about what function it is; they only know what signature it is. When you pass them around, you have no choice but to call them indirectly.

The typical workaround for this problem in C++ is to wrap the function you want to call in a Lambda expression:

```cpp
calculate([](int x) { return f(x); });
```

Lambdas in C++ behave much more like function items in Rust, where each and every Lambda expression has a different type. Look at what happens: our `calculate` template is now being instantiated with this Lambda that lives inside the `main` function. Just like in Rust, Lambdas in C++ have an unspellable type, but you can see that we're instantiating `calculate` with a Lambda type now, and a Lambda type knows exactly what code it represents. Now the compiler is able to see straight through this function that we're passing in, and you see that it has optimized the function body away completely: it calculates the answer at compile time and just returns 20 without having to do any work at runtime besides just produce that return value.

This is what we want! This is a very common optimization technique in C++ where even if you just want to pass a function somewhere verbatim, you still have to wrap it in a Lambda that just forwards to that function so that you get the codegen that you want. This is a very common situation in C++ where the shorter, easier, more beautiful way of writing something is actually worse for subtle technical reasons, and you have to learn all these little tricks that make your code a little bit uglier and a little bit less natural to read and write just to make it go faster.

So that's the situation in C++. I'm sure you can already see where this is going, but let's go look at the situation in Rust and see how it compares. Don't worry, there will be a surprise or two!

Here's the exact same code in Rust:

```rust
#[inline(never)]
fn calculate<F: Fn(i32) -> i32>(func: F) -> i32 {
    (0..5).map(func).sum()
}

fn f(x: i32) -> i32 {
    x + x
}

fn main() {
    let result = calculate(f);
    println!("{result}");
}
```

I have my `calculate` function marked `#[inline(never)]` just so that `calculate` itself does not get inlined, so we can see what's going on. Then I have our old friend `f` right here. Down in `main`, I'm going to pass `f` into `calculate`. Immediately, you can see over in our generated code that passing the function name into `calculate` is enough, because `f` has a unique type that unambiguously identifies the code inside the function `f` here! When `calculate` is monomorphized with `f` as a parameter, the compiler knows exactly what code we're talking about, and it can optimize away the loop and all the gross stuff in the function completely, just based on the function name.

Now, if we wanted to, we could wrap this in a closure like we did in the C++ version:

```rust
calculate(|x| f(x));
```

You see that the result is the exact same in Rust. The simple, beautiful thing is good enough already!

The last thing I want to mention before we go is that I've been spinning this as a good thing because I think it generally *is* a good thing that named functions all trigger their own special monomorphizations. But there's no such thing as a free lunch, and I also need to mention that having many, many monomorphizations can bloat your program, be bad for compile times, and be bad for your final binary size, which can have performance problems of its own.

I want to show you one more trick that `rustc` has up its sleeve to help you out here. Remember `f_prime` from earlier? It has the same body as `f`.

```rust
fn f(x: i32) -> i32 {
    x + x
}

fn f_prime(x: i32) -> i32 {
    x + x
}
```

If I pass `f_prime` into `calculate` instead of `f`, look over at our generated code: we have a function called `calculate`, we have a function called `f`, and we have `main`. What happened to `f_prime`? The compiler has recognized that `f` and `f_prime` are exactly the same, so it has decided that it only needs to generate code for `f`, and `f_prime` will just be a synonym for `f`. Even though I'm actually using `f_prime`, it's recognizing that `f_prime` and `f` are the same, and it's just changing my calls to `f_prime` to be calls to `f` instead!

To prove that that's happening, let me change the body of `f_prime` so it is different:

```rust
fn f_prime(x: i32) -> i32 {
    x + x + x
}
```

Now I do get code generated for `f_prime` alongside `f`. If I take that extra `x` away again, it goes away again! Overall, this is a nice little countermeasure that the compiler does for you that might help in the fight against many monomorphizations of a higher-order function leading to unnecessary code bloat.

I recognize that it's not that common to write functions with identical bodies, but keep in mind that this little trick kicks in *after* optimization. If I change the body of `f_prime` to be `x * 2` instead of `x + x`, this ultimately boils down to the same machine code, even though it's different Rust code:

```rust
fn f(x: i32) -> i32 {
    x + x
}

fn f_prime(x: i32) -> i32 {
    x * 2
}
```

You see that I still don't have `f_prime` over in my output on the right because the compiler looks at functions after they're generated to see if they're identical. As always, the Rust language and the compiler have your back!

I hope that in this video I helped convince you that the way that Rust models functions in its type system is not only elegant and beautiful, but also helps you out in your everyday code. On a more general note, I just want to say how incredibly grateful I am for all the support that these videos have been getting. If you have any ideas for stuff that you'd want to do a deep dive on, let me know! Otherwise, I'll meet you in the comments section on this video, and I can't wait to see you in the next one. Bye for now!
