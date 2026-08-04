# Rust Programming Language

- **RUST CHEAT SHEET**  
  version 2.0.2

- **TABLE OF CONTENTS**  
  - Basic Types & Variables  
  - Control Flow  
  - References, Ownership & Borrowing  
  - Pattern Matching  
  - Iterators  
  - Error Handling  
  - Combinators  
  - Multiple error types  
  - Iterating over errors  
  - Generics, Traits & Lifetimes  
  - Functions, Function Pointers & Closures  
  - Pointers  
  - Smart pointers  
  - Packages, Crates & Modules  

---

## BASIC TYPES & VARIABLES

- **bool** – Boolean  
- **Unsigned integers** `u8, u16, u32, u64, u128`  
- **Signed integers** `i8, i16, i32, i64, i128`  
- **Floating point numbers** `f32, f64`  
- **Platform specific integers**  
  - `usize` – Unsigned integer, same number of bits as the platform's pointer type.  
  - `isize` – Signed integer, same number of bits as the platform's pointer type.  
- **char** – Unicode scalar value  
- **&str** – String slice  
- **String** – Owned string  

- **Tuple**  

  ```rust
  let coordinates = 82,64
  let score = Team A,12
  ```

- **Array & Slice**  

  ```rust
  // Arrays must have a known length and all elements must be initialized
  let array = 1,2,3,4,5
  let array = 0,3,4,5,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,

  // Unlike arrays the length of a slice is determined at runtime
  let slice = array[1.3]
  ```

- **HashMap**  

  ```rust
  use std:collections:HashMap;

  let mut subs = HashMap:new;
  subs.insert(String:from("LGR"),100000); // Insert key if it doesn't have a value
  subs.entry("Let's Get Rusty".to_owned())
      .or_insert(3);
  ```

- **Struct**  

  ```rust
  // Definition
  struct User{
      username: String,
      active: bool,
  }

  // Instantiation
  let user1 = User{
      username: String:from("bogdan"),
      active: true,
  }

  // Tuple struct
  struct Color(i32, i32, i32);
  let black = Color(0, 0, 0);
  ```

- **Enum**  

  ```rust
  // Definition
  enum Command{
      Quit,
      Move{x:i32,y:i32},
      Speak(String),
      ChangeBGColor(i32, i32, i32),
  }

  // Instantiation
  let msg1 = Command::Quit;
  let msg2 = Command:Move{x:1,y:2};
  let msg3 = Command:Speak("Hi".to_owned());
  let msg4 = Command:ChangeBGColor(0, 0, 0);
  ```

- **Constant**  

  ```rust
  const MAX_POINTS:u32 = 100_000;
  ```

- **Static Variable**  

  ```rust
  // Unlike constants static variables are
  // stored in a dedicated memory location
  // and can be mutated.
  static MAJOR_VERSION:u32 = 1;
  static mut COUNTER:u32 = 0;
  ```

- **Mutability**  

  ```rust
  let mut × = 5
  × = 6
  ```

- **Shadowing**  

  ```rust
  let × = 5
  let × = x^{*}2
  ```

- **Type alias**  

  ```rust
  // 'NanoSecond' is a new name for 'u64'.
  type NanoSecond = u64;
  ```

---

## CONTROL FLOW

- **if & if let**  

  ```rust
  let num = Some(22);
  if num.is_some() {
      println!("number is: 0", num.unwrap());
  }

  // match pattern and assign variable
  if let Some(i) = num {
      println!("number is: 0", i);
  }
  ```

- **loop**  

  ```rust
  let mut count = 0
  loop{
      count += 1
      if count = = 5
          break; // Exit loop
  }
  ```

- **Nested loops & labels**  

  ```rust
  'outer: loop {
      'inner: loop {
          // This breaks the inner loop
          break;
          // This breaks the outer loop
          break 'outer;
      }
  }
  ```

- **Returning from loops**  

  ```rust
  let mut counter = 0

  let result = loop{
      counter += 1

      if counter = = 10 {
          break counter;
      }
  }
  ```

- **while & while let**  

  ```rust
  while n < 101 {
      n += 1
  }

  let mut optional = Some(0);

  while let Some(i) = optional {
      print("0", i);
  }
  ```

- **for loop**  

  ```rust
  for n in 1.101 {
      println!("0", n);
  }

  let names = vec["Bogdan", "Wallace"];

  for name in names. iter() {
      println!("0", name);
  }
  ```

- **match**  

  ```rust
  let optional = Some(0);

  match optional {
      Some(i) => println!("0", i),
      None => println!("No value.")
  }
  ```

---

## REFERENCES, OWNERSHIP & BORROWING

- **Ownership rules**  
  1. Each value in Rust has a variable that's called its owner.  
  2. There can only be one owner at a time.  
  3. When the owner goes out of scope, the value will be dropped.

- **Borrowing rules**  
  1. At any given time, you can have either one mutable reference or any number of immutable references.  
  2. References must always be valid.

