# By Zero To Mastery

What is going on peeps? It is Aldo from Zero to Mastery, and today I'm excited to introduce to you our latest crash course: Rust 101 by Jason Lennon. You can check out our other crash courses on React and Python and more to come soon on our main channel page. There's so much I can say about Jason, I really don't know where to start, but let me say this: Jason is an outstanding instructor who started his journey as a self‑taught developer and from there he transitioned into a university student. But why is this important, you ask? Because this gives Jason a dual perspective that most instructors out there simply do not have. Jason understands the struggle of being a self‑taught developer, but at the same time he recognizes how difficult it can be to understand complex matters as a university student, which is what makes him so great – his ability to break down complex topics in a fun and digestible way. And now you're getting to learn Rust from him for free – you better be excited.

Now you've heard me talk about what makes Jason such an excellent instructor, but how does he actually help you understand these difficult topics? While Jason is a huge believer in the concept of learning by doing, and that's what you guys are going to do in this video. Jason's going to start from the very beginning and teach you the complete fundamentals of Rust from scratch. From there, you'll have the ability to work on numerous different activities to really help cement those topics. There are 19 activities in this crash course alone. If you end up liking this video and want to dive deeper into more complex Rust topics, then I highly recommend you check out his complete Rust Boot Camp course, where there are a lot more activities for you to get your hands on. But not only will you be working on activities with this boot camp, you'll build two massive projects: one being a billing application, the second being a clipboard web service that includes handlebar template rendering, session cookie management, and even database connections. You can check it out using the link in the top right‑hand corner and in the description down below. But enough chit‑chat from me, let me hand it over to Jason so you can start learning Rust. Enjoy!

---

Welcome to the Rust course. If you want to write blazing fast programs that are easy to maintain, fun to write, and almost never crash, then you are in the right place.

In this video I'll be going over some basics about the course and what you can expect.

Why Rust? Rust has high‑level language features without any performance penalties. The language design allows program behaviors to be enforced by the compiler; this greatly enhances program reliability. It has built‑in dependency management similar to the `npm` registry in JavaScript. There is a quickly growing ecosystem of libraries that can be used in your programs, and there is a fantastic developer community that is friendly and generally welcoming to new contributors.

Here are a few features that set Rust apart from other languages:

- Rust has first‑class multi‑threading support. It is actually a compiler error to improperly access shared data; this makes writing threaded code easy.
- It has an advanced type system that is powerful enough to help uncover bugs at compile time, makes refactoring a breeze, and reduces the number of tests needed to ensure your code is correct.
- Rust has a robust module system with flexible rules that allow you to separate your code as much or as little as you like.
- Adding a dependency is just one line in a configuration file; all that is needed is the name of the library and a version number. Once these are added, the library can be used in your project and it will be automatically downloaded and linked on the next compilation.
- Lastly, Rust comes with tools to generate documentation, lint your code for common problems, and automatically format your code to conform to a consistent style used across all Rust projects.

Here's a little bit about the course: Rust is different than many languages by design, and using concepts and idioms from other languages like Python, C#, or JavaScript will result in frustrating errors. To alleviate this, I employ a clean‑slate approach in the course and assume each topic is a brand new, never‑before‑seen concept. So the topics start at the most basic level and slowly build upon each other into a coherent whole. This is important because subtle language differences determine whether you are learning Rust or learning how to fight the compiler. Finally, there are over 40 coding exercises to help you become familiar with writing programs in Rust. I hope you enjoy the course; I'm looking forward to teaching you Rust.

---

In this video I'll be explaining what data types are in programs. I'll give you some examples of basic data types and I'll explain how programs use binary to store any type of data. Memory only stores binary data; however, anything can be represented using binary. Usually the programmer works at a higher level than binary, so you generally don't need to worry about the underlying binary data. Programs determine what this binary data represents, and the code that you write is automatically converted into binary representations.

Basic types that are universally useful are provided by the language itself. However, we're not limited to just these types that are provided; you can create your own types that you need for your specific problems, and we'll be covering that in later videos.

The basic types provided by the Rust programming language are:

- The Boolean type – either `true` or `false`.
- The integer type – whole numbers, e.g., `1`, `2`, `50`; negative numbers are also covered.
- Double or floating‑point numbers – decimal numbers, e.g., `1.1`, `5.5`.
- Characters – single characters you see on your keyboard, e.g., `'A'`, `'B'`, `'c'`, `'6'`, `'$'`. Note that with characters we surround them within single quotation marks; the character `'6'` is separate from the number `6`. If you want to use the number 6 you do so without quotation marks; if you want the number 6 to be displayed as a character, you use quotation marks. The difference is that with quotation marks this character will be displayed to the user; without quotation marks it is suitable for use in mathematical operations.
- Lastly, the string type – strings are just a string of characters; we use double quotes to denote strings, and you can have any number of characters between the double quotes.

To recap: anything can be represented with binary data; the basic data types are Boolean, integer, double/float, character, and string.

---

In this video I'll be covering variables. I'll be explaining what variables are, how they help programmers, and how to use variables in your programs.

