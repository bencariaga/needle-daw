# By Giraffe Academy

Hey, how's it going everyone? In this video, I'm going to be walking you through everything that you need to know to get started with the Dart programming language. This is a course that a lot of people have been requesting over the last couple days, so I wanted to just make it really quick. Specifically, a lot of people have been asking to learn the Flutter framework. The Flutter framework is a framework that was created by Google and it's used to build mobile apps and also like websites. In order to get into Flutter, you have to first know the Dart programming language because that's what it's all done in.

This video is mainly targeted at people who are new to computer programming or who are new to the Dart programming language and you just want to learn all the core concepts, with the idea being that you could go on and build stuff in Flutter or just continue building stuff in Dart.

Now Dart, believe it or not, is actually one of my favorite programming languages. I learned it a couple years ago and I just think it's really, really fun to program in, mostly because it's a new language. A lot of the programming languages that people use nowadays have been around since like the 90s, so they've been around for a long time, like a couple decades. Dart is fairly new and because of that, I think there's a lot of features and a lot of things about it that are really polished and that sort of take lessons from these other programming languages and add them in.

If you know JavaScript, Dart is very similar to JavaScript. There's a lot of similar syntax, a lot of similar ways of doing things, so you'll be able to pick this up real quick. But this tutorial is designed for people who have absolutely no experience with programming. So if you're coming in and you've never written a lot of code in your life, this is the video for you. Or if you've done some programming and you just want to learn about Dart, this is also going to work as well. I'm going to be stepping you through each and every core concept in computer programming and eventually then you can go off and build some mobile apps or do something with Dart that you basically do whatever you want with it.

So that's a little introduction about what we're doing today. Now let's take a look at our environment.

## Development Environment

In this video, I'm going to be actually coding the entire video in this Repl. There's this site called Replit and it allows you to write code in this very consistent environment. All this code is actually going to run on Replit's servers. Basically, I can write code over here in my little text editor and then I just click the run button and then it'll run. So you don't have to set anything up, you don't have to download anything. I'll put the link in the description for where you need to start. You just click on that link and then you have the exact same environment that I do and then you can follow along with me. The idea being that once you get comfortable programming in Dart, then you can go off and set up your environment and do all those things that you want to do. But this is just a nice environment for this video.

## The `main` Function

When you open up this Replit environment (or if you're doing this in your own environment, maybe you already know how to set that up), you're going to see with Dart that there is this thing called `main`. This is actually what we call the `main` function. We're going to talk about what functions are and we're going to get into what all of this is, but what you need to know for now is that the inside of these two open and closed curly brackets is where we're going to be writing like 90% of our code in this tutorial.

Any code that you put inside of this `main` function is what's going to get executed by Dart. When we write code, we're basically writing instructions for the computer to carry out, and it's the instructions that I'm going to be teaching you in this video. I'm going to walk you through all the different types of instructions that you can give to the computer and I'll even teach you how to build your own instructions using smaller-level instructions and things like that.

All you need to know for now as we start off is that you're going to want to write all of your code here inside of what we call the `main` function, inside of these two open and closed curly brackets. We can get more into what this does later once we have some more context, but for now just know that.

Now, whenever we write computer programs like I said, we're giving the computer a list of instructions. That's really what we do as computer programmers - we're basically writing out really, really, really complex sets of instructions. We can take a bunch of instructions and bundle them together and then send those off somewhere. We can take these instructions and write them and organize them in different ways, but at the end of the day we're just writing instructions.

## Printing to the Console

Generally, when you start coding, the first instruction that you're going to give the computer is you're just going to tell the computer to say hello to the world. This goes back to some of the first programs that were written and they displayed out onto the screen "Hello World", so that's where we're going to start.

There's a concept in Dart and in all of computer programming called **printing**. This is basically having the computer give us information. When I say that I want the computer to print something out, or I'm asking Dart to print something out, basically what I'm asking Dart to do is give me some information onto the screen. This is the most basic way that the computer can give us information. If you learn web development, the computer can generate all these inputs and all these cool components and elements, but when we're working in Dart, we're just going to be printing things out onto the screen.

The first instruction that I'm going to teach you is the `print` instruction. You're just going to type out `print` like that and then you're going to make an open and closed parentheses. This is a very common syntax in computer programming where we have this name here (in this case it's `print`) and then we have an open and closed parenthesis. We do this a lot and this is actually what's called "calling a function". We're going to talk more about functions later, but just know that this is a really common syntax that we're going to use.