- **Creating references**  

  ```rust
  let s1 = String:from("hello world!);
  let s1_ref = &s1; // immutable reference

  let mut s2 = String:from("hello");
  let s2_ref = &mut s2; // mutable reference

  s2_ref.push_str("world!);
  ```

- **Copy, Move & Clone**  

  ```rust
  // Simple values which implement the Copy trait are copied by value
  let x = 5
  let y = x

  println!("0", x); // x is still valid

  // The string is moved to s2 and s1 is invalidated
  let s1 = String:from("Let's Get Rusty!");
  let s2 = s1; // Shallow copy a.k.a move

  println!("0", s1); // Error: s1 is invalid

  let s1 = String:from("Let's Get Rusty!");
  let s2 = s1. clone(); // Deep copy

  // Valid because s1 isn't moved
  println!("0", s1);
  ```

- **Ownership & functions**  

  ```rust
  fn main(){
      let x = 5
      takes_copy(x); // x is copied by value

      let s = String:from("Let's Get Rusty!");
      // s is moved into the function
      takes_ownership(s);

      // return value is moved into s1
      let s1 = gives_ownership();

      let s2 = String:from("LGR");
      let s3 = takes_and_gives_back(s2);
  }

  fn takes_copy(some_integer: i32){
      println!("0", some_integer);
  }

  fn takes_ownership(some_string:String){
      println!("0", some_string);
  } // some_string goes out of scope and drop is called. The backing memory is freed.

  fn gives_ownership()-> String{
      let some_string = String:from("LGR");
      some_string
  }

  fn takes_and_gives_back(some_string:String){ -> String{
      some_string
  }
  ```

---

## PATTERN MATCHING

- **Basics**  

  ```rust
  let x = 5

  match x{
      // matching literals
      1 => println!("one"),
      // matching multiple patterns
      2 | 3 => println!("two or three"),
      // matching ranges
      4..=9 => println!("within range"),
      // matching named variables
      x => println!("0",x),
      // default case (ignores value)
      _ => println!("default Case")
  }
  ```

- **Destructuring**  

  ```rust
  struct Point {
      x: i32,
      y: i32,
  }

  let p = Point {x:0,y:7}

  match p{
      Point {x,y:0} => {
          println!("0",x);
      }
      Point {x,y} => {
          println!("0 0",x,y);
      }
  }

  enum Shape{
      Rectangle { width: i32, height: i32 },
      Circle(i32),
  }

  let shape = Shape::Circle(10);

  match shape{
      Shape::Rectangle {x,y} => // ...
      Shape::Circle(radius) => // ...
  }
  ```

- **Ignoring values**  

  ```rust
  struct SemVer(i32, i32, i32);

  let version = SemVer(1, 32, 2);

  match version{
      SemVer(major, _ _) => {
          println!("0", major);
      }
  }

  let numbers = (2,4,8,16,32)

  match numbers{
      (first, _ last) => {
          println!("0, 0", first, last);
      }
  }
  ```

- **Match guards**  

  ```rust
  let num = Some(4);

  match num{
      Some(x) if x < 5 => println!("less than five: 0", x),
      Some(x) => println!("0", x),
      None => (1, }
  ```

- **@ bindings**  

  ```rust
  struct User{
      id: i32
  }

  let user = User{ id: 5 };

  match user{
      User{ id: id_variable @ 3..=7, } => println!("id: 0", id_variable),
      User{ id: 10..=12 } => {
          println!("within range");
      }
      User{ id } => println!("id: 0", id),
  }
  ```

---

## ITERATORS

- **Usage**  

  ```rust
  // Methods that consume iterators
  let v1 = vec[1,2,3]
  let v1_iter = v1_iter()
  let total: i32 = v1_iter.sum()

  // Methods that produce new iterators
  let v1 : Vec< i32> = vec[1,2,3]
  let iter = v1_iter()
      .map(|x| x + 1)

  // Turning iterators into a collection
  let v1 : Vec< i32> = vec[1,2,3]
  let v2 : Vec< _ > = v1_iter()
      .map(|x| x + 1)
      .collect();
  ```

- **Implementing the Iterator trait**  

  ```rust
  struct Counter{
      count: u32,
  }

  impl Counter{
      fn new() -> Counter{
          Counter{ count: 0 }
      }
  }

  impl Iterator for Counter{
      type Item = u32;

      fn next(&mut self) -> Option<Self::Item> {
          if self.count < 5 {
              self.count += 1;
              Some(self.count)
          } else {
              None
          }
      }
  }
  ```

---

## ERROR HANDLING

- **Throw unrecoverable error**  

  ```rust
  panic!("Critical error! Exiting!");
  ```

- **Option enum**  

  ```rust
  fn get_user_id(name: &str) -> Option<u32> {
      if database.user_exists(name) {
          return Some(database.get_id(name))
      }
      None
  }
  ```

- **Result enum**  

  ```rust
  fn get_user(id: u32) -> Result<User, Error> {
      if is_logged_in_as(id) {
          return Ok(get_user_object(id))
      }

      Err(Error { msg: "not logged in" } )
  }
  ```

