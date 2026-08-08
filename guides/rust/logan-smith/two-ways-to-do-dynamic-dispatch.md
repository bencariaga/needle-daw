# Two Ways To Do Dynamic Dispatch

Hey! In this one, I want to explain and then compare two approaches to dynamic dispatch that are used in Rust and C++. Each language has one of the approaches built in, and they made different choices about which one. The other one can be handwritten—well, actually, both can be handwritten in both languages. Speaking of which, before we jump into the fancy animations, let me show you something cool!

All right, so here we are on Compiler Explorer, and I just have this trait `Speak` with one method, `speak`, and I have `Cat`s and `Dog`s implementing it. Just a tried-and-true example—they're down here expressing their thoughts, and we can see over in the output we have "meow" and "woof".

```rust
trait Speak {
    fn speak(&self);
}

struct Cat;
impl Speak for Cat {
    fn speak(&self) {
        println!("meow");
    }
}

struct Dog;
impl Speak for Dog {
    fn speak(&self) {
        println!("woof");
    }
}
```

So I want to try something kind of interesting here: I want to try sketching out a type that is kind of like a reference that can refer to anything that implements the `Speak` trait. So it's going to be a concrete type with kind of a pointer or a reference inside that can either refer to a `Cat` or a `Dog` or any future implementer of `Speak`. In order to do this, I'm going to use a technique called type erasure that I first learned how to do in C++, and here's one way it can look in Rust (although I don't recommend that you write it this way, as we'll see soon).

So I'm going to start by adding a `struct`, and I'm going to call it `AnythingSpeak` because it's going to be able to refer to anything that is `Speak`. It's going to have a lifetime parameter because it's kind of a referency type, but the first thing I'm going to do is actually throw that lifetime parameter into a `PhantomData` because I want to be bound by this lifetime parameter, but we're not actually going to be using a reference in here. We're going to be using a raw pointer because we're going to be pointing at something that we don't know what it is and doing some tricky pointer casts, and that's a little bit easier on a raw pointer.

Speaking of which, our data is going to be a raw pointer, which is—I'm using this tool `NonNull` from the standard library, which is just a raw pointer that's known to not be null. And what type are we going to point at? Well, I don't know! I mean, that's the whole point of this thing is I don't know exactly what we're pointing at; I just know that it implements `Speak`. So I'm going to represent that using unit `()`.

Next, we need a way to call `speak` on whatever we're pointing at, and we don't know how to call `speak` on what we're pointing at—we don't even know what we're pointing at! So one really good way to call into code that you don't know ahead of time is using a function pointer. So I'm going to add a function pointer here, and I'm going to call it `speak_thunk` for reasons I'll explain soon. This is going to be a function that is going to take in our data—so our `NonNull<()>` pointer—except that I'm also going to add `unsafe`. This is going to be an `unsafe` function pointer because the function that we store in here is going to have a very important precondition that the compiler is not going to be able to check for us, which is that the only thing we can pass into this function is this data pointer. We can't pass in any `NonNull<()>`; it must be this one because we're going to create this function pointer and this data pointer in a way that's very tightly coupled, which we'll see in a second.

So I'm going to sketch out an `impl` block now for `AnythingSpeak`, and I'm going to write a `new` function. This `new` function is very important because in this `new` function we have a brief moment where we know how we are creating our `AnythingSpeak` value. So this is our one chance to write down any information that we need about the type that we're pointing to before that information vanishes and we forget exactly what we're pointing to.

So our data pointer is just going to be our `T` cast into a unit pointer—straightforward enough. Now, what about our `speak_thunk`? Well, we're going to use the convenient fact that closures can implicitly convert into function pointers when they don't capture anything. And remember, we're designing this so that our `speak_thunk` takes the data pointer as a parameter. And what's it going to do with it? Well, inside this function that we're in right now, we know what data is pointing to: we know that it's actually pointing to a `T`. So we can just cast our data pointer to a `T` and then dereference it and then call `speak` on it. And now this operation is `unsafe` right here because we're dereferencing a raw pointer, but it's safe to do because we know we just stored a `T` inside of our data pointer, and we know that we're only ever going to call the `speak_thunk` using `data`.

