# Comprehending Procedural Macros

Hello, nice to see you! It's been a while. I thought I'd do one about procedural macros in `Rust`. Now, this is a topic that's often regarded as a little scary, a little advanced, but I hope to show that if you take some time to build a really strong mental model for it, you'll find it's actually very simple. As our little project for this video, we're going to implement a macro that lets you write comprehensions from `Python` in your `Rust` code. If you're not familiar with this `Python` feature, don't worry—we'll cover it in detail, but basically it's a concise syntax that lets you iterate over an iterable while doing a `map` and optionally a `filter` at the same time. We're going to write a macro that consumes this `Python` syntax and generates `Rust` code that has the equivalent behavior. I like this example because it's kind of flashy, it's something you can use in everyday code, and as I hope to show you, it's actually really easy. So if you just want to see the implementation, feel free to skip ahead, but if you're sticking around, I want to spend some time building up a strong intuition for the problem we're about to solve before we get started. So let's look at this term procedural macro.

Now, procedural macros exist alongside another type of macro called declarative macros or macros by example. These are often considered like easier than proc macros, and there are certain ways in which they're less of a hassle to deal with than proc macros, but I actually think the mental model for proc macros is simpler and easier to understand. We're going to mostly gloss over these for the rest of the video. Note that you can actually get pretty close to implementing `Python` comprehensions just using declarative macros—you have to make some compromises on syntax. I encourage you to try it. Next, within the world of proc macros, there are actually three kinds: there are function-like macros, derive macros, and attribute macros. Our macro for today is a function-like macro. Derive and attribute macros are similar to function-like macros in a lot of ways, and the intuition we'll build today definitely still applies to them—they just differ slightly in their semantics. This is the last time I'll mention them in this video.

So what are these things? What's a macro at all? Well, Wikipedia says a macro is a rule or pattern that specifies how a certain input should be mapped to a replacement output. Okay, I mean that kind of sounds like a function, right? There's maybe a subtle difference here with this idea of replacement: with functions, we usually think of inputs flowing in one side and outputs flowing out the other side, rather than the output replacing the input. But I'm here to encourage you to think of macros as precisely functions. They're just functions that operate a little bit differently than normal functions. For one thing, they execute at compile time, and for another, they're not operating on values like integers and strings—they're operating on your source code itself. `Rust` takes this very literally. Here's how you declare a procedural macro—it is literally a function from input source code to output source code:

```rust
use proc_macro::TokenStream;

#[proc_macro]
pub fn my_macro(input: TokenStream) -> TokenStream {
    // ...
}
```

This `TokenStream` type represents a series of bits of source code that the compiler is processing. The input is whatever you pass into the macro, the macro does stuff with that, and then returns whatever source code it wants the compiler to actually compile at the location where you called the macro.

Now, because we're operating on source code, it turns out that macros do behave a little bit differently than typical functions, which is of course the point of having them in the language at all: to behave differently than functions. So where a typical function declared as an `fn` item will be compiled into executable code that gets run at runtime, a macro will instead run at compile time and then expand into new source code that the macro returns, usually substituting the inputs to the macro into the output in some way. And this is really useful! There are certain abstractions that you can write with macros that you cannot write with regular functions, like a macro that checks a value and early returns if it's zero. You can't use a regular function for this because the `return` would just return from that function, whereas the macro injects the `return` into the current function. Another example is a macro that generates a type for you with a field inside that has a name that you provide. Now this example starts getting really interesting: taking input and generating brand new code for you without you having to write it yourself. This is one example of the broader concept of code generation, which is an extremely powerful concept that's also all around you whether you realize it or not.

As a simple example of code generation, you might imagine you're writing a game in `C++`. In this game, you have image files on disk you're going to use as textures at runtime. Something you might do to help with your development process is have a `Python` script that runs at build time and scans your asset directory and generates some `C++` code that you can compile into your project that has getter functions corresponding to every image you have on disk. The benefit of this is that you eliminate hard-coded paths and the risk of typos in your code, since the compiler will check that you're calling a function that exists, and it's more robust over time. Say you change your swamp to be an ocean instead: now when your `Python` script reruns, it will generate the name `ocean` instead of the name `swamp`, and you get compiler errors everywhere that you need to fix your code to use the new texture. So writing a `Python` script that writes `C++` for you might feel a little mind-bending, but it's a valuable way to greatly increase the robustness of your codebase.

So let's consider this `Python` script. Let's give it a name like `path_generator`. Now if `path_generator` had a function signature, what would it be? Well, it's a function from your asset directory to some `C++` code. Let's compare that to macros. Well, we already showed the function signature for a macro: it's a `TokenStream` to `TokenStream`. But I'm going to argue this isn't quite precise enough in our case. A macro is a function from some fairly arbitrary stuff to `Rust`. So the input is generally any kind of syntax we dream up, but the output is our target language. Let me compare that to another very well-known code generator: the compiler. A compiler takes input in some source language and emits code in some target language. Usually we think of the target language as machine code or some kind of bytecode, but the target language can really be anything. For example, `protoc`, the Google Protocol Buffers compiler, takes in `.proto` files and emits code in like whatever language you want—you can imagine it generating `Rust`. In that case, its signature is pretty similar to the one for macros. One last kind of code generator is you and I. At the risk of oversimplifying, our work is taking in a spec, often expressed in some kind of natural language, and translating it into a programming language. So my point here is it's code generation all the way down. Macros are just one flavor of what we're doing all the time, from us generating code in our IDEs to your processor taking machine code instructions and lowering them even further to microcode. All we're doing is composing functions that translate languages into other languages.

