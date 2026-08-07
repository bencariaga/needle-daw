# By Coding With Tom

All right, hi everyone. Welcome to the Zig 2026 course.

So first, what is Zig? Zig is a systems programming language looking to replace C as the go-to language for systems programming. Features: no hidden control flow, no hidden allocations, no preprocessor, and no macros.

Who is Zig for? Zig is for people who like explicit code and need high levels of performance and safety. The Zig compiler is very strict and will check a lot of your code. For example, all local variables need to be used. Mutability rules are strict. Const versus what – immutable versus mutable. Return values can't be ignored unless explicitly.

Zig can be difficult for beginners. The difficulty I would put: say if Python is right at the end and C++ and Rust are the other end, it's somewhere in the middle. So it's a bit harder than C but not as hard as C++ or Rust. So it's in the middle somewhere. So it's relatively difficult, but not too difficult. This tutorial will presume you know the basics of programming. I'm not going to explain what an `if` statement is. I'm not going to explain what a `for` loop is. I'm not going to explain what an integer is. I'm going to presume you know that and just tell you what the basics are of Zig.

The last question: isn't it too early to learn Zig? Zig hasn't reached 1.0 yet. It's 0.15.2 at the moment. Isn't it too early? Well, some things in Zig change. For example, names in the build system, the general-purpose allocator was renamed to the debug allocator. The way to get console input and output has changed recently. However, the basics of the language don't change or haven't changed. How to create variables, allocator mechanics, control flow, `if`, `for`, `while`, types, errors, structs, enums, unions, integers, slices, functions – they haven't changed. For example, I created a tutorial project for Zig 2 years ago and I recently updated it. The only things I needed to change to fix errors were removing tabs from comments, changing the way to get console input and output, and renaming general-purpose allocator to debug allocator. Except for that, everything else worked and everything else was valid and everything in my tutorial 2 years ago still works except for some names. So some things might change in the future, but the basics and core of the language haven't ever changed.

Before we get started, this video is sponsored by myself. Have you ever wanted to learn chess? Well, why not try Chess Tools? With over 70 tutorials for complete beginners, over 200 interactive master games with some of the game's greatest players, learn about chess history, and improve tactically with 2D and 3D boards with different 3D piece styles, with an analysis board, and tools like show attack pieces, show king attacks. Chess Tools is available on Steam now.

Okay, let's first start with downloading Zig. You pick the operating system that is compatible with yours. I'm going to get x86-64. When you download that zip file, you basically create a folder and drag the contents to that folder. Then you want to go to – I'm not sure how to do this on other operating systems, but on Windows, you have to go to environmental variables. We go to environmental variables, click this, and we find path, double-click path, and then we add a new one and we add Zig. I've already got a Zig here. So Zig works. You basically want it to be able to be runnable from any control panel. So you want to be able to type `zig` and it should come up with this. The version we're going to be using is 0.15.2. There is the master version. The master version is normally like the latest version that isn't completely bug tested yet. So you normally want to get the second to master – you want to get the one below master as the most reliable.

Guys, we're in VS Code. You'll need two extensions. Well, I recommend getting two extensions anyway. First is obviously the Zig language support, which is the ZLS (Zig Language Support). The problem with Zig language support is it's very good for things like go-to and hints and it gives you basic errors, but it doesn't give you all errors and for that I recommend my extension, Zig compiler diagnostics, which basically on save will show you errors that Zig language won't, because it will basically run the code without actually creating an EXE and see if there are actually – it finds all errors. Otherwise, you won't get full error checking. That's really all you need. You don't necessarily need compiler diagnostics, but you definitely need ZLS for this.

All right, so then we can get started. In my previous tutorial, I did actually use Notepad++. I'm going to use VS Code in this situation. The reason I was using Notepad++ for that tutorial was because I was actually learning Zig on a not very powerful laptop and using VS Code was actually pretty laggy, so I used Notepad++ for performance. And I just thought, "Oh, why not make the tutorial using it because I've used it the whole time while learning Zig." So that's basically why I was using Notepad++.

Okay, we're going to get into the build system a bit later because it's probably – it seems really complicated, the build system. But you don't actually need it for most situations unless you want to build some kind of really big project and you need caching and things like that.

Create any kind of folder you want. I'm going to just call it `Zig_2026` and we're going to create new text document and call it `main.zig`. Then we're going to go into VS Code, open this folder. So we have a blank document, completely blank. I'm going to zoom in so you can see everything.

The first thing you normally want to do in basically every Zig file is to import the standard library. So:

```zig
const std = @import("std");
```

Why are we using that? So we can use standard library functions. I'll explain this a bit later.

Then we need a main function:

```zig
fn main() void {
}
```

The problem with doing this is we're going to get an error. Error: `main` is not marked as public. So it needs to be marked as public just because every file in Zig will become a struct. So to access the file from outside another struct, you need it to be public. So we need to make `main` public:

```zig
pub fn main() void {
}
```

And that's how you make it public – you just `pub`.

Let's create a hello world program. The way my Zig compiler diagnostics work is on save. I hit save and it will get rid of the errors – or it won't. The reason it's not is because of `std` – that's one of my compiler diagnostic problems. I need to, when it's marked `std`, not actually show the errors otherwise they will actually show forever. But that's something I can fix later.

Anyway, so:

```zig
std.debug.print("Hello, world!\n", .{});
```

This is the basic way to print. I'll explain a lot of this afterwards. Then we want to run this. The simplest way – what I normally do is go into the folder. On Windows, you hold shift, right-click, and open PowerShell window here. Then we write:

```bash
zig run main.zig
```

It takes a long time – it links – and then we get "Hello, world!" Now we've got a hello world project. There is another way: you can type `cmd` and that will create a command prompt here and then you can go `zig run main.zig`. Does the same thing.

So that's kind of the basics of how to run. Let's first explain this. Printing in Zig can be a bit complicated because they have actually updated the interface for printing recently. But the simplest way to print is `std.debug.print`. If we actually go to this file, it does actually normally return an error, but it kind of ignores it – it says `catch` return. I'll explain errors later.

You don't want to use `std.debug.print` for actual real output in production code and things like this because this will use `stderr`, which is not supposed to be used for general output. You're supposed to use `stdout` for that. There are other options which I'll go into later – standard output, logging. But for simplicity, I'm going to use `std.debug.print` just for showing you things, but you shouldn't use it for production code.

`std.debug.print` takes in a string literal – there is no string type in Zig – but we have a string literal and then a tuple, which is like any type. Basically, it's a way to pass variables to this if you want. You put a variable here. So you can put `10` here and this will print 10. Or you can print multiple variables: you can do `{}{}{}`, `.{10, 20, 30}` – whatever you put in here will get printed. It's like `printf` in C, for example. But if you do something like this, you will get an error – too few arguments.

The problem with Zig is it doesn't actually show you where this calls – maybe in the future they'll fix this. So you have to be careful whenever you call `print` and other functions. Also, my language server sometimes doesn't get rid of `std` stuff – I don't know why, but we can just restart VS Code to fix that.

So that's the basics of printing. You could also make a helper function if you want. For example, if you want to just print a string:

```zig
fn printString(input: []const u8) void {
    std.debug.print("{s}\n", .{input});
}
```

And then call `printString("hello")`. That's just a simple helper function if you don't want to print the arguments. But you might want to make it `comptime` – we'll go through comptime later.

Let's get into a few things. Say we want to make an `add` function:

```zig
fn add(a: i32, b: i32) i32 {
    return a + b;
}
```

If we call `add(10, 10)` and ignore the return value, we get an error: "value of type i32 ignored". Zig is very strict about return types. So what you generally want to do is:

```zig
const result: i32 = add(10, 10);
std.debug.print("{}\n", .{result});
```

`const` makes it immutable; if you want mutable, use `var`. But using `var` without mutating it gives another error because Zig is strict: if you create a mutable variable, it makes sure you mutate it; otherwise it forces you to make it `const`.

You can also use inferred types if you want – delete the `: i32` and let the compiler infer. I absolutely hate inferred types and always write the type most of the time. The only time I don't really write it is when you have something like `std.debug.print` – it's a type, would I write type here? No, it's not really necessary. Or you can also create aliases like `const print = std.debug.print;` – but then looking at the type, it's a `const fn comptime` – I'm just not going to write that. So when I import stuff, I don't write the name, but if it's a simple type like `i32`, then I'll always write the type.

If you want to ignore the return value, you do:

```zig
_ = add(10, 10);
```

That calls the function without giving an error.

Now let's go through integer types. Variable syntax:

```zig
const number: i32 = 10; // const variable with 32 bits set to 10
var number: i32 = 15;   // mutable variable
```

Types are optional if the type is const – actually, I'm not sure what the rule is. If you make it mutable and you don't specify the type, sometimes it works, sometimes not. For example, `var number = 10;` will give an error because the compiler doesn't know what 10 is – is it 32 bits, 64 bits? And because this will be on the stack, it doesn't know. So you have to specify if it's ambiguous. But if you call a function like `add`, it tells the compiler it's an `i32`, so it can infer.

You can also do:

```zig
var number: i32 = undefined;
```

This gives an error because you're using an undefined variable – well, it actually uses uninitialized variables, so it's fine but it'll be garbage. `undefined` is a way to use uninitialized variables.