So I'm going to say `print`, I'm going to make an open and closed parentheses, and then an open and closed quotation mark. Inside the quotation mark, I'm just going to write `Hello World!`.

```dart
print('Hello World!');
```

This is your first line of code that you're going to write. The last thing we need to do is add a semicolon. Any time that we write an instruction in the Dart programming language, we always want to end it off with one of these semicolons, and that's really important.

Here's the thing - you're going to see me forgetting to add in the semicolons, you are going to forget to add in the semicolons. Semicolons are the bane of computer programmers' existence, but there is a good reason that they're in here. Just know that probably the most common mistake you're going to make (and like I said, you're going to see me make this mistake) is forgetting to add these in.

## The Console and Execution Flow

Right here we have our first line of code. I'm going to click the run button up here and you'll see that it's going to go off and it's going to run it. This environment over here on the right is what we call the **console**. This is basically the most primitive way that the computer can communicate to us. The computer can draw things on your screen - this whole Replit website is basically the computer drawing things out onto your web browser. But the most basic way that we can get info back from the computer is over here on this console. That's really all you need to know about this for now. Just know that this is the way that the computer is going to be communicating with us and we'll also be able to type things into here as well as we go on.

We have our first instruction here and like I said, this is a really common instruction, always is going to end with a semicolon. But the thing about computer programming is not only do we want to give the computer one instruction, we want to give the computer many instructions. Really, as a computer programmer, all you're doing is just figuring out which instruction should I give the computer and what order should I put them in.

The next concept that I want to talk about is writing multiple instructions and the **execution flow** of the computer. We're going to write a computer program that's going to draw out a little triangle onto the console over here. Let's start with this first `print` statement and in here I'm going to start drawing the beginnings of a triangle. I'm going to draw the base of the triangle first with three underscores and a vertical bar character.

```dart
print('   /|');
print('  /_|');
print(' /__|');
print('/___|');
```

Now, what I'm going to do is I'm going to copy this line of code and paste it, continuing to draw the pyramid. On each line of code, I have text inside of quotation marks. This is what's called a **string**. Anytime we have plain text in our program, we call it a string, and that's generally going to be in between quotation marks. What I'm doing here is telling the computer on each line to print out a different part of this pyramid.

When we run this computer program, the computer actually prints all of this out. This brings me to one of the most core concepts in computer programming, which is the **execution flow** of a program. When your computer goes through and executes all this code - this code is written in Dart, the computer can understand how to execute that. When the computer goes and executes a Dart program, it starts here in this `main` function. Like I said, you don't need to worry too much about what a function is - this is essentially a container that we can put different lines of code.

Your computer is always going to start here in this `main` function and then what it's going to do is it's going to go down and execute each line of code individually. It's going to start with this line right here and it's going to print this out. Whatever you tell the computer to print out, it's going to print out. If you got rid of some of these spaces, now our triangle is going to be all messed up because this is going to be over on the left.