So we're here to focus on these two. If you squint, I hope you can agree that these are the same thing: a macro is just a special case of a compiler. It's a little micro-compiler, which you know makes the name unfortunate, but it's just a little compiler that runs as a small step inside the big compiler. So now that we know that we're talking about compilers, let's talk about those. So I'm saying that they're a function from source code to some target code, but most compilers are actually architected as sort of two compilers: they're split into a front end and a back end. The front end translates source code to some intermediate representation (like just an AST or LLVM, as the case may be), and the back end translates that into the target language. The full compiler is just the composition of those two functions. While we're here, I'll argue that a machine, like your computer or virtual machine, is a function from some kind of code to the side effects of executing that code, borrowing some `Haskell` terminology to talk about side effects. And now that we have compiler and machine, an interpreter is just the composition of a compiler and a machine: it's a function from source code directly to the side effects of executing that source code. Anyway, that's just an aside.

So let's look a little closer at these pieces. Your front end is going to handle parsing, among other things, but its main job is to take your source code and map it into your intermediate representation. Then the back end's job, among other things, is to take that intermediate representation and spit out code in the target language. So for our macro today—and I promise I haven't forgotten we're going to write one—we're going to use this tried-and-true architecture, and in particular, we're going to make sure we have a strong and well-thought-out intermediate representation to help us. So with all this preamble about how macros are compilers, we're ready to start talking about the one we're going to write. In order to do that, we need to very quickly learn everything there is to know about `Python` comprehensions.

All right, so what is this thing? As I hinted at the beginning, comprehensions are `Python` expressions that yield a sequence of values, specifically this value for every element (which I'm calling `x`) in a given iterable (which I'm calling `xs` here). Iterable is the `Python` term for something which in `Rust` we might say implements the `IntoIterator` trait. Roughly speaking, it's something you can loop over. So if the name `xs` refers to this list, then this list comprehension here will evaluate to a new list containing each element in `xs` multiplied by 2:

```python
[x * 2 for x in xs]
```

Notice I said list comprehension there—that's because this comprehension expression is wrapped in square brackets, which is the `Python` notation for lists. So this will eagerly evaluate to a brand new list. It's sort of like we're collecting the comprehension iterable into a `Vec`. If you change these to curly braces, this becomes a set comprehension, which yields a set, so we lose our duplicate 4s in the result:

```python
{x * 2 for x in xs}
```

If we change them to parentheses, we don't get anything yet—we just get this generator object, which will yield values lazily as we ask for them:

```python
(x * 2 for x in xs)
```

This is what we're always going to do in our `Rust` implementation: our comprehensions are just going to evaluate to an iterator, and you can always just collect that iterator into whatever collection you want afterward. So going back to the list just so that we can see one more thing: you can also add a filter predicate at the end, which will filter out any `x` that doesn't pass the test before doing the `x * 2`:

```python
[x * 2 for x in xs if x != 3]
```

So that's something we'll want to support.

So that's enough chat to get a feel for this feature, but to actually implement it, we're going to need a much more precise understanding. That is why I found this: this is the official and authoritative grammar for comprehensions in `Python`. This text on screen right now is literally used by `CPython`, which is the reference implementation of `Python`, in order to generate the code for its `Python` parser. That's right: the most popular `Python` implementation, during its build process, runs a tool that takes in a big grammar file and generates a parser from it that's written in `C`. Truly all the world is macros! Now this grammar file is great for a production-grade `Python` implementation, but for us, there's a lot of noise in here: there's some stuff about some fancy `Python` features, operator precedence stuff, special cases for each different kind of comprehension, whereas we're only going to have the one. So I took some liberties and I simplified this down into something more digestible for us. Pause the video if you want to study this—I just want to gain an intuition for it by using it to generate some comprehensions.

So I want a comp—that means I need to start with a mapping. Well, what's a mapping? A mapping is just an expression. I haven't defined expression here in this grammar, but use your imagination: it's a little piece of code that evaluates to a value. For our expression, we use `x * 2`. Next, I need a `for_if_clause` that starts with the literal keyword `for`, which we can do. Then I need a pattern. Pattern is a term I've borrowed from `Rust`—think a variable name in a `let` binding, but also think a destructuring pattern where you can, you know, unpack a tuple using a comma on the left-hand side of an equal sign. Here we'll just use `x` for our name. We can then follow that by zero or more additional names preceded by commas (the asterisk means zero or more). We'll skip that for now—I choose zero, so we're done with our pattern. Next, we need the keyword `in` followed by an expression; I'll choose `xs` for our expression. Lastly, we can do zero or more `if` expressions (note the star for zero or more). Before looking at this grammar file, I actually didn't know that you can list out multiple `if` expressions—they all just get combined with a logical `AND`. On a similar note, before we move on, you'll notice there's a plus next to `for_if_clause`. The plus means one or more, in contrast to the star, which means zero or more. Now I didn't mention the "or more" part, and that was intentional: you can chain `for_if_clauses` together in a comprehension in `Python`, and it ends up flattening nested structures. We could definitely support that in our proc macro, but this video is already going to be long enough without that, and it does make things somewhat more complicated. I encourage you to try it out, though, and I'll share my full implementation in the description.

