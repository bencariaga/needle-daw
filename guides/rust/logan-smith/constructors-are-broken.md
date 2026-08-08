# Constructors Are Broken

Hey, a lot of people talk about Rust features they want in C++ or ways that writing Rust made them a better C++ programmer. I mean, I said this like two days ago in a YouTube comment! I have a topic I want to discuss in this vein, but it's not language `tuple`s, or `variant`s, or pattern matching, or borrow checking. It's not even really a Rust feature—it's just a convention in Rust code, which is using factory functions for object creation instead of a full-blown constructor language feature like what C++ has.

I hope to show that C++ can benefit in a lot of ways from using factory functions wherever possible instead of constructors. If you're watching this as a Rust programmer, I hope you come to appreciate something new about the good decisions Rust has made. If you're a C++ programmer, please understand that I'm one of you—I'm not here to trash-talk C++, but I'm going to be honest about some ways I think it could do better. If you're in neither of those groups, welcome! I hope you learn something new.

So this video is going to be rooted in the topic of initialization, so let's define that. My definition is establishing a valid object in memory that's been allocated. Notice it's not about allocating memory; it's about writing ones and zeros into memory we already have, so that that memory represents a valid object of a given type.

Making sure our objects are valid is what lets the type system do its job of enforcing the rules of how data is allowed to flow. Without some confidence that objects of a given type are valid, the type system is pretty much powerless. Invalid objects also represent serious vulnerabilities for the safety and security of our programs.

Okay, so what does valid mean? I would define it as all invariants of the type being intact. And so what's an invariant? It's something that is always true about a particular field or a relationship between fields. I'm saying "fields" because generally as programmers we're writing aggregate types built up of the language's primitive types, but primitive types can actually have invariants, too. For example, in both C++ and Rust, references have the invariant that they are never null. So any reference for which that invariant does not hold true would be considered not valid. And so to establish that invariant, you're required to always initialize references to a non-null value.

So hopefully these definitions make some sense, but we're going to dig more into this idea of invariants and, in particular, how it relates to user-defined types and how we create them in Rust and C++.

So one invariant that most types have that's fairly trivial, that you might take for granted, is that every field has been initialized. This is often enforced to some degree by the language; for example, Rust forces you to mention every field in the initializer for a `struct` and provide it an initial value—almost. You can also use this syntax called `struct` update syntax or functional record update that will grab any field you didn't mention off of this value. It's often used with the `Default` trait, but you can also just use any old value, assuming you're allowed to copy or move from the fields you need.

Initializers like these are very often wrapped in an associated function—which you just call `new` if you can't think of a better name—that abstracts away these details and gives users a concise API for object creation:

```rust
pub struct User {
    pub name: String,
    pub age: u32,
    pub active: bool,
}

impl User {
    // Factory function (commonly named `new` by convention)
    pub fn new(name: String, age: u32) -> Self {
        Self {
            name,
            age,
            active: true,
        }
    }
}
```

The Rust convention is to call these functions constructors, but in this video, I'm going to refer to them as factories to differentiate them from constructors—the C++ language construct—which are quite different from these factory-style functions, as we'll see. By the way, the ability to give factory functions explicit names is a strong benefit of using them, but I'm kind of just going to gloss over that since I think it's self-evident.

So let me look at the C++ version of initializing this object now. Initialization in C++ is incredibly complex, and you can already find countless memes online talking about it, so I'm going to sidestep most of that conversation and just focus on this: this is the constructor, which is your general-purpose workhorse for initialization in C++. It's a function, although it's odd—you can't take its address or anything.

What's its signature? Well, it seems like it should return an `S` or something, but it actually doesn't. It's a function from pointer to `S` to `void`. It doesn't actually return anything—it does all its work by writing to the passed-in pointer, the `this` pointer. If you look at the function signature, it becomes clear that the `this` pointer is essentially an `out` parameter. `out` parameters are widely considered bad practice in C++; this function signature would probably not pass code review, but yet we use this special `out` parameter every time we write a constructor. Kind of interesting!

But what's even crazier about this is that the type of this parameter is pointer to `S`, but that's a lie—it's a pointer to uninitialized memory! That's the whole point of our constructor: to establish a valid `S` at this uninitialized memory location. The C++ object model actually clearly states that there is no `S` at this memory location until the constructor returns. So we have this parameter of type pointer to `S`, but that type is actually guaranteed to be not quite accurate for the entire duration of our constructor, as we'll see. Making the easy mistake of reading from this parameter and expecting it to point to an `S` where there is no valid `S` can cause some serious problems. More on that in a bit.