Back to types. We have all the types: `i8`, `i16`, `i32`, `i64`, `i128`, `u8`, `u16`, etc. The number is the number of bits. You can actually select as many bits as you want – `u5` or `i5` – up to 256 bits. Then we have `usize`, similar to `size_t` in C, which depends on the architecture (32-bit or 64-bit). It's used for sizes and indexes.

Floats: `f32` and `f64`, equivalent to `float` and `double`. `bool` – standard true/false, one byte. Strings: Zig doesn't have a string type; it has slices. A slice is a pointer and a length. For example, `[]u8` is a mutable slice, `[]const u8` is immutable. I'll show you making some.

Let's make a `bool`:

```zig
const condition: bool = true;
std.debug.print("{}\n", .{condition});
```

That prints `true`. You don't need to specify `true` as a string; Zig handles it.

For a `[]const u8` slice:

```zig
const slice: []const u8 = "string literal";
std.debug.print("{s}\n", .{slice});
```

You need to use `{s}` for slices. Also, we have `usize` – get the length:

```zig
const length: usize = slice.len;
std.debug.print("{}\n", .{length});
```

If you want to ignore a variable, do `_ = variable;`.

Arrays: syntax with square brackets and a size:

```zig
const array: [5]i32 = .{1, 2, 3, 4, 5};
std.debug.print("{any}\n", .{array});
```

You can also infer the size with `_` but you still need to specify the type. For slices, you can take a slice of an array:

```zig
const slice2 = array[1..];
```

This is a slice from index 1 to end. You can mutate if you make it `var` and the slice is mutable.

Pointers: `const num: i32 = 10; const ptr = &num;` – but `const` means you can't change what it points to. You can have mutable pointer to const value, etc. Zig is very strict with const and mutability.

Slices are basically a pointer and a length. You can change values through a mutable slice.

That's the basics of the type system.

Now structs:

```zig
const User = struct {
    name: []const u8,
    age: usize,
    occupation: JobType,
};

const JobType = enum { doctor, lawyer, receptionist, teacher, scientist };
```

To create an instance:

```zig
const user = User{ .name = "John", .age = 25, .occupation = .doctor };
```

If you have default values, you can omit fields. Methods go inside the struct:

```zig
const User = struct {
    name: []const u8,
    age: usize,
    occupation: JobType,

    fn print(self: *const User) void {
        std.debug.print("Name: {s}, Age: {}, Occupation: {}\n", .{self.name, self.age, self.occupation});
    }
};
```

Then call `user.print()`. You pass `self` as a pointer or value.

Unions: similar to C unions but more strict.

```zig
const UnionExample = union {
    big: i64,
    small: i8,
    medium: i32,
};
```

You set a field and it takes the size of the largest field.

Tagged unions: use an enum tag to track which field is active.

```zig
const TaggedUnion = union(enum) {
    big: i64,
    small: i8,
    medium: i32,
};
```

Then you can use `switch` on the tag.

Control flow: `if`, `else`, `else if`. You can also use `and` and `or` for multiple conditions.

`switch` must handle all possibilities, or you use `else`.

For loops: Zig has `for` loops that iterate over arrays/slices:

```zig
for (array) |value| {
    std.debug.print("{}\n", .{value});
}
```

You can also get the index: `for (array, 0..) |value, i|`.

While loops: standard.

Errors: Zig's error handling is one of its best features. You define error sets:

```zig
const HttpError = error{NotFound};
fn openPage() HttpError![]const u8 {
    // ...
    return error.NotFound;
}
```

The `!` denotes an error union. You can `try` to propagate errors, or `catch` to handle them.

Optionals: `?T` – either null or a value. Use `orelse` to provide a default, `if` with capture, or `.?` to unwrap (dangerous).

Allocators: Zig requires manual memory management. You can choose different allocators: page allocator, arena allocator, fixed buffer allocator, debug allocator (formerly general-purpose). Use `allocator.create` for single items, `allocator.alloc` for slices. Always `defer` free.

Compile-time: `comptime` keyword lets you run code at compile time. Useful for generics, platform-specific code, and precomputing values. There's a limit of 1000 branches in compile-time loops.

Build system: `build.zig` file. It's complex but you can use `zig build run` to build and run with caching. Also `zig build-exe` for direct compilation.

Optimization modes: Debug, ReleaseSafe, ReleaseFast, ReleaseSmall.

Integer overflows: Zig checks for overflow in debug and safe modes. Use `@truncate` or `%` operator to allow wrapping.

Conversions: use `@intCast`, `@floatCast`, `@intFromEnum`, `@enumFromInt`, etc.

Built-ins: many `@` functions like `@panic`, `@memcpy`, `@bitCast`, `@typeInfo`, etc.

Console input: uses `std.io.Reader` and buffers. Complicated but doable.

Logging: `std.log` with levels: debug, info, warn, error. You can set log level.

This should be enough to get started with Zig. Let me know if you have any questions. Thanks for watching this really long tutorial.
