# Choose The Right Option

Hey, YouTube, we've all seen this thing: this is `Result`, `Rust`'s efficient, type-safe answer to exception handling in other languages. We all know it's powerful; you may even know there's like this question mark (`?`) thing you're supposed to use that makes it even more powerful. But for many `Rust` developers, it has this intimidating aura around it. Maybe it's the two type parameters, maybe it's the mere fact that code that needs to handle errors is more complex than code that doesn't, but in this video, I hope to give you a mental model for `Result` that shows that it's simpler than you might have thought, and then we'll also talk about some tricks for using it fluently. This won't be a `Result` tutorial from scratch, by the way—there are many great resources about `Result`, including the official `Rust` documentation—but I hope that you take what I present today as some added nuance for your existing understanding of `Result`. My perspective is just one perspective on things, and I hope this video helps you round out your own. So let's start just by looking at it. Here it is:

```rust
pub enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

And this is fairly similar to the real definition. Notice that there are no trait bounds on `T` or `E`; they're just whatever types you want. Just by looking at this definition, we can make an important observation about `Result`: it's a sum type, just like all other `enum`s in `Rust`. To demonstrate what that means real quick, let's substitute some types in for `T` and `E`. For our type `T`, I'm going to use `bool`. For `E`, I'm just going to use `()`. So let's write down all the possible `Ok` values of this `Result` type. So the set of all `Ok` values is `Ok(true)` and `Ok(false)`. Now if we take the cardinality of that set—in other words, if we count up the number of elements in that set—it's `2`. So set that `2` aside, and let's do the same thing for the `Err` variant. Well, the only possible `Err` variant is `Err(())`. There's only one possible error value, so what a sum type means is we can count up the number of possible values of type `Result<bool, ()>` by adding together all the possible `Ok` values and all the possible `Err` values. So that's $2 + 1 = 3$. So there are three possible values of type `Result<bool, ()>`. Now let me pause for a second: this particular example might remind you of another sum type in the `std` library, which is `Option`. If we look at `Option<bool>`, the set of all possible values of `Option<bool>` also has a cardinality of three: there are two possible `Some` values, and there's only one possible `None` value. In fact, not only do these types have the same number of possible values or inhabitants, they also share structural similarities. The `Ok` variant of `Result` kind of corresponds to the `Some` variant of `Option`, and an `Err(())` value is very much like the unit `None` variant of `Option`. So we can take this a step further and actually say that `Result` where the error type is a unit type (`Result<T, ()>`) is isomorphic to `Option<T>`. In other words, they can carry equivalent information as each other, and in particular, you can losslessly convert from one to the other and vice versa—more on that in a bit. Now, this isomorphism only exists between `Option`s and `Result`s where the error is a unit type, but if we step back and consider that relationship more broadly, I'm going to claim that `Result` is just a generalization of `Option` where there might be more than one way of saying `None` (or less than one way—stick around to the end). Taking that statement in the other direction, `Option` is just a special case of `Result` where there's only one self-explanatory reason that the value might be missing. Of course, there are some differences. One is that `Result` is `#[must_use]`, where `Option` is not, and some will argue that what I'm saying here is overly simplistic, and that's fair. But I hope to show you that this mental model can actually get you surprisingly far. To help this sink in, let's look at some `std` library APIs through this lens. So here's `HashMap::get`:

```rust
impl<K, V> HashMap<K, V> {
    pub fn get<Q>(&self, k: &Q) -> Option<&V> { ... }
}
```

`HashMap::get` takes a key and returns an optional reference to the value associated with that key. Now obviously, this can fail if the key isn't present in the map, so something the `std` library could have done is define an actual error type for this function—a unit `struct` called `KeyNotFound`—and return a `Result` from this function that explains the cause of the error. But notice here, there's only one possible cause of the error: the key wasn't found. There's only one self-explanatory reason this function can fail, so it's a little clearer and a little less noisy to return an `Option`, which conveys either success or failure for some reason that's probably obvious to the caller. On the other hand, look at `from_utf8` from the `std::str` module:

```rust
pub fn from_utf8(v: &[u8]) -> Result<&str, Utf8Error> { ... }
```

This takes a `u8` byte slice and converts it to a `&str` slice if and only if the bytes are valid UTF-8. Now this function could have returned an `Option` instead of a `Result`; it could have returned `Some(&str)` if the conversion was successful, and `None` if it wasn't. But there is more than one reason why some bytes might not be valid UTF-8—in fact, there are basically infinite reasons. So not only would it be frustrating as the caller to not be able to see what went wrong, it would kind of just be dishonest to use `Option`, since `Option` says "hey, I don't have a value to return to you and you implicitly understand why." Instead, this API returns a `Result` where the `Err` variant holds a type that identifies which of the infinite possible reasons it was that caused this function to fail. So we should model our APIs in the same way, and you might pause for a moment and reflect on what functions you've written that return `Option`s that should maybe return `Result`s instead, and vice versa. A rule of thumb is that if you write a function that returns `None` along multiple separate paths, that probably means there's more than one reason you're returning `None`, and you should maybe capture those multiple reasons using a `Result` with more than one state in its `Err` variant. On the other hand, if you have a function that can fail in only one obvious way—see this function that tries to fetch from a database and fails with an error saying it wasn't there—it might be cleaner to just use `Option` instead. Although, for the record, I personally have actually written code like this where I wanted my function signature to be more self-documenting, so I returned a `Result` with a unit error type, which essentially amounts to returning an `Option` but giving `None` a better name.

```rust
// Conceptually an Option with a named unit error:
pub fn fetch_user(id: u64) -> Result<User, UserNotFound> { ... }
```

Since we're talking about `Result` and `Option` sort of being two flavors of the same larger concept, let's touch on converting between them. So while `Result<T, ()>` with a unit error is isomorphic to `Option<T>`, that's not generally true for all possible error types. In general, `Result` can hold more information than `Option`, so in general, converting to an `Option` from a `Result` is going to be lossy, and you do it with the `ok()` method. You can read this method as "give me the value inside the `Ok` variant," which returns you an `Option<T>`. And this makes sense in our new mental model: there's only one obvious reason this function can fail, and thus if you have an `Ok` value, you get `Some(T)`, and if you don't, you get `None`. On the other side, if we want to convert an `Option` to a `Result`, we generally also need to provide extra information about what should go in the `Err` variant if the `Option` doesn't have a value. `ok_or_else` is usually a good default, since it only computes the error value if it's actually needed, but `ok_or` can be simpler and cleaner if your error type is trivially cheap to construct.

```rust
let res: Result<i32, String> = Ok(42);
let opt: Option<i32> = res.ok();

let opt_val: Option<i32> = None;
let res_val: Result<i32, &str> = opt_val.ok_or("missing value");
```

So now that we have this mental model in mind, let me get some practice using `Result` effectively. For this next section, we're going to be working with a function called `fallible` that takes a `u8` and returns a `Result<String, E>` for some error type `E`. For extra credit, pay attention to which parts of this next section would be different and how if we were using `Option` instead.

```rust
fn fallible(val: u8) -> Result<String, E> { ... }
```

So let's say that I have a newtype `struct W` that just wraps a `String`, and I want to write a constructor for `W` that takes a `u8`, calls `fallible` on it, and uses that as the inner `String`. Here's `fallible` as a reminder, so clearly this constructor can fail because it's calling `fallible`, which can fail, so it needs to return a `Result<Self, E>`. And now the implementation is straightforward: this is just a `map` that wraps the returned `String` in `Self` if it's there, and returns the error that occurred otherwise. Pretty simple.

```rust
struct W(String);

impl W {
    pub fn new(val: u8) -> Result<Self, E> {
        fallible(val).map(W)
    }
}
```