Really quick, let me do one more. So I actually use `Python` to animate these videos, and let's say I wanted to put some colorful rectangles around some words that were on screen. The process might look a bit like this—I'll take a sip of water while this plays. So you can see that this one's a bit more complicated: we're destructuring a tuple in our pattern, we're iterating over a list literal that's written out directly in the comprehension, and we're chaining multiple `if` clauses together at the end. So we've got the syntax down; now how do we expand these into `Rust` code?

Well, let's go back to our first example and walk through it. So we want to generate a `Rust` expression that evaluates to an iterator. We should probably start by figuring out how to iterate over the source iterable, `xs` in this case. To do that, we're just going to use the `IntoIterator` trait on `xs`. This is nice—this makes our comprehension behave basically just like a `for` loop. You can iterate using an iterator directly, or you can iterate over something like a `Vec` that knows how to convert itself into an iterator, and you can get an iterator of say mutable references by iterating over a mutable reference to the `Vec`. The `IntoIterator` trait is very slick—it's worth some study if you're newer to `Rust`. But there are problems with our macro expanding into this code: for one thing, we're using a trait method here, and that requires that the trait be in scope. We don't know where the user is invoking our macro, and we don't want to force them to have certain `use` statements present in order for the code our macro generates to be valid. This is a concern you need to keep in mind if your macro invokes methods of traits in general, although `IntoIterator` is automatically imported by the standard library prelude, so it'll most likely be in scope. But the other issue here is that it's possible that `xs` is of some type where there's another method called `into_iter`—maybe an inherent method or a method from a different trait—and so just calling `into_iter` is potentially ambiguous. So the solution is that we need to fully qualify the trait method call here. We're saying exactly which `into_iter` method we're talking about: the one from the `core::iter::IntoIterator` trait. We're even using a leading double colon (`::`) to make sure we're talking about the right `core`, the module that exists at global scope, in case we're expanding within some scope that has its own different module called `core`. Now I'm going to drop some of this just for screen space here, but fully qualifying your paths like this is an important best practice when designing the code that your macros generate:

```rust
::core::iter::IntoIterator::into_iter(xs)
```

Okay, what's next? Well, this comprehension is simple: we're just doing a mapping. So let me try that. We can just `map` this iterator where for each `x` we map it to `x * 2`, and that's about it. With that, we're actually done with this simple case, but we also need to handle the case where there's a filter going on. How do we do the filter first before doing the map? Well, `Rust` iterators have an aptly named `filter_map` method. The way this adapter works is that it takes in a function; that function takes an item of the iterator's type and returns an `Option` of a potentially different type, which the standard library calls `B`. As you can see at the bottom, the result of the adapter is an iterator over `B`. Anywhere where your function returns `Some(b)`, the resulting iterator will yield that value unwrapped from the `Option`, and anywhere where your function returns `None`, the resulting iterator will skip that value—it'll be filtered out. I remember finding this method kind of confusing at first. Think of it like the `Option` represents the `bool` of whether to filter out the value or not, and the contents of the `Option` are the value after being run through the map. So we need to adjust our closure here to first check our condition, and only if it's true return an `Option` containing our mapped value, otherwise returning `None`. The `then` method on `bool`s makes this incredibly convenient:

```rust
::core::iter::IntoIterator::into_iter(xs).filter_map(|x| (x != 3).then(|| x * 2))
```

So this works now. While we're here and after all that, I'm actually going to replace `filter_map` with `flat_map`. It's a bit of an aside, but `flat_map` is strictly more powerful than `filter_map`, and every call to `filter_map` can be replaced with `flat_map`. It abstracts the problem a little differently: it uses the `IntoIterator` implementation for `Option`, which is a very powerful and elegant tool in your toolbox. Understanding why `flat_map` is just a more general `filter_map` was a big level-up moment for me in my understanding of `Rust`. So I'm leaving this here in case you haven't thought about this before—have fun pulling the thread! In the meantime, we need to fix one more problem in our closure: right now this works if we do have a filter condition, but we've lost support for omitting the filter condition. The way I'm going to fix that is by not just using the filter condition here directly: I'm going to start this expression with a literal `true`, and then every condition provided we will chain off of that `true` with a logical `AND`. We're sort of folding over the conditions with logical `AND`, and we're starting with the identity for that operation, which is `true`. That makes it so that if there are no conditions, we just get `true` here, and this whole `flat_map` thing will optimize down into being equivalent to just the `map`:

```rust
::core::iter::IntoIterator::into_iter(xs).flat_map(|x| {
    (true && (x != 3)).then(|| x * 2)
})
```

So here's the shape of our generated code. It's time to actually implement this macro. Let's quickly meet some of the tools we'll be using.

Here's our diagram of the flow of our code. Now there are a couple of crates that you pretty much always use when you're writing proc macros—they're not required, but they're mainstays in the ecosystem. For our front end, we're going to be using the `syn` crate, which is basically a `Rust` parsing library that's designed to work well with proc macros. For our back end, we're going to use the `quote` crate. Quoting is a term borrowed from `Lisp`, but it refers to the ability to write out what looks like source code, but have it be interpreted as data—in our case, a `TokenStream` that our macro will output.

