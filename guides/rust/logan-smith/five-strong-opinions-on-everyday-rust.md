# Five Strong Opinions On Everyday Rust

Hey YouTube, in this one I want to talk about these two characters `&Option<T>` and `Option<&T>` and what the difference is and when and why you might choose to use one versus the other in, let's say, a function signature. Now I'll spoil it right off the bat: I'm going to be arguing that you should never choose `&Option<T>` and you should always choose `Option<&T>`, and I'll explain why. So let's get into it. So let's say that we have a `struct` called `Data`, and we don't really know what's in there, but let's just assume that it's arbitrarily large, and note that it does not implement `Copy` or `Clone`, so it's just some mystery data that we can only move around and only has one API, which is a public method called `crunch` which takes the data, crunches it, and gives us back an integer. So keep this `struct` in mind; this is a type I'm going to be using throughout this video. Now let's say that I'm creating another type called `Widget` that maybe has a `Data` inside of it, so the most natural way to express that is just by having a field of type `Option<Data>`, and let's say that I want to write an accessor that lets users of `Widget` look at my data if I have it. So there's two different ways that you might be tempted to write an accessor or getter like this: the first one is slightly more natural, it's a method called `data_a` that just returns a reference to the `Option<Data>` that's stored inside `Widget`. Now there's another version of the same getter that you could write that I'm going to call `data_b` that doesn't return a reference to an `Option`, it returns an `Option` reference, and you see that the implementation is slightly different: I have to use this `as_ref` method on my `Option` which converts it from a reference to an `Option` to an optional reference. So this is two different approaches to pretty much the same API, and so which one's better? Well, I already spoiled what I think, but take a moment to think about what you think. What are these two different function signatures saying to the caller? What are the different restrictions that they place on the caller, and what restrictions do they place on you as the author of `Widget`?

```rust
struct Data {
    // Arbitrarily large payload...
}

impl Data {
    pub fn crunch(&self) -> i32 {
        42
    }
}

struct Widget {
    data: Option<Data>,
}

impl Widget {
    // Approach A: Returns a reference to the Option
    pub fn data_a(&self) -> &Option<Data> {
        &self.data
    }

    // Approach B: Returns an optional reference
    pub fn data_b(&self) -> Option<&Data> {
        self.data.as_ref()
    }
}
```

So in my opinion, the difference between these two function signatures becomes much more obvious if you go ahead and add `mut` to everything. Suddenly, there's a salient difference between returning a mutable reference to an `Option` versus an optional mutable reference. In this top one, I'm saying, "Hey, I'm storing my data in an `Option`, and here is mutable access to that `Option` that I'm using to store my data, and you, the caller, can do whatever you want with it. You can set it to `None` so that I no longer have data, or you can also get at the underlying data and mutate it." For this bottom one, what the caller can do is slightly more restricted: they can mutate my data, but they can't change whether or not I have data because I'm not saying "here's a reference to the way that I'm storing my data," I'm just saying "here's a reference to my data if I have any." And so there is an actual semantic difference between these two, and so there actually are valid reasons why you would choose one of these over the other depending on how much power you're trying to give your caller, although I do want to point out that if you are just returning a mutable reference to the entire `Option` that holds your data, you might as well just make it `pub` so that your caller can just access it directly.

```rust
impl Widget {
    // Top: Gives full mutable access to the Option container itself
    pub fn data_a_mut(&mut self) -> &mut Option<Data> {
        &mut self.data
    }

    // Bottom: Allows mutating the underlying Data, but not replacing or clearing the Option
    pub fn data_b_mut(&mut self) -> Option<&mut Data> {
        self.data.as_mut()
    }
}
```

So I hope that adding `mut` kind of helps clarify your intuition about the difference between these two things, and I'm going to argue that even when we remove `mut`, that difference in the meaning of these two function signatures remains. `data_a` is saying "I am storing my data in an `Option` and here is a reference to that `Option`." `data_b` is saying "I may or may not have some data, but if I do, here's a reference to it." Now, unlike with the `mut` example where I pointed out that there may or may not be a good reason to use one over the other because they actually have semantic differences, I'm going to argue that `data_a` never makes sense. In other words, using an immutable reference to an `Option` in an API that you're writing never makes sense. It's never better than using an optional reference, and it's frequently worse. By the way, I do want to mention for completeness that references to `Option`s show up all the time in your `Rust` code. For example, anytime you call a method on an `Option` that takes a `&self`, you're using an immutable reference to that `Option`. So I'm not saying this type shall never appear in the normal flow of your `Rust` code; in fact, it very likely will. I'm just saying that you shouldn't use it as a tool for designing APIs.