- **? operator**  

  ```rust
  fn get_salary(db: Database, id: i32) -> Option<u32> {
      Some(db.get_user(id)?.get_job()?salary)
  }

  fn connect(db: Database) -> Result<Connection, Error> {
      let conn = db.get_active_instance()?.connect();
      Ok(conn)
  }
  ```

---

## COMBINATORS

- **.map**  

  ```rust
  let some_string = Some("LGR".to_owned());
  let some_len = some_string.map(|s| s.len());

  struct Error {
      msg: String
  }
  struct User {
      name: String
  }

  let string_result: Result<String, Error> = Ok("Bogdan".to_owned());
  let user_result: Result<User, Error> = string_result.map(|name| User { name });
  ```

- **.and_then**  

  ```rust
  let vec = Some(vec[1,2,3]);
  let first_element = vec.and_then(|vec| vec.into_iter().next());

  let string_result: Result<&'static str, > = Ok("5");
  let number_result = string_result.and_then(|s| s.parse: <u32>());
  ```

---

## MULTIPLE ERROR TYPES

- **Define custom error type**  

  ```rust
  type Result<T> = std::result::Result<T, CustomError>;

  #[derive(Debug, Clone)]
  struct CustomError;

  impl fmt::Display for CustomError {
      fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
          write!(f, "custom error message")
      }
  }
  ```

- **Boxing errors**  

  ```rust
  use std::error;

  type Result<T> = std::result::Result<T, Box<dyn error::Error>>;
  ```

---

## ITERATING OVER ERRORS

- **Ignore failed items with filter_map()**  

  ```rust
  let strings = vec["LGR","22","7"];
  let numbers: Vec< > = strings
      .into_iter()
      .filter_map(|s| s.parse: <u32>())
      .collect();
  ```

- **Fail the entire operation with collect()**  

  ```rust
  let strings = vec["LGR","22","7"];

  let numbers: Result<Vec<>, > = strings
      .into_iter()
      .map(|s| s.parse: <u32>())
      .collect();
  ```

- **Collect all valid values & failures with partition()**  

  ```rust
  let strings = vec["LGR","22","7"];

  let (numbers, errors): (Vec<>, Vec<>) = strings
      .into_iter()
      .map(|s| s.parse: <u32>())
      .partition(Result::is_ok);

  let numbers: Vec< > = numbers
      .into_iter()
      .map(Result::unwrap)
      .collect();

  let errors: Vec< > = errors
      .into_iter()
      .map(Result::unwrap_err)
      .collect();
  ```

---

## GENERICS, TRAITS & LIFETIMES

- **Using generics**  

  ```rust
  struct Point<T, U> {
      x: T,
      y: U,
  }

  impl<T, U> Point<T, U> {
      fn mixup<V, W>(self, other: Point<V, W>) -> Point<T, W> {
          Point {
              x: self.x,
              y: other.y,
          }
      }
  }
  ```

- **Defining traits**  

  ```rust
  trait Animal{
      fn new(name: &'static str) -> Self;
      fn noise(&self) -> &'static str {"" }
  }

  struct Dog {
      name: &'static str
  }

  impl Dog{
      fn fetch() {
          // ...
      }
  }

  impl Animal for Dog{
      fn new(name: &'static str) -> Dog {
          Dog { name: name }
      }

      fn noise(&self) -> &'static str {
          "woof!"
      }
  }
  ```

- **Default implementations with Derive**  

  ```rust
  // A tuple struct that can be printed
  #[derive(Debug)]
  struct Inches(i32);
  ```

- **Trait bounds**  

  ```rust
  fn largest<T: PartialOrd + Copy>(list: &(T)) -> T {
      let mut largest = list[0];

      for &item in list {
          if item > largest {
              largest = item;
          }
      }

      largest
  }
  ```

- **impl trait**  

  ```rust
  fn make_adder_function(y: i32) -> impl Fn(i32) -> i32 {
      let closure = move |x: i32| { x + y };
      closure
  }
  ```

- **Trait objects**  

  ```rust
  pub struct Screen{
      pub components: Vec<Box<dyn Draw>>
  }
  ```

- **Operator overloading**  

  ```rust
  use std::ops::Add;

  #[derive(Debug, Copy, Clone, PartialEq)]
  struct Point {
      x: i32,
      y: i32,
  }

  impl Add for Point {
      type Output = Point;

      fn add(self, other: Point) -> Point {
          Point {
              x: self.x + other.x,
              y: self.y + other.y,
          }
      }
  }
  ```

- **Supertraits**  

  ```rust
  use std::fmt;

  trait Log: fmt::Display {
      fn log(&self) {
          let output = self.to_string();
          println!("Logging: ()", output);
      }
  }
  ```

- **Lifetimes in function signatures**  

  ```rust
  fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
      if x.len() > y.len() { x } else { y }
  }
  ```

- **Lifetimes in struct definitions**  

  ```rust
  struct User<'a> {
      full_name: &'a str,
  }
  ```

- **Static lifetimes**  

  ```rust
  let s: &'static str = "Let's Get Rusty!";
  ```

---