And by the way, let me now explain why I called this `speak_thunk`. So "thunk" is kind of a strange term with lots of different uses, but it usually involves the idea of wrapping some code in like a thin wrapper function, either to delay evaluation or to do some light bookkeeping before or after running the real code. And that's basically what we're doing here, right? We essentially want to just call `T`'s `speak` method directly, but we can't because all we have is our pointer to unit `()`, so we have to wrap `T`'s `speak` in a thunk that casts the pointer to an appropriate type before calling the real function.

All right, so now let's try implementing `Speak` for `AnythingSpeak`. So how's this going to work? Well, we have our `speak_thunk` and we have our pointer that we're supposed to pass into it, so all we have to do is call our `speak_thunk` using our data pointer.

```rust
use std::marker::PhantomData;
use std::ptr::NonNull;

struct AnythingSpeak<'a> {
    data: NonNull<()>,
    speak_thunk: unsafe fn(NonNull<()>),
    _marker: PhantomData<&'a ()>,
}

impl<'a> AnythingSpeak<'a> {
    pub fn new<T: Speak>(value: &'a T) -> Self {
        let data = NonNull::from(value).cast::<()>();
        let speak_thunk: unsafe fn(NonNull<()>) = |ptr| unsafe {
            let real_ptr = ptr.cast::<T>().as_ref();
            real_ptr.speak();
        };
        Self {
            data,
            speak_thunk,
            _marker: PhantomData,
        }
    }

    pub fn speak(&self) {
        unsafe {
            (self.speak_thunk)(self.data);
        }
    }
}
```

So let's try using this now. I'm going to get rid of these just so we can see more clearly what's going on, and I'm going to create an `AnythingSpeak` that is pointing at a `Cat`—so you see we have "meow" over here. Now I'm going to rebind that same value to a new `AnythingSpeak` that's pointing to a `Dog`, and you see now we have "meow" and "woof". So the same value of the same type is referring to two different implementers of `Speak` and is calling their `speak` functions appropriately.

So we just implemented type erasure in Rust! But before we move on, I want to point out one more thing about this code that I don't really like, and that's the fact that if we came along later and added another function to this trait, now we have to go down here and add another function pointer here. Suddenly we're going to have to store a function pointer for each and every method in this trait if we want to be able to use it from an `AnythingSpeak`. So suddenly the size of our `AnythingSpeak` `struct` is linear in the number of methods in the trait, and that's bad news—especially if there are a lot of methods that aren't used very often, or just like lots of methods in general (think of like the `Iterator` trait).

And so I'm going to get around that by adding another layer of indirection here. So instead of storing all of the function pointers inline right here, I'm going to factor them out into a separate `struct` that just holds all the function pointers, and then inside of `AnythingSpeak` we'll just point at that. And so that way, our `AnythingSpeak` stays constant-sized so we can just copy it around and stuff, and the table of functions stays behind a pointer.

So I'm going to add one more `struct` here, and it's going to be called `SpeakFunctions`, and I'll go ahead and move our `speak_thunk` into it (and, you know, `// TODO: add yell_thunk`). And now in here we're just going to have a pointer to this. Now, what type should we use for the pointer? Well, you might be tempted to reach for `Box` or something, but I don't really like the idea of allocating and deallocating memory every time we create an `AnythingSpeak`. And also it's kind of just unnecessary, because every time I have an `AnythingSpeak` that's pointing at a `Dog`, for example, they're all going to have the same stuff inside of the `SpeakFunctions` `struct`. So it would be nice if they could all share it somehow.

So I'm going to be a little bit audacious here and just say I'm going to have a `'static` reference to a `SpeakFunctions`. And if you're thinking how the heck is this going to work with the `'static` lifetime, you're not alone! Let's see how it works.

So down here I'm not storing my `speak_thunk` directly inside my `struct` anymore—it's going to be inside of my function `struct`.

```rust
struct SpeakFunctions {
    speak_thunk: unsafe fn(NonNull<()>),
}

struct AnythingSpeak<'a> {
    data: NonNull<()>,
    vtable: &'static SpeakFunctions,
    _marker: PhantomData<&'a ()>,
}