A quick word about our process: when you write your first proc macro, you're going to be tempted to skip this middle step. You're going to start tinkering with `syn` and `quote`, and you're going to start duct-taping things together, and your proc macro is going to quickly become overly complex and hard to work with. I find this kind of thing happens anytime I'm writing code in an unfamiliar problem domain: I get caught up in the little details of how things are going to work because they make me nervous because I don't understand them yet, and I come away with code that lacks any sort of well-thought-out design. So instead of falling into that trap, we are going to start by sketching out the representation of our problem: we're going to model the concept of comprehensions using `Rust` types, and then we're going to worry about parsing them, and then we're going to worry about code generation. I think we'll find doing things in this order leads to a very clean result. Let's crack open the IDE.

All right, so let's finally get into it. So all I've done here is I've created a new crate with `cargo new --lib`, and that's it. You can see here I have the starter code. I'm going to get rid of this—I'm actually going to keep the test case because that'll come in handy later—and the first thing I'm going to do is create a new crate that is kind of a sub-crate of this crate. And the reason I'm going to do that is that, in general, your proc macros need to be in their own crate, because intuitively the `Rust` compiler needs to build them first so that it can execute them while it's building your code that uses them. So we're just going to do `cargo new --lib comp_macro`, and that creates a subdirectory that's our new crate. And that is all I'm going to do for now in terms of setup. I'm not actually going to turn this into a proc macro crate yet—we're going to have to put some stuff in here eventually, but I'm not going to do that yet. And the reason is, like I was saying before, getting bogged down in all the proc macro details right off the bat is going to harm our larger design. So we're going to start by thinking through the actual problem we're trying to solve, and then we'll hook up all the proc macro stuff as it becomes relevant.

So I'm going to completely delete this stuff and I'm just going to paste in our grammar that we've talked about. So we're working on comprehensions. Oh, this reminds me: I actually have to go add this sub-crate as a dependency so that `rust-analyzer` knows about it and so it stops giving me that little squiggle. Okay, so yeah, we're going to start with my favorite part of programming, which is just sketching out some types that help describe our problem. So we're modeling `Python` comprehensions, and so our types that we're going to be writing are going to be about code. So it's going to get a little bit meta at a couple spots—I'm sure we'll make it through. So I'm going to start just by kind of transliterating this grammar into `Rust`. So I'm going to start with the top-level `Comp`. So `Comp`, as we've discussed, is just a mapping followed by one or more `for_if_clauses`. I'm just going to take off that plus because, as I mentioned earlier, we're not actually going to handle multiple `for_if_clauses`, although I encourage you to try it on your own. So `Comp` is a mapping followed by a `for_if_clause`—it has both, so that implies a product type, so a `struct`. If it was one or the other—so you'd have a mapping or a `for_if_clause`—that would imply a sum type, so an `enum`. But we don't have any of those in our grammar, so all of our types here are going to be `struct`s. Okay, so `struct Comp` is just a mapping followed by a `for_if_clause`. Now obviously these types don't exist yet, so I'll just sketch out a couple unit `struct`s:

```rust
pub struct Comp {
    pub mapping: Mapping,
    pub for_if_clause: ForIfClause,
}

pub struct Mapping;
pub struct ForIfClause;
```

There we go. So obviously we are done... but of course not really! So let's dive into these. A `Mapping` is just an expression—some arbitrary `Rust` expression that the user has typed in. That `Rust` expression is part of the model of our comprehension, so we need some way to represent that `Rust` expression in this `struct`. How do we do that? Luckily, there's a crate which I've already mentioned called `syn` that, among other things, provides types that model `Rust` syntax as data types with fields in them. Pretty much every piece of `Rust` source code you can imagine has a corresponding type in `syn` that represents that source code as a value. So by using `syn`, we get a huge leg up when we're trying to write code that describes code. So we're going to use `syn::Expr` here, and notice that if we click on it, you can see it's a huge `enum` representing all the different things an expression could be, with nested types representing all that stuff all the way down. `syn` is also going to help us with parsing, which is where many people start with `syn`, but notice that even before parsing, it's helping us model the problem our proc macro is trying to solve. One thing to notice is so far I'm not doing a `#[derive(Debug)]`, which normally I would just kind of do automatically as sort of a best practice, but you'll notice that I get a red squiggly when I do that, and that's because `syn` does not actually implement `Debug` for all of the types in there unless you add a special feature flag. The feature flag is `extra-traits`, and you'll notice when I add that, now this goes away and now we can `#[derive(Debug)]`. The reason that's not on by default is that having `Debug` implementations for all of `syn`'s many types adds a lot of compile time to `syn`, and that also adds a lot of compile time to your proc macro by extension. And unlike normal runtime code, once your proc macro is in a user's hands, the `Debug` implementations for the internal types are useless because the user can't interact with them in any way. So that compile time you've added is time wasted. So I'd recommend having this on during development of your proc macro if you need it, but consider turning it off when you're done.