Like Rust, C++ forces you to initialize all members of your `class`—sort of—by automatically recursively calling all constructors of all members, including any base `class` subobjects. There's this little section after the colon called the member initializer list where you can specify constructor arguments to pass to all those constructors. For any field you don't mention, its default constructor is called. Unfortunately, the default constructor of `int` does nothing, so the blob of memory underneath our `accept` member remains uninitialized.

Once all members are constructed, there are these curly braces where you can run arbitrary code. Part of me wishes these weren't here at all—every pair of curly braces is a place for complexity and bugs to hide. I usually try to keep these empty if at all possible, handling everything up here if I can, but as we'll see a little later, that's often easier said than done.

For completeness, I'll also mention that you can initialize fields directly at their declaration, called a non-static data member initializer or NSDMI. While I actually think this is great and you should probably use this feature wherever possible, I'm pretty much going to ignore its existence for the rest of the video since it doesn't really affect my argument in any way. Pop quiz: what happens if you do both for a given field? Does it compile? If so, which one wins?

All right, so all of that was just about establishing the invariant that all fields are initialized. Let's look at a type with a slightly more interesting invariant. Rust comes with a bunch of types in its standard library representing integers that are known to not be zero. Let's take a look at this one: `NonZeroU8` is just a `struct` with one private `u8` field that we happen to know is not zero. Why is this useful? Well, for one example, you can confidently divide by this value knowing it'll never lead to a divide-by-zero. More interestingly, the compiler can leverage this invariant in order to give `Option<NonZeroU8>` the same representation in memory as `u8`, because it knows zero is never a valid value of `NonZeroU8`—it can just use zero to represent `None`.

So this is a useful type! Let's see how Rust has designed the API for creating one. So we have a factory called `new` that takes in a `u8`, and notice it returns an `Option`. This makes sense because, based on what's passed in here, we might not be able to establish our type's invariant—namely, if the user passes in zero. So we express that contingency in our API, and notice that that dovetails nicely with `Option<Self>` having the same API as `self`, like I just mentioned, so there's no memory overhead for doing this. Here's our function body: pretty straightforward. If we're given zero, we fail to establish our invariant and return `None`; otherwise, we return `x` wrapped in type-level knowledge that it's non-zero.

Now, what if I have some special knowledge of `x` and I know it's not zero, but the compiler can't prove it, and I'm in some incredibly performance-sensitive code and I don't want to pay for this branch? Well, many Rust types—especially low-level ones like this—also provide separate factories where you, the caller, are the one who establishes the type's invariants:

```rust
use std::num::NonZeroU8;

// Safe factory checking the invariant
let num = NonZeroU8::new(5); // Returns Option<NonZeroU8>

// Unsafe factory bypassing runtime check
let unchecked_num = unsafe { NonZeroU8::new_unchecked(5) };
```

Notice that this function unconditionally accepts whatever `u8` you pass to it. So doesn't this just ruin everything if you can so easily create a `NonZeroU8` that holds zero? Well, no, because this factory and others like it are always marked `unsafe`. `unsafe` is Rust's way of giving you the power to say, "I know what I'm doing, and if I do something wrong, I explicitly accept the consequences." In other words, Rust can make these two powerful statements: all `NonZeroU8`s are in fact non-zero, and if you have one that is zero, it's because you did something bad in an `unsafe` block, which is something you can `grep` your code for and find where you might have accidentally broken some rule.

Let's try writing `NonZeroU8` in C++. Remember, creating this object might fail if we're given zero by the user, so how's that going to work? Well, we've hit our first snag already: our constructor's function signature is pointer to uninitialized memory and `u8` to `void`. There's no good way to signal failure with this function signature! Our easiest option, and the one a lot of people recommend, is to throw an exception out of this constructor. To me, this option is extremely unattractive. First of all, exceptions are incredibly expensive for what's supposed to be a very simple and low-level type. Lots of codebases have them turned off for performance reasons; lots of other codebases aren't really prepared to handle them. It also creates an invisible failure path out of this function that every call site has to remember, reason about, and account for, as opposed to encoding it in the type system like Rust did using `Option`.