impl<'a> AnythingSpeak<'a> {
    pub fn new<T: Speak>(value: &'a T) -> Self {
        let data = NonNull::from(value).cast::<()>();
        
        // Constant promotion creates a 'static reference here!
        let vtable = &SpeakFunctions {
            speak_thunk: |ptr| unsafe {
                let real_ptr = ptr.cast::<T>().as_ref();
                real_ptr.speak();
            },
        };

        Self {
            data,
            vtable,
            _marker: PhantomData,
        }
    }

    pub fn speak(&self) {
        unsafe {
            (self.vtable.speak_thunk)(self.data);
        }
    }
}
```

And there we go—there's our "meow" and "woof".

So if you've never seen this before, this should blow your mind a little bit! We just created this value right here and then claimed that it has `'static` lifetime, and took a reference to it—and the compiler agrees! The compiler is fine with this! And this blew my mind the first time I saw it. This is a feature called constant promotion (or sometimes I've heard it called rvalue static promotion), where if you have a value that's built up of things that are all known at compile time—so they're just constants, so in this case like a closure that has no captures—none of these things depends on any runtime inputs. They're all available at compile time. So when we take a reference to it, the compiler sees that it doesn't need any runtime information to construct this value for us, and so it just says, "Sure, I'll stick that in static memory and I'll give you a reference to it that lives as long as you need it to, including for the rest of the lifetime of the program."

But this lets us express exactly what we want, which is kind of a constant that's associated with each type—think like a variable template from C++—that we can stick a pointer to in all of our `AnythingSpeak`s. And now our `AnythingSpeak`s are constant-sized, and we can add as many methods as we want to the `Speak` trait and not worry about them blowing up.

So I think this is a pretty straightforward, but also clever and interesting, implementation of type erasure in Rust. But again, I do not recommend that you actually write this code in Rust. And the reason is that there's a much, much easier way to do it in Rust! So let's talk about that.

So you may have noticed by now that while writing `AnythingSpeak`, we actually just implemented this type: namely, a reference to a `Speak` trait object, which I'll just call `dyn Speak` for convenience. And I mean literally like a `&dyn Speak` is essentially identical to our `struct` with two pointers in it. We used type erasure to forget exactly what type we were pointing to, just knowing that it implemented the `Speak` trait, and we created a reference to it. And along with that reference, we wrote down information about how to use it that could be retrieved at runtime.

This is exactly the same thing that the Rust compiler does for you when you create a value of type `&dyn Speak`. A reference to a trait object in Rust is a wide pointer, which basically just means a pointer bundled with some additional information. In this case, the additional information is another pointer to a table of function pointers and other stuff that can be used to operate on our type-erased value dynamically.

This isn't the only type of wide pointer in Rust—you may know slices are also wide pointers, where the extra data is the slice's length. But for our purposes today, when I say wide pointer, I'll just be referring to this kind. So not only are references to trait objects wide, but raw pointers are too, including the raw pointers inside of `NonNull` and `Box`, making, for example, a `Box<dyn Speak>` itself be a wide pointer with no additional indirection or anything, which I think is neat.

But we've only talked about half the equation so far. The other half is our `SpeakFunctions` `struct`, which is our table of function pointers which the compiler must also generate for us so it can point wide pointers at it. This auto-generated `struct` is called a vtable (short for virtual method table), and it's quite similar to what we hand wrote, with some slight but important differences.

For one, notice that I mentioned `Box`, which is an owning pointer which needs to have a way to destroy the type-erased value. To support that, the compiler also automatically gives the vtable a pointer to some code for running the value's destructor, which includes the `Drop` implementation if any, along with the drop glue (which is the auto-generated stuff that recursively drops the value's fields). It also puts the size and alignment in there for reasons.

And in contrast to our vtable implementation, the compiler gets to remove a level of indirection. We had to wrap our calls into the trait methods in thunks so we could cast our type-erased pointer to the correct type, but we only had to do that to play by the rules of the type system. Those pointer casts are no-ops at the API level, and the compiler—because it's the compiler—can just skip them.

So we've already sort of walked through how this works, but let's quickly see what happens when we use trait object wide pointers—the language feature—rather than our hand-rolled version. So here's our `Speak` trait, and implementing `Speak` we have an `Animal` with some data in it, just to make the visualization in a second make more sense.