So anyway, `Mapping` is just an expression, and that's it, so we have that. Now let's talk about our `ForIfClause`. So this is going to have a couple more things in it than just an expression: you notice we're going to start with the keyword `for`, then we have a pattern, and then the keyword `in`, and then an expression, and then this stuff. When we're designing a type to represent this, we need to think about what to store. You can imagine just storing all this stuff, like a `for` keyword and then a pattern, but this `for` keyword is not something that's useful to store. I mean, every `for_if_clause` is going to have a `for` keyword, so we don't need to write that down—it's just sort of implicit in this type. We're going to use it during parsing, but we don't need it after that. So instead, our first field is going to be our pattern. And then we don't need `in` for the same reasons we don't need `for`, but then we're going to have an expression, which is the thing we're looping over—we can just use `syn::Expr` for that. And then we have our conditions. Now I just have them kind of at the top level like this—I don't have a separate grammar rule for them—but I'm going to diverge from that here: I'm actually going to add a type for these, and we'll see why in a little bit (it's going to help us with parsing these). Now we need to sketch out a pattern. So in our grammar, which of course came from the `Python` grammar, there's support for like comma-separated names, which `Python` lets you do for unpacking tuples and stuff, but as you might know, `Rust` supports very sophisticated patterns. All variable bindings are actually patterns—even the simplest ones—but you can take this way further by matching on the structure of the thing you're binding to, to create multiple names that are in scope. So instead of modeling this more limited `Python` thing, we're once again going to take advantage of all the types in `syn` that can represent the full power of `Rust` patterns—we'll basically get all that power for free. So our pattern is going to hold a `syn::Pat`, and that is guarded behind another feature flag, which is `full`, because it's not as commonly used as something like expressions. So you'll find a lot of stuff like this in `syn` gated behind feature flags for the same reasons we talked about before. All right, now on to `Condition`. Looking up at our grammar, we just have an `if` followed by an expression. Once again, we're not going to store that `if` keyword, just the expression, so this is once again just a `syn::Expr`. And I forgot while I was writing this that we can actually have zero or more of these, so this is wrong as written right now: that implies we have to have exactly one condition. If we did an `Option`, that would be zero or one conditions, but we want zero or more, so that's a good spot for a `Vec` of conditions, which might be empty. So these are our types, and this is pretty concise and expressive, and you can see here the shape of our problem that we're solving very clearly, even though we haven't actually written any code that does anything yet. We can start to see how the pieces are fitting together:

```rust
pub struct Mapping {
    pub expr: syn::Expr,
}

pub struct ForIfClause {
    pub pattern: Pattern,
    pub sequence: syn::Expr,
    pub conditions: Vec<Condition>,
}

pub struct Pattern {
    pub pat: syn::Pat,
}

pub struct Condition {
    pub expr: syn::Expr,
}
```

So let's talk about parsing. So this is the process of taking some `Rust` tokens that we'll get as input to our macro and basically building a `Comp` struct out of them. So that might seem daunting, but the good news is we're already using the `syn` crate, and as I mentioned earlier, not only does that help us model our problem, but it's going to get us most of the way there parsing-wise. `syn` provides a very handy trait called `Parse`, and it provides a lot of great tools that work with things that implement `Parse`, and basically everything in `syn`, like our `Expr` and `Pat` types, implements `Parse`. So what we're going to do is we're going to implement `Parse` for all of our types by just parsing other pieces in order and deferring to `syn` for all the hard stuff. So let's start with an easy one, which will either be our `Mapping` or our `Pattern`—they're both just newtype wrappers around `syn` stuff. Let's do `Pattern`:

```rust
impl syn::parse::Parse for Pattern {
    fn parse(input: syn::parse::ParseStream) -> syn::Result<Self> {
        let pat = syn::Pat::parse_single(input)?;
        Ok(Pattern { pat })
    }
}
```

And let's take a look at this. So the only method inside the `Parse` trait is called `parse`, and it's a function from a `ParseStream` to a `Result<Self>`. It's a `Result` because parsing can fail if the input doesn't match what we're trying to parse. So what's this `ParseStream` thing? Well, to keep it brief, you can kind of think of this as like a queue of tokens. I say that because the way you work with it is going to be looking at the first element and figuring out if it matches something you want, and if it does, you consume that element, sort of conceptually popping it from the front of the list, and then your new front of the list is the next token. So that's a very vague mental model, but it's truly about all we're going to need here. `syn` is going to do a huge amount of the heavy lifting for us—we just need to understand that as we're trying to parse things, we are trying to parse them from the front of this `ParseStream`. And if we succeed, then that mutates the `ParseStream` to then point to the tokens after what we just parsed. That'll become more clear when we get to some of these more complex ones. But for `Pattern`, all we need to do is defer to the implementation of `Parse` for `Pat`. `Pat` specifically actually has a little wrinkle right off the bat, so maybe this wasn't the best one to start with, but here we are. I mentioned that most types in `syn` implement `Parse`, but `Pat` actually doesn't, because there are multiple ways to parse patterns in `Rust`. So an implementation of the `Parse` trait wouldn't know which one you want: basically sometimes you can have a bar (`|`) at the top level (that's if you're parsing a `match` arm or something), and other times you can't (like for a variable binding). So we're doing the latter. You can read more about this on your own, but basically we're going to use this function `parse_single`. So we're going to `parse_single` on our `input`, and then we just want to wrap that in our struct, so we just use `map` for that (or the `?` question mark operator). And that's patterns—now we can parse this struct using `syn`. Not the most interesting example, though, because it was so simple, so let me do `Condition` next.