## FUNCTIONS, FUNCTION POINTERS & CLOSURES

- **Associated functions and methods**  

  ```rust
  struct Point {
      x: i32,
      y: i32,
  }

  impl Point {
      // Associated function
      fn new(x: i32, y: i32) -> Point {
          Point { x: x, y: y }
      }

      // Method
      fn get_x(&self) -> i32 {
          self.x
      }
  }
  ```

- **Function pointers**  

  ```rust
  fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {
      f(arg) + f(arg)
  }
  ```

- **Creating closures**  

  ```rust
  let add_one = |num: u32| -> u32 { num + 1 }
  ```

- **Returning closures**  

  ```rust
  fn add_one() -> impl Fn(i32) -> i32 {
      |x| x + 1
  }

  fn add_or_subtract(x: i32) -> Box<dyn Fn(i32) -> i32> {
      if x > 10 {
          Box::new(move |y| y + x)
      } else {
          Box::new(move |y| y - x)
      }
  }
  ```

- **Closure traits**  
  - `FnOnce` – consumes the variables it captures from its enclosing scope.  
  - `FnMut` – mutably borrows values from its enclosing scope.  
  - `Fn` – immutably borrows values from its enclosing scope.

- **Store closure in struct**  

  ```rust
  struct Cacher<T>
  where
      T: Fn(u32) -> u32,
  {
      calculation: T,
      value: Option<u32>,
  }
  ```

- **Function that accepts closure or function pointer**  

  ```rust
  fn do_twice<T>(f: T, x: i32) -> i32
  where
      T: Fn(i32) -> i32,
  {
      f(x) + f(x)
  }
  ```

---

## POINTERS

- **References**  

  ```rust
  let mut num = 5
  let r1 = &num; // immutable reference
  let r2 = &mut num; // mutable reference
  ```

- **Raw pointers**  

  ```rust
  let mut num = 5
  // immutable raw pointer
  let r1 = &num as *const i32;
  // mutable raw pointer
  let r2 = &mut num as *mut i32;
  ```

---

## SMART POINTERS

- **`Box<T>`** – for allocating values on the heap  

  ```rust
  let b = Box::new(5);
  ```

- **`Rc<T>`** – multiple ownership with reference counting  

  ```rust
  let a = Rc::new(5);
  let b = Rc::clone(&a);
  ```

- **`Ref<T>`, `RefMut<T>`, and `RefCell<T>`** – enforce borrowing rules at runtime instead of compile time.  

  ```rust
  let num = 5
  let r1 = RefCell::new(5);
  // Ref - immutable borrow
  let r2 = r1.borrow();
  // RefMut - mutable borrow
  let r3 = r1.borrow_mut();
  // RefMut - second mutable borrow
  let r4 = r1.borrow_mut();
  ```

- **Multiple owners of mutable data**  

  ```rust
  let x = Rc::new(RefCell::new(5));
  ```

---

## PACKAGES, CRATES & MODULES

- **Definitions**  
  - **Packages** – A Cargo feature that lets you build, test, and share crates.  
  - **Crates** – A tree of modules that produces a library or executable.  
  - **Modules and use** – Let you control the organization, scope, and privacy of paths.  
  - **Paths** – A way of naming an item, such as a struct, function, or module.

- **Creating a new package with a binary crate**  

  ```bash
  cargo new my-project
  ```

- **Creating a new package with a library crate**  

  ```bash
  cargo new my-project --lib
  ```

- **Defining & using modules**  

  ```rust
  fn some_function() {}

  mod outer_module {
      // private module
      pub mod inner_module {
          // public module
          pub fn inner_public_function() {
              super::super::some_function();
          }

          fn inner_private_function() {}
      }
  }

  fn main() {
      // absolute path
      crate::outer_module::inner_module::inner_public_function();

      // relative path
      outer_module::inner_module::inner_public_function();

      // bringing path into scope
      use outer_module::inner_module;
      inner_module::inner_public_function();
  }
  ```

- **Renaming with `as` keyword**  

  ```rust
  use std::fmt::Result;
  use std::io::Result as IoResult;
  ```

- **Re-exporting with `pub use`**  

  ```rust
  mod outer_module{
      pub mod inner_module{
          pub fn inner_public_function(){}
      }
  }

  pub use crate::outer_module::inner_module;
  ```

- **Defining modules in separate files**  

  ```rust
  // src/lib.rs
  mod my_module;

  pub fn some_function(){
      my_module::my_function();
  }

  // src/my_module.rs
  pub fn my_function(){}
  ```

---

## Extended Version

- **RUST CHEAT SHEET** version 2.0.3

- **TABLE OF CONTENTS**

- Introduction and Tools

- Comments

- Basic Types and Variables

- Control Flow

- References, Ownership, and Borrowing

- Pattern Matching

- Iterators

- Error Handling

- Combinators

- Multiple error types

- Iterating over errors

- Generics, Traits, and Lifetimes

- Functions, Function Pointers, and Closures

- Pointers

- Smart pointers

- Packages, Crates, and Modules

---

