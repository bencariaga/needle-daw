# By Giraffe Academy

## Introduction

Hey, welcome to Draft Academy. My name is Mike. In this course, I'm going to be teaching you everything you need to know to get started writing C++. C++ is one of the most popular programming languages around, and for good reason. It's an awesome programming language. It's actually a language that is closely related to the C programming language. In fact, C++ is essentially the next level of the C programming language. So if you're already familiar with the C programming language, then you're going to have no problem picking up C++. But even if you're not, C++ is a great first programming language to learn.

In this course, I'm going to teach you all of the core concepts. For C++, we're going to start off with the basics. We're going to get everything set up, install C++, get set up with a text editor, and I'll show you how to write your first program. Then we're going to get a little bit more advanced. We'll start looking at things like variables, work with data, and even write a couple of different programs and some little games. Then we're really going to get into the thick of it. We're going to learn all sorts of different programming structures, things like loops, `if` statements, classes, and objects. It's going to be awesome. We're going to cover all of the core concepts—not just in C++, but all the core concepts for programming in general. So the knowledge you learn in this course will actually be able to carry over to potentially other programming languages as well.

I'm really excited to be able to bring you tutorials on C++. It's an awesome language, super fun to develop in, and it's a good first language to learn if you're just getting into programming. So stick around for this course. You can work through the videos at your own pace, and hopefully you can learn something about this awesome language, C++.

---

## Setting Up C++

In this tutorial, I'm going to show you how to get everything set up to start working with C++. In order to start working with C++ and writing programs, we actually have to do a little bit of setup. We're going to need two things on our computer.

The first thing we're going to need is a text editor. We're going to use this text editor in order to write our C++ programs. Any text editor is going to work. Generally, you don't want to use a text editor like Microsoft Word or Google Docs. You're going to want to use a basic text editor—it could be something like Notepad. I'm going to show you a special text editor called an IDE, which stands for Integrated Development Environment. It's basically an environment that is really awesome for writing C++ code.

In addition to a text editor, we're also going to need a program called a compiler, specifically a C++ compiler. This is a program that will take the C++ code that we write and translate it or transform it into a language that the computer is going to be able to understand. As long as we have a text editor and a C++ compiler, then we're ready to start programming in C++.

### Installing CodeBlocks

I'm going to show you how to get all that set up. First, we're going to head over to our browser to a website called CodeBlocks, which is `www.codeblocks.org`. CodeBlocks is what's called an IDE. It's an Integrated Development Environment—essentially a special text editor that can be used to write C++ code. This is exactly what we need.

Click "Downloads." You'll see a few options: one says "Download the binary release," another says "Download the source code." Click "Download the binary release." This will bring you to a page where you can see links for Windows XP, Vista, 7, 8, etc., as well as links for Linux and Mac. Click on the Windows option.

You'll see a bunch of different options. What we're going to do is download the one that says `codeblocks-16.01mingw-setup`. What's cool about this is that it includes not only the CodeBlocks text editor but also the C++ compiler. So we can download both things in one download for CodeBlocks. This is the easiest way to do this as a beginner.

Click on the link for SourceForge, and this should start downloading the file onto your computer. When CodeBlocks has finished downloading, open it up. Head over to your downloads folder and open the file. It says `codeblocks-16.01mingw-setup`. Open this, and it should open up into an installer window. Click through the installer window and select all the default options. This should start installing CodeBlocks on your computer.

Once CodeBlocks has finished downloading, we have everything we need on our computer to start writing in C++. In the next tutorial, we're going to talk about how to set up your first CodeBlocks project and get started writing C++.

### Setting Up on Mac

For Mac users, we also need two different things. The first thing is a text editor where we can write our C++ programs. We're going to be using something called an IDE, which stands for Integrated Development Environment. There's an IDE called CodeBlocks that is specially designed for writing C++ programs.

We're also going to need a C++ compiler. This is a program that takes our C++ code and translates it into a language that the computer can understand. When we want to run our programs and execute them with the computer, we can use this compiler to translate the C++ that we write into computer code.

First, let's check if you already have the C++ compiler installed. Go to the search bar and type in "Terminal" and click Enter. This should open up the terminal—a program we can use to interact with the computer using text commands.

In the terminal, type in:

```cpp
gcc -v
```

