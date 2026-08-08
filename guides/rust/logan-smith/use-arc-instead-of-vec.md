# Use Arc (Atomically Reference Counted) Instead of Vec (Vector)

Hey YouTube! In this one, I want to talk about why you might consider using `Arc<[T]>` instead of `Vec<T>` as a reasonable default in your Rust code. Now, this is a little bit of a hot take, so let me qualify it just a bit: so `Arc<[T]>` can be a really good choice over `Vec<T>` for immutable data. So if you build up a big sequence of data that you then never modify again after that, you might consider `Arc<[T]>`. It's really good for data that you're going to be storing in `struct`s, or arrays, or collections, or just generally passing around. I'm not talking about a `Vec` that you collect real quick as a local variable in a function or just that you use for some quick scratch space—something that you're going to be storing for a longer period of time, you might consider using `Arc<[T]>`, and especially for data that implements `Clone`. Now, this shouldn't be a huge surprise, because `clone` is kind of the superpower of `Arc`, which we'll talk about shortly here. But if you're going to be cloning big immutable sequences of data around all the time, `Arc` can really, really speed that up over `Vec<T>`. If you don't need `Clone`, you can do even better than `Arc<[T]>`: you can use `Box<[T]>`, but we'll talk about that at the very end.

So why am I recommending this? Well, there are three really big reasons. The first one we already touched on: so `Arc` has an extremely cheap constant-time `clone`. So no matter how big your sequence is that you're pointing to, it's going to take the same amount of time to clone it, and it's just going to involve incrementing an integer and `memcpy`ing the `Arc` pointer itself, which is very, very fast. And it doesn't involve any memory allocations, which normally cloning a `Vec` does. So this is a huge optimization that you can get very, very easily just by switching over to `Arc<[T]>`.

Another reason is that `Arc<[T]>` is only 16 bytes. It only needs to store a pointer and a length, unlike a `Vec` which needs to store a pointer, a length, and a capacity, making it 24 bytes. Now, that's only an 8-byte difference—it's not huge, but if you're storing lots of these things, especially in a `struct` or in an array, that extra memory can add up, and it can decrease your cache locality, and it can make it harder to walk a big series of these things.

And then lastly, the third reason is that `Arc<[T]>` implements `Deref<Target [T]>` just like `Vec` does, so you can do all of the same read-only stuff on your `Arc<[T]>` that you can on your `Vec<T>`. You can ask for its length, you can iterate over it, you can index into it. And this is really important, because these first two bullet points are cool, but I wouldn't necessarily go out of my way to recommend them if `Arc<[T]>` was way more difficult to use than `Vec` is. But it's not! Because it implements `Deref<Target [T]>`, it also implements a bunch of other traits that you're probably going to want, and it makes it so that `Arc<[T]>` is really just a drop-in replacement for `Vec<T>` in many, many circumstances. So these first two bullet points are nice performance gains; this third one means it's basically not any harder to use `Arc<[T]>` than it is `Vec<T>`, so you might as well just reach for it first.

So I've been talking about `Arc<[T]>` versus `Vec<T>`. I'm actually going to spend the rest of the video talking about `Arc<str>` versus `String`, which is the exact same dichotomy—it's just a little bit easier to talk about and a little bit easier to think of examples of. But everything that I'm going to say about `Arc<str>` versus `String` is going to apply directly to `Arc<[T]>` versus `Vec<T>`.

Now I also want to mention that anytime you're using `Arc`, you should always try and use `Rc` first if you don't need the thread safety that `Arc` gives you. I'm just saying `Arc` here because it's the most general version of the advice, but if you can get away with `Rc`, you should definitely try because it has lower overhead than `Arc`.

Now I also want to clarify something else: I want to point out that I'm talking about `Arc<str>`, not `Arc<String>`. `Arc<String>` actually has some of the same upsides as `Arc<str>`, but it also has the very significant downside that you need a double pointer indirection in order to actually get to the data that you care about, which is your character data. I'll show a visualization of this at the end, but `Arc<String>` is just generally kind of clunky and memory inefficient, and that double indirection is going to be really bad for performance. So I do not recommend using that. I'm talking about `Arc<str>`. The power of Rust wide pointers is that we can point an `Arc` directly at a dynamically sized character buffer out on the heap.

So let me say that I'm working on a game and I have a type in my system called `MonsterId`, and under the hood it's just going to be represented as some text, and I want to use the `String` type to manage that text for me.

So the first thing that I might want to do on my `MonsterId` `struct` is derive a bunch of traits. I want to be able to clone this thing around, I want to be able to print the `Debug` representation, compare it (`PartialEq`, `Eq`), hash it (`Hash`). I also want to use `serde` to do some serialization and deserialization, maybe from a configuration file or just from some save data. So I want to slap all those derives on my `MonsterId` `struct` and I want it all to work, and that will work with `String`.

```rust
#[derive(Clone, Debug, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub struct MonsterId(String);
```