So for this one, we're going to use `syn` to parse the expression, but first we need to parse an `if` keyword, and we'll come back to that—it's really easy. So let's start with our expression because we already know how to do that: we can just parse an expression using the `Parse` trait, and we get an `Expr`. We don't even need the turbofish here because `Rust`'s type system is so handy it can deduce that we need this to be a parse for `Expr`. So there we go. But again, before we parse this `Expr`, we need to consume an `if` token because we expect one, and if we don't see one, this whole condition should fail to parse. So `syn` lets you talk about individual tokens using this macro, capital `T!` token, that you're supposed to call with square brackets, and then you can just type the token that you want directly in here—it's very cute! The macro expands to whatever type `syn` uses to represent `if`, but you don't really have to care what that is. So this is the syntax for parsing a literal `if`. Now you'll notice that we need to use this `Result`, because if this fails because there wasn't an `if`, we want the parse of our entire condition to fail. So we could just do this:

```rust
impl syn::parse::Parse for Condition {
    fn parse(input: syn::parse::ParseStream) -> syn::Result<Self> {
        let _ = input.parse::<syn::Token![if]>()?;
        let expr = input.parse::<syn::Expr>()?;
        Ok(Condition { expr })
    }
}
```

Again, this is going to parse an `if`, and if it fails, we bail out. If it succeeds, then we move on, we parse an expression, and then we just wrap it in our `Self`.

Okay, let me move on to—let's do `Mapping` real quick, because we could probably do that in our sleep:

```rust
impl syn::parse::Parse for Mapping {
    fn parse(input: syn::parse::ParseStream) -> syn::Result<Self> {
        let expr = input.parse()?;
        Ok(Mapping { expr })
    }
}
```

Done!

Okay, let's do `ForIfClause`. So we already have a lot of the building blocks: we already know how to parse a pattern, we definitely know how to parse an `Expr`, we know how to parse one condition. We don't necessarily know how to parse a `Vec` of conditions, but we'll see how that goes when we get to it. Let's start with what we do know. So remember, we need to parse `for` first. So we're going to parse our `for` token, and then our pattern is just going to be `input.parse()`—we'll rely on type deduction to figure out what type we want. And then we're going to parse the `in` keyword, then we're going to parse an expression, relying again on type deduction, and then our conditions. So we don't exactly know how to do that yet—I'll just leave this as a `Vec`. Now let's talk about conditions: how are we going to do that? How are we going to parse a `Vec` of conditions? So we're going to have something like `for x in xs if y if z`. So we're going to do the `for`, do the `x`, do the `in`, do the `xs`, and then by that point, we're sitting here and our parse stream is right here. And basically, we want to just keep on parsing conditions while there are conditions to parse, and if we see something that's not a valid condition, that's fine—we'll just stop. But as long as we keep seeing things that could be conditions, we're just going to keep on parsing them and keep on adding them to this `Vec`. So we're going to write a little helper function here—it's going to be called `parse_zero_or_more`. It's going to take a stream and keep parsing things until it fails, and it will return everything it parsed. So it's going to operate on some `T` that implements the `Parse` trait, and it returns a `Vec<T>`:

```rust
fn parse_zero_or_more<T: syn::parse::Parse>(input: syn::parse::ParseStream) -> Vec<T> {
    let mut result = Vec::new();
    while let Ok(item) = input.parse() {
        result.push(item);
    }
    result
}
```