When we create an `Animal` and use it directly, nothing at all special or magic or dynamic happens. There are no vtables, no wide pointers; we're calling a method on an `Animal` that is statically resolved. Only when we ask to use the `Speak` trait dynamically does all this magic kick in. The way we ask to use `Speak` dynamically is by performing what's called an unsizing cast or coercion into this `dyn Speak` type. At the moment the compiler sees us do this, it creates a vtable for `Animal` and sticks it in static memory somewhere. Now, when I say "the moment it sees us do this," I'm talking about at compile time. The vtable is generated statically at compile time when the compiler sees code that needs it, but no sooner. It then sticks a pointer to that vtable in the wide pointer that we've named `d_a` here, and then this call to `speak` is resolved dynamically through the vtable.

```rust
struct Animal {
    id: u32,
}

impl Speak for Animal {
    fn speak(&self) {
        println!("animal sound");
    }
}

fn main() {
    let animal = Animal { id: 42 };
    
    // Unsizing coercion: &Animal -> &dyn Speak
    let d_a: &dyn Speak = &animal;
    d_a.speak();
}
```

Visualizing what this looks like in memory: here's our `Animal`, which is a 32-bit integer. When we perform our unsizing cast, we create this wide pointer, which points to our `Animal` and our vtable respectively. When we call `speak` using this wide pointer, we dereference the value and the virtual function separately. Note that there's no data dependency between the value and the vtable pointer—in other words, we could get the address of `speak` without necessarily dereferencing the value pointer. I don't have any numbers on this or anything, but I'll offer the observation that in the world of CPU pipelining and speculative execution, this structure might give your CPU the opportunity to do some really cool stuff about speeding up this call.

So that's the built-in support that Rust provides for dynamic dispatch. Now I'd like to look at the built-in support that C++ provides for dynamic dispatch. To be clear, you can implement what we just saw in C++, but you have to hand write it. When you ask the compiler to write dynamic dispatch for you, it gives you a different approach. Let's look at how it does this stuff.

So unlike the type-class-based polymorphism from Rust, C++ runtime polymorphism is more rooted in classical object-oriented class hierarchies. This class here, `Animal`, has one member function, `speak`, but it's not runtime polymorphic yet. In order to make it runtime polymorphic, I have to mark it `virtual`. Note that I make this decision when I'm writing the class, not when I'm using it. There's no way to use a member function polymorphically that wasn't explicitly declared as runtime polymorphic.

So the moment I declare a member function `virtual` in this class, that is when the compiler creates a vtable, and it sticks a hidden pointer to the vtable at the beginning of the data layout of the class. The vtable has some metadata in it—here I'm showing some base class offset stuff and a pointer to RTTI, which is runtime type information that helps power `dynamic_cast`s and stuff like that—and then a pointer to my `speak` virtual function.

Notice that unlike in Rust, this vtable does not automatically have an entry for the destructor of `Animal`. If you plan on destroying your object polymorphically—like if you want to destroy a `std::unique_ptr<Animal>` that's really pointing to an object of type `Derived`—you need to manually mark your destructor as `virtual`, or else you get undefined behavior. It would be nice if this were automatic, but it's technically possible to use these features correctly without a virtual destructor, so C++ makes it opt-in. Also, now that we've mentioned the destructor, we need to follow the rule of three here—I pretty much always just delete my copy operations for polymorphic types.

Notice how I said polymorphic types there: we've truly baked polymorphism into the type itself, rather than the usage of the type. As soon as I declare a function, I need to decide whether it's to be used polymorphically or not, and I can't change my decision without changing the definition of the class. This approach is intrusive in a big way. Let's see it visualized.

So here's my class before I add a virtual function. When I add one, the compiler generates a vtable and inserts a pointer at the beginning of my class layout. Notice that in this case, because I just had an `int` before, that actually tripled the size and doubled the alignment of my class, and the larger alignment actually means the size was basically quadrupled, not tripled! That's a cost paid for every single instance of my class, whether it ends up being used polymorphically or not.

Now if I am going to use it polymorphically, that happens through a pointer or a reference. Here I'll call `speak` on my pointer, and notice that unlike with wide pointers, there is a data dependency here where I have to finish dereferencing the pointer to my object before I even have the vtable pointer. So at least on paper, I'm bottlenecked on fetching the code for the `speak` function until I have the object itself first.