We need to have a way to take in a `u8` and return an `std::optional<NonZeroU8>` like Rust did. We can do this using `static` member functions:

```cpp
#include <optional>
#include <cstdint>

class NonZeroU8 {
private:
    uint8_t val_;
    // Private constructor prevents direct invalid instantiation
    explicit NonZeroU8(uint8_t val) : val_(val) {}

public:
    // Safe factory returning std::optional
    static std::optional<NonZeroU8> create(uint8_t val) {
        if (val == 0) {
            return std::nullopt;
        }
        return NonZeroU8(val);
    }

    // Unchecked public factory
    static NonZeroU8 create_unchecked(uint8_t val) {
        return NonZeroU8(val);
    }
};
```

Here I've declared our default constructor as `private`, so only we can call it (notice that we're in a `class`, and `class`'s default member access is `private`). Now we have a `private` `create_unchecked` function that invokes the default constructor, sets our `val`, and returns. I don't like how initialization is split over multiple lines, but I'll propose a possible solution to that later.

Now our public API is called `create`, and it does the check, returning something if `x` is non-zero, `std::nullopt` otherwise. So with this public API, our invariants are fully protected, and we can confidently make this statement. But what about that situation from before where we want to skip this branch? Can we make our unchecked factory public like Rust? Well, we can, but that turns our statement at the bottom into this: our `NonZeroU8` type is now meaningless—it's just a hint to the reader. Since there's no way to know which factory was used to create any given `NonZeroU8` value, there's no way to be confident that its invariants are intact. Because C++ doesn't have a built-in notion of `unsafe`, APIs like this that are necessary for performance really mess with our ability to reason about the state of our systems.

Let's look at one more example, one with more complex invariants. Here I have a `class` that manages an owned null-terminated string. This member's invariant is that it owns a buffer that contains exactly one zero byte at the end. This member's invariant is that it holds the length of the C-string—in other words, the index of that zero byte. This member holds whether or not all the characters in the buffer are ASCII as opposed to, you know, UTF-8.

So all these members are interrelated and describe each other in ways we need to maintain as the `class`'s authors. As such, we've made them `private` because we don't want anyone else messing with those delicate relationships.

So let's try writing a constructor for this type. It takes in a `const char*`, so we'll start by creating a memory allocation with the correct size. We also need to store that size, and we need to write down `is_ascii`. And then in our curly braces—and this is what they're useful for—we actually copy our buffer we were given and terminate it. Just pretend these functions from the `lib` namespace exist; they're not that important.

Now, you might notice a couple issues here, and one of them I've highlighted: we're calling `strlen` twice, which is linear time and could be quite expensive if our input string is long. I noticed this comes up a lot with constructor initializer lists: they're not super flexible when you want to reuse some calculations to initialize multiple members. I sort of wish there was a way to create local variables that could be used across these initializers. You can emulate that with delegating constructors, but it's cumbersome.

Anyway, we have a better solution here, right? We can just use the `len` member to create our buffer. Well, not quite—when we're creating our buffer, our `len` member hasn't been initialized yet. So can we just switch the order of these? No, the order that you list these out in is actually meaningless—they will always run in the order that the members were declared in the `class`. So to get this to work, we actually have to go back up here and move `len` to be before `buf`. But now that our pointer is between our `int` and our `bool`, we've just increased the size of `CString` from 16 bytes to 24 bytes because of suboptimal packing! That seems like a steep cost to pay just for this ergonomic issue in our constructor.

Maybe we could move `is_ascii` up above `buf` too to get our packing back? Let's go check... well, no, because we're using `buf` in the initializer of `is_ascii`! Well, wait—this doesn't even make any sense! We're asking if `buf` is ASCII before we do the copy down here, so it doesn't even have the string in it yet!

So at this point, you probably throw out this whole initializer list thing because it's too hard to reason about and it's affecting our `class` layout in ways that we don't want. We'll just let all of our default constructors run right here—thankfully all of our members have default constructors, or else we'd have to figure something else out—and we'll do the initialization in the curly braces. And this is fine: we can set up our invariants in the order we want, and it works.

But what bothers me about this isn't the lines of code—it's the spaces between them. Above these lines of code, none of our invariants are established, and yet we have a pointer to `CString` in the form of the `this` pointer. And I've worked in enough classes on enough teams to know that these spaces grow. All it takes is someone hacking in a quick bug fix by adding one of these lines, and now we have a pointer to an invalid `CString` that has escaped out into our program. This one in particular will be familiar to many: when your method crashes because it used a member that held garbage data, or when the method is `virtual` and you expected it to call a derived `class` override, but it didn't because the vtable hasn't been fully set up yet.