## INTRODUCTION AND TOOLS

- **Overview** – Rust is a systems programming language used for building operating systems or game engines. It is a compiled language that balances speed, safety, concurrency, and portability.

- **Memory Safety** – Rust does not have a garbage collector nor functions for direct memory allocation, relying instead on ownership and borrowing for memory management.

- **rustc** – The Rust compiler translates written code directly into machine code and portable executable files.

- **Cargo** – Rust's package manager, similar to `npm` for Node or `pip` for Python.

- `cargo new` – Initializes a new project creating a binary application with an `src` folder and a `cargo.toml` file.

- `cargo run` – Compiles and runs the project.

---

## COMMENTS

- **Single-line comments** – Executed using a double forward slash `//`.

- **Block comments** – Defined using `/*` to open and `*/` to close, allowing for multi-line explanations and nested block comments.

---

## BASIC TYPES AND VARIABLES

- **bool** – Boolean. Represents whether a value is `true` or `false`.

- **Unsigned integers** `u8, u16, u32, u64, u128`. Hold only positive values.

- **Signed integers** `i8, i16, i32, i64, i128`. Can hold positive or negative values.

- **Floating point numbers** `f32, f64`. Represent numbers with fractional parts.

- **Platform specific integers**

- `usize` – Unsigned integer, same number of bits as the platform's pointer type.

- `isize` – Signed integer, same number of bits as the platform's pointer type.

- **char** – Unicode scalar value. Represents a single Unicode character wrapped in single quotes.

- **&str** – String slice. An immutable reference stored on the stack that refers to a string literal or substring without owning the data.

- **String** – Owned string. An owned, mutable, and dynamically growable data type stored on the heap.

- **Tuple**

*Note:* Tuples contain a heterogeneous collection of elements of a fixed size.

```rust
let coordinates = (82,64);
let score = ("Team A",12);
```

- **Array & Slice**

*Note:* Arrays are a fixed-size collection of elements of the same homogeneous type. Arrays can be explicitly typed using the `[type; size]` signature.

```rust
// Arrays must have a known length and all elements must be initialized
let array = [1,2,3,4,5];
let array = [0;24]; // 0 repeated 24 times

// Unlike arrays the length of a slice is determined at runtime
let slice = &array[1..3];
```

- **HashMap**

```rust
use std::collections::HashMap;

let mut subs = HashMap:new();
subs.insert(String::from("LGR"),100000); // Insert key if it doesn't have a value
subs.entry("Let's Get Rusty".to_owned())
    .or_insert(3);
```

- **Struct**

```rust
// Definition
struct User{
    username: String,
    active: bool,
}

// Instantiation
let user1 = User{
    username: String:from("bogdan"),
    active: true,
}

// Tuple struct
struct Color(i32, i32, i32);
let black = Color(0, 0, 0);
```

- **Enum**

```rust
// Definition
enum Command{
    Quit,
    Move{x:i32,y:i32},
    Speak(String),
    ChangeBGColor(i32, i32, i32),
}

// Instantiation
let msg1 = Command::Quit;
let msg2 = Command:Move{x:1,y:2};
let msg3 = Command:Speak("Hi".to_owned());
let msg4 = Command:ChangeBGColor(0, 0, 0);
```

- **Constant**

*Note:* Constants are always immutable, cannot use the `mut` keyword, must possess an explicit type annotation, must be written in upper snake case, and can be declared in the global scope.

```rust
const MAX_POINTS:u32 = 100_000;
```

- **Static Variable**

```rust
// Unlike constants static variables are
// stored in a dedicated memory location
// and can be mutated.
static MAJOR_VERSION:u32 = 1;
static mut COUNTER:u32 = 0;
```

- **Mutability**

*Note:* Variables are immutable by default. To modify a variable, it must be initialized using the `mut` keyword.

```rust
let mut × = 5
× = 6
```

- **Shadowing**

*Note:* Shadowing allows declaring a new variable with the exact same name as a previous variable, causing the compiler to only see the newest variable. Shadowing is fundamentally different from marking a variable as mutable.

```rust
let × = 5
let × = x^{*}2
```

- **Type alias**

```rust
// 'NanoSecond' is a new name for 'u64'.
type NanoSecond = u64;
```

---

## FLOW OF CONTROL

- **if & if let**

*Note:* You can branch code into multiple conditions using `else if`. `if` expressions can also be utilized directly within a `let` statement to assign values to variables, provided the return types are compatible.

```rust
let num = Some(22);

if num.is_some() {
    println!("number is: {}", num.unwrap());
}

// match pattern and assign variable
if let Some(i) = num {
    println!("number is: {}", i);
}
```

- **loop**

```rust
let mut count = 0;

loop{
    count += 1;

    if count == 5 {
        break; // Exit loop
    }
}
```

- **Nested loops & labels**

*Note:* Loop labels allow `break` and `continue` statements to target specific outer loops instead of defaulting to the innermost loop.

```rust
'outer: loop {
    'inner: loop {
        // This breaks the inner loop
        break;
        // This breaks the outer loop
        break 'outer;
    }
}
```