Next, I want to have a method on my `MonsterId` `struct` that just grabs the underlying representation as a string slice (`&str`). Maybe I want to log this out to the console, maybe I want to use this for analytics somewhere, so I just want to access the underlying data as a string slice, and that's pretty easy to do with `String`.

```rust
impl MonsterId {
    pub fn as_str(&self) -> &str {
        &self.0
    }
}
```

Next, I want to have some configuration data somewhere, and this is going to be a `HashMap` of `MonsterId` to their stats—you know, their damage, their health, and all that stuff. And it's going to be keyed on `MonsterId`, which is why I needed to derive `Eq` and `Hash`, and this all works just fine with a `String` as an underlying data type.

```rust
let mut stats: HashMap<MonsterId, MonsterStats> = HashMap::new();
```

Next, I want to store these things in a big list of all of the enemies that I've ever spawned. Notice that I'm using `Vec` here because this is going to be something I'm going to be appending to as the game runs, and I'm probably going to be cloning `MonsterId`s into here, and this list could get fairly large and it's going to be a bunch of these `MonsterId`s sitting right in a row.

Next, I need some kind of functionality for creating an actual enemy that I'm going to use in my game based on a `MonsterId`, so I'm probably going to be cloning `MonsterId`s into this function, maybe cloning `MonsterId`s into the `Enemy` instance so that each `Enemy` instance knows which monster it is.

And lastly, let's just say I'm storing some stats in a `BTreeMap` that's my `MonsterId` to the number of times I've destroyed that monster throughout my gameplay session. And I'm just using `BTreeMap` here as a different type of data structure than `HashMap`, and we can use `MonsterId` as a key in a `BTreeMap` because it implements `Ord`.

So here's a handful of different use cases. There's probably more; this is just an example of how a basic type like this can start to proliferate throughout your entire system, and you can start needing to clone it around all the time, you can start needing to store it in all these different data structures, and suddenly the cost of those operations starts to matter—it starts to add up.

So let's look at the cost of cloning this around and just the overall memory footprint of this when we use `String`.

Here's how `String` is represented: so the actual string data in `String` is represented as a character buffer that's out on the heap, and `String` allocates enough memory for your text, obviously, but then also it allocates a little bit of extra space so that it can grow without needing to reallocate. So here we have `"Goblin"` with 4 extra bytes of spare capacity in case the string needs to grow anymore, although we know that it doesn't because `"Goblin"` is already a monster. Next, the `String` `struct` itself is made up of three 8-byte words: a pointer, a length, and a capacity. Now, the pointer just points directly at the string data, the length refers to `g-o-b-l-i-n` so it's 6, and the capacity includes that extra 4 bytes at the end, so it's 10.

So let's look at what it looks like to clone a `String`. So first, we need to clone the entire character buffer. So first, we need to allocate more memory, and then we need to copy over all the characters, which is a linear time operation—in other words, it takes longer the longer your string is. Then we need to create a new `String` `struct` on the stack and point it at the new character buffer. Notice that this time we shaved off the extra capacity because `String`'s `clone` isn't going to over-allocate; it's going to give you an exact-sized buffer. So we just have this extra spare capacity of 6, which isn't really helpful to us right now because it's the same as the length. And if we want to make another clone, we have to do the exact same thing: we need to allocate a new buffer, copy all the characters over once again, and then create a new `String` `struct` on the stack that points at it. And again, we have this extra capacity field here that's not really useful to us. So hopefully you can see that this process of allocating new memory (which, by the way, is very expensive) is a little bit cumbersome, and the `String` `struct`s are just kind of large and overly bulky just for the simple purpose of talking about goblins.

So now let's look at the same situation, but using `Arc<str>` instead of `String`.

```rust
#[derive(Clone, Debug, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub struct MonsterId(Arc<str>);
```

So with `Arc<str>`, we start out with some heap data that looks different: so first we have these two 8-byte words—one of them is a strong reference count, the next one is a weak reference count—and then we have our actual string data. So this already looks bigger and kind of strange, but don't worry, it gets better. So our `Arc`s on the stack are just a pointer and a length—they're only 16 bytes because they don't have that extra capacity field that the `String`s had. So it's just pointing at our reference count out here, and let's look at what happens when we clone. So all we have to do is copy that `struct` that's on the stack and increment our reference count, so now it's 2. You notice we didn't do any kind of memory allocation, we didn't do a deep copy of our string data; we're just referring to the same string data in two places now. So we can very, very cheaply make clones of this, and the fact that the string data is shared between multiple `Arc`s also increases the chance that it's going to be in cache when we look it up, because it gets loaded into cache anytime I use any of these four `Arc`s to read from it, versus the `String`s where the memory that they're pointing to would only be in cache if I had already looked it up recently using that specific `String`. So you can see that this whole thing is just much lighter weight. These `Arc`s themselves are smaller, so more of them can fit in the same amount of memory, and frankly, this is just a much smarter use of resources for our immutable string that we're passing around through our program. Also, these two extra words that we're paying for on the heap are divided among every single `Arc` that we have, so they're kind of amortized, whereas we had to pay for an extra word for every `String` that we used on the stack. These two extra words that are on the heap—yeah, two is more than one, but they're shared among every `Arc` instance we have, so it's much less at the end of the day than that extra word that each and every `String` had to carry along with it.