So what is a variable anyway? Variables are a way to assign data to a temporary memory location, which allows the programmer to easily work with memory. I know we've covered memory in previous videos; however, all of that can be abstracted away using variables, which keep track of all that for you. This makes it much, much easier to reason about your programs, since all you need to do is create a variable name and everything happens behind the scenes.

Variables can be set to any value and any data type. By default, variables are immutable, but they can be made mutable. Immutable means the data cannot be changed once the variable is created; this is the default because it makes it easier to reason about programs and less likely to make programming errors. Additionally, the language is able to increase the speed of your program when you have immutable data, because it doesn't need to check if anything was changed – since nothing can change, it's immutable. Conversely, mutable just means you can change it later.

Here's some examples. This is also the first time we're seeing Rust code, so this is actual code you would be typing if you were making a program.

Let's start from the beginning:

- First we have the word `let` – this is a keyword in Rust and is used for creating variables.
- Next we have the variable name, e.g., `two`.
- We use a single equal sign `=` to assign a value to the variable.
- Next we have the number `2` – this is the data being assigned.
- Lastly, we end the statement with a semicolon `;`. Variable assignments always end with a semicolon because you're taking a single action: we're just creating a variable and then we're done. The semicolon indicates to the language that we need to move on to the next line.

Example:

```rust
let two = 2;
```

This reads as: let some variable named `two` be assigned the value of `2`, and then the `2` will be within that variable name `two` and you'd be able to use it throughout your program.

Next:

```rust
let hello = "hello";
```

This is a string (double quotes). Next:

```rust
let j = 'J';
```

This is a character (single quotes). Next:

```rust
let my_half = 0.5;
```

Variables can have more than one word in their name; use an underscore to separate words for readability.

Next:

```rust
let mut my_name = "bill";
```

Here we have a mutable variable named `my_name` assigned the string `"bill"`. It can be changed later.

Next:

```rust
let quit_program = false;
```

This is a Boolean variable, named `quit_program` perhaps to determine whether the program ends. It's useful to name variables in a way that represents what they are supposed to be accomplishing.

Lastly:

```rust
let your_half = my_half;
```

Here we are assigning `your_half` the same value as `my_half`. Since `my_half` is `0.5`, `your_half` also becomes `0.5`.

As you can see, this can get pretty complicated quickly – we only have a few lines and already there are dependencies. In the next video we'll cover how to keep all this organized.

To recap: variables make it easy to work with data and memory, since you don't need to memorize memory locations. Variables can be assigned any value and any data type, including values from other variables. By default variables are immutable; use the `mut` keyword to make them mutable if needed.

---

In this video I'll be going over functions. I'll be explaining what functions are, how to make functions, and how to use functions.

What are functions? Functions are a way to encapsulate program functionality. They can optionally accept data and optionally return data. They're utilized for code organization and also make code much easier to read.

Let's take a look at the anatomy of a function.

```rust
fn add(a: i32, b: i32) -> i32 {
    a + b
}
```