- **Returning from loops**

```rust
let mut counter = 0;

let result = loop{
    counter += 1;

    if counter == 10 {
        break counter;
    }
}
```

- **while & while let**

```rust
let mut n = 1;

while n < 101 {
    n += 1;
}

let mut optional = Some(0);

while let Some(i) = optional {
    println!("0", i);
}
```

- **for loop**

```rust
for n in 1..101 {
    println!("0", n);
}

let names = vec!["Bogdan", "Wallace"];

for name in names.iter() {
    println!("0", name);
}
```

- **match**

```rust
let optional = Some(0);

match optional {
    Some(i) => println!("0", i),
    None => println!("No value.")
}
```

---

## REFERENCES, OWNERSHIP, AND BORROWING

- **Ownership rules**

1. Each value in Rust has a variable that's called its owner.

2. There can only be one owner at a time.

3. When the owner goes out of scope, the value will be dropped.
*Note:* Ownership successfully prevents memory bugs like null pointer dereferencing, buffer overflows, dangling pointers, and data races.

- **Borrowing rules**

1. At any given time, you can have either one mutable reference or any number of immutable references.

2. References must always be valid.

- **Creating references**

*Note:* Creating references is done by prepending an ampersand `&` to a variable, meaning you are borrowing values without taking full ownership.

```rust
let s1 = String:from("hello world!");
let s1_ref = &s1; // immutable reference

let mut s2 = String:from("hello");
let s2_ref = &mut s2; // mutable reference

s2_ref.push_str("world!");
```

- **Copy, Move & Clone**

```rust
// Simple values which implement the Copy trait are copied by value
let x = 5
let y = x

println!("0", x); // x is still valid

// The string is moved to s2 and s1 is invalidated
let s1 = String:from("Let's Get Rusty!");
let s2 = s1; // Shallow copy a.k.a move

println!("0", s1); // Error: s1 is invalid

let s1 = String:from("Let's Get Rusty!");
let s2 = s1. clone(); // Deep copy

// Valid because s1 isn't moved
println!("0", s1);
```

- **Ownership & functions**

```rust
fn main(){
    let x = 5
    takes_copy(x); // x is copied by value

    let s = String:from("Let's Get Rusty!");
    // s is moved into the function
    takes_ownership(s);

    // return value is moved into s1
    let s1 = gives_ownership();

    let s2 = String:from("LGR");
    let s3 = takes_and_gives_back(s2);
}

fn takes_copy(some_integer: i32){
    println!("0", some_integer);
}

fn takes_ownership(some_string:String){
    println!("0", some_string);
} // some_string goes out of scope and drop is called. The backing memory is freed.

fn gives_ownership()-> String{
    let some_string = String:from("LGR");
    some_string
}

fn takes_and_gives_back(some_string:String){ -> String{
    some_string
}
```

---

## MATCHING OF PATTERN

- **Basics**

```rust
let x = 5

match x{
    // matching literals
    1 => println!("one"),
    // matching multiple patterns
    2 | 3 => println!("two or three"),
    // matching ranges
    4..=9 => println!("within range"),
    // matching named variables
    x => println!("0",x),
    // default case (ignores value)
    _ => println!("default Case")
}
```

- **Destructuring**

```rust
struct Point {
    x: i32,
    y: i32,
}

let p = Point {x:0,y:7}

match p{
    Point {x,y:0} => {
        println!("0",x);
    }
    Point {x,y} => {
        println!("0 0",x,y);
    }
}

enum Shape{
    Rectangle { width: i32, height: i32 },
    Circle(i32),
}

let shape = Shape::Circle(10);

match shape{
    Shape::Rectangle {x,y} => // ...
    Shape::Circle(radius) => // ...
}
```

- **Ignoring values**

```rust
struct SemVer(i32, i32, i32);

let version = SemVer(1, 32, 2);

match version{
    SemVer(major, _ _) => {
        println!("0", major);
    }
}

let numbers = (2,4,8,16,32);

match numbers{
    (first, _ last) => {
        println!("0, 0", first, last);
    }
}
```

- **Match guards**

```rust
let num = Some(4);

match num{
    Some(x) if x < 5 => println!("less than five: 0", x),
    Some(x) => println!("0", x),
    None => (1, )
}
```

- **@ bindings**

```rust
struct User{
    id: i32
}

let user = User{ id: 5 };

match user{
    User{ id: id_variable @ 3..=7, } => println!("id: 0", id_variable),
    User{ id: 10..=12 } => {
        println!("within range");
    }
    User{ id } => println!("id: 0", id),
}
```

---

## ITERATORS IN RUST

- **Usage**

```rust
// Methods that consume iterators
let v1 = vec[1,2,3]
let v1_iter = v1_iter()
let total: i32 = v1_iter.sum()

// Methods that produce new iterators
let v1 : Vec< i32> = vec[1,2,3]
let iter = v1_iter()
    .map(|x| x + 1)

// Turning iterators into a collection
let v1 : Vec< i32> = vec[1,2,3]
let v2 : Vec< _ > = v1_iter()
    .map(|x| x + 1)
    .collect();
```