Now let's see what happens if we want to add another parameter and call `fallible` on it as well, and store that in `W` alongside the first string. Our implementation no longer works, obviously, so how do we now deal with two `Result`s, both of which could individually fail? Well, one option is to write it like this, chaining one `fallible` after another in this sort of combinator mess. This isn't terrible, but you could definitely see this getting out of hand, especially if we needed to, you know, add another parameter at some point. It would be nice if there were a better solution. Now, if you've used `Result` before, you're probably yelling at your screen right now, and I know exactly what you're thinking: you're thinking, "If only we were writing Haskell and we could use `do` notation in the `Either` monad!" And honestly, you have a really good point. Haskell has some very powerful syntax called `do` notation, where after you start a block with the keyword `do`, you enter this context where in this specific situation you can chain fallible computations together in a way that's really easy to write. You see on the right here, I have a fallible computation on `x`, and then there's this backwards arrow thing (`<-`), and I'm sort of sticking that value into the name `x'`. But the cool thing here is that the type of `x'` is just `String`, even though it's the result of this computation that can fail. When the compiler sees the backwards arrow, it inserts some code behind the scenes that reaches inside the fallible result and extracts the success value if it succeeded, or it short-circuits the entire block if it fails. And then the same thing happens for `y'`, so we get to use `x'` and `y'` happily as if no failure happened, and then on the last line we just create a `W` and wrap it in a success result, which is what Haskell's `return` function does in this context. So we get to write code almost as if no failure can happen at all, and the backwards arrow handles the boilerplate of short-circuiting if any of the fallible computations fails. `do` notation is super cool, and it can do way more than just this—you should go learn about it, by the way. Also, for completeness, Haskell happens to have a cleaner way of doing this exact thing using applicative, but for our purposes today, it would be really nice if there was something akin to this backwards arrow that we could use in `Rust`. And yeah, there is: it's spelled `?`. The question mark (`?`) is a unary postfix operator, so you use it like this, and for `Result`s, it desugars to something a lot like this:

```rust
// The ? operator roughly desugars to:
match operand {
    Ok(val) => val,
    Err(err) => return Err(From::from(err)),
}
```

If the operand is `Ok`, we unwrap it; and if it's an `Err`, we return from the entire function we're in using the error value. Keep in mind the `From::from` on the return value—more on that later. Note that this whole `match` expression is of type `T`, the type inside the `Result`. If it's `Ok`, we reach in and grab the `T` out, so the `Ok` arm has type `T`, and then the `Err` arm diverges, so it doesn't really matter what its type is, since it never has to produce a value for this expression since we're just returning from the whole function anyway. Although if you're interested, its type is actually `!`, which is pronounced "never". It's `Rust`'s bottom type, which is a type with no possible values, and it is a subtype of every other type in the type system, so it can implicitly convert into anything you need it to. Anyway, let's take the question mark (`?`) back to our example. We can rewrite it like this, using the question mark (`?`) to just unwrap or return our fallible results:

```rust
struct W(String, String);

impl W {
    pub fn new(x: u8, y: u8) -> Result<Self, E> {
        Ok(W(fallible(x)?, fallible(y)?))
    }
}
```

Go back and compare this to the Haskell code if you're interested; it's strikingly similar, but in `Rust`, the question mark (`?`) is slightly more powerful than Haskell's backwards arrow thing in an important way: it's an operator, so you can use it anywhere you can write an expression. In particular, we can use it here while we're already in the process of building up an `Ok` value. Why not? One last thing on this example: let's say we're generalizing `W` to take a slice of `u8`s, and we want to store a `Vec` of `String`s, the result of calling `fallible` on each one of the `u8`s. So how would we do that? Well, we can get started like this: we can iterate over the `u8`s and call `fallible` on each one, but then what? Then we have an iterator of `Result`s. So how do we collect that into a `Vec` of `String`s? Well, `Result` has another trick up its sleeve: it implements this:

```rust
impl<T, E, V> FromIterator<Result<T, E>> for Result<V, E>

where
    V: FromIterator<T>,
{
    // ...
}
```