So let me show you why. So to help illustrate this, let's imagine a call site of these methods. So I have a `Widget` that's just defaulted, and I'm calling both methods and storing them into `a` and `b` respectively, and I have the types annotated here just so we can remember which one is which. Now first off, these are going to be equivalent in terms of whether the `Option` has anything in it or not. In other words, this `assert_eq!` is always going to succeed, at least with the way that we've implemented them at the moment. And I point this out because you might think that having an actual reference to the `Option` that the `Widget` is using, like we have in `a`, might give us some interesting visibility into that somehow, like we had with the `mut` example where we could actually change what was in the `Option`. But you can't do that with an immutable `Option`. So all you can do is ask questions like `is_some`. But what I'm pointing out here is we can also just ask `b` if it's `is_some`. So having an actual reference to the `Option` that's inside the `Widget` doesn't actually give us anything that we couldn't also do with an optional reference. So we don't gain anything by having a reference to the actual `Option` that `Widget` is using, but we do lose things.

```rust
let widget = Widget { data: Some(Data {}) };

let a: &Option<Data> = widget.data_a();
let b: Option<&Data> = widget.data_b();

assert_eq!(a.is_some(), b.is_some());
```

For example, let's try and get at the underlying data because I want to call the `crunch` method on it. So all I have to do is call `map` on `a` to get at the inner data and then call `crunch` on that, right? Well, the `Rust` compiler disagrees. I get this error that I can't move out of `*a`, which is behind a shared reference. And you're probably familiar with this error if you use a lot of `Option`s in `Rust`: a lot of times you want to call `map` on an `Option`, but `map` actually moves out of the source `Option`, and so if it's an `Option` that you're not allowed to move out of, like one that you only have through a shared reference, you have to first convert it into your own `Option` that you can move out of, and the way you do that is with `as_ref`. And you can see that the error even suggests that, so we better fix it. If we just insert `as_ref` here, this compiles just fine. Now what about `crunch` `b`? Well, this just works out of the box because we are allowed to move out of `b`, because if you recall, we already called `as_ref` inside the implementation of `data_b`. So `b` is just a value in this scope that we have ownership over and we can move out of it. And in fact, `Option<&Data>` implements `Copy`, so we can even keep using `b` after this line if we want to. So in order to get to the underlying data inside of `a`, we have to use `as_ref` anyway. So everywhere that we've called `data_a`, now at every call site we also have to call `as_ref` if we want to get at the underlying data, whereas for `data_b`, we already took care of that for you. The caller doesn't need to worry about it, so `data_b` is just a more convenient, easier to use API.

```rust
// Fails to compile: cannot move out of `*a` which is behind a shared reference
// let count_a = a.map(|d| d.crunch());

// Must call .as_ref() first at the call site:
let count_a = a.as_ref().map(|d| d.crunch());

// Works cleanly right out of the box:
let count_b = b.map(|d| d.crunch());
```

So that's how `Option<&T>` can make a call site prettier than `&Option<T>`. Now there's another argument that I kind of hinted at earlier, but I glossed over a little bit, which is that `data_b` here provides better encapsulation and more implementation flexibility than `data_a` does. For example, you remember how I said `Data` might be arbitrarily large? Maybe one day we're profiling and we discover that storing `Data` directly inside `Widget` is having a negative performance impact. Maybe we're moving lots of `Widget`s around and having the actual data contained inside the `Widget` is just getting to be too much, so we decide to put `Data` on the heap instead and have `Widget` just hold a pointer to it using `Box`. So now we've wrapped our data in a `Box`, and immediately we have to go change the signature of `data_a` because we no longer have an `Option<Data>` to return a reference to; we actually have to return a reference to our `Option<Box<Data>>` now. And this isn't just annoying to have to go change your function signature—this might actually break code that was calling `data_a` before. For example, the previous code snippet that explicitly spelled out the type of `a` as reference to `Option<Data>`, that call site no longer compiles; we have to go fix that one, too. So this is actually a breaking API change that you have to make to `Widget` for what should just be tweaking an implementation detail. So this provides no encapsulation for you in the details of how exactly you've chosen to store your data. `data_b`, on the other hand, we do still have to change the implementation, and I'm using the `as_deref` method to get us there. This uses the `Deref` trait on the underlying `Box` to give us an optional reference to the data that it points to. But the important thing to note here is that I did not have to change the signature, so no one except me has to know that I even made this change. All of my call sites continue to work exactly how they did, and this is the essence of encapsulation. I want to be able to make changes like this to `Widget` without having this ripple effect throughout my codebase where I have to go fix tons of stuff because my API leaked too many implementation details about how exactly I was storing my data.