The computer starts up here and it executes this line, and then the next thing it does is it goes on to the next line and executes that. Your computer can only execute one instruction at a time (at least in the code that we're writing right now - sometimes you can have it execute multiple things at once, but for right now the computer can only execute one thing at a time). The computer starts here and then it goes down through each line sequentially.

The order that you put these instructions in - the order that you write your code in - is very, very important. In fact, it's probably the most important thing when you're starting off with programming: making sure that things are in the right order. For example, if I was to take this line of code and put it up here, now the program is all messed up because the instructions are in the wrong order.

Now, one thing that you'll notice here is how I'm formatting my code. When we first start off coding, we're generally going to be writing programs that are really small, so the way that you format things isn't that important. But as you get better at programming and as you start writing more and more code, it's going to start to get really messy if you don't order things and if you don't use things like indents. Generally, whenever we have a container like this `main` function where things are inside of these curly brackets, you always want to put a little indent, and that just indicates that these `print` statements are inside of this container. You can use spaces or you can use tabs, it doesn't really matter.

## Variables and Data Types

We've talked about some of the basics - we know how to have the computer give us information and we talked about the execution flow of the program - execute one instruction at a time. Now the next thing I want to show you is how we can start working with data. Whenever we write computer programs, we're always, always, always working with different pieces of data. If you're building a website, this could be the users that are on your website. If you have a finance app, maybe this is different stock values or something. But there's always pieces of data that we're going to work with in our programs.

I'm going to show you how to write a little program that prints out a story:

```dart
print('There once was a man named Stanley');
print('He was 70 years old');
print('He really liked the name Stanley');
print('But he didn\'t like being 70');
```

Now, I want to use this as an example to talk about different data in our program. There are actually two pieces of data that we are keeping track of: the name of the character in the story (Stanley) and how many years old he is. These are two pieces of data that are really important to this story and are repeated multiple times. Generally, it's these pieces of data that we need to use in multiple parts of our program that we're going to need to take extra care of keeping track of.

The reason is because let's say we wanted to change the character's name from Stanley to Oscar. You'll notice that not only do I have to change it up here in this first line of code, I also have to change it down here in this other line of code. So there's two places now where I have to change the character's name. Same thing for the age. Whenever you're in a situation like this where these values are being used multiple times, this is a good place to use what's called a **variable**.

A variable is essentially a way that we can take the character's name and the character's age and store them somewhere, and then reuse them throughout our program. If the name is in a thousand places across multiple files (which is very common), in order to change it we would have to go to all of those places and change it individually. This is not a good way to do things.

Let's take a look at what we can do with variables:

```dart
String characterName = 'Oscar';
int characterAge = 35;

print('There once was a man named $characterName');
print('He was $characterAge years old');
print('He really liked the name $characterName');
print('But he didn\'t like being $characterAge');
```

I'm saying `String name = 'Oscar'` - this means that I want to store a string (text) in a variable called `name`. When I want to refer to the character's name, I can use this special syntax: `$characterName` inside a string. This is called **string interpolation** - the program automatically inserts whatever value is stored inside of the variable.

If I wanted to change the character's name to Michael, I only have to change it in one place. Unlike before, where I had to go through and manually change it in multiple places, now I can store it in this variable and the program will just take care of it.

### Variable Reassignment

Another thing we can do with variables is **reassign** them. There are really two ways that we can work with variables: we can initialize the variables and create them, and we can modify that value later.

```dart
String characterName = 'Jim';
characterName = 'Dwight';
print('There once was a man named $characterName');
```

When I modify the variable, any code that occurs after that is going to use the updated value. This brings us back to that first lesson about order of execution - it's very important that we put this code in the right order.

### Data Types

So far we've just been working with one type of data: text (strings). Strings are in between quotation marks and you can put any characters that you want in them. But there are other types of data that we can work with as well.

There are three main data types in Dart and in programming in general:

1. **Strings** - plain text (e.g., `'Mike'`, `'Hello World'`)
2. **Numbers** - which come in two types:
   - **Integers (`int`)** - whole numbers (e.g., `26`, `-10`, `0`)
   - **Doubles (`double`)** - numbers with decimal points (e.g., `3.5`, `-2.7`)
3. **Booleans (`bool`)** - true or false values

```dart
String firstName = 'Mike';
int age = 26;
double gpa = 3.5;
bool isRegisteredVoter = true;
```

The reason we have to distinguish between integers and doubles is because they're stored differently in the memory of our computer. A string is stored different than an int which is stored different than a double. When we tell Dart exactly what type of data we're using, Dart will go ahead and be able to store that correctly and use it.

Booleans are the least intuitive to a beginner but are actually the most important data type in all of computer programming. All computing logic is based on true/false values. A good example of a boolean would be `isRegisteredVoter` - either they are registered to vote or they're not, there's no middle ground.

All of these values can be printed out over here:

```dart
print(firstName);
print(gpa);
print(isRegisteredVoter);
```

### Working with Strings

Let's dive a little deeper into strings:

```dart
String greeting = 'Hello';
print(greeting.length); // Prints: 5
```

Each character in a string has what's called an **index**. Indexes start at zero. The string "Hello" has characters at index positions 0-4:

- `H` is at index 0
- `e` is at index 1
- `l` is at index 2
- `l` is at index 3
- `o` is at index 4

The length of the string is always one more than the last index position. So for "Hello", the length is 5 but the last character is at index position 4.

```dart
print(greeting[0]); // Prints: H
print(greeting[4]); // Prints: o
```

We can also use **string functions** (methods) to manipulate strings:

```dart
print(greeting.toUpperCase()); // Prints: HELLO
print(greeting.toLowerCase()); // Prints: hello
print(greeting.indexOf('e')); // Prints: 1
print(greeting.contains('e')); // Prints: true
```

**Concatenation** is the process of adding strings together:

```dart
String greeting2 = ' World';
print(greeting + greeting2); // Prints: Hello World
```

**Interpolation** is where we insert a variable's value into an existing string:

```dart
String name = 'Mike';
print('Hello, $name!'); // Prints: Hello, Mike!
```

### Working with Numbers

Numbers in Dart support all the standard arithmetic operations:

```dart
int quantity = 300;
double price = 5.99;

print(5 + 3); // Addition: 8
print(5 - 3); // Subtraction: 2
print(5 * 3); // Multiplication: 15
print(5 / 3); // Division: 1.666...
print(10 % 3); // Modulo (remainder): 1
```

Dart follows standard order of operations (parentheses first, then multiplication/division, then addition/subtraction).

Variables can be incremented or modified:

```dart
quantity = quantity + 50; // quantity is now 350
quantity += 50; // Shorthand: quantity is now 400
quantity++; // Increment by 1: quantity is now 401
```

For more advanced math operations, we need to import the math library:

```dart
import 'dart:math';

print(min(1, 9)); // 1
print(max(1, 9)); // 9
print(sqrt(144)); // 12
```

### Working with Booleans and Boolean Expressions

A boolean is a true or false value. You can either use explicit values (`true` or `false`) or boolean expressions:

```dart
bool isSmart = true;
bool isStudent = true;

print(5 > 3); // true
print(5 < 3); // false
print(5 >= 5); // true
print(5 == 5); // true
print(5 != 3); // true
```

## Getting User Input

So far we've been having the computer tell us things. Now I want to show you how we can give the computer information. We need to import `dart:io` for input/output functionality:

```dart
import 'dart:io';

print('What is your name?');
String username = stdin.readLineSync();
print('Hello, $username!');
```

`stdin.readLineSync()` pauses the execution of the program, allows the user to enter something, and when the user hits enter, the computer continues executing. The input always comes in as a string.

### Building a Basic Calculator

Now let's build a program that adds two numbers together:

```dart
import 'dart:io';

void main() {
  print('Enter first number:');
  String num1Str = stdin.readLineSync();
  double num1 = double.parse(num1Str);
  
  print('Enter second number:');
  String num2Str = stdin.readLineSync();
  double num2 = double.parse(num2Str);
  
  print(num1 + num2);
}
```

The problem is that `stdin.readLineSync()` always returns a string, so we need to **parse** (convert) it into a number using `double.parse()`. We can make this more concise:

```dart
double num1 = double.parse(stdin.readLineSync());
double num2 = double.parse(stdin.readLineSync());
print(num1 + num2);
```

### Building a Mad Libs Game

Now let's build a Mad Libs game:

```dart
import 'dart:io';

void main() {
  print('Enter a color:');
  String color = stdin.readLineSync();
  
  print('Enter a plural noun:');
  String pluralNoun = stdin.readLineSync();
  
  print('Enter a celebrity:');
  String celebrity = stdin.readLineSync();
  
  print('Roses are $color');
  print('$pluralNoun are blue');
  print('I love $celebrity');
}
```

## Lists (Arrays)

A **list** (also called an array) is a data structure that can store multiple pieces of data in the same container:

```dart
List<int> favoriteNumbers = [4, 8, 15, 16, 23, 42];
List<String> friends = ['Stanley', 'Pam', 'Karen'];
```

Like strings, lists have index positions that start at 0:

```dart
print(favoriteNumbers[0]); // 4
print(favoriteNumbers[3]); // 16
print(favoriteNumbers.length); // 6
```

We can modify elements in a list:

```dart
favoriteNumbers[3] = 17; // Change 16 to 17
favoriteNumbers.add(64); // Add 64 to the end
favoriteNumbers.remove(16); // Remove the element with value 16
```

Common list methods:

```dart
print(favoriteNumbers.indexOf(15)); // 2
print(favoriteNumbers.contains(15)); // true
```

## Functions

A **function** is a collection of code which can be reused multiple times. This follows the DRY (Don't Repeat Yourself) principle.

### Defining and Calling Functions

```dart
void drawTriangle() {
  print('   /|');
  print('  /_|');
  print(' /__|');
  print('/___|');
}

void main() {
  drawTriangle();
  drawTriangle();
}
```

### Function Execution Flow

When a function is called, the computer jumps to the function, executes all the code inside it, and then returns to where it was called from.

```dart
void main() {
  print('Before function');
  drawTriangle();
  print('After function');
}
```

### Parameters and Arguments

**Parameters** are values that a function needs to do its job. **Arguments** are the actual values passed in when calling the function.

```dart
void sayHi(String username, int age) {
  print('Hi $username, you are $age years old');
}

void main() {
  sayHi('Mike', 26);
  sayHi('Joe', 50);
}
```

### Return Values

Functions can return values using the `return` keyword:

```dart
double addNumbers(double num1, double num2) {
  return num1 + num2;
}

void main() {
  double result = addNumbers(5, 10);
  print(result); // 15
}
```

### A Better Prompt Function

Here's a function that prompts the user and returns the answer:

```dart
String prompt(String promptText) {
  print(promptText);
  String answer = stdin.readLineSync();
  return answer;
}

double promptDouble(String promptText) {
  print(promptText);
  double myNum = double.parse(stdin.readLineSync());
  return myNum;
}

void main() {
  String color = prompt('Enter a color:');
  double number = promptDouble('Enter a number:');
}
```

## Conditionals (If Statements)

**Conditionals** or **if statements** allow our program to make decisions based on conditions that evaluate to true or false.

### Basic If Statement

```dart
bool isSmart = true;

if (isSmart) {
  print('You are smart');
} else {
  print('You should study more');
}
```

### Comparison Operators

```dart
if (5 > 3) {
  print('5 is greater than 3');
}

if (greeting.contains('e')) {
  print('The greeting has an e in it');
} else {
  print('The greeting has no e');
}
```

### Else If

```dart
bool isSmart = true;
bool isStudent = true;

if (isSmart && isStudent) {
  print('You are a smart student');
} else if (isSmart && !isStudent) {
  print('You are smart but not a student');
} else if (!isSmart && isStudent) {
  print('You are not a smart student');
} else {
  print('You are not smart and not a student');
}
```

### Logical Operators

- **AND (`&&`)**: Both conditions must be true
- **OR (`||`)**: At least one condition must be true
- **NOT (`!`)**: Negates a boolean value

### The Negation Operator

```dart
bool isStudent = true;
print(isStudent); // true
print(!isStudent); // false
```

### Building a Better Calculator

Now let's use conditionals to build a more advanced calculator:

```dart
import 'dart:io';

String prompt(String promptText) {
  print(promptText);
  return stdin.readLineSync();
}

double promptDouble(String promptText) {
  print(promptText);
  return double.parse(stdin.readLineSync());
}

void main() {
  double num1 = promptDouble('Enter a number:');
  double num2 = promptDouble('Enter a number:');
  String op = prompt('Enter an operation (+, -, /, *):');
  
  if (op == '+') {
    print(num1 + num2);
  } else if (op == '-') {
    print(num1 - num2);
  } else if (op == '/') {
    print(num1 / num2);
  } else if (op == '*') {
    print(num1 * num2);
  } else {
    print('Invalid operator');
  }
}
```

### Switch Statements

When you're checking if one value equals a number of different values, a `switch` statement can be cleaner:

```dart
switch (op) {
  case '+':
    print(num1 + num2);
    break;
  case '-':
    print(num1 - num2);
    break;
  case '*':
    print(num1 * num2);
    break;
  case '/':
    print(num1 / num2);
    break;
  default:
    print('Invalid operator');
}
```

The `break` keyword tells the program to exit the switch statement after executing a case. Without `break`, it would "fall through" to the next case.

## Loops

**Loops** allow us to execute the same code multiple times. This is especially useful when working with data structures like lists.

### While Loops

A **while loop** repeats code as long as a condition is true:

```dart
int i = 0;
while (i < 5) {
  print(i);
  i++;
}
// Prints: 0, 1, 2, 3, 4
```

The condition is checked before each iteration. If the condition never becomes false, you get an **infinite loop**.

```dart
// INFINITE LOOP - DON'T DO THIS!
int i = 0;
while (i < 5) {
  print(i);
  // i never gets incremented!
}
```

#### Building a Guessing Game

```dart
import 'dart:io';

String prompt(String promptText) {
  print(promptText);
  return stdin.readLineSync();
}

void main() {
  String answer = 'Michael Scott';
  String guess = '';
  int guessCount = 0;

  while (guess != answer) {
    guess = prompt('Enter a guess:');
    guessCount++;
  }

  print('You won in $guessCount guesses!');
}
```

### For Loops

A **for loop** is a specialized version of a while loop that's useful when you need a counter:

```dart
for (int i = 0; i < 5; i++) {
  print(i);
}
// Prints: 0, 1, 2, 3, 4
```

The three parts inside the parentheses are:

1. **Initialization**: `int i = 0`
2. **Condition**: `i < 5`
3. **Increment**: `i++`

### Looping Through Lists

The most common use of loops is to iterate through lists:

```dart
List<String> friends = ['Stanley', 'Pam', 'Karen'];

// Using a traditional for loop
for (int i = 0; i < friends.length; i++) {
  print(friends[i]);
}

// Using a for-in loop (simpler for lists)
for (String friend in friends) {
  print(friend);
}
```

### Drawing Multiple Triangles with a For Loop

```dart
void drawTriangle() {
  print('   /|');
  print('  /_|');
  print(' /__|');
  print('/___|');
}

void drawTriangles(int numTriangles) {
  for (int i = 0; i < numTriangles; i++) {
    drawTriangle();
  }
}

void main() {
  drawTriangles(5);
}
```

## Comments

**Comments** are notes in our code that the computer ignores. They're for humans to read.

### Single-line Comments

```dart
// This is a single-line comment
print('Hello'); // This is also a comment
```

### Multi-line Comments

```dart
/*
  This is a multi-line comment
  It can span multiple lines
  The computer ignores everything between /* and */
*/
```

Comments are especially useful for:

- Explaining what code does
- Commenting out code temporarily (preventing it from running)
- Leaving notes for other programmers (or your future self)

## Object-Oriented Programming (OOP)

**Object-Oriented Programming** is a way of structuring code that models real-world objects. It allows us to create our own custom, complex data types.

### Classes and Objects

A **class** is a blueprint or specification for a new data type. An **object** is an actual instance of that class.

```dart
class Book {
  String title;
  String author;
  int numPages;
  
  Book(String aTitle, String aAuthor, int aNumPages) {
    title = aTitle;
    author = aAuthor;
    numPages = aNumPages;
  }
}

void main() {
  Book hp = Book('Sorcerer\'s Stone', 'J.K. Rowling', 300);
  Book lotr = Book('Lord of the Rings', 'J.R.R. Tolkien', 500);
  
  print(hp.title); // Sorcerer's Stone
  print(lotr.author); // J.R.R. Tolkien
}
```

### Constructor Functions

The `Book(String aTitle, String aAuthor, int aNumPages)` is a **constructor** function that initializes the object when it's created.

### The `this` Keyword

Inside a class, `this` refers to the current object being created or used:

```dart
class Book {
  String title;
  String author;
  int numPages;
  
  Book(String title, String author, int numPages) {
    this.title = title;
    this.author = author;
    this.numPages = numPages;
  }
}
```

### Class Methods (Functions Inside Classes)

Methods are functions that belong to a class and can be called on objects:

```dart
class Student {
  String name;
  double gpa;
  
  Student(String name, double gpa) {
    this.name = name;
    this.gpa = gpa;
  }
  
  bool hasHonors() {
    return gpa >= 3.5;
  }
}

void main() {
  Student jim = Student('Jim', 2.5);
  Student pam = Student('Pam', 3.7);
  
  print(jim.hasHonors()); // false
  print(pam.hasHonors()); // true
}
```

## Final Project: A Math Quiz

Now let's build a complete quiz program that combines everything we've learned:

```dart
import 'dart:io';

// Helper functions
String prompt(String promptText) {
  print(promptText);
  return stdin.readLineSync();
}

double promptDouble(String promptText) {
  print(promptText);
  return double.parse(stdin.readLineSync());
}

// Class to model math questions
class MathQuestion {
  String question;
  double answer;
  
  MathQuestion(String question, double answer) {
    this.question = question;
    this.answer = answer;
  }
}

void main() {
  // Create quiz data
  List<MathQuestion> questions = [
    MathQuestion('3 + 5', 8.0),
    MathQuestion('10 - 7', 3.0),
    MathQuestion('100 * 9', 900.0),
  ];
  
  int score = 0;
  
  // Loop through each question
  for (MathQuestion mathQuestion in questions) {
    double userAnswer = promptDouble(mathQuestion.question);
    
    if (userAnswer == mathQuestion.answer) {
      score++;
    }
  }
  
  // Display results
  print('You got $score out of ${questions.length} correct');
  double percentage = (score / questions.length) * 100;
  print('You got ${percentage.toStringAsFixed(0)}%');
}
```

This program demonstrates:

- Lists (storing multiple questions)
- Object-Oriented Programming (MathQuestion class)
- For loops (iterating through questions)
- User input (getting answers)
- Conditionals (checking if answers are correct)
- Variables and data types
- Functions (prompt and promptDouble)

## What's Next?

The Dart programming language is really useful, and I love it. The whole reason why Dart exists is this other really cool framework called **Flutter**. Flutter can be used to build mobile apps, web apps, and soon desktop apps. It's been developed by Google from the ground up and it's a really solid framework.

I plan on making a Flutter tutorial as well, so if you want to learn how to build some apps using this stuff and take it to the next level, just let me know!

Thank you so much for watching! If you've enjoyed the course and want to support me to help me keep doing this, you can leave a donation. Otherwise, this has been great. Thank you for watching and I will see you in the next one.