- **Implementing the Iterator trait**

```rust
struct Counter{
    count: u32,
}

impl Counter{
    fn new() -> Counter{
        Counter{ count: 0 }
    }
}

impl Iterator for Counter{
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.count < 5 {
            self.count += 1;
            Some(self.count)
        } else {
            None
        }
    }
}
```

---

## HANDLING OF ERRORS

- **Throw unrecoverable error**

```rust
panic!("Critical error! Exiting!");
```

- **Option enum**

```rust
fn get_user_id(name: &str) -> Option<u32> {
    if database.user_exists(name) {
        return Some(database.get_id(name))
    }
    None
}
```

- **Result enum**

```rust
fn get_user(id: u32) -> Result<User, Error> {
    if is_logged_in_as(id) {
        return Ok(get_user_object(id))
    }

    Err(Error { msg: "not logged in" } )
}
```

- **? operator**

```rust
fn get_salary(db: Database, id: i32) -> Option<u32> {
    Some(db.get_user(id)?.get_job()?salary)
}

fn connect(db: Database) -> Result<Connection, Error> {
    let conn = db.get_active_instance()?.connect();
    Ok(conn)
}
```

---

## COMBINATORS IN RUST

- **.map**

```rust
let some_string = Some("LGR".to_owned());
let some_len = some_string.map(|s| s.len());

struct Error {
    msg: String
}

struct User {
    name: String
}

let string_result: Result<String, Error> = Ok("Bogdan".to_owned());
let user_result: Result<User, Error> = string_result.map(|name| User { name });
```

- **.and_then**

```rust
let vec = Some(vec[1,2,3]);
let first_element = vec.and_then(|vec| vec.into_iter().next());

let string_result: Result<&'static str, > = Ok("5");
let number_result = string_result.and_then(|s| s.parse: <u32>());
```

---

## MULTIPLE TYPES OF ERRORS

- **Define custom error type**

```rust
type Result<T> = std::result::Result<T, CustomError>;

#[derive(Debug, Clone)]
struct CustomError;

impl fmt::Display for CustomError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "custom error message")
    }
}
```

- **Boxing errors**

```rust
use std::error;
type Result<T> = std::result::Result<T, Box<dyn error::Error>>;
```

---

## ITERATING OVER THE ERRORS

- **Ignore failed items with filter_map()**

```rust
let strings = vec["LGR","22","7"];
let numbers: Vec< > = strings
    .into_iter()
    .filter_map(|s| s.parse: <u32>())
    .collect();
```

- **Fail the entire operation with collect()**

```rust
let strings = vec["LGR","22","7"];

let numbers: Result<Vec<>, > = strings
    .into_iter()
    .map(|s| s.parse: <u32>())
    .collect();
```

- **Collect all valid values & failures with partition()**

```rust
let strings = vec["LGR","22","7"];

let (numbers, errors): (Vec<>, Vec<>) = strings
    .into_iter()
    .map(|s| s.parse: <u32>())
    .partition(Result::is_ok);

let numbers: Vec< > = numbers
    .into_iter()
    .map(Result::unwrap)
    .collect();

let errors: Vec< > = errors
    .into_iter()
    .map(Result::unwrap_err)
    .collect();
```

---

## GENERICS, TRAITS, AND LIFETIMES

- **Using generics**

```rust
struct Point<T, U> {
    x: T,
    y: U,
}

impl<T, U> Point<T, U> {
    fn mixup<V, W>(self, other: Point<V, W>) -> Point<T, W> {
        Point {
            x: self.x,
            y: other.y,
        }
    }
}
```

- **Defining traits**

```rust
trait Animal{
    fn new(name: &'static str) -> Self;
    fn noise(&self) -> &'static str {"" }
}

struct Dog {
    name: &'static str
}

impl Dog{
    fn fetch() {
        // ...
    }
}

impl Animal for Dog{
    fn new(name: &'static str) -> Dog {
        Dog { name: name }
    }

    fn noise(&self) -> &'static str {
        "woof!"
    }
}
```

- **Default implementations with Derive**

```rust
// A tuple struct that can be printed
#[derive(Debug)]
struct Inches(i32);
```

- **Trait bounds**

```rust
fn largest<T: PartialOrd + Copy>(list: &(T)) -> T {
    let mut largest = list[0];

    for &item in list {
        if item > largest {
            largest = item;
        }
    }

    largest
}
```

- **impl trait**

```rust
fn make_adder_function(y: i32) -> impl Fn(i32) -> i32 {
    let closure = move |x: i32| { x + y };
    closure
}
```

- **Trait objects**

```rust
pub struct Screen{
    pub components: Vec<Box<dyn Draw>>
}
```

- **Operator overloading**

```rust
use std::ops::Add;

#[derive(Debug, Copy, Clone, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

impl Add for Point {
    type Output = Point;

    fn add(self, other: Point) -> Point {
        Point {
            x: self.x + other.x,
            y: self.y + other.y,
        }
    }
}
```