This is a mouthful, so we'll walk through it. If you're unfamiliar, the `FromIterator` trait is what powers the `collect` method. So what this implementation is saying is, if you can collect an iterator of `T`s into a `V` (for example, an iterator of numbers into a `Vec`), then you can also collect an iterator of `Result<T, E>` into a `Result<V, E>`. And the behavior of that is that if all the `Result`s are `Ok`, you get back an `Ok(V)`, but if any of them fails, the whole thing fails, and you get back an `Err(E)`. Note that this is similar in spirit to building up a `Vec` by using `?` on each of the `Result` numbers before pushing them into the `Vec`. So this is a super useful `impl` that `Result` has—and `Option` has it, too! So back in our example, all we have to do is call `collect` on our iterator (note that the turbofish type inference does usually need a little bit of help here), and then we construct `Self` with it, featuring our trusty question mark (`?`):

```rust
struct WVec(Vec<String>);

impl WVec {
    pub fn new(inputs: &[u8]) -> Result<Self, E> {
        let strings: Vec<String> = inputs
            .iter()
            .map(|&x| fallible(x))
            .collect::<Result<Vec<String>, E>>()?;
        Ok(WVec(strings))
    }
}
```

I want to round out this discussion by talking about how to throw together a quick and effective error type for your functions that return `Result`s. This will just be a very basic demo, and it's going to have some issues if you're designing a real error type, especially for a library. I really recommend you do your homework on how to do it well; I recommend starting with this fantastic article, *Study of std::io::Error*. So to power this next example, imagine a type called `Node` that's a node in like a tree data structure. It has one method for getting its parent:

```rust
impl Node {
    pub fn parent(&self) -> Option<Node> { ... }
}
```