And click Enter. If you have GCC (the C compiler we're going to be using) installed, all this stuff should come up with a version number. If this doesn't come up—in other words, if it says that you don't have it—all you need to do to get this is type:

```cpp
xcode-select --install
```

This is going to go off and install everything that we need for C++. Click Enter. If you don't already have these command line tools installed, this will prompt you to install them. Once that installer is done running, check to make sure you got GCC by typing:

```cpp
gcc -v
```

Now that we have the C++ compiler installed, we need to get a text editor. We're going to be using a special text editor called CodeBlocks, but you can use any text editor you want. Go to `codeblocks.org` and click "Downloads." Click on the option that says "Download the binary release." Click on "Mac OSX." This is basically a zip file that contains the CodeBlocks application. Download it from SourceForge.

When CodeBlocks is done downloading, go to your downloads folder. You'll see the zip folder—double click it. You'll get the CodeBlocks application. Take this and drag it over to your Applications folder. This way OSX knows that this is an application we want to use. Now you have everything you need to start writing C++. In the next tutorial, we're going to set up a project in CodeBlocks, set up our first C++ file, and run it.

---

## Your First C++ Project

In this tutorial, I'm going to show you how to get your first C++ project up and running in CodeBlocks. I just opened up CodeBlocks, and this is the welcome screen. There's an option that says "Create new projects"—that's what we're going to do.

Click "Create new project." This should open up a little window. You'll see all these different options—these are different types of C++ applications that we can create. We're going to do the bare basics, so click "Console application" and click "Go." Click "Next." Over here, you can select between a couple different languages—click "C++" and click "Next."

Give this project a title. I'm going to call it "Draft." You can change the location where it's stored if you want—I'm storing it on my desktop. Click "Next." You'll see a bunch of options—leave these as the default and click "Finish."

Once we click finish, our C++ project should have been created. Over here in our tree viewer, you'll see we have our C++ project. Down inside the sources folder, we have this file `main.cpp`. `.cpp` is a file extension that stands for C++.

Right-click on it and open it. You'll see a bunch of code that's already been included. This is the most basic C++ file you can write—what we call a "Hello World" program. Down here, it's just printing out "Hello world" onto the screen. Don't worry too much about what this stuff up here is. Focus on this line down here—this line is going to print something out.

Click on the "Build and run" option. When you click this, a window should pop up and it should say "Hello world."

### Basic Terminology

Whenever we run a program in C++, we're going to **build** the program and then **run** the program. Building the program means we're taking all this code and converting it into a language that the computer can understand. Running the program means we're telling our computer to execute all of the instructions that we wrote in our program.

In CodeBlocks, you can click the little cog wheel up here to build your program, and then click the play button to run your program. A lot of times, if you just wrote some new code and want to test it out, you can click "Build and run." For the most part in this course, whenever I say we're running the program, I'm going to click this button to build and run it at the same time.

This is a very basic C++ file. In the next tutorial, we're going to talk about what all this stuff is, look at writing some of our own instructions, and dive a little bit deeper into the bare basics.

---

## Writing a Basic C++ Program

In this tutorial, I'm going to talk about the basics of writing a C++ program. We'll talk generally about what programs are and how we can write them, and we're going to write a little program that prints out a shape onto the screen.

Down here, I have this basic program. When I first created my C++ project in the last tutorial, we got this basic program given to us—a very simple C++ program. Let's walk through what we have here.

Up here, we have two lines of code:

```cpp
#include <iostream>
using namespace std;
```

Essentially, this does is configuration options for our C++ file. As a beginner, don't worry too much about what this stuff is or what it's doing. We're going to talk more about all this stuff later in the course. For now, just know that you need to have it there in order for us to write our programs.

Down here, we have this line:

```cpp
int main()
{
    // code goes here
}
```

This is what's called a **function** in C++. Again, don't worry too much about what a function is—I'm just throwing out these words so you become familiar with hearing them. Essentially, this is a container for us to put the code inside of our C++ programs. This `main` function is a very special function because any lines of code we put inside of these open and closed curly brackets are going to get executed when we run our program.

Down here, we have `return 0;`. Don't worry too much about what this is—just know that you need to have this in the `main` function.

Over here, we have an actual line of code:

```cpp
cout << "Hello world" << endl;
```

This is a basic line of code in our program. Any lines of code we put in between these curly brackets for the `main` function are going to get executed when we run our program.

### Printing to the Console

If I run my program by clicking "Build and run," it prints out "Hello world." This little window that opened up is what we would call the **console**. The console is a little window that will output information. Whenever we run our C++ code, this console window is going to open up. Sometimes we can tell C++ that we want to print things out onto this console window.

`cout` stands for **console output**. And `endl` stands for **end line**. This means we're ending the line where we're going to print out text. You'll notice we printed out "Hello world" and then on the next line, we printed out "Mike."

### Drawing a Shape

Using these print statements, I'm going to show you how we can write a little program that draws a shape out onto the screen. I'm going to print out a triangle:

```cpp
cout << "   /|" << endl;
cout << "  / |" << endl;
cout << " /  |" << endl;
cout << "/___|" << endl;
```

Each of these instructions is telling C++ that we want to print out a different line onto the console. When we run the program, we're actually printing out this little triangle. Just by using those four simple instructions, we were able to draw something out onto the screen.

### Understanding Program Flow

When we click that run button, C++ looks inside our program. The first thing it does is look for this `main` function. Inside of these open and closed curly brackets, it executes all of the instructions inside.

A program is just a collection of instructions that we're giving to the computer. We can give the computer simple instructions like this to draw a shape, but as we go through this course and learn more complex instructions, we'll be able to tell the computer to do a bunch of complex things.

### Order of Execution

The computer executes instructions in order. It starts with the first instruction and goes down to the last instruction. If I change the order of the instructions, the output changes accordingly. All a program is—it's just a set of instructions that we give to the computer. The more complex instructions we can give, and the more ways we can combine them, the more complex our programs are going to be.

---

## Variables in C++

In this tutorial, I'm going to talk about using variables in C++. A lot of times when we're writing programs, we're going to be dealing with all different types of data and information. A **variable** is basically a container where we can store different pieces of information or data values. It makes it a lot easier for us to manage, maintain, and use that data.

### The Problem with Hardcoding Values

Here's a basic program that prints out a story:

```cpp
cout << "There once was a man named George" << endl;
cout << "He was 70 years old" << endl;
cout << "He liked the name George" << endl;
cout << "But did not like being 70" << endl;
```

This is a valid program, but if I want to change the character's name or age, I have to manually change it in each line of code. Imagine if the story was hundreds of lines long—having to go through and update that name would be a very tedious task.

### Creating Variables

This is where variables come in. A variable is a container where we can store a piece of data. Let's create variables for the character's name and age:

```cpp
string characterName = "John";
int characterAge = 35;
```

In C++, we have to tell the compiler what **type** of information we want to store in the variable:

- **Strings** - plain text (sequence of characters)
- **Integers** - whole numbers

When creating a variable, we specify the type, give it a name, and optionally assign a value. Every line of code in C++ ends with a semicolon (`;`) to tell the compiler we're done with that statement.

### Using Variables

Now we can use these variables in our story:

```cpp
cout << "There once was a man named " << characterName << endl;
cout << "He was " << characterAge << " years old" << endl;
cout << "He liked the name " << characterName << endl;
cout << "But did not like being " << characterAge << endl;
```

Instead of hardcoding "John" and "35," we use the variables. Now if we want to change the character's name or age, we only need to change it in one place—where the variable is defined. This makes our program much easier to maintain.

### Modifying Variables

Variables can also be modified during program execution:

```cpp
characterName = "Mike";
```

Now halfway through the story, the character's name will change from "John" to "Mike." This demonstrates the power of variables—they allow us to store and manipulate data dynamically.

---

## Data Types in C++

In this tutorial, I want to talk about the different data types in C++. A **data type** is a type of data or information that we can use and work with inside of our C++ programs.

### Basic Data Types

#### Character (`char`)

Allows us to represent one single character:

```cpp
char grade = 'A';
```

Characters use **single quotation marks** and can store any single character.

#### String (`string`)

A string of characters (plain text):

```cpp
string phrase = "Draft Academy";
```

Strings use **double quotation marks** and can store multiple characters.

#### Integer (`int`)

Whole numbers (no decimal points):

```cpp
int age = 15;
```

Integers can be positive or negative, but cannot contain decimal points.

#### Double (`double`)

Decimal numbers (floating point numbers):

```cpp
double gpa = 4.5;
```

A `double` can store more decimal points than a `float`. For beginners, just use `double` for decimal numbers.

#### Boolean (`bool`)

True or false values:

```cpp
bool isMale = true;
```

Booleans are useful for representing conditions and states in your program.

### Constants

You don't always have to store values in variables. You can use **constants** directly:

```cpp
cout << "Hello" << endl;
cout << 4.5 << endl;
cout << 15 << endl;
cout << 'A' << endl;
```

But for data you want to reuse and manage, variables are the way to go.

---

## Working with Strings

In this tutorial, we'll explore strings in C++—one of the most common types of data you'll work with.

### Creating Strings

```cpp
string phrase = "Draft Academy";
cout << phrase << endl;
```

### String Functions

#### Length

Get the number of characters in a string:

```cpp
cout << phrase.length() << endl;  // Output: 15
```

#### Accessing Characters

Access individual characters using index positions (starting at 0):

```cpp
cout << phrase[0] << endl;  // Output: G
cout << phrase[2] << endl;  // Output: R
```

#### Modifying Characters

Change a specific character:

```cpp
phrase[0] = 'B';
cout << phrase << endl;  // Output: Bruraff Academy
```

#### Finding Substrings

Check if a string contains another string:

```cpp
cout << phrase.find("Academy", 0) << endl;  // Output: 8 (starting index)
```

The `find()` function returns the index position where the substring starts.

#### Substrings

Extract a portion of a string:

```cpp
cout << phrase.substr(8, 3) << endl;  // Output: Aca
```

`substr(startingIndex, length)` takes a starting index and a number of characters to extract.

### Newline Characters

You can create new lines with `endl` or `\n`:

```cpp
cout << "Draft Academy\nHello" << endl;
```

`\n` represents the newline character inside a string.

---

## Working with Numbers

In this tutorial, we'll look at working with numbers in C++—whole numbers, decimal numbers, and various mathematical operations.

### Basic Operations

```cpp
cout << 5 + 7 << endl;   // Addition: 12
cout << 10 - 3 << endl;  // Subtraction: 7
cout << 10 / 2 << endl;  // Division: 5
cout << 5 * 7 << endl;   // Multiplication: 35
```

### Modulus Operator

The modulus operator (`%`) gives the remainder of division:

```cpp
cout << 10 % 3 << endl;  // Output: 1 (10 divided by 3 is 3 with remainder 1)
```

### Order of Operations

C++ follows standard mathematical order of operations (PEMDAS):

```cpp
cout << 4 + 5 * 10 << endl;   // 54 (multiplication first)
cout << (4 + 5) * 10 << endl; // 90 (parentheses first)
```

### Variables with Numbers

```cpp
int wNum = 5;
double dNum = 5.5;
```

### Incrementing and Decrementing

```cpp
wNum++;           // Add 1: becomes 6
wNum--;           // Subtract 1: becomes 5
wNum += 80;       // Add 80: becomes 85
wNum *= 2;        // Multiply by 2: becomes 170
```

### Mixing Integers and Decimals

When doing math with two integers, you get an integer result (truncated):

```cpp
cout << 10 / 3 << endl;  // Output: 3 (integer division)
```

When using at least one decimal number, you get a decimal result:

```cpp
cout << 10.0 / 3 << endl;  // Output: 3.33333
```

### Math Functions

To use math functions, include the `<cmath>` library:

```cpp
#include <cmath>
```

#### Power (`pow`)

Raise a number to a power:

```cpp
cout << pow(2, 5) << endl;   // 2^5 = 32
cout << pow(3, 3) << endl;   // 3^3 = 27
```

#### Square Root (`sqrt`)

Find the square root:

```cpp
cout << sqrt(36) << endl;  // Output: 6
```

#### Rounding

```cpp
cout << round(4.3) << endl;   // Output: 4
cout << round(4.6) << endl;   // Output: 5
cout << ceil(4.1) << endl;    // Output: 5 (rounds up)
cout << floor(4.8) << endl;   // Output: 4 (rounds down)
```

#### Min and Max

```cpp
cout << fmax(3, 10) << endl;  // Output: 10 (larger number)
cout << fmin(3, 10) << endl;  // Output: 3 (smaller number)
```

There are many more math functions available for sine, cosine, tangent, logarithms, exponentials, and more.

---

## Getting User Input

In this tutorial, I'm going to show you how to get input from a user in C++. A lot of times in our programs, we want to allow the user to input information and then use that information to do different things.

### Storing User Input

First, create a variable to store the input:

```cpp
int age;
```

Then prompt the user:

```cpp
cout << "Enter your age: ";
```

### Getting Input with `cin`

Use `cin` (console input) with `>>` (extraction operator) to get input:

```cpp
cin >> age;
```

Now `age` contains the value the user entered. We can print it back:

```cpp
cout << "You are " << age << " years old" << endl;
```

### Getting Different Data Types

The same pattern works for other data types:

```cpp
double gpa;
cout << "Enter your GPA: ";
cin >> gpa;

char grade;
cout << "Enter your grade: ";
cin >> grade;
```

### Getting Strings

For strings, use `getline()` to get an entire line of text:

```cpp
string name;
cout << "Enter your name: ";
getline(cin, name);
cout << "Hello " << name << endl;
```

### Important Note

`cin` and `getline()` don't always mix well. If you use `cin` before `getline()`, you may need to add `cin.ignore()` to clear the input buffer:

```cpp
cout << "Enter your age: ";
cin >> age;
cin.ignore();  // Clear the buffer
cout << "Enter your name: ";
getline(cin, name);
```

---

## Building a Basic Calculator

In this tutorial, we're going to build a basic calculator where the user enters two numbers and we add them together.

### Variables and Input

```cpp
int num1, num2;

cout << "Enter first number: ";
cin >> num1;

cout << "Enter second number: ";
cin >> num2;

cout << num1 + num2 << endl;
```

### Using Doubles

For decimal support, change the data type to `double`:

```cpp
double num1, num2;

cout << "Enter first number: ";
cin >> num1;

cout << "Enter second number: ";
cin >> num2;

cout << num1 + num2 << endl;
```

This calculator can now handle decimal numbers. Later in the course, we'll build a more advanced calculator that can add, subtract, multiply, and divide.

---

## Building a Mad Libs Game

In this tutorial, we're going to build a Mad Libs game in C++. A Mad Libs is a game where you enter random words (nouns, verbs, adjectives) and they get sprinkled into a story, often producing funny results.

### Setting Up Variables

```cpp
string color, pluralNoun, celebrity;

cout << "Enter a color: ";
getline(cin, color);

cout << "Enter a plural noun: ";
getline(cin, pluralNoun);

cout << "Enter a celebrity: ";
getline(cin, celebrity);

cout << "Roses are " << color << endl;
cout << pluralNoun << " are blue" << endl;
cout << "I love " << celebrity << endl;
```

### How a Mad Libs Game Works?

1. We create variables to store the user's input
2. We prompt the user for each word
3. We use `getline()` to get the entire line of text
4. We print out the story with the user's words inserted

This is a simple but fun example of how to combine user input with output to create interactive programs.

---

## Arrays

In this tutorial, we'll learn about arrays in C++. An array is a container that can hold multiple data values of the same type.

### Creating Arrays

```cpp
int luckyNums[] = {4, 8, 15, 16, 23, 42};
```

### Accessing Array Elements

Array indexes start at 0:

```cpp
cout << luckyNums[0] << endl;  // Output: 4
cout << luckyNums[2] << endl;  // Output: 15
```

### Modifying Array Elements

```cpp
luckyNums[0] = 19;
cout << luckyNums[0] << endl;  // Output: 19
```

### Specifying Array Size

You can specify the size of an array:

```cpp
int luckyNums[20];
luckyNums[10] = 100;
cout << luckyNums[10] << endl;  // Output: 100
```

### Key Points About Arrays

- Arrays store multiple values of the same data type
- Index positions start at 0
- The first element is at index 0
- You can specify a size when declaring the array
- You can assign values to individual elements after declaration

---

## Functions

In this tutorial, we'll explore functions in C++. A function is a collection of code that performs a specific task and can be reused throughout your program.

### Creating a Function

```cpp
void sayHi() {
    cout << "Hello user" << endl;
}
```

- `void` is the return type (meaning this function doesn't return anything)
- `sayHi` is the function name
- `()` contains parameters (none here)
- `{}` contains the function body

### Calling a Function

```cpp
int main() {
    sayHi();  // Call the function
    return 0;
}
```

### Function Parameters

Functions can take parameters (input values):

```cpp
void sayHi(string name, int age) {
    cout << "Hello " << name << ", you are " << age << endl;
}

int main() {
    sayHi("Mike", 60);
    sayHi("Tom", 45);
    sayHi("Steve", 19);
    return 0;
}
```

### Function Declaration

If you define a function after `main()`, you need to declare it first:

```cpp
void sayHi(string name, int age);  // Declaration

int main() {
    sayHi("Mike", 60);
    return 0;
}

void sayHi(string name, int age) {  // Definition
    cout << "Hello " << name << ", you are " << age << endl;
}
```

---

## Return Statements

In this tutorial, we'll learn about `return` statements in C++. Functions can return values back to the caller.

### Creating a Function with a Return Value

```cpp
double cube(double num) {
    double result = num * num * num;
    return result;
}
```

- `double` is the return type (the function returns a `double`)
- `return result;` sends the value back to the caller

### Using the Return Value

```cpp
double answer = cube(5.0);
cout << answer << endl;  // Output: 125

// Or directly:
cout << cube(5.0) << endl;  // Output: 125
```

### Early Return

The `return` statement exits the function immediately:

```cpp
double cube(double num) {
    return num * num * num;
    cout << "Hello" << endl;  // This will never execute
}
```

### Return Types

Functions can return any data type: `int`, `double`, `string`, `char`, `bool`, etc.

---

## If Statements

In this tutorial, we'll learn about `if` statements in C++. An `if` statement allows our program to respond to different situations by checking conditions.

### Basic If Statement

```cpp
bool isMale = true;

if (isMale) {
    cout << "You are a male" << endl;
}
```

### If-Else Statement

```cpp
bool isMale = false;

if (isMale) {
    cout << "You are a male" << endl;
} else {
    cout << "You are not male" << endl;
}
```

### Logical Operators

#### AND (`&&`)

Both conditions must be true:

```cpp
bool isMale = true;
bool isTall = true;

if (isMale && isTall) {
    cout << "You are a tall male" << endl;
}
```

#### OR (`||`)

At least one condition must be true:

```cpp
if (isMale || isTall) {
    cout << "You are a tall male" << endl;
}
```

### Negation (`!`)

Negates a condition:

```cpp
if (isMale && !isTall) {
    cout << "You are a short male" << endl;
}
```

### Else If

```cpp
if (isMale && isTall) {
    cout << "You are a tall male" << endl;
} else if (isMale && !isTall) {
    cout << "You are a short male" << endl;
} else if (!isMale && isTall) {
    cout << "You are tall but not male" << endl;
} else {
    cout << "You are not male and not tall" << endl;
}
```

---

## Comparisons

In this tutorial, we'll explore using comparisons in `if` statement conditions. Comparisons allow us to check relationships between values.

### Comparison Operators

- `>` greater than
- `<` less than
- `>=` greater than or equal to
- `<=` less than or equal to
- `==` equal to
- `!=` not equal to

### Finding the Maximum

```cpp
int getMax(int num1, int num2) {
    int result;
    if (num1 > num2) {
        result = num1;
    } else {
        result = num2;
    }
    return result;
}
```

### Finding the Maximum of Three Numbers

```cpp
int getMax(int num1, int num2, int num3) {
    int result;
    if (num1 >= num2 && num1 >= num3) {
        result = num1;
    } else if (num2 >= num1 && num2 >= num3) {
        result = num2;
    } else {
        result = num3;
    }
    return result;
}
```

### Important Notes

- `=` is assignment (sets a value)
- `==` is comparison (checks if values are equal)
- Comparisons evaluate to `true` or `false` (boolean values)

---

## Building a Four-Function Calculator

In this tutorial, we'll build a more advanced calculator that can add, subtract, multiply, and divide based on user input.

### Variables

```cpp
double num1, num2;
char op;
```

### Getting Input

```cpp
cout << "Enter first number: ";
cin >> num1;

cout << "Enter operator: ";
cin >> op;

cout << "Enter second number: ";
cin >> num2;
```

### Processing the Operation

```cpp
double result;

if (op == '+') {
    result = num1 + num2;
} else if (op == '-') {
    result = num1 - num2;
} else if (op == '/') {
    result = num1 / num2;
} else if (op == '*') {
    result = num1 * num2;
} else {
    cout << "Invalid operator" << endl;
    return 0;
}

cout << result << endl;
```

### Key Points About The Four-Function Calculator

- We use `char` to store the operator
- We use `if`/`else if` to check which operation to perform
- We handle invalid operators with an `else` block

---

## Switch Statements

In this tutorial, we'll learn about `switch` statements. A `switch` statement is a special type of `if` statement that checks one value against multiple possible values.

### Converting Day Numbers to Names

```cpp
string getDayOfWeek(int dayNum) {
    string dayName;
    
    switch(dayNum) {
        case 0:
            dayName = "Sunday";
            break;
        case 1:
            dayName = "Monday";
            break;
        case 2:
            dayName = "Tuesday";
            break;
        case 3:
            dayName = "Wednesday";
            break;
        case 4:
            dayName = "Thursday";
            break;
        case 5:
            dayName = "Friday";
            break;
        case 6:
            dayName = "Saturday";
            break;
        default:
            dayName = "Invalid day number";
    }
    
    return dayName;
}
```

### How Switch Works

- `switch(value)` - the value to compare
- `case value:` - what to do if the value matches
- `break;` - exits the switch statement
- `default:` - what to do if no cases match

### When to Use Switch

Use `switch` when you're checking one value against many possible values. It's cleaner and more readable than multiple `if`/`else if` statements.

---

## While Loops

In this tutorial, we'll learn about `while` loops. A `while` loop repeatedly executes a block of code as long as a condition is true.

### Basic While Loop

```cpp
int index = 1;
while (index <= 5) {
    cout << index << endl;
    index++;
}
```

### How a While Loop Works?

1. Check the condition
2. If true, execute the code block
3. After executing, go back to step 1
4. If false, exit the loop

### Infinite Loops

```cpp
int index = 1;
while (index <= 5) {
    cout << index << endl;
    // No increment! This will run forever
}
```

Always ensure your loop condition will eventually become false.

### Do-While Loop

```cpp
int index = 6;
do {
    cout << index << endl;
    index++;
} while (index <= 5);
```

A `do-while` loop executes the code block **before** checking the condition. The code is guaranteed to run at least once.

---

## Building a Guessing Game

In this tutorial, we'll build a guessing game using `while` loops, `if` statements, and variables.

### Basic Version (Unlimited Guesses)

```cpp
int secretNum = 7;
int guess;

while (secretNum != guess) {
    cout << "Enter guess: ";
    cin >> guess;
}

cout << "You win!" << endl;
```

### Limited Guess Version

```cpp
int secretNum = 7;
int guess;
int guessCount = 0;
int guessLimit = 3;
bool outOfGuesses = false;

while (secretNum != guess && !outOfGuesses) {
    if (guessCount < guessLimit) {
        cout << "Enter guess: ";
        cin >> guess;
        guessCount++;
    } else {
        outOfGuesses = true;
    }
}

if (outOfGuesses) {
    cout << "You lose!" << endl;
} else {
    cout << "You win!" << endl;
}
```

### Key Concepts About The Guessing Game

- `while` loops for repeated actions
- Counting guesses with `guessCount`
- Limiting attempts with `guessLimit`
- Tracking state with `outOfGuesses`
- Combining loops with conditionals

---

## For Loops

In this tutorial, we'll learn about `for` loops. A `for` loop is designed for situations where you need to loop a specific number of times.

### Basic For Loop

```cpp
for (int i = 1; i <= 5; i++) {
    cout << i << endl;
}
```

### For Loop Structure

```cpp
for (initialization; condition; increment) {
    // code to execute
}
```

1. **Initialization**: Runs once at the start (e.g., `int i = 1`)
2. **Condition**: Checked before each iteration (e.g., `i <= 5`)
3. **Increment**: Runs after each iteration (e.g., `i++`)

### Looping Through Arrays

```cpp
int nums[] = {1, 2, 5, 7, 3};

for (int i = 0; i < 5; i++) {
    cout << nums[i] << endl;
}
```

### Why For Loops?

For loops are compact and ideal when you need:

- An index variable
- A specific number of iterations
- To loop through arrays or collections

---

## Building an Exponent Function

In this tutorial, we'll build an exponent function using a `for` loop.

### The Exponent Function

```cpp
int power(int baseNum, int powerNum) {
    int result = 1;
    
    for (int i = 0; i < powerNum; i++) {
        result = result * baseNum;
    }
    
    return result;
}
```

### How an Exponent Function Works?

The function multiplies `result` by `baseNum` `powerNum` times:

- `2^3`: Start with `result = 1`
- Iteration 1: `1 * 2 = 2`
- Iteration 2: `2 * 2 = 4`
- Iteration 3: `4 * 2 = 8`
- Return `8`

### Usage

```cpp
cout << power(2, 3) << endl;  // Output: 8
cout << power(4, 2) << endl;  // Output: 16
```

### Limitations

This function only handles positive integer exponents. Negative exponents or decimal exponents would require additional logic.

---

## Two-Dimensional Arrays and Nested For Loops

In this tutorial, we'll learn about two-dimensional arrays and nested `for` loops.

### Two-Dimensional Arrays

A two-dimensional array is an array where each element is another array:

```cpp
int numberGrid[3][2] = {
    {1, 2},
    {3, 4},
    {5, 6}
};
```

- `[3]` specifies 3 rows (main elements)
- `[2]` specifies 2 columns (elements in each row)

### Accessing Elements

```cpp
cout << numberGrid[0][1] << endl;  // Output: 2
cout << numberGrid[2][0] << endl;  // Output: 5
```

### Nested For Loops

```cpp
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 2; j++) {
        cout << numberGrid[i][j] << " ";
    }
    cout << endl;
}
```

### How Nested Loops Work

- The outer loop (`i`) iterates over rows
- For each row, the inner loop (`j`) iterates over columns
- This prints all elements in order: 1 2 3 4 5 6

### N-Dimensional Arrays

The same concept applies to 3D, 4D, or higher-dimensional arrays, though they become more complex.

---

## Comments

In this tutorial, we'll learn about comments in C++. Comments are text that the compiler ignores—they're meant for human readers.

### Single-Line Comments

```cpp
// This is a single-line comment
cout << "Comments are fun" << endl;  // This is also a comment
```

### Multi-Line Comments

```cpp
/*
This is a multi-line comment.
Everything between these tags is ignored.
You can write multiple lines here.
*/
```

### Uses for Comments

1. **Explaining code**: Describe what complex code does
2. **Taking notes**: Write reminders for yourself
3. **Commenting out code**: Temporarily disable code without deleting it

```cpp
// cout << "This line is disabled" << endl;
```

### Best Practices

- Comment why, not what (the code should be self-documenting)
- Keep comments up to date
- Don't over-comment obvious code

---

## Pointers

In this tutorial, we'll learn about pointers in C++. A pointer is a memory address—it's simply another type of data we can work with.

### Memory Addresses

When we create a variable, its value is stored in a specific location in the computer's memory. Each location has an address:

```cpp
int age = 19;
cout << &age << endl;  // Output: 0x6afee0 (a memory address)
```

The ampersand (`&`) gives us the memory address of a variable.

### Pointer Variables

A pointer variable stores a memory address:

```cpp
int age = 19;
int* pAge = &age;  // pAge stores the address of age
cout << pAge << endl;  // Output: 0x6afee0
```

### Dereferencing Pointers

Dereferencing a pointer gets the value at the memory address:

```cpp
cout << *pAge << endl;  // Output: 19
```

### Complete Example

```cpp
int age = 19;
double gpa = 2.7;
string name = "Mike";

int* pAge = &age;
double* pGpa = &gpa;
string* pName = &name;

cout << pAge << endl;    // Memory address of age
cout << *pAge << endl;   // Value at that address: 19
cout << &gpa << endl;    // Memory address of gpa
```

### Why Pointers?

Pointers are powerful because they allow us to:

- Work directly with memory
- Create dynamic data structures
- Pass large data efficiently
- Implement functions that modify variables

---

## Classes and Objects

In this tutorial, we'll learn about classes and objects in C++. A **class** is a blueprint or template for a new data type. An **object** is an instance of that class.

### Why Classes?

Built-in data types (int, double, string, etc.) can't represent everything we need. Classes let us create custom data types for real-world entities like books, people, or cars.

### Defining a Class

```cpp
class Book {
public:
    string title;
    string author;
    int pages;
};
```

### Creating Objects

```cpp
Book book1;
book1.title = "Harry Potter";
book1.author = "JK Rowling";
book1.pages = 500;

Book book2;
book2.title = "Lord of the Rings";
book2.author = "Tolkien";
book2.pages = 700;

cout << book1.title << endl;  // Output: Harry Potter
```

### Key Terminology

- **Class**: The blueprint (e.g., `Book`)
- **Object**: An instance of the class (e.g., `book1`)
- **Attribute**: A property of the class (e.g., `title`, `author`, `pages`)

### Multiple Objects

You can create as many objects from a class as you want, each with its own attribute values.

---

## Constructors

In this tutorial, we'll learn about constructors. A **constructor** is a special function that runs when an object is created, allowing you to initialize its attributes.

### Constructor Syntax

```cpp
class Book {
public:
    string title;
    string author;
    int pages;
    
    // Constructor
    Book(string aTitle, string aAuthor, int aPages) {
        title = aTitle;
        author = aAuthor;
        pages = aPages;
    }
};
```

### Creating Objects with Constructors

```cpp
Book book1("Harry Potter", "JK Rowling", 500);
Book book2("Lord of the Rings", "Tolkien", 700);
```

### Multiple Constructors

You can have multiple constructors for different scenarios:

```cpp
class Book {
public:
    string title;
    string author;
    int pages;
    
    Book() {
        title = "No title";
        author = "No author";
        pages = 0;
    }
    
    Book(string aTitle, string aAuthor, int aPages) {
        title = aTitle;
        author = aAuthor;
        pages = aPages;
    }
};
```

### Benefits of Constructors

- Cleaner code (fewer lines when creating objects)
- Guarantees objects are properly initialized
- Prevents uninitialized attributes
- Makes code more maintainable

---

## Object Functions

In this tutorial, we'll learn about object functions (also called instance functions). These are functions defined inside a class that objects can call to get information about themselves or modify their state.

### Defining Object Functions

```cpp
class Student {
public:
    string name;
    string major;
    double gpa;
    
    Student(string aName, string aMajor, double aGpa) {
        name = aName;
        major = aMajor;
        gpa = aGpa;
    }
    
    bool hasHonors() {
        if (gpa >= 3.5) {
            return true;
        }
        return false;
    }
};
```

### Using Object Functions

```cpp
Student student1("Jim", "Business", 2.4);
Student student2("Pam", "Art", 3.6);

cout << student1.hasHonors() << endl;  // Output: 0 (false)
cout << student2.hasHonors() << endl;  // Output: 1 (true)
```

### Benefits of Object Functions

- Each object uses its own data
- Can be updated in one place (the class)
- Encapsulates logic with data
- Makes code more maintainable

---

## Getters and Setters

In this tutorial, we'll learn about getters and setters. These are functions that control access to class attributes, allowing you to validate or transform data before setting it.

### The Problem

Without getters and setters, anyone can set invalid values:

```cpp
class Movie {
public:
    string title;
    string director;
    string rating;
};

Movie avengers;
avengers.rating = "dog";  // Invalid rating, but allowed!
```

### Making Attributes Private

```cpp
class Movie {
private:
    string rating;  // Now private, can't be accessed directly
public:
    string title;
    string director;
    
    Movie(string aTitle, string aDirector, string aRating) {
        title = aTitle;
        director = aDirector;
        setRating(aRating);
    }
    
    void setRating(string aRating) {
        if (aRating == "G" || aRating == "PG" || 
            aRating == "PG-13" || aRating == "R" || 
            aRating == "NR") {
            rating = aRating;
        } else {
            rating = "NR";  // Default if invalid
        }
    }
    
    string getRating() {
        return rating;
    }
};
```

### Using Getters and Setters

```cpp
Movie avengers("The Avengers", "Joss Whedon", "PG-13");
avengers.setRating("dog");  // Invalid, defaults to "NR"
cout << avengers.getRating() << endl;  // Output: NR
```

### Benefits of Getters and Setters

- **Validation**: Enforce valid values
- **Encapsulation**: Hide implementation details
- **Control**: Limit how attributes can be modified
- **Maintainability**: Change logic in one place

---

## Inheritance

In this tutorial, we'll learn about inheritance in C++. **Inheritance** allows a class to inherit all the functionality of another class, then extend or override it.

### Superclass (Base Class)

```cpp
class Chef {
public:
    void makeChicken() {
        cout << "The chef makes chicken" << endl;
    }
    
    void makeSalad() {
        cout << "The chef makes salad" << endl;
    }
    
    void makeSpecialDish() {
        cout << "The chef makes barbecue ribs" << endl;
    }
};
```

### Subclass (Derived Class)

```cpp
class ItalianChef : public Chef {
public:
    void makePasta() {
        cout << "The chef makes pasta" << endl;
    }
    
    void makeSpecialDish() {
        cout << "The chef makes chicken parm" << endl;
    }
};
```

### Using Inheritance

```cpp
Chef chef;
ItalianChef italianChef;

chef.makeChicken();         // The chef makes chicken
italianChef.makeChicken();  // The chef makes chicken (inherited)

italianChef.makePasta();    // The chef makes pasta (new)
italianChef.makeSpecialDish(); // The chef makes chicken parm (overridden)
```

### Key Concepts About Inheritance

- **Superclass/Base class**: The class being inherited from (e.g., `Chef`)
- **Subclass/Derived class**: The class that inherits (e.g., `ItalianChef`)
- **Inheritance**: Subclass gets all superclass functionality
- **Extension**: Subclass can add new functionality
- **Override**: Subclass can replace superclass functionality

### Benefits of Inheritance

- Code reuse
- Logical hierarchies
- Specialization
- Reduced duplication

---

Thanks for watching! If you enjoyed the video, please leave a like and subscribe.