- **Supertraits**

```rust
use std::fmt;

trait Log: fmt::Display {
    fn log(&self) {
        let output = self.to_string();
        println!("Logging: ()", output);
    }
}
```

- **Lifetimes in function signatures**

```rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}
```

- **Lifetimes in struct definitions**

```rust
struct User<'a> {
    full_name: &'a str,
}
```

- **Static lifetimes**

```rust
let s: &'static str = "Let's Get Rusty!";
```

---

## FUNCTIONS, FUNCTION POINTERS, AND CLOSURES

- **Associated functions and methods**

*Note:* Function and variable names should strictly use snake case formatting (e.g., `calculate_bmi`).

```rust
struct Point {
    x: i32,
    y: i32,
}

impl Point {
    // Associated function
    fn new(x: i32, y: i32) -> Point {
        Point { x: x, y: y }
    }

    // Method
    fn get_x(&self) -> i32 {
        self.x
    }
}
```

- **Function pointers**

*Note:* The `main` function is required as it is the primary entry point for a program.

```rust
fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {
    f(arg) + f(arg)
}
```

- **Creating closures**

```rust
let add_one = |num: u32| -> u32 { num + 1 }
```

- **Returning closures**

```rust
fn add_one() -> impl Fn(i32) -> i32 {
    |x| x + 1
}

fn add_or_subtract(x: i32) -> Box<dyn Fn(i32) -> i32> {
    if x > 10 {
        Box::new(move |y| y + x)
    } else {
        Box::new(move |y| y - x)
    }
}
```

- **Closure traits**

- `FnOnce` – consumes the variables it captures from its enclosing scope.

- `FnMut` – mutably borrows values from its enclosing scope.

- `Fn` – immutably borrows values from its enclosing scope.

- **Store closure in struct**

```rust
struct Cacher<T>
where
    T: Fn(u32) -> u32,
{
    calculation: T,
    value: Option<u32>,
}
```

- **Function that accepts closure or function pointer**

```rust
fn do_twice<T>(f: T, x: i32) -> i32
where
    T: Fn(i32) -> i32,
{
    f(x) + f(x)
}
```

- **Expressions vs Statements**

- **Expressions** – Lines of code that return a value, and they intentionally do not end with a semicolon (e.g., `a + b`).

- **Statements** – Lines of code that perform an action without returning a value, which naturally end with a semicolon (e.g., `let x = 5;`).

---

## POINTERS IN RUST

- **References**

```rust
let mut num = 5
let r1 = &num; // immutable reference
let r2 = &mut num; // mutable reference
```

- **Raw pointers**

```rust
let mut num = 5
// immutable raw pointer
let r1 = &num as *const i32;
// mutable raw pointer
let r2 = &mut num as *mut i32;
```

---

## SMART POINTERS IN RUST

- **`Box<T>`** – for allocating values on the heap

```rust
let b = Box::new(5);
```

- **`Rc<T>`** – multiple ownership with reference counting

```rust
let a = Rc::new(5);
let b = Rc::clone(&a);
```

- **`Ref<T>`, `RefMut<T>`, and `RefCell<T>**` – enforce borrowing rules at runtime instead of compile time.

```rust
let num = 5
let r1 = RefCell::new(5);
// Ref - immutable borrow
let r2 = r1.borrow();
// RefMut - mutable borrow
let r3 = r1.borrow_mut();
// RefMut - second mutable borrow
let r4 = r1.borrow_mut();
```

- **Multiple owners of mutable data**

```rust
let x = Rc::new(RefCell::new(5));
```

---

## PACKAGES, CRATES, AND MODULES

- **Definitions**

- **Packages** – A Cargo feature that lets you build, test, and share crates.

- **Crates** – A tree of modules that produces a library or executable.

- **Modules and use** – Let you control the organization, scope, and privacy of paths.

- **Paths** – A way of naming an item, such as a struct, function, or module.

- **Creating a new package with a binary crate**

```bash
cargo new my-project
```

- **Creating a new package with a library crate**

```bash
cargo new my-project --lib
```

- **Defining & using modules**

```rust
fn some_function() {}

mod outer_module {
    // private module
    pub mod inner_module {
        // public module
        pub fn inner_public_function() {
            super::super::some_function();
        }

        fn inner_private_function() {}
    }
}

fn main() {
    // absolute path
    crate::outer_module::inner_module::inner_public_function();

    // relative path
    outer_module::inner_module::inner_public_function();

    // bringing path into scope
    use outer_module::inner_module;
    inner_module::inner_public_function();
}
```

- **Renaming with `as` keyword**

```rust
use std::fmt::Result;
use std::io::Result as IoResult;
```

- **Re-exporting with `pub use**`

```rust
mod outer_module{
    pub mod inner_module{
        pub fn inner_public_function(){}
    }
}

pub use crate::outer_module::inner_module;
```

- **Defining modules in separate files**

```rust
// src/lib.rs
mod my_module;

pub fn some_function(){
    my_module::my_function();
}

// src/my_module.rs
pub fn my_function(){}
```