- First we have the `fn` keyword – begins a new function.
- Next we have the name of the function; it can be anything as long as it does not start with a number and is not an existing keyword (e.g., you cannot name it `fn`).
- Then we have the function parameters: parentheses `( )`. Inside we list parameters with their types. `a: i32` means parameter `a` is a 32‑bit integer, `b: i32` similarly.
- After the parameters, we have an arrow `->` and then the return type, here `i32`.
- Finally, the function body is enclosed in curly braces `{ }`; the expression `a + b` is the return value (no semicolon, as it's an expression).

Now let's see how to call this function:

```rust
let x = add(1, 1);   // x becomes 2
let y = add(3, 0);   // y becomes 3
let z = add(x, 1);   // z becomes 3 (since x is 2)
```

When you call `add(1,1)`, the arguments `1` and `1` are passed to `a` and `b`, the body adds them, and the result is returned.

To recap: functions encapsulate functionality; they're useful to organize code; functions can be executed by calling the function; parameters determine what data the function works with; functions optionally return data.

---

In this video I'll be covering the `println!` macro. Macros are similar to functions except instead of running code, they expand into more code. The `println!` macro prints or displays information to the terminal.

Example:

```rust
let life = 42;
println!("hello");                     // prints "hello"
println!("{:?} {:?}", life, life);    // prints "42 42"
println!("The meaning is {:?}", life); // prints "The meaning is 42"
println!("{life:?}");                 // also prints "42" (using variable directly)
```

The `!` indicates a macro. The `{:?}` is a debug print token used to display the value for development. Without the `:?`, it would be for end‑user display (but that's not implemented for all types).

Recap: macros use an exclamation point; they generate additional Rust code. `println!` prints to the terminal; to include variable data use `{}` or `{:?}` inside the string.

---

In this video I'll be going over control flow using the `if` statement. `if` statements can be used to add logic to programs and determine which line of code to execute next.

When running a program, code is executed line by line. Specific conditions can change this flow using `if`, `else if`, and `else`.

Simple example:

```rust
let a = 99;
if a > 99 {
    println!("big number");
} else {
    println!("small number");
}
```

Nested example:

```rust
let a = 99;
if a > 99 {
    if a > 200 {
        println!("huge number");
    } else {
        println!("big number");
    }
} else {
    println!("small number");
}
```

But careful with ordering. To check for multiple ranges, use `else if`:

```rust
let a = 300;
if a > 200 {
    println!("huge number");
} else if a > 99 {
    println!("big number");
} else {
    println!("small number");
}
```

Important: check the most restrictive condition first; otherwise the logic may not work as intended.

Recap: code executes line by line but can be changed with `if`. Always include an `else` to cover all cases.

---

In this video we'll be taking a look at repetition in programs – specifically how to make loops that perform actions multiple times.

There are multiple types of loops in Rust:

- `loop` – creates an infinite loop.
- `while` – creates a conditional loop.

Example of `loop` with `break`:

```rust
let mut a = 0;
loop {
    if a == 5 {
        break;
    }
    println!("{}", a);
    a += 1;
}
```

Example of `while`:

```rust
let mut a = 0;
while a != 5 {
    println!("{}", a);
    a += 1;
}
```

Both types can be terminated with `break`.

Recap: repetition is done with loops; `while` has a condition checked each iteration; `loop` requires manual `break`; both can use `break` to exit.

---

In this video I'll be going over how to download and install the tools necessary to build Rust programs.

For Windows users, we need three things: `rustup`, Visual Studio Code, and the MSVC C++ build tools.

`rustup` is a tool that manages Rust installations; it will download and set up the Rust toolchain.

Visual Studio Code is a development environment compatible with Rust.

The MSVC C++ build tools are needed to build Rust programs on Windows.

For Mac, you can use Homebrew to install the `rustup-init` package, along with VS Code.

For Linux, you can use `curl` to download `rustup` and set it up, or use your package manager.

After installation, run `rustup toolchain install stable`.

For Windows, follow the steps:

1. Go to rust‑lang.org, click "Install", download `rustup‑init.exe`, run it, and choose default installation (option 1).
2. Install the Microsoft C++ Build Tools from the link on the install page; make sure MSVC and Windows 10 SDK are checked.
3. Download and install Visual Studio Code from code.visualstudio.com.
4. After installation, log out or restart.
5. Open VS Code, go to Terminal → New Terminal, type `cargo new hello` to create a new project.
6. Open the folder, open `main.rs`, and run `cargo run` – you should see "Hello, world!".

If you encounter errors, check the video description for workarounds.

---

In this demo I'll be going over code comments and how they can be used to increase understanding of your code for yourself and future developers.

To add comments, use two forward slashes `//`.

Example:

```rust
// This is the entry point of the application
fn main() {
    // Display a message to the user
    println!("Hello, world!");
}
```

Generally, code should speak for itself; use descriptive variable and function names to avoid unnecessary comments. Only add comments when the code is not clear.

---

In this activity we'll be creating our own functions and utilizing them in a program.

Requirements: Use a function to display your first name and a function to display your last name. Then call them from `main`.

Implementation:

```rust
fn first_name() {
    println!("Jason");
}

fn last_name() {
    println!("Lennon");
}

fn main() {
    first_name();
    last_name();
}
```

Run with `cargo run --bin a1`.

Recap: functions are defined with `fn`; calling them executes their code.

---

In this demo I'll be showing you how to use basic arithmetic operators: addition `+`, subtraction `-`, multiplication `*`, division `/`, and remainder `%`.

Examples:

```rust
let sum = 2 + 2;          // 4
let diff = 10 - 5;        // 5
let quotient = 10 / 2;    // 5
let product = 5 * 5;      // 25

fn sub(a: i32, b: i32) -> i32 {
    a - b
}
let result = sub(8, 3);   // 5

let rem1 = 6 % 3;         // 0
let rem2 = 6 % 4;         // 2
```

Remainder division can be used to check even/odd numbers.

---

In this activity we'll create a program that uses basic arithmetic and functions to add two numbers and display the result.

Implementation:

```rust
fn sum(a: i32, b: i32) -> i32 {
    a + b
}

fn display_result(result: i32) {
    println!("{:?}", result);
}

fn main() {
    let result = sum(2, 2);
    display_result(result);
}
```

Run with `cargo run --bin a2`.

---

In this demo I'll show you how to use `if` and `else` expressions to control program flow.

Example:

```rust
let age = 15;
if age >= 21 {
    println!("okay to purchase");
} else {
    println!("cannot purchase");
}
```

Since age is 15, it prints "cannot purchase".

---

In this activity we'll use `if` and `else` to display "hello" if a Boolean is true, and "goodbye" if false.

Implementation:

```rust
fn main() {
    let my_bool = true;
    if my_bool == true {
        println!("hello");
    } else {
        println!("goodbye");
    }
}
```

Run with `cargo run --bin a3a`.

---

In this activity we'll use `if`, `else if`, `else` to print a message based on whether a variable is greater than, less than, or equal to 5.

Implementation:

```rust
fn main() {
    let n = 7;
    if n > 5 {
        println!("greater than five");
    } else if n < 5 {
        println!("less than five");
    } else {
        println!("equals five");
    }
}
```

Run with `cargo run --bin a3b`.

---

In this video I'll show you how to add logic using `match` expressions. `match` is similar to `if else` chaining but must be exhaustive – every possible value must be accounted for.

Example with Boolean:

```rust
let some_bool = true;
match some_bool {
    true => println!("it's true"),
    false => println!("it's false"),
}
```

Example with integer:

```rust
let some_int = 3;
match some_int {
    1 => println!("it's one"),
    2 => println!("it's two"),
    3 => println!("it's three"),
    _ => println!("it's something else"),
}
```

The `_` catches all other values.

Prefer `match` over `else if` when working with a single variable.

---

In this demo I'll show how to make decisions with `match`.

Example:

```rust
let my_name = "Bob";
match my_name {
    "Jason" => println!("that is my name"),
    "Bob" => println!("not my name"),
    "Alice" => println!("hello Alice"),
    _ => println!("nice to meet you"),
}
```

---

In this activity we'll use `match` to display "it's true" or "it's false" based on a Boolean.

Implementation:

```rust
fn main() {
    let my_bool = true;
    match my_bool {
        true => println!("it's true"),
        false => println!("it's false"),
    }
}
```

Run with `cargo run --bin a4a`.

---

In this activity we'll use `match` to print "One", "Two", "Three", or "Other" based on an integer variable.

Implementation:

```rust
fn main() {
    let my_number = 2;
    match my_number {
        1 => println!("One"),
        2 => println!("Two"),
        3 => println!("Three"),
        _ => println!("Other"),
    }
}
```

Run with `cargo run --bin a4b`.

---

In this demo I'll show the `loop` statement for repetition.

Example with `break`:

```rust
let mut i = 3;
loop {
    println!("{}", i);
    i -= 1;
    if i == 0 {
        break;
    }
}
println!("done");
```

This prints 3, 2, 1, then done.

---

In this activity we'll use `loop` to print numbers 1 through 4.

Implementation:

```rust
fn main() {
    let mut n = 1;
    loop {
        println!("{:?}", n);
        if n == 4 {
            break;
        }
        n += 1;
    }
}
```

Run with `cargo run --bin a5`.

---

In this demo I'll show the `while` loop.

Example: counting from 1 to 3.

```rust
let mut i = 1;
while i <= 3 {
    println!("{}", i);
    i += 1;
}
```

---

In this activity we'll use `while` to count down from 5 to 1, then print "done".

Implementation:

```rust
fn main() {
    let mut counter = 5;
    while counter >= 1 {
        println!("{}", counter);
        counter -= 1;
    }
    println!("done");
}
```

Run with `cargo run --bin a6`.

---

In this video I'll talk about the `enum` keyword, which allows you to work with data in a type‑safe manner.

`enum` is short for enumeration; it's a piece of data that can be one of multiple possibilities. Each possibility is called a variant.

Example:

```rust
enum Direction {
    Left,
    Right,
    Up,
    Down,
}

fn which_way(go: Direction) {
    match go {
        Direction::Left => println!("go left"),
        Direction::Right => println!("go right"),
        Direction::Up => println!("go up"),
        Direction::Down => println!("go down"),
    }
}
```

`match` on enums must be exhaustive; if you add a new variant, the compiler will remind you to handle it.

---

In this demo I'll create an enum for direction and use it.

```rust
enum Direction { Left, Right, Up }

fn main() {
    let go = Direction::Left;
    match go {
        Direction::Left => println!("go left"),
        Direction::Right => println!("go right"),
        Direction::Up => println!("go up"),
    }
}
```

If you add a variant without updating the match, you get a compiler error.

---

In this activity we'll use an enum with color names and a function that prints the color.

Implementation:

```rust
enum Color { Red, Yellow, Blue }

fn print_color(my_color: Color) {
    match my_color {
        Color::Red => println!("Red"),
        Color::Yellow => println!("Yellow"),
        Color::Blue => println!("Blue"),
    }
}

fn main() {
    print_color(Color::Blue);
}
```

Run with `cargo run --bin a7`.

---

In this video I'll go over the `struct` keyword, which allows you to create a data type that contains multiple pieces of data.

`struct` is short for structure; it's a data type that contains multiple fields. All fields must be populated.

Example:

```rust
struct ShippingBox {
    depth: i32,
    width: i32,
    height: i32,
}

let my_box = ShippingBox { depth: 3, width: 2, height: 5 };
let tall = my_box.height;
println!("The box is {} units tall", tall);
```

Fields are accessed with dot notation.

---

In this demo I'll create a grocery item struct.

```rust
struct GroceryItem {
    stock: i32,
    price: f64,
}

fn main() {
    let cereal = GroceryItem { stock: 10, price: 2.99 };
    println!("stock: {:?}", cereal.stock);
    println!("price: {:?}", cereal.price);
}
```

---

In this activity we'll use a struct to store drink flavor and fluid ounces, and a function to print them.

Implementation:

```rust
enum Flavor { Sparkling, Sweet, Fruity }

struct Drink {
    flavor: Flavor,
    fluid_oz: f64,
}

fn print_drink(drink: Drink) {
    match drink.flavor {
        Flavor::Sparkling => println!("sparkling"),
        Flavor::Sweet => println!("sweet"),
        Flavor::Fruity => println!("fruity"),
    }
    println!("oz: {:?}", drink.fluid_oz);
}

fn main() {
    let sweet = Drink { flavor: Flavor::Sweet, fluid_oz: 6.0 };
    let fruity = Drink { flavor: Flavor::Fruity, fluid_oz: 10.0 };
    print_drink(sweet);
    print_drink(fruity);
}
```

Run with `cargo run --bin a8`.

---

In this video I'll cover tuples. A tuple is a type of record – a way to group data anonymously. Fields are not named, but accessed by index. Useful for returning multiple values from a function and destructuring.

Example:

```rust
fn one_two_three() -> (i32, i32, i32) {
    (1, 2, 3)
}

let numbers = one_two_three();
let (x, y, z) = one_two_three(); // destructuring
println!("{} {} {}", x, y, z); // 1 2 3

// Access by index:
println!("{}", numbers.0); // 1
println!("{}", numbers.1); // 2

// Can mix types
let user_info = ("Emma".to_string(), 20);
let (name, age) = user_info;
```

Tuples are best for small numbers of items (2‑3); for more, use a struct.

---

In this activity we'll use a tuple to return coordinates and print whether y is greater/less/equal to 5.

Implementation:

```rust
fn coordinates() -> (i32, i32) {
    (1, 7) // change y to test different cases
}

fn main() {
    let (x, y) = coordinates();
    if y > 5 {
        println!("greater than five");
    } else if y < 5 {
        println!("less than five");
    } else {
        println!("equal to five");
    }
}
```

Run with `cargo run --bin a9`.

---

In this video I'll explain expressions. Rust is expression‑based – most things evaluate to a value. This allows nesting logic.

Example:

```rust
let my_num = 3;
let is_lt5 = if my_num < 5 { true } else { false };
// or simply: let is_lt5 = my_num < 5;

let message = match my_num {
    1 => "hello",
    _ => "goodbye",
};
```

Expressions can be nested, but avoid too much nesting for readability.

---

In this demo I'll show how expressions can be used to determine access.

```rust
enum Access { Admin, Manager, User, Guest }

fn main() {
    let access_level = Access::Guest;
    let can_access_file = match access_level {
        Access::Admin => true,
        _ => false,
    };
    println!("can access: {:?}", can_access_file);
}
```

---

In this activity we'll use expressions to determine if a value is greater than 100, and use a function with `match` to print messages.

Implementation:

```rust
fn print_message(is_gt100: bool) {
    match is_gt100 {
        true => println!("it's big"),
        false => println!("it's small"),
    }
}

fn main() {
    let value = 100;
    let is_gt100 = value > 100; // expression returns bool
    print_message(is_gt100);
}
```

Run with `cargo run --bin a10`.

---

In this video I'll cover intermediate memory concepts: memory addresses and offsets.

Memory is stored in binary, as bits (0 or 1). A byte is 8 bits. Each byte has a memory address. Addresses are permanent, but data at an address can change. Offsets are used to locate data relative to an address; offsets start at 0.

Normally you use variables and indexes, and the compiler handles addresses and offsets.

---

In this video I'll talk about ownership. Ownership is Rust's model of memory management. Every value has an owner (a function). When the owner goes out of scope, the value is dropped.

By default, when you pass a value to a function, ownership moves – the function becomes the new owner, and the original can no longer be used.

Example that fails:

```rust
fn display_light(light: Light) { ... }

let dull = Light::Dull;
display_light(dull); // moves ownership
display_light(dull); // error: value moved
```

To fix, use borrowing with `&`:

```rust
fn display_light(light: &Light) { ... }

display_light(&dull); // borrow
display_light(&dull); // ok
```

---

In this demo I'll demonstrate ownership and borrowing with a Book struct.

```rust
struct Book { pages: i32, rating: i32 }

fn display_page_count(book: &Book) {
    println!("pages: {:?}", book.pages);
}

fn display_rating(book: &Book) {
    println!("rating: {:?}", book.rating);
}

fn main() {
    let my_book = Book { pages: 5, rating: 9 };
    display_page_count(&my_book);
    display_rating(&my_book);
}
```

Using references (`&`) allows multiple calls without moving ownership.

---

In this activity we'll use a struct for a grocery item with quantity and ID, and use borrowing to display both.

Implementation:

```rust
struct GroceryItem {
    quantity: i32,
    id: i32,
}

fn display_quantity(item: &GroceryItem) {
    println!("quantity: {:?}", item.quantity);
}

fn display_id(item: &GroceryItem) {
    println!("id: {:?}", item.id);
}

fn main() {
    let my_item = GroceryItem { quantity: 3, id: 99 };
    display_quantity(&my_item);
    display_id(&my_item);
}
```

Run with `cargo run --bin a11`.

---

In this video I'll show the `impl` keyword, which allows you to implement functionality on structs and enums.

Example:

```rust
struct Temperature {
    degrees_f: f64,
}

impl Temperature {
    fn show_temp(&self) {
        println!("{} degrees F", self.degrees_f);
    }

    fn freezing() -> Temperature {
        Temperature { degrees_f: 32.0 }
    }

    fn boiling() -> Temperature {
        Temperature { degrees_f: 212.0 }
    }
}

fn main() {
    let hot = Temperature { degrees_f: 99.9 };
    hot.show_temp();
    let cold = Temperature::freezing();
    cold.show_temp();
    let boiling = Temperature::boiling();
    boiling.show_temp();
}
```

Methods with `&self` are called on instances; associated functions (without `self`) are called with `::`.

---

In this activity we'll implement functionality on a struct for a shipping box, including color (enum) and dimensions.

Implementation (condensed):

```rust
enum Color { Brown, Red }

struct Dimensions { width: f64, height: f64, depth: f64 }

struct ShippingBox {
    weight: f64,
    color: Color,
    dimensions: Dimensions,
}

impl Color {
    fn print(&self) {
        match self {
            Color::Brown => println!("Brown"),
            Color::Red => println!("Red"),
        }
    }
}

impl Dimensions {
    fn print(&self) {
        println!("width: {}", self.width);
        println!("height: {}", self.height);
        println!("depth: {}", self.depth);
    }
}

impl ShippingBox {
    fn new(weight: f64, color: Color, dimensions: Dimensions) -> ShippingBox {
        ShippingBox { weight, color, dimensions }
    }

    fn print(&self) {
        self.color.print();
        self.dimensions.print();
        println!("weight: {}", self.weight);
    }
}

fn main() {
    let small_dims = Dimensions { width: 1.0, height: 2.0, depth: 3.0 };
    let small_box = ShippingBox::new(5.0, Color::Red, small_dims);
    small_box.print();
}
```

Run with `cargo run --bin a12`.

---

In this data structures video I'll talk about vectors. A vector is a data structure that stores multiple pieces of data of the same type. They are used for lists.

Examples:

```rust
let my_numbers = vec![1, 2, 3];
let mut other = Vec::new();
other.push(1);
other.push(2);
other.push(3);
other.pop(); // removes 3

let len = my_numbers.len(); // 3

// Access by index
let second = my_numbers[1]; // 2

// Iterate
for num in &my_numbers {
    println!("{}", num);
}
```

---

In this demo I'll create a vector of test scores and iterate.

```rust
struct Test { score: i32 }

fn main() {
    let my_scores = vec![Test { score: 90 }, Test { score: 88 }, Test { score: 77 }, Test { score: 93 }];
    for test in &my_scores {
        println!("score = {}", test.score);
    }
}
```

---

In this activity we'll use a vector to store numbers, iterate, and print "30" as a word when the number is 30.

Implementation:

```rust
fn main() {
    let my_numbers = vec![10, 20, 30, 40];
    for num in &my_numbers {
        match num {
            30 => println!("thirty"),
            _ => println!("{}", num),
        }
    }
    println!("number of elements: {}", my_numbers.len());
}
```

Note: we borrow the vector to avoid moving ownership. Run with `cargo run --bin a13`.

---

In this video I'll explain string types. There are two main types: `String` (owned) and `&str` (string slice, borrowed). Use `String` when you need ownership (e.g., storing in a struct). Use `&str` for function parameters when you only need to read.

Example:

```rust
fn print_it(data: &str) {
    println!("{}", data);
}

let s = "hello"; // &str
let owned = String::from("hello");
let also_owned = "hello".to_string();
print_it(s);
print_it(&owned); // borrow
```

Storing a string in a struct requires `String`:

```rust
struct Employee {
    name: String,
    age: u32,
}
```

You can create a `String` from a string literal with `.to_string()` or `String::from()`.

---

In this demo I'll use strings in a struct and functions.

```rust
struct LineItem {
    name: String,
    count: i32,
}

fn print_name(name: &str) {
    println!("{:?}", name);
}

fn main() {
    let receipt = vec![
        LineItem { name: "cereal".to_string(), count: 1 },
        LineItem { name: String::from("fruit"), count: 3 },
    ];
    for item in &receipt {
        print_name(&item.name);
        println!("count: {}", item.count);
    }
}
```

---

In this activity we'll store people with name, favorite color, and age, and print those aged 10 and under.

Implementation:

```rust
struct Person {
    name: String,
    favorite_color: String,
    age: i32,
}

fn print_info(data: &str) {
    println!("{:?}", data);
}

fn main() {
    let people = vec![
        Person { name: "George".to_string(), favorite_color: "green".to_string(), age: 7 },
        Person { name: "Anna".to_string(), favorite_color: "purple".to_string(), age: 9 },
        Person { name: "Hattie".to_string(), favorite_color: "blue".to_string(), age: 14 },
    ];
    for person in &people {
        if person.age <= 10 {
            print_info(&person.name);
            print_info(&person.favorite_color);
        }
    }
}
```

Run with `cargo run --bin a14`.

---

In this video I'll show how to derive functionality automatically using `#[derive(Debug)]` for printing, and `Clone`/`Copy` for automatic copying.

Example:

```rust
#[derive(Debug, Clone, Copy)]
enum Position { Manager, Supervisor, Worker }

#[derive(Debug, Clone, Copy)]
struct Employee {
    position: Position,
    work_hours: i32,
}

fn print_employee(emp: Employee) {
    println!("{:?}", emp);
}

fn main() {
    let me = Employee { position: Position::Worker, work_hours: 40 };
    print_employee(me); // copies, doesn't move
    print_employee(me); // works
}
```

`Debug` allows printing with `{:?}`. `Clone` and `Copy` make the type copyable so ownership isn't moved.

---

In this video I'll cover type annotations – explicit type specification. Mostly optional, sometimes required.

Example:

```rust
fn example(s: &str, num: i32) {}

let num: i32 = 5;
let a: char = 'a';
let click: Mouse = Mouse::LeftClick;
```

For vectors:

```rust
let letters: Vec<char> = vec!['a', 'b'];
let clicks: Vec<Mouse> = vec![Mouse::LeftClick, Mouse::RightClick];
```

---

In this video we'll look at enums again – variants can contain data.

Example:

```rust
enum Mouse {
    LeftClick,
    RightClick,
    MiddleClick,
    Scroll(i32),      // how much
    Move(i32, i32),   // x, y
}

enum Discount {
    Percent(f64),
    Flat(i32),
    Promo(PromoDiscount), // another enum
    Custom(String),
}
```

Matching on such enums:

```rust
match discount {
    Discount::Flat(amount) => println!("flat discount of {}", amount),
    Discount::Flat(2) => println!("special flat discount"),
    _ => (),
}
```

---

In this demo I'll show advanced match patterns.

```rust
let n = 3;
match n {
    3 => println!("three"),
    other => println!("number {}", other),
}

enum Discount { Flat(i32), Percent(f64) }

let disc = Discount::Flat(2);
match disc {
    Discount::Flat(2) => println!("special"),
    Discount::Flat(amount) => println!("flat {}", amount),
    _ => (),
}

struct Ticket { event: String, price: i32 }

let ticket = Ticket { event: "concert".to_string(), price: 50 };
match ticket {
    Ticket { price: 50, event } => println!("event at 50: {}", event),
    Ticket { price, .. } => println!("price: {}", price),
}
```

---

In this activity we'll use an enum for tickets (Backstage, VIP, Standard) with associated data.

Implementation:

```rust
enum Ticket {
    Backstage(f64, String),
    Standard(f64),
    VIP(f64, String),
}

fn main() {
    let tickets = vec![
        Ticket::Backstage(50.0, "Billy".to_string()),
        Ticket::Standard(15.0),
        Ticket::VIP(30.0, "Amy".to_string()),
    ];
    for ticket in &tickets {
        match ticket {
            Ticket::Backstage(price, holder) => println!("Backstage: {} paid {}", holder, price),
            Ticket::Standard(price) => println!("Standard: ${}", price),
            Ticket::VIP(price, holder) => println!("VIP: {} paid {}", holder, price),
        }
    }
}
```

Run with `cargo run --bin a15`.

---

In this video I'll explain the `Option` type. `Option` is an enum with `Some(T)` and `None`. It represents optional data.

Example:

```rust
struct Customer {
    age: Option<i32>,
    email: String,
}

let mark = Customer { age: Some(22), email: "mark@example.com".to_string() };
let becky = Customer { age: None, email: "becky@example.com".to_string() };

match becky.age {
    Some(age) => println!("age: {}", age),
    None => println!("age not provided"),
}
```

---

In this demo I'll create a survey with optional answers.

```rust
struct Survey {
    q1: Option<i32>,
    q2: Option<bool>,
    q3: Option<String>,
}

fn main() {
    let response = Survey {
        q1: Some(12),
        q2: Some(true),
        q3: Some("a".to_string()),
    };
    match response.q1 {
        Some(ans) => println!("q1: {}", ans),
        None => println!("q1 no response"),
    }
    // similar for q2, q3
}
```

---

In this activity we'll use `Option` for a student's locker assignment.

Implementation:

```rust
struct Student {
    name: String,
    locker: Option<i32>,
}

fn main() {
    let mary = Student { name: "Mary".to_string(), locker: Some(3) };
    println!("student: {}", mary.name);
    match mary.locker {
        Some(num) => println!("locker number: {}", num),
        None => println!("no locker assigned"),
    }
}
```

Run with `cargo run --bin a16`.

---

In this demo I'll show how to generate documentation using `///` comments.

```rust
/// A piece of mail.
struct Mail {
    /// The destination address.
    dest: String,
}

/// Adds two numbers together.
fn add(a: i32, b: i32) -> i32 { a + b }
```

Run `cargo doc --open` to generate and view documentation.

---

In this demo I'll show how to access the Rust standard library API documentation with `rustup doc`.

Then search for functions like `is_empty` for vectors.

---

In this activity we'll use standard library functions to convert a string to uppercase and lowercase.

Implementation:

```rust
fn main() {
    let my_string = "This is my string";
    println!("uppercase: {}", my_string.to_uppercase());
    println!("lowercase: {}", my_string.to_lowercase());
}
```

Run with `cargo run --bin a17`.

---

In this video I'll explain the `Result` type. `Result` is an enum with `Ok(T)` and `Err(E)` – used for functions that may fail.

Example:

```rust
fn get_sound(name: &str) -> Result<SoundData, String> {
    if name == "alert" {
        Ok(SoundData::new())
    } else {
        Err("Unable to find sound data".to_string())
    }
}

let sound = get_sound("alert");
match sound {
    Ok(data) => println!("sound data located"),
    Err(e) => println!("error: {}", e),
}
```

---

In this demo I'll show a menu choice parser using `Result`.

```rust
enum MenuChoice { MainMenu, Start, Quit }

fn get_choice(input: &str) -> Result<MenuChoice, String> {
    match input {
        "main menu" => Ok(MenuChoice::MainMenu),
        "start" => Ok(MenuChoice::Start),
        "quit" => Ok(MenuChoice::Quit),
        _ => Err("menu choice not found".to_string()),
    }
}

fn pick_choice(input: &str) -> Result<(), String> {
    let choice = get_choice(input)?; // ? propagates error
    println!("choice: {:?}", choice);
    Ok(())
}
```

---

In this activity we'll create an `Adult` struct that validates age (must be >=21) using `Result`.

Implementation:

```rust
#[derive(Debug)]
struct Adult {
    age: u8,
    name: String,
}

impl Adult {
    fn new(age: u8, name: &str) -> Result<Adult, &str> {
        if age >= 21 {
            Ok(Adult { age, name: name.to_string() })
        } else {
            Err("age must be at least 21")
        }
    }
}

fn main() {
    let child = Adult::new(15, "Anita");
    let adult = Adult::new(21, "Sanjay");
    match child {
        Ok(a) => println!("{} is {} years old", a.name, a.age),
        Err(e) => println!("{}", e),
    }
    match adult {
        Ok(a) => println!("{} is {} years old", a.name, a.age),
        Err(e) => println!("{}", e),
    }
}
```

Run with `cargo run --bin a18`.

---

In this activity we'll use `Result` and the `?` operator to handle a chain of operations that may fail.

We have a database, employee lookup, keycard, and access check. The `authorize` function uses `?` to propagate errors.

Implementation (simplified):

```rust
fn authorize(name: &str, location: ProtectedLocation) -> Result<AuthorizationStatus, String> {
    let db = Database::connect()?;
    let employee = db.find_employee(name)?;
    let keycard = employee.get_keycard()?;
    if keycard.access_level >= location.required_access_level() {
        Ok(AuthorizationStatus::Allow)
    } else {
        Ok(AuthorizationStatus::Deny)
    }
}
```

Run with `cargo run --bin a18b`.

---

In this video I'll explain `HashMap`. Hash maps store key‑value pairs; keys are used to look up values. They are fast for lookup.

Example:

```rust
use std::collections::HashMap;

let mut people = HashMap::new();
people.insert("Ed", 13);
people.insert("Amy", 25);

match people.get("Ed") {
    Some(age) => println!("age: {}", age),
    None => println!("not found"),
}

for (name, age) in &people {
    println!("{}: {}", name, age);
}
```

Keys and values can be iterated separately with `.keys()` and `.values()`.

---

In this demo I'll simulate lockers with a hash map.

```rust
use std::collections::HashMap;

#[derive(Debug)]
struct LockerContents(String);

fn main() {
    let mut lockers = HashMap::new();
    lockers.insert(1, LockerContents("stuff".to_string()));
    lockers.insert(2, LockerContents("shirt".to_string()));
    lockers.insert(3, LockerContents("gym shorts".to_string()));

    for (number, content) in &lockers {
        println!("locker {}: {:?}", number, content);
    }
}
```

---

In this activity we'll use a hash map to track furniture stock and print out items, with "out of stock" for quantity 0.

Implementation:

```rust
use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("chairs", 5);
    stock.insert("beds", 3);
    stock.insert("tables", 2);
    stock.insert("couches", 0);

    let mut total = 0;
    for (item, &qty) in &stock {
        total += qty;
        let stock_count = if qty == 0 {
            "out of stock".to_string()
        } else {
            format!("{}", qty)
        };
        println!("item: {}, stock: {}", item, stock_count);
    }
    println!("total stock: {}", total);
}
```

Run with `cargo run --bin a19`.

---

Aldo here again. What do you think of the video? Drop us a comment to let us know. Also, if you did enjoy this Rust crash course, make sure to check out Jason's full Rust: The Complete Developer's Guide boot camp course, where you'll go a lot deeper and gain the skills to get hired as a Rust developer. More information on that in the description below or watch that video right there on your screen to see what it's all about.