Some codebases fight fire with fire here and adopt this pattern called two-phase initialization, where you have a default constructor that does nothing, and then an `init` function that actually sets everything up and can call `virtual` methods, and maybe it can also fail. But this suffers from the same "spaces between the lines" issue, and in fact, the C++ Core Guidelines specifically recommend against this pattern, citing weaker invariants and semi-constructed objects. What I would say is that all of this—namely, having spaces in our code where pointers to `Foo` do not point to a valid `Foo`—turns this into this.

Let's take a quick break and see how Rust would handle this. Now, please forgive this slide for being somewhat... fictionalized. This isn't how you'd do C-strings in Rust; this top section makes a lot of weird `unsafe` assumptions, not to mention there's a `CString` type in the standard library you should use instead of writing your own. But the thing to notice is that we do all of our setup and then just create our `CString` in a single motion. There's no moment in this code where we have a `CString` that's half-baked: we go from not having one at all to having one whose invariants are fully established. And this isn't due to any Rust magic here—this is just a smart way of doing it. Set everything up, and then stuff it all in the object, rather than setting up the object bit by bit while also being allowed to read from it at any step along the way.

Can we try to take some inspiration from this and bring it back to C++? Well, let's take another stab at `CString`. Here we have a `private` default constructor and a `public` factory function. Now, if you try and implement this factory function, I think you'll find it's kind of annoying: you have to set members one by one, which suffers from a lot of the problems we've seen already.

But here's a wild idea: what if we take all of our members and wrap them in a `struct`, and hold an instance of that `struct` in our `class`? The benefit here is we'll be able to initialize this `struct` using aggregate initialization, but because it's `private` to our `class`, only we can do so. Next, we have a constructor that just takes our bundle of members and moves it into place. Now, in our factory function, we do all of our setup and then initialize our `CString` members using designated initializers. There's no moment when we can read from a `CString` that's not fully constructed! We could even come along later and change the return type to `std::optional` if we wanted to add some error handling.

```cpp
#include <optional>
#include <utility>

class CString {
private:
    struct Members {
        char* buf;
        size_t len;
        bool is_ascii;
    };

    Members m_;

    // Private constructor accepting complete member aggregate
    explicit CString(Members&& m) : m_(std::move(m)) {}

public:
    // Factory function assembling members safely before construction
    static std::optional<CString> create(const char* str) {
        if (!str) return std::nullopt;

        size_t len = lib::strlen(str);
        char* buf = new char[len + 1];
        lib::strcpy(buf, str);
        bool is_ascii = lib::check_ascii(buf, len);

        // Single-motion initialization using designated initializers
        return CString(Members{
            .buf = buf,
            .len = len,
            .is_ascii = is_ascii
        });
    }
};
```

This takes care of pretty much all the issues I've brought up in this video so far. Now, am I actually suggesting you do this? I don't know—I understand why you wouldn't want to. It feels a little gross to have your members live inside a nested `struct`. I'll point out that a lot of people already have a convention of prefixing all their members with `m_`; you could just change it to `m.`. Also, it makes situations where you need to mention all your members, like custom copy or move operations, a lot less annoying.

As for the factory function, it's a great way to create brand-new objects, but there are places where the language really wants you to work with constructors, such as copy and move. But the rule of zero versions of those should still work in most cases. As for other places where C++ wants you to use constructors, such as in-place style APIs, I've personally had success with Arthur O'Dwyer's "superconstructing superelider"—I'll link the article.

Ultimately, I really want this statement to hold true in C++ code for our ability to reason about code and its behavior, its performance, its safety, and its security. I think factories instead of constructors are a step in this direction, but there are many more parts to this story. For example, if your type is movable, you have this moved-from state you need to reason about as both a type author and a type user. There's also the matter of actual uninitialized memory—`u8` has no invariants (in other words, there's no bit pattern that's invalid for a `u8`), but what does your compiler, your operating system, your hardware, your government have to say about memory that you've allocated and then read from without first writing to it?

I hope to tackle these topics sometime in the future. For now, that's enough of my voice. I hope you found this interesting—I'm excited to hear what you think. Thanks for watching!