```rust
struct WidgetWithBox {
    data: Option<Box<Data>>,
}

impl WidgetWithBox {
    // Required breaking signature change!
    pub fn data_a(&self) -> &Option<Box<Data>> {
        &self.data
    }

    // Signature remains exactly the same!
    pub fn data_b(&self) -> Option<&Data> {
        self.data.as_deref()
    }
}
```

And this isn't the only type of example of this. Just for another one real quick, let's say that something in my business logic changed. I no longer want to just always let the caller see my data if I have it; I also want to check some other condition first before telling the caller, "Yes, I have data for you to look at." So for `data_b`, this is trivial. All you have to do is add a `filter` to the `Option` that you're about to return with your extra business logic in it to decide whether the caller should see your data or not. But for `data_a`, filtering this `Option` further based on some predicate is impossible if you're returning a reference to an `Option<Box<Data>>` that you own. There's no reasonable way to apply filtering on it before returning it to the caller. And if you don't believe me, try to get it to work yourself—I bet you could come up with something that compiles, but not something that anyone should realistically ever write.

```rust
impl WidgetWithBox {
    // Business logic check easily added to data_b without signature changes:
    pub fn data_b_filtered(&self) -> Option<&Data> {
        self.data.as_deref().filter(|_| self.should_show_data())
    }

    fn should_show_data(&self) -> bool {
        true
    }
}
```

So far I've only talked about `&Option<T>` versus `Option<&T>` as return types, so let's take a moment and look at them as parameter types. So here I have `do_something_a` which takes a `&Option<Data>` and `do_something_b` which takes an `Option<&Data>`. Now the same intuition we've been building for the difference between these two things holds here as well, just sort of in reverse. So `do_something_a` is telling the caller "give me a reference to the `Option` that you are using to store your data," so it forces the caller to be holding their data in an `Option`—which, like, why? If `do_something_a` wants access to the data, it's going to have to call `as_ref` anyway inside of the implementation. And besides that, there's just no reason to force the caller to have their data inside of an `Option`. `do_something_b` allows the caller to have their data wherever and just stick a reference to it inside of an `Option`, and it also gives the caller the ability to do things like `filter` that `Option` just like we did inside of our `data_b` accessor. So `do_something_b` just gives you more flexibility. And to see it in action, let me look at an example call site.

```rust
fn do_something_a(data: &Option<Data>) {
    if let Some(d) = data.as_ref() {
        d.crunch();
    }
}

fn do_something_b(data: Option<&Data>) {
    if let Some(d) = data {
        d.crunch();
    }
}
```

So let's say that I have some data that I get somehow, and note that it's not an `Option<Data>`, it's just some data that I actually have, and now I want to call both of these functions with it. Now notice that I actually had to call `do_something_a` second because this call is going to move out of my `data` because I have to move it into the `Option` that `do_something_a` is asking me for, so I couldn't have put it first because then I wouldn't be able to call `do_something_b` afterward. `do_something_b` is no problem: I just create a new `Option` using a reference `&` to my data. Now keep in mind that `do_something_a` only works here at all because I'm allowed to move out of `data`. If `data` was instead something else that I'm not allowed to move out of, like a shared reference, it's no longer possible to call `do_something_a` with this data. I can't even do something nasty like `clone` it into a temporary `Option` because `Data` doesn't implement `Clone`, so I literally cannot call this function using this data. `do_something_b` doesn't even break a sweat here: all you do is remove the ampersand `&`, although you actually don't even have to. So `do_something_b` is useful regardless of whether I actually have my data in an `Option` or not, whereas `do_something_a`, if I don't have my data in the exact right shape at the call site, it might be impossible to call, which, if you ask me, is not a very useful function. So once again, `Option<&T>` is a better choice for parameter types than `&Option<T>`.

```rust
let my_data = Data {};

// Easy with do_something_b:
do_something_b(Some(&my_data));

// Awkward with do_something_a (requires moving into a temporary Option):
do_something_a(&Some(my_data));
```

So now let me talk about the data layout in memory of `Option<T>`, `&Option<T>`, and `Option<&T>`, partly because it supports my argument about using `Option<&T>` wherever you can, but mostly just cause it's kind of fun. So as a disclaimer, `Rust` itself does not actually guarantee that much about how these values are laid out in memory, so take all of this with the tiniest grain of salt, but I'm going to be showing how things tend to work in practice. So here I have two values of type `Option<i32>`: the top one is `None` and the bottom one is `Some(42)`. So you can see that for both of these, I have a byte at the front that says which `Option` variant is active, `None` or `Some`. In the `None` case it's `0`, and in the `Some` case it's `1`. Now these bytes are followed by some padding so that my 32-bit integer payload is correctly aligned, and that padding is followed by the payload. So in the `None` case it's just grayed out, we don't know what's in there, it's probably garbage. In the `Some` case it has the integer value `42` in it.