Note that this method returns an `Option`, which makes sense because there's only one way it can fail: if the node doesn't have a parent (in other words, if it's the root). Now imagine we're trying to write a function called `grandparent` that takes a `Node` and calls `parent`, and then calls `parent` on the result of that to get the original node's grandparent. What should this function return? Well, we could start by returning an `Option`, and we could implement it like this (note that the question mark `?` works for `Option`, too):

```rust
pub fn grandparent(node: &Node) -> Option<Node> {
    node.parent()?.parent()
}
```

But this isn't really the best version of this API. The function we're using internally can only fail in one way, but we are calling it twice, so we can fail in two ways. If we rewrite it this way and then count the question marks (`?`), we can see that clearly:

```rust
pub fn grandparent_explicit(node: &Node) -> Option<Node> {
    let p = node.parent()?;
    let gp = p.parent()?;
    Some(gp)
}
```

So assuming our caller might care about how this function failed—and they might—we should return a `Result` where the error is a type with two possible states, since we can fail in two ways. The easiest way to do that is to write an `enum` with two unit variants. I've done that here; I'm also going to alias this error type to `GE` just to save space on screen:

```rust
pub enum GrandparentError {
    NoParent,
    NoGrandparent,
}

type GE = GrandparentError;

pub fn grandparent(node: &Node) -> Result<Node, GE> {
    let p = node.parent().ok_or(GE::NoParent)?;
    let gp = p.parent().ok_or(GE::NoGrandparent)?;
    Ok(gp)
}
```

So back in our function, all we have to do is map the `Option`s to their respective errors using `ok_or`. Now this function returns as much information to the caller as might be useful to them. Remember, if they don't need it, they can always easily throw it away by converting the `Result` to an `Option` on their end, but if we don't return them the information in the first place, they can never get it if they do need it. So it's always better to return more information than less if there's a chance someone somewhere will care. Moving on: now let's say, for a very contrived example, that we're writing another function where we want to call `grandparent` and then write the resulting node to a file. So you see, we're calling `grandparent`, unwrapping it with `?`, then writing it to a file, propagating out any errors also using `?`. So what kind of error type do we need in order to make this work? Well, we're dealing with two totally different types of errors here: the first line might throw an error of type `GE`, and the next line might throw an error of type `std::io::Error`. So what does `LogGPError` need to look like? Well, using our intuition about sum types, the possible states for our `LogGPError` are any of the possible states of `GrandparentError` plus any of the possible states of `io::Error`. So an `enum` of the two is the correct choice:

```rust
pub enum LogGPError {
    Grandparent(GE),
    Io(std::io::Error),
}
```

Now in order to seamlessly support the question mark (`?`) like we want to, we also need to implement the `From` trait for both of these sub-error types so that they can convert into `LogGPError` when we use the question mark (`?`)—remember that sneaky call to `From` that we saw in the question mark (`?`) desugaring! So we can easily do that with the `derive_more` crate by deriving `derive_more::From`. If you want to be a better `Rust` citizen, though, your error types should really implement the `std::error::Error` trait, which we haven't even talked about yet and is itself maybe a subject for another time. But instead of using `derive_more` here, I personally would use the `thiserror` crate to derive a bunch of nice trait implementations all at once:

```rust
use thiserror::Error;

#[derive(Error, Debug)]
pub enum LogGPError {
    #[error("grandparent error")]
    Grandparent(#[from] GE),
    #[error("i/o error")]
    Io(#[from] std::io::Error),
}
```

This one derive macro handles your implementation of the `std::error::Error` trait, those same implementations of `From` that we were getting from `derive_more` a moment ago, and also implementations of `Display`, which are customizable with these attributes. This isn't really a `thiserror` tutorial, so there's plenty more to learn here, but I'll leave it at that. One thing I'll note is that `thiserror` actually complains here that we haven't implemented `Error` for `GE`; it wants us to do that so it can do some fancy stuff like tracking error sources and backtraces, and I'll leave this as an exercise for the viewer. But I'll point out that this is a good reason to proactively use `thiserror` on your error types even if you don't need it right now, since people using your type downstream might want it.

But what if I don't want to write this type at all? I'm sick of all the boilerplate and just want to write a function that can fail in a few different ways without having to tediously write `enum` variants for all of them. Well, there's another popular crate called `anyhow` that gives you exactly this ability. You don't need to tell it exactly what errors you might return; it'll dynamically work with any error type that implements the `std::error::Error` trait. Using `anyhow::Error` is a bit like using `Box<dyn std::error::Error>`, but it's a bit better: you can attach context to errors for better debuggability, and also `anyhow::Error` is the size of a thin pointer, whereas `Box<dyn std::error::Error>` is a wide pointer. `anyhow` does this by implementing its own vtables for a clever performance trade-off I hope to talk about in more depth another time. But anyway, a lot of people swear by the `anyhow` crate. Personally, it can be convenient, but I don't mind a little boilerplate, and I much prefer the type safety and robust self-documentation that explicit error types give you. But you should choose your own adventure!

The very last thing I want to mention before we end is, what if you need to use `Result`, but your code can't actually fail? This can happen when you're implementing a trait. For example, take the `FromStr` trait, where there's an associated `Err` type and a function that returns a `Result` that uses that error type:

```rust
pub trait FromStr: Sized {
    type Err;
    fn from_str(s: &str) -> Result<Self, Self::Err>;
}
```

Now let's say I want to implement `FromStr` for a type where `from_str` cannot fail. You see in the body here, there are no question marks (`?`); there's no way this function can produce an error value. So what do I use for my error type? Well, one option is `()`, but using `()` isn't quite true: `()` has one possible value, but my error type should have zero possible values. Well, the `std` library has a type defined for just this situation: it's called `Infallible`, and it's an `enum` with zero variants, meaning there are zero possible values of this type:

```rust
pub enum Infallible {}
```

It's kind of a sibling of `!`, and together they are `Rust`'s bottom types. So let's use `Infallible` for our error type:

```rust
use std::convert::Infallible;
use std::str::FromStr;

struct AlwaysValid(String);

impl FromStr for AlwaysValid {
    type Err = Infallible;

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        Ok(AlwaysValid(s.to_string()))
    }
}
```

This accurately captures the fact that there are zero possible states of our error variant. To bring this discussion full circle, let's see how that manifests in `Result` itself. A `Result<bool, Infallible>` has two possible `Ok` values and zero possible `Err` values. $2 + 0 = 2$. So `Result<bool, Infallible>` has two possible states. We've sort of deleted the `Err` variant using `Infallible`, and our `Result` type is now isomorphic to `bool`! Thanks for watching! I hope you learned something new about `Result` or gained some new perspective on something you already knew. I'd love to hear from you in the comments, and I'll see you next time!