So this is how C++ does dynamic dispatch, and it does it this way for some valid reasons. For example, you can imagine the language doing some tricks like Rust, like using thin pointers for normal objects but wide pointers for polymorphic types. But that doesn't work, because C++ also supports pointers to incomplete types, and it would be impossible to know if a pointer to an incomplete type should be thin or wide, since you don't know if the type is polymorphic or not. So C++ kind of has to implement dynamic dispatch how I've shown here using this intrusive vpointer approach.

So to recap, let's make a chart thing with the two approaches we've seen:

| Feature             | Wide Pointers (Rust `dyn Trait`)                                                                    | Intrusive VPointer (C++ `virtual`)                                                   |
| ------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Intrusiveness**   | **Non-intrusive:** Can add runtime polymorphism after the fact without modifying the original type. | **Intrusive:** Type must be declared `virtual` up front; modifies type's layout.     |
| **Pointer Size**    | **Double size:** Wide pointers carry payload pointer + vtable pointer.                              | **Single size:** Standard thin pointer to object.                                    |
| **Indirections**    | **2 Indirections:** Jump to vtable, jump to function. No data dependency on object pointer.         | **3 Indirections:** Jump to object, read vpointer, jump to vtable, jump to function. |
| **Memory Overhead** | Paid **per dynamic reference/pointer** actually used.                                               | Paid **per object instance**, whether used polymorphically or not.                   |

So obviously my own opinion has been leaking through this entire time, and to no one's surprise, I personally feel that wide pointers are a more elegant solution to the problem of dynamic dispatch in general. But there are exceptions to every generalization!

For example, here's a Rust `Result` which is using type erasure for its error type, which is common in application code. Because this `Box<dyn Error>` is a wide pointer, the error variant of this `Result` is two pointers wide. So that's two pointers this `Result` type has to lug around in order to power the error path of our code, which is probably a path that's less likely to be taken. It would be nice if we could make sure our code is maximally optimized for the happy path instead.

This is one benefit of switching to the `anyhow` crate and using its `Error` type: it acts a lot like `Box<dyn Error>`, but miraculously is only a thin pointer wide! So how does `anyhow::Error` do that? Well, internally it holds this pointer to this type `ErrorImpl`. Okay, well, what's `ErrorImpl`? `ErrorImpl` is a value that lives out on the heap that's a `struct` consisting of a vpointer followed by some object data. This should look very familiar now! This vpointer points at this type `ErrorVTable`, which is a `struct` of function pointers just as we'd expect. It starts with a pointer to `drop`, which should be no surprise, and then it has a number of other functions. But this overall structure is identical to the C++ intrusive vpointer approach! And it's a good choice for this use case because it optimizes the stack size of our error type under the assumption that if an error occurs, you're already on the cold path anyway, so it's fine to pay a little extra cost to get at the error itself.

Now, what about the C++ world? Well, my impression is that the zeitgeist is moving or has moved away from liking this intrusive vpointer approach and more toward wide pointers. For example, here are two types in the standard library that provide type erasure over different concepts. In the standard library shipped with the Clang compiler, `std::function` from C++11 is implemented using inheritance and ordinary virtual functions behind the scenes, and consequently dispatching uses an intrusive vpointer; but there's a newer, more experimental implementation that looks much more like wide pointers that you can opt into if you use this ABI flag. `std::any`, on the other hand, is a much newer library component, and it was written using a wide-pointerish approach in the first place. There's also an amazing library called Dyno written by Louis Dionne (who is coincidentally one of the libc++ maintainers) that helps automate writing your own type-erased objects using wide pointers.

So my point is that code in both of these languages can benefit from both of these approaches to dynamic dispatch, and it's worth understanding them both so you can make the best decision for your code. Beyond that, I have more to say about this topic—I actually cut several minutes of this video out for the sake of time, and I might cut those into a follow-up video—but for now, I want to leave you with this quote from Sean Parent (and I'm going to link one of his talks in the description that really opened my eyes about this topic). Otherwise, I'd love to hear what you think about wide pointers versus intrusive vpointers in the comments, and I'll see you next time!