Now along comes `&Option<i32>`. So a reference in `Rust` is the size of a pointer on your architecture—in this case I'm assuming 64-bit, so this pointer is 8 bytes wide—and it's pointing directly at the `Option`, specifically at the beginning of the `Option` where the `enum` discriminant byte is. Now I'm going to show `Option<&i32>`, but before I do, take a moment and see if you can guess what it's going to look like. Here it is: is this what you expected? If you expected a discriminant byte in red followed by some padding followed by a pointer value, that would be a reasonable guess, but it's actually wrong. The `Rust` compiler is smarter than that. The `Rust` compiler knows that references can never be null. In other words, a valid reference can never have a bit pattern that's all zeros, and that includes the `&i32` inside of this `Option`. So the `Rust` compiler says, "Well, all zeros can never be a valid reference, so instead of adding an extra byte to track whether this is `None` or `Some`, I'll just use all zeros to mean `None` for `Option<&i32>`." If I see an `Option<&i32>` and it's all zeros, I'll just know that that means it's `None`. This is called a niche optimization, and the `Rust` compiler is very smart and does a lot of these things for you, and it's really, really cool, and it's a cool topic that you should go learn a lot about if this piques your interest. But the takeaway here is that `Option<&i32>` has no space overhead over just a regular reference. It's essentially just a reference that can also be null, and mostly I just think this is really cool and I wanted to mention it.

The last thing I want to talk about in the debate between `&Option<T>` and `Option<&T>` is what if you're inside a function where you really do need an `Option<T>` with ownership? Like take this function, for example: it's called `i_need_ownership` and it's taking in an `Option<&i32>`, but inside it needs an `Option<i32>`. So wouldn't this be a good example of a time when it would make sense to take a parameter of type `&Option<i32>`? I would still say no, because that imposes all of the problems on the caller that we talked about before, and if you need an `Option<i32>`, it's actually really easy to convert an `Option<&i32>` into an `Option<i32>`, and there's more than one way to do it. One way is to `map` over the contained `&i32` using the `ToOwned` trait. The `ToOwned` trait usually just ends up calling `clone` on the reference that you give it, but it's a little bit more general than that; in particular, if you give it something like a reference to a slice, it'll convert that into a `Vec`. Another way of doing this that I prefer because it's shorter is just calling the `cloned` method. The `cloned` method exists for `Option<&T>` where `T` is `Sized`, and it just literally calls `clone` on the underlying reference, which is usually just fine. The only downside over `ToOwned` is that, like I said, `ToOwned` is slightly more general and that it'll do stuff like convert slices to `Vec`, whereas `cloned` will simply fail to compile for slices. Lastly, if your type also implements `Copy` on top of `Clone`, you can just use the `copied` method, which just calls `copy` on the underlying reference to give you an owned value using the `Copy` trait. And this one's my favorite: I'll use `copied` if I can get away with it, I'll use `cloned` if my type doesn't implement `Copy`, and I'll use `to_owned` if I'm doing something fancy or if I'm writing a generic function and I want it to work on dynamically sized types like slices.

But even better than all of those things we just talked about, if I need ownership over an `Option<i32>` inside my function, why don't I just say that in the parameter type? Then the caller can figure out how best to get me one: maybe they have one sitting around that they don't mind moving out of into my function, or maybe they know they need to `clone` something to make it happen. But either way, I like this function signature much better because it's more honest about what this function needs: it needs an owned `Option<i32>`, so there's no sense in lying about that by taking a reference.

```rust
// Converting an Option<&T> inside the function body if needed:
fn i_need_ownership_internal(val: Option<&i32>) {
    let owned_copied: Option<i32> = val.copied();
    let owned_cloned: Option<i32> = val.cloned();
    let owned_to_owned: Option<i32> = val.map(ToOwned::to_owned);
}

// Better yet, ask directly for ownership if you strictly require it:
fn i_need_ownership_honest(val: Option<i32>) {
    // Work with owned val directly
}
```

So that's all I've got for today. I hope you have a better intuition for the difference between `&Option<T>` and `Option<&T>`, and I hope I've helped convince you that `&Option<T>`, that is an immutable reference to an `Option`, only makes your code harder to work with and your APIs less useful. That being said, I certainly haven't seen every use case under the sun, and if you have a valid use case for an immutable reference to an `Option`, I'd love to hear about it; leave me a comment if you haven't already. Aside from that, I really appreciate your time. Thanks for watching, and I hope to see you in the next one.