And what this is going to look like is: while let `Ok` of a thing—while parsing the input as a `T` works, add it to the result, and as soon as it fails (maybe because the parse stream ran out of things or because the thing that we parsed didn't succeed to be parsed as a `T`), then this loop will terminate and we just return `result`. And now we can use this little combinator here to tell `syn` that we want to parse zero or more conditions from our input, and you can see that the `Rust` compiler has figured out that we must be parsing conditions because we're later using this as a `Vec<Condition>`:

```rust
impl syn::parse::Parse for ForIfClause {
    fn parse(input: syn::parse::ParseStream) -> syn::Result<Self> {
        let _ = input.parse::<syn::Token![for]>()?;
        let pattern = input.parse()?;
        let _ = input.parse::<syn::Token![in]>()?;
        let sequence = input.parse()?;
        let conditions = parse_zero_or_more(input);

        Ok(ForIfClause {
            pattern,
            sequence,
            conditions,
        })
    }
}
```

And now we're in the home stretch! So all we have to do is parse our top-level `Comp`, which is really easy: we just parse a `Mapping` and then we parse a `ForIfClause`:

```rust
impl syn::parse::Parse for Comp {
    fn parse(input: syn::parse::ParseStream) -> syn::Result<Self> {
        let mapping = input.parse()?;
        let for_if_clause = input.parse()?;
        Ok(Comp {
            mapping,
            for_if_clause,
        })
    }
}
```

Done! Can you believe that? We can fully parse the comprehension into our intermediate representation now! It was super easy because we built it out of well-designed and composable building blocks, and that's about half our macro done. The next thing we need to do is, now that we have our intermediate representation, we need to generate `Rust` code from it.

So to help us with code generation, we're going to bring in the `quote` crate. Now `quote` is made up of two important pieces for our purposes: there's a trait kind of like `syn`'s `Parse` trait that's called `ToTokens`, and it allows you to turn types like ours back into token streams, which recall is the actual format of the code we need to generate. So this is a great fit for the back end of the little compiler that is our macro. The other tool that `quote` provides is a macro called `quote!` that lets you write what looks like `Rust` code inside of curly braces, but it's not real `Rust` code that's going to execute at the place where you write it—it's `Rust` code that you're talking about as data. The type of a `quote!` macro invocation is `TokenStream`, and the contents of that token stream are the `Rust` code that you pass to the macro. So you're basically saying, "Give me a token stream that represents this `Rust` code; don't actually execute this `Rust` code, just give me some data that represents it." And this process in general of treating code as data is called quoting, which as I mentioned a bit earlier is a term borrowed from `Lisp`. But another thing you can do with these macros is interpolate values, and the `quote` crate allows you to paste in values from a surrounding scope using the pound sign (`#`). And if the value you're pasting in implements the `ToTokens` trait, then `quote` will interpolate it in the resulting token stream by expanding it using `ToTokens`. So this, where you can sort of unquote values from the surrounding environment, is called quasi-quoting, and that's why if you go on the documentation for the `quote` crate, you'll notice it calls itself a quasi-quoting library.

Anyway, one more note about `TokenStream`: notice that this `TokenStream` type is from this crate called `proc_macro2`. The reason is that the regular `TokenStream` is a type that's provided by the compiler, and it's only available if you're actually inside of a proc macro crate. But that situation is pretty limiting, because it's useful to be able to do proc macro type stuff when you're not in an actual proc macro crate. I mean, recall that we're not even in a proc macro crate yet, because we haven't set that part up yet, but we still want to be able to have all of our logic exist in the abstract, sort of divorced from it having to be a literal proc macro that the compiler can invoke. And this will be the case for most of your proc macro code, so you'll find that most of the proc macro ecosystem is actually built on this crate, `proc_macro2`, which is just sort of a mirror of the compiler-provided `proc_macro` crate, and it provides conversions back and forth, but it's available in any context. So what you'll tend to do is, at the very beginning of your proc macro, you'll convert things into `proc_macro2` land and do all your stuff, and then only at the very end convert back to regular `proc_macro` to return control to the compiler. So that's exactly what we're going to do here. I like to just nickname this `TokenStream2` throughout my code—you're obviously welcome to wrangle this however you prefer.

Okay, so how are we going to convert `Comp` to tokens? Well, we already kind of discussed the shape of it, and so to remind us, it's going to look something like `::core::iter::IntoIterator::into_iter(sequence).flat_map(|pattern| (true && conditions...).then(|| mapping))`. So this is basically what our code is going to look like, and we can write something that looks quite a bit like this using the `quote!` macro. So let's just get started—I think this is going to go a lot more quickly than you might think. So I'll start just by unpacking here. The reason I need to do that is because when we interpolate things in using `quote!`, they just need to be identifiers—they can't be like `self.thing`. So if we want to refer to something on `self`, we need to borrow a reference to it—we'll see that in a second. So the way we'll do this, this `TokenStream` is sort of our return value, it's like an `out` parameter, and `TokenStream` implements the `Extend` trait, so we can just extend it with the result of `quote!`, which recall returns a `TokenStream`. So let's see how far we can get just audaciously kind of putting our code we want in here:

```rust
impl quote::ToTokens for Comp {
    fn to_tokens(&self, tokens: &mut proc_macro2::TokenStream) {
        let pattern = &self.for_if_clause.pattern;
        let sequence = &self.for_if_clause.sequence;
        let mapping = &self.mapping.expr;
        let conds = self.for_if_clause.conditions.iter().map(|c| &c.expr);

        tokens.extend(quote::quote! {
            ::core::iter::IntoIterator::into_iter(#sequence).flat_map(|#pattern| {
                (true #(&& #conds)*).then(|| #mapping)
            })
        });
    }
}
```

So let's see: we want `IntoIterator::into_iter`, we want the expression which I've called `sequence` up here (I think that's actually a better name, so we will rename that `sequence`), so we're substituting in the `sequence` in `Expr`. We want `flat_map`, and then we're going to start with our `true`, and then we want to substitute in our conditions. Now `conditions` is a `Vec`, and `quote!` can expand repetitions of things like we have with `Vec`, and here's the syntax for doing that: `#(&& #conds)*`. It might look a little strange, but it echoes the syntax for repetition in declarative macros if you've seen that, and this will take conditions and it will expand it out and call `to_tokens` on each thing that's inside of conditions. But recall that we don't just want to expand the conditions like in a row, because then we would end up with something like `x y z`, which would be a syntax error—we want to put a logical `AND` between each one. So we can actually just do that right here: so this is going to have a `true`, and then for each condition we have expanded out, joining each one with a logical `AND` beforehand. And then we just got to do our `mapping`.

Okay, so that doesn't quite work. So what's the problem here? Well, there are a few problems: the first is that we're using some of our strong types in here, and they don't support `ToTokens`, so `quote` doesn't know how to interpolate them. Now we could just unwrap them here, say like `let pattern = &pattern.0`, and now we get a different error because that one went away, but I would rather keep this strongly typed. So let's go ahead and fill in `ToTokens` for anything that's going to need it. So `Pattern` can implement `ToTokens`—I'll do that for `Pattern`—and all that's going to do is forward to `to_tokens` on the inner `pattern`. And same with `Condition` really, and then we get to do it for `Mapping`:

```rust
impl quote::ToTokens for Pattern {
    fn to_tokens(&self, tokens: &mut proc_macro2::TokenStream) {
        self.pat.to_tokens(tokens);
    }
}

impl quote::ToTokens for Condition {
    fn to_tokens(&self, tokens: &mut proc_macro2::TokenStream) {
        self.expr.to_tokens(tokens);
    }
}

impl quote::ToTokens for Mapping {
    fn to_tokens(&self, tokens: &mut proc_macro2::TokenStream) {
        self.expr.to_tokens(tokens);
    }
}
```

So you can see that this compiles now! I don't really like what we did with conditions: to me it's obvious that our `Pattern` converted to tokens would just be the underlying pattern converted to tokens, but `Condition`... you know, like it's not necessarily obvious to me that anytime we would want to splat out a condition, we would want to just do the underlying thing. And also partly this is for exposition, because I just want to show a different way to do this. Let's say we didn't want to implement `ToTokens` for a `Condition`. Instead, what we can do is something like this: so you can do actual work in here, let's say `conds = conditions.iter().map(|c| &c.expr)`, and you'll notice that our repetition thing still works with this lazy iterator, which is nice—we don't need to collect this or anything. And so that's it—we're actually done!

Except that we actually need to hook this up to be a proc macro now. So the very last thing to do is just to tell `Rust` we want this to be a proc macro, and then we actually have to write the actual proc macro function, which is going to be so easy—like, so easy! So the way that we do that is we add a little section here in `Cargo.toml`:

```toml
[lib]
proc-macro = true
```

And now the `Rust` compiler knows this is a proc macro crate. And then the actual macro—all that buildup—is just a function from input to output, where we have a `proc_macro::TokenStream` to a `proc_macro::TokenStream`, and we say `#[proc_macro]`:

```rust
use proc_macro::TokenStream;

#[proc_macro]
pub fn comp(input: TokenStream) -> TokenStream {
    let comprehension = syn::parse_macro_input!(input as Comp);
    quote::quote!(#comprehension).into()
}
```

And here's the other ones I didn't talk about: `derive` and `attribute`. If you don't choose one of these, you're doing a function-like proc macro, and the name of this function is going to be the name of the thing that your users type into their source code to invoke your proc macro. And so what is the body? Well, what is the body? We know that a compiler, which we're writing here, parses its input into some intermediate representation and then does codegen on the output. We already know how to do both of those things, so all we need to do is invoke the `Parse` trait and then invoke the `ToTokens` trait. So our comprehension is going to be `parse_macro_input!`, which is a macro from the `syn` crate (you can read more about it there). We're going to parse the input as a `Comp`, and the `syn` crate is going to do all the work of invoking the `Parse` trait, bubbling errors out of here, and then making sure we end up with a parsed value of the type we want. Then we need to take that comprehension and convert it into some tokens for our output, and the easiest way I know of to do that is just to `quote!` it. And you'll recall that `quote!` is going to be operating on `TokenStream2`, so we just want to convert that into a `proc_macro::TokenStream`. And that's it—this is our proc macro: parse the input and then like render the output. So this is it, we're done!

We probably need to talk about like actually testing this once or twice. This video is getting really, really long, so I don't want to spend a ton of time on this. You would spend a lot more time on this when you're actually writing this in the first place, but obviously like I've written this before and I know that this works. But basically we want to, for our tests, use `comp!`:

```rust
#[test]
fn test_comprehension() {
    let result = comp!(x + 1 for x in [1, 2, 3] if x != 3);
    let vec: Vec<_> = result.collect();
    assert_eq!(vec, vec![2, 3]);
}
```

And let's try some stuff! Let's do something silly like let the result be a `comp!` of `x` for `x` in `1, 2, 3`. Okay, so now you can see that we have an iterator back, which is pretty cool that this is done lazily, but we'd like to test it. So we can clearly just collect this into a `Vec`, and we can see that it's a `Vec` of `i32`, which makes sense. And let's `assert_eq!` our result with `1, 2, 3`—so we're literally just like copying the array, and yeah, it works! So let's do a mapping: we'll add 1 to each of them. So now you can see that where we wanted `2, 3, 4`, we got `1, 2, 3`—that's exactly what we would have expected. Now let's filter something out: let's say `if x != 3`, so we'll skip the last one, and yep, we're skipping the last one now. Let's also skip the second to last one—it should end up with just a `2`.

Okay, so that's a quick sanity test. Obviously you would test this much more thoroughly for real—I actually cut out like five more minutes of me just testing this in various ways, but I think we should call it here. This has been a really long, really fun video. I hope you learned something about procedural macros that you didn't know, whether it's what they are at all, or maybe just that they don't have to be scary. And thank you for sticking through to the end—I really appreciate it. Things have been busy for me, but I would like to keep making videos. If you want me to keep making videos, honestly the best way is to leave me a comment telling me that—your support and encouragement go a really long way. Also let me know if there are any topics in particular you'd like to hear my take on, whether they're `Rust` or `C++` or whatever else. Thank you so much, go write some cool proc macros, and I'll see you next time!