So let's see what it looks like and feels like if we just plug `Arc<str>` directly into our `MonsterId` instead of `String`. So first of all, all of our derives work exactly how they did: you can clone an `Arc<str>`, you can debug print an `Arc<str>`, you can compare it, you can hash it, you can also serialize and deserialize it, although you do need to activate a `serde` feature in order to do that, just because there's some minor fine print that you want to read if you want to do that, but it's straightforward and easy to do. So all of that still just works like it did.

What about our `as_str` accessor? This function does not need to change at all, because `Arc<str>` implements `Deref<Target str>` just like `String` does. We can just take a reference to it and return that, and that turns into a reference to a string slice (`&str`). So nothing about this function needs to change; it all works perfectly.

Next, what about our `HashMap` of `MonsterId` to enemy stats? Well, our `MonsterId` `struct` still implements `Eq` and `Hash` because `Arc<str>` does, and so nothing needs to change here. And in fact, I would argue that it is way more appropriate to use `Arc<str>` for this, because `String` gives you a lot of APIs for modifying the underlying string, but you can't modify a `HashMap` key because you might break the invariants of the data structure. So representing your key using an immutable type like what `Arc<str>` gives you is much more appropriate than using `String`.

Moving on, my `Vec` of `MonsterId`s is going to be much more cache-efficient now, because I've shaved off an entire word from each and every `MonsterId`, and it's two-thirds the size that it was before. My function for creating an enemy instance out of a `MonsterId` is probably more efficient now, because I imagine this involves some kind of cloning of the `MonsterId`, which is much more efficient now that we're using `Arc`. And then lastly, our `BTreeMap` is kind of the same as the `HashMap`: it's just more appropriate to be using immutable data as our key type, because you're not allowed to modify the keys in a `BTreeMap` anyway. And this `BTreeMap` is going to be more efficient now because it's storing data that's smaller and doesn't have to pay for the cost of being mutable when it doesn't make sense for it to be mutable.

So `Arc<str>` wins in all of these examples—it's more efficient and it's a drop-in replacement, so why not just use it?

So a takeaway here that I've kind of been hinting at, but I'm going to say explicitly, is that `Vec` and `String` are for modifying buffers of stuff. They're for pushing and popping and extending and truncating, and if you don't need that stuff, don't use them, because they have some extra cost that's associated with that. So all of the methods on `Vec` and `String` that are super interesting—you notice that all of these methods take a `&mut self`, so they're all about modifying the buffer, and mutating it, and changing the shape of it. And if you don't need any of these features, then don't use `Vec` and `String`. If you just need to look at some data and, say, ask for its length to see if it's empty, index into it, iterate over it, split it, search in it—all of that stuff is provided directly by `str` and slice `[T]`, both of which you can get at very easily through an `Arc`. And so you don't need the full power of `String` and `Vec` if you just need to look at some data, and you can gain a lot of performance by not paying for `String` and `Vec` if this is all you need.

So that's why you might want to use `Arc<[T]>` over `Vec<T>`, or `Arc<str>` over `String`.

Now I do want to show off `Arc<String>` because I mentioned that it was bad, and this is why. So `Arc<String>` starts off the same way as `String` does, with a buffer with some spare capacity, but then we also need to put a `String` itself into an `Arc`. So you see, we have those extra two words at the front for the reference count, and then the `String` stuff after that, and then the `Arc` is going to be pointing at that `String`. And cloning it is going to—yeah, it's going to clone the reference to the `String`, but you see that if we wanted to get at the actual text that says `"Goblin"`, we would have to jump to the `String`, and then jump from the `String` to the `"Goblin"`. And this whole thing is just kind of cumbersome and awkward, and this is why `Arc<String>` is not a good idea when we can do much better with `Arc<str>`.

```rust
// Arc<String> introduces double indirection: Arc -> String -> Heap Buffer
let bad: Arc<String> = Arc::new(String::from("Goblin"));

// Arc<str> points directly to the ref count + heap buffer
let good: Arc<str> = Arc::from("Goblin");
```

Lastly, I mentioned that if you do not need to clone, you can do even better than `Arc` by using `Box<str>`, and this is essentially as good as you can possibly get assuming you don't need to clone. So this does not have any extra spare capacity; this just allocates something out on the heap, points to it, and knows how big it is. So you cannot do any better than this, but when you clone, you are doing a deep clone of that heap data, so that's going to be a memory allocation and a linear time copy. But if you're not supporting `clone`, you can't do any better than this in terms of memory efficiency, so consider `Box<str>` if that's your use case.

```rust
// Box<str> is a 16-byte thin/wide pointer (ptr + len) without ref counts
let ultra_compact: Box<str> = Box::from("Goblin");
```

So that's all I got, that's going to do it for this one. Let me know what you think, thanks for listening, and I'll see you next time!
