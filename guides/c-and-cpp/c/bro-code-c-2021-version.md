# By Bro Code (2021 Version)

## Introduction to C

All right, what's going on everybody? It's your bro, hope you're doing well, and in this video I'm going to explain how we can get started writing code in C. So sit back, relax, and enjoy the show. If you wouldn't mind, please like, comment, and subscribe. One like equals one prayer for the YouTube algorithm.

I'm going to tell you why you need to learn C. C is a middle-level language that originated in the 1970s, and it is one of the most widely used programming languages to date. On a spectrum of high-level languages to low-level languages, C is a middle-level language. Low-level languages are efficient; they work closely with machine architecture, they consume less memory, and they're fast. However, they're difficult to understand, and it takes more time to write code that's in a low-level format. High-level languages are easier to work with, easier to understand, they allow for more abstraction, but they're slower, they use more memory, and they're abstract, so it's difficult to work with low-level hardware and systems.

A major advantage of middle-level languages is that they can act as a bridge between high-level software and applications as well as low-level hardware and embedded systems. Most compilers, kernels, and operating systems are written in C. Nearly all programming languages are influenced by C in some way. C is what provided many of the original programming concepts such as variables, data types, loops, arrays, functions, etc. In fact, the Python language is written with C; the default implementation is known as CPython. If you're already familiar with the programming language, learning C will give you an even deeper understanding of how those operate.

C is literally everywhere, from databases to self-driving cars, operating systems to embedded systems. It's been around for so long and used for so many purposes. Here are some important notes before we get started: C is not an object-oriented language; it's procedural, not abstract. C++ is an object-oriented extension of C. If you know C, you already know some C++. However, C is a difficult language for beginners. Don't get discouraged; you can do it.

So what you'll need? You'll need an IDE, an integrated development environment, which is basically a fancy text editor to help us write C code, as well as a GNU Compiler Collection, which we abbreviate to simply GCC. This compiles or otherwise converts C code to machine code – you know, all those ones and zeros that a machine can read.

Let's begin by downloading an IDE. I recommend VS Code; it's flexible, and you can use VS Code for more than just C. All right, what you're gonna do is head to code.visualstudio.com and then look for this drop-down menu to install for your operating system. I'm running Windows; I'm going to install for Windows, and then I will simply just open when done. Okay, accept the license agreement, next, you can create a desktop icon and add to path, next, then install, and then give it a second or a couple minutes, then you can launch this if you prefer.

We are now within Visual Studio. Head to the left-hand menu for extensions. We're going to install two extensions: C/C++ – that contains IntelliSense and a couple other useful things – so install that, and then next we will install Code Runner. Code Runner install. After installing these extensions, you may need to restart VS Code.

Okay, then we are going to add a new folder. Go to the left-hand menu, add folder. I'll create a new folder on my desktop, so I'll right-click, go to new folder, I'll name this "c_files", then add. I think you might have to click within the folder. Okay, we now have a folder named "c_files". Then to create a new C file, go to new file after clicking this folder. I'll name this "hello world" and make sure that it ends with the `.c` extension: `helloworld.c`. And we now have a C file that we can work with, and on this tab at the top, this says "helloworld.c".

Now the next thing that we'll need is that GCC compiler to convert C code to machine code. Now, if you're running Windows, this is how to check to see if you have a GCC compiler already installed. So you're going to open Command Prompt and enter this command: `g++ --version`. I already have a GCC compiler already installed. If you're getting an error, then you'll probably have to download one.

Here's an interruption from future bro: I traveled from the future to the past to deliver you this message. So if you need to install GCC on a Mac operating system, what you're going to do within a terminal window is enter the following command: `clang --version`. If Clang isn't installed, enter the following command: `xcode-select --install`. And that's all there is to it. If you need additional assistance, you can always visit this webpage: code.visualstudio.com/docs/cpp. And if you're running on Linux, within a terminal window, you'll enter this command instead: `gcc -v`. If GCC isn't installed, run this command: `sudo apt-get update`, and then next type in this long command, and if you need any additional assistance or documentation, you can always visit this webpage.

So Google "mingw-w64 install.exe" and the first link is for SourceForge, so click on that. Then you can find this underneath Home / Browse Development / Compilers / Mingw-w64 for 32 and 64-bit Windows, and the download should start automatically. So click next, change the architecture to x86_64, next, and then copy this path for the destination folder – it's going to be relevant later – then next, next, and finish.

Now what we're going to do is add our path to our GCC underneath environment variables. So open up Control Panel, then go to System and Security, then System, scroll down to Advanced System Settings. Underneath the Advanced tab, go to Environment Variables. Underneath Path, we are going to edit. I already have this path configured, so I'm going to delete this; you probably won't have this setup. And then new, paste that file path to the GCC compiler, then add `\mingw64\bin`, then OK, OK, and then you can close out of everything.

And now we need to configure our build task. So go to a terminal, your default build task. If nothing appears within the search box, you may need to restart VS Code – I think I do, so I'm going to restart it. And then let's try that again: Terminal → Configure Default Build Task. And there it is – I will select that. This creates a JSON file that tells VS Code how to compile the program.

And with that out of the way, we can begin coding. Now before we do start coding anything, I'm going to increase the font size because as you can see, this font size is really small. So within VS Code, to change the font size, go to File → Preferences → Settings, and you can change that here. Let's try maybe 20. You can also change the font family too if you want. But let's close out of that and try that again. Okay, that isn't too bad. I'll stick with this font size for now. I also recommend enabling autosave; that's going to save you a lot of headaches later in the future. So go to File → Auto Save.

Okay, the first thing that we're going to include within our C program is the word `#include`. So this is a pre-processor command that tells the compiler to include the contents of a file, and the file that we would like to include is within angle brackets: `stdio.h` – standard input/output. This file contains some useful functions related to input and output, so we'll need that.

Now the entry point of our program is the `main` function. Type `int main()` with a set of curly braces. Anything within our `main` function is read procedurally, starting from the top and working its way down. So anything within this set of curly braces is within the `main` function. And at the end of our `main` function, we're going to add the statement `return 0;`. A semicolon is used to terminate statements, kind of like a period at the end of a sentence. At the end of our `main` function, we have this `return 0` statement. This returns the exit status of our program. We return a 0 if our program runs successfully with no errors. If there is an error, then we'll return a 1.

So now we can add anything that we want within this `main` function, but we'll need `return 0` at the end to check for any errors. So let's print something to our console as output. So to display something, we're going to type `printf()` with parentheses and a semicolon because we end our statements with a semicolon. And within the parentheses, add a set of double quotes because we would like to literally print something, and you can type in whatever you want. Let's say "I like pizza".

Then to run this code, you can either right-click then go to Run Code. Alternatively, there is a Run Code button in the top right corner of VS Code. So after running this code, this displays my output: "I like pizza".

So what if I would like to add a second line? Well, I would just follow these steps again. So I need another `printf` statement: `printf()` with parentheses and a semicolon, any text I would like to display, I'll place that within a set of double quotes. This time let's add a second line: "I like pizza, it's really good". And then save. All right, and this is what this looks like: "I like pizza it's really good" – so this is all one long line. What if I would like my second line of text on the next line? Well, I can add an escape sequence for a newline character. So at the end of my `printf` statement, within the double quotes, I'll add `\n` for a newline character.

And let's try that again. So I'm going to clear my output, make sure I save, and then run this again. "I like pizza, it's really good", and then we have that extra space at the bottom because we added an additional newline character, which is optional.

Also, take notice too that we have this message: "exited with code = 0". So if there are no errors and your program runs successfully, this function will return 0. If there is an error, well then this will return 1. So let's misspell something. Let's say instead of `printf`, we just have `print`. So save and then run this again. Okay, it looks like we have an error: "exited with code = 1".

All right, people, well that's your first C program. In the next video, we'll cover escape sequences and comments. I'll post this code to the comments section down below and pin it to the top if you would like a copy for yourself. But yeah, that is your first C program.

Hey, you, yeah, I'm talking to you. If you learned something new, then help me help you in three easy steps by smashing that like button, drop a comment down below, and subscribe if you'd like to become a fellow bro.

## Compiling and Running C Programs

All right, everybody, welcome back. In this video, I'm going to show you all how we can compile and run a C program using Command Prompt. In my text editor, I have a simple C program that prints "I love pizza, it's really good". What we'll need to do is open Command Prompt. Now before we begin, we should make sure that we have a GCC compiler, and to check that just type `gcc --version`, and it looks like I have one. So if you're missing a GCC compiler, check the first video in the series, and I'll show you how to download one.

Now step one to compiling a C file is that we need to change our active working directory so that it's pointing to the folder containing our C file. An easy way to change that is that we need the file location. So I'm going to right-click on my C file, go to Properties, copy this location, and within Command Prompt I will type `cd` to change directory and then paste that location. So our current active directory is pointing to that folder containing our C file.

And to compile a C file, you type `gcc` followed by the name of the file. Mine is `hello world.c`, then hit Enter. So nothing appears to happen, and that's good. So let's take a look at the C folder again. This is the file that we compiled; it is an executable, and all we have to do is run that. So that is the third step: `a.exe`. Enter. "I love pizza, it's really good".

So yeah, that's how to compile and run a C file in Command Prompt. First, make sure that you have a GCC compiler – that would be, I guess, step zero. Step one is to change the active working directory to the folder containing your C file. Compile the C file with `gcc` followed by the name of the file, and then run the compiled file: `a.exe`.

So yeah, that is how to compile and run a C file with Command Prompt. If you found this video helpful, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Comments and Escape Sequences

Hey, y'all, what's going on everybody? It's your bro, hope you're doing well, and in this video I'm going to explain comments and escape sequences in C. So sit back, relax, and enjoy the show.

All right, welcome back. So we have to discuss comments and escape sequences. So a comment is some text that is ignored by the compiler that is used as an explanation, description, or a note for yourself or anyone else reading over your code. So to create a comment, you will type two forward slashes, then anything afterwards is considered a comment and will be ignored by the compiler. `// This is a comment`. So if I was to run this, this text will be ignored by the compiler, and we do not see that as output. I tend to use a lot of comments when explaining things, so this is something you'll see fairly often in my videos.

Now if you need a multi-line comment – this is only for a single-line comment. If I was to type this again without those forward slashes – "This is a comment" – well, our program thinks that this is some sort of code. If we need a multi-line comment, you will instead type `/*` and then anything after is considered a comment – you can see that this is all green now – anything up to a `*/` will be a multi-line comment. `/* This is a multi-line comment */`. And again, this is ignored by the compiler.

So if you need to write a note, description, or explanation for yourself or for somebody else, you can write that within a single-line comment or a multi-line comment. And I use a lot of these for teaching purposes because I have a lot of explaining to do.

Right, okay, let's move on to part two of this video. We have escape sequences. An escape sequence is a character combination consisting of a backslash followed by a letter or combination of digits. They specify actions within a line of text, otherwise known as a string. So we learned in the last video that we can end our `printf` statement with a `\n` to create a new line. This is the escape sequence for a new line, and within a string of text – a line of text – and within a string of text, we can add a new line wherever we want and as many as we want.

Let's say that after each word within my line of text, I would like to add each word to a new line. So I can use the escape sequence for newline after each of these words. So that would look like this: `I\nlike\npizza`. But you may have to work on the spacing though – that's a little bit better. So wherever you place a `\n`, that will create a newline character.

Another escape sequence is `\t` for a tab. So let's say I have a few numbers here: 1, 2, 3, and I would like to create even spacing between these numbers. I can just add an escape sequence for a tab character: `1\t2\t3`. And these numbers are spaced evenly. Or I can get really fancy and add a newline character then maybe a `4\t5\t6\n`, then maybe `7\t8\t9`. So now we have a grid of numbers all spaced evenly.

So that is the newline escape sequence and the tab escape sequence. You can use them wherever and however many you want within a string of text within a `printf` statement.

What if we need to display quotes, like we're quoting somebody? "I like pizza" – this is a quote from Abraham Lincoln, probably. I need to place quotes around "I" and "pizza". So if I were to write it like that, well, our program doesn't know where our string of text begins and ends; it's kind of confused. If we need to literally print double quotes, we will add an escape sequence: backslash then double quote. And then add that here as well. So this allows us to literally print some quotes: `\"I like pizza\" – Abraham Lincoln, probably`. Or if you need to display single quotes: `\'`. And if you need to display a backslash, that would be double backslashes: `\\`. This will literally print backslashes.

So yeah, those are just a few escape sequences. Here's a list of a bunch of them, but a lot of these really aren't going to be relevant to us. So yeah, those are comments and escape sequences in C. If you found this video helpful, please be sure to destroy that like button, drop a random comment down below, and subscribe if you'd like to become a fellow bro.

## Variables

Hey, yeah, it's your bro, hope you're doing well, and yeah, we're doing stuff with variables today in C. So sit back, relax, and well, enjoy the show.

Welcome back to another video. So variables: variables are allocated space in memory to store a value. We refer to a variable's name to access the stored value. That variable now behaves as if it was the value that it contains. But to create a variable, we first need to declare a name for a variable and then precede it with the type of data that we are storing.

Creating a variable is done in two steps: declaration and initialization. So we need to first declare a variable to allocate some space in memory to store a value. So we need to precede our variable name with the data type of what we plan on storing within this variable. If I need to store a whole integer, we would precede our variable name with `int` – `int` for integer. And let's say that this is variable `x`. So this step is declaration; we are creating space in memory to store a value.

And to actually store a value, that step is initialization. So we would take our variable name `x` in this example and set it equal to some value. So we declared that this variable is an integer; we can only store whole integers, maybe the number 123. So this is initialization. Or you could combine these steps together: `int y = 321`. This is both declaration and initialization. So creating and storing a variable takes two steps: declaration and initialization.

And in order to create a variable, you have to precede the variable name with the data type of what you plan on storing within that variable. `int` for a whole integer. But there's other data types too. Let's create some more variables. What about `int age`? With variable names, you're not limited to only just `x` and `y`; you can really name it whatever you want within some limitations, but make sure that the variable name is descriptive of what it does. So `age` is going to store an age. Let's say that I am 21 years old. So this is an integer – a whole number.

If we need a number containing a decimal portion, that would be a `float` for floating-point number. So one example of a variable that could contain a floating-point number is a GPA – grade point average. Let's say that my grade point average is a 2.05. So this is a floating-point number; it's a number that contains a decimal portion.

We can also store single characters with the `char` data type – like you're pronouncing "Charizard". And this will be a letter grade. Let's say now to store a single character, we have to place it within single quotes when we initialize it: `char grade = 'C'`. What about a C? Like my average grade is a C. Remember, everybody: C's get degrees. So `char` stores a single character.

Now C isn't an object-oriented language, so there is no string data type because strings are technically objects. So if we would like to store like somebody's name, we need a series of characters. So we can create what is called an array. And to create an array, we would follow our variable name with a set of square brackets and then assign this equal to some string of text – some series of characters. Place your series of characters within double quotes, and we can store more than one character. So this data type would be technically an array of characters. I'll create a whole separate video on arrays; this is basically how you can emulate a string – it's really just a whole combination of single characters.

There's still a lot more data types than just these four. I thought I would cover just some of the more basic data types just because in this video we're going to focus more on variables than data types. I'm planning a separate video just dedicated to data types because there's way more data types than just these four: there's bytes, there's doubles, there's longs, etc.

Now how can we display the value stored within a variable within a `printf` statement? Here's how: we have to use what is referred to as a format specifier. Let's say we have a `printf` statement and I would like to display my age within a message. So let's create some text: "You are age years old". If I would like to display the value contained within my `age` variable wherever I would like to insert that value, I will place a format specifier, which is represented by a percent sign and then follow this with a secret character that represents the data type of what we're inserting. So if I need to display my `age` variable, I will use a percent sign as a placeholder followed by `d` for decimal. And then after my string of text, outside of the double quotes, add comma, then the name of the variable you would like to insert at this placeholder. So at this location, I will insert `age`.

And then let's try this: "You are 21 years old". So let's try that again with a different variable. Let's say let's go with `name`. I'll add a second `printf` statement: `printf("Hello %s\n", name);` – to display a character array, that would be `%s` for string. Oh, then we may need to add a newline character to the end of these because I forgot. Let's try that again: "Hello bro, you are 21 years old".

Okay, let's display our `grade`. `printf("Your average grade is %c\n", grade);` – to display a character variable, that would be `%c` for character. Then outside of our double quotes, add comma, the name of the variable we would like to insert at this location. Okay, then I will add a newline character to the end of this. Okay, "Hello bro, you are 21 years old, your average grade is C".

Then to display a float, that would be `%f`: `printf("Your GPA is %f\n", gpa);`. Okay, "Your GPA is 2.05". So later on, we'll discuss more about format specifiers; there's ways that we can format how our variables are displayed. I just realized that I misspelled "average" twice. So yeah, those are variables. They are allocated space in memory to store a value. We refer to a variable's name to access the stored value. That variable now behaves as if it was the value that it contains. But to declare a variable, we have to state what type of data that we are storing within that variable.

So yeah, those are variables. If this video helped you out, help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Data Types

All right, what's going on people? Let's discuss more about data types. We discussed a few in the last video, but there's a few more that you should be made aware of.

So `char`s – they store a single character and use the `%c` format specifier to display a single character. There's an array of characters, which can store one or more characters, then to display that you use `%s` as the format specifier. `float`s – they will store a decimal number and we use the `%f` format specifier to display a floating-point number. And then we have integers, which only store a whole integer – there is no decimal portion – and we use `%d` to display an integer.

Now along with `float`s, we have `double`s. `double`s have double the precision of a `float`. We can store even more significant digits. `float`s use four bytes of memory; they have 32 bits of precision, and we can store between six to seven significant digits. `double`s – they have eight bytes of memory, double that of `float`s, and they have 64 bits of precision, and we can store between 15 to 16 significant digits.

With my `float` and my `double`, I'm storing the first several digits of pi. I'm going to attempt to display as many digits of pi as I can with a `float`. So I'm going to display these. So to display a `float`, use `%f`, and `%lf` for a `double` – which means long float. Now by default, when I use `printf` to display a floating-point number or a `double`, this will only display the first six to seven digits. But we can actually change that; we'll discuss more about these in the next video on format specifiers.

If I would like to display even more digits after the decimal, I will add `0.15` – and the amount of digits I would like to display. I would like to display 15 digits after my decimal. And I'll do that for my `double` as well. So after the percent sign, `0.15f`, then add `lf`. And let's take a look at these numbers. Okay, after my 2 – which is, I believe, the sixth digit after the decimal – we actually lose our precision; these numbers are not the same. But our `double` will actually retain these numbers. So point being: a `double` is even more accurate than a floating-point number. There is more precision, but it uses more memory. A `double` uses eight bytes of memory. Because of this reason, we tend to use `double`s a lot more than `float`s just because they're more precise; we don't want to lose our precision.

Next up, we have booleans. To work with booleans in C, include this at the top: `#include <stdbool.h>`. Booleans store `true` or `false`, so they work in binary – `1` represents `true` and `0` represents `false`. So when you need to declare a boolean variable, you type `bool` then a variable name, and you set it equal to `true` or `false`. Technically we only need one bit to represent `true` or `false` – `1` for `true` and `0` for `false` – but this still uses up one byte of memory. And then to display a boolean, you can use `%d`. So if I was to display this boolean variable, I would use `%d`. So `1` corresponds to `true` and `0` corresponds to `false`. Although there are some tricks that we can do in the future where we could display the word "true" or the word "false", but for now we're going to stick with `%d` as the format specifier. So these work in binary: `1` for `true`, `0` for `false`.

Now another thing that we can do with `char`s is that we can store a whole integer between the range of -128 to 127. So in this example, we have `char f = 100`. We can display this number as either a decimal – an integer – or a character. So if I was to display this number as a character, we will use the ASCII table to convert this number to a character representation. The ASCII table has a range between 0 to 127. So if I was to display this number as a decimal using the `%d` format specifier, of course this will display as 100. But if I was to convert this to a character using the `%c` format specifier, this has a corresponding character, and that would be lowercase 'd'. So I'm actually going to change this to something else – what about 120? So let's see what the character representation of that number is, and that would be a lowercase 'x'.

So you can use `char`s to store more than single characters; you can also use them to store a whole integer. However, the range is between -128 to 127 because they have one byte of memory. Now there is a keyword `unsigned`. So when you declare a variable that is `unsigned`, we disregard any negative numbers. So effectively, this doubles our range with our positive numbers. So if we have `unsigned char`, we can store a number between 0 to 255 because we know we're not going to store a negative number. So then if you need to display an `unsigned char`, we can use just `%d`. I'm going to store 255 within my `unsigned char`, and that would be, of course, 255. However, if we go beyond this range, this will overflow and go back to 0. So if I was to display this, we have a warning: "unsigned conversion from int to unsigned char". So then this resets back to 0. So if you go beyond the maximum range, this will reset all the way back to 0, whatever the beginning is. So if you add this keyword `unsigned`, you can effectively double the range of positive numbers that you can store within a variable. By default, most data types are already signed, but we don't need to explicitly type that.

So point being with `char`s: you can store more than a single character – you can store a whole integer between ranges -128 to 127 if it's signed; if it's `unsigned`, you can store numbers between 0 to 255. You can display them as an integer by using the `%d` format specifier, or you could convert them to a character using the ASCII table by using the `%c` format specifier.

Next, we have `short int`s. `short int`s use two bytes of memory. They can store a number between -32,768 to 32,767 because while they use two bytes of memory, they can only store a number so large. And if it's an `unsigned short int`, the range is instead between 0 to 65,535. And we use the `%d` format specifier to display a `short int`. So within my `printf` statement, I'm going to display these two numbers. So I will display variable `h` and `i` – `h` is a `short int`, and `i` is an `unsigned short int`. So these are the maximum values for a `short int` and an `unsigned short int`. And like I discussed with `char`s, if we go beyond this range, we will encounter an overflow. So I'm going to change this `short int` to 32768 and let's see what number displays. So this will overflow and reset this value back to the minimum value, which in this case is -32,768. And if you do the same thing with the `unsigned short int`, that would be 0 because that's the minimum value for an `unsigned short int`.

So those are `short int`s; they use two bytes of memory and they can store numbers between these ranges depending if it's signed or unsigned. Oh, and another way of writing these: you don't necessarily need to declare these with the word `int`; you could just say `short` and that would do the same thing. People usually just call them `short`s instead of `short int`s. So those are what `short`s are.

Now with integers, we kind of discussed this in the last video just briefly. Integers store a whole number between just under -2 billion to just over 2 billion because they use 4 bytes of memory, and we use the `%d` format specifier to display a signed integer. If that integer is `unsigned`, the range changes from 0 to just over 4 billion. However, there is a different format specifier to display an `unsigned int`: you instead use `%u`. So then let's display these: `%d` for a signed integer and `%u` for an unsigned integer, and these are the maximum numbers. And then if I was to exceed the range, this again would cause an overflow and reset these numbers back to their minimum values. So those are standard integers; they use four bytes of memory, so they can store numbers between these ranges depending if they're signed or unsigned.

All right, the last data type we're going to talk about for this topic is a `long long int`. Now the reason that we have "long" twice is that with standard integers, these are already considered `long`s, but we don't need to explicitly type `long` for standard integers. So to represent a really large number, we can use a `long long int`, and these use eight bytes of memory. The effective range for a signed `long long int` is just under 9 quintillion to just over 9 quintillion, and the format specifier for a `long long int` – one that is signed – is `%lld`. Now if it's `unsigned`, that changes the range between 0 to just over 18 quintillion, and the format specifier is `%llu`. Then let's display these. So for a signed `long long int`, that is `%lld`, and if it's `unsigned`, that is `%llu`. Now we'll encounter a warning. So this warning applies to our `unsigned long long int`: "integer constant is so large that it is unsigned". So one way in which we can prevent that warning is after our number within our `unsigned long long int`, add a `U` to the end of this. So then we can display this number with no warning.

So since `long long int`s use so many bytes, they can store a gigantic number. We tend to not use `long long int`s very often because well, we don't really have a need for this large of a number. But in certain circumstances, you might – perhaps you're dealing with the speed of light or something – you may need to use a `long long int`. But commonly, we use standard integers a lot more.

Well, yeah, everybody, those are even more C data types. We likely won't be using most of these, but you should still be made aware of their existence. I would say that we're going to focus on `char`s, arrays of `char`s, `double`s, booleans, and integers. So pay attention to those ones. But you should still be made aware of the existence of other data types just in case you encounter them.

If you found this video helpful, please smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Format Specifiers

All right, welcome back everybody. In this video, I'm going to show you a few extra things that we can do with format specifiers. Using a format specifier within a `printf` statement, we can define and format a type of data to be displayed. To use a format specifier, you use a percent sign, then follow that percent sign with a certain character depending on the type of data you would like to display.

Let's say that we have three variables. Maybe we have an online store or something like that. So let's say that these are of the `float` data type, and we'll have three items for sale: `item1` – and make up some price – let's say that the first item is $5.75, and we have `item2` – and this will be $10.00 even – and then we have `item3` – and this will be $100.99.

So let's display `item1`, `item2`, and `item3` with a `printf` statement: `printf("Item 1: $%f\n", item1);`. Wherever you would like to insert a value or variable, you will use that format specifier – the percent sign. So after my dollar sign, I'll add `item1`. So that would be `%f` for floats. Then after the string, add comma, `item1`. Then let's just make sure that this works. So we're going to be formatting this output.

What if we don't want all the zeros? We can set the decimal precision of a `float` or `double`. After the format specifier, add a dot and the amount of digits you would like to display. If I would only like to display two digits after the decimal, I will add `.2`, and this will only display two digits for the amount of cents that we owe.

Okay, now let's do the same thing for items 2 and 3. Then let's add a newline character because I forgot. Much better.

Another thing that we can do with format specifiers is that we can set a minimum field width. So just add a number after the percent sign. Let's say that I would like to allocate eight spaces worth of room to display my number. So after the percent sign but before the decimal, add how many spaces you would like to set for the minimum field width – let's say 8 – and let's see the new output. Okay, there we go. However, it's all right-aligned. If you would like this left-aligned, you would use a negative sign after the percent to left-align. So `%-8.2f` – the number is left-justified, but we still have all of this room after.

So that's what a format specifier is: it defines and formats a type of data to be displayed. So place a format specifier within a string, use a certain character for the type of data you would like to display. You can set decimal precision for `float`s and `double`s. You can set a minimum field width to display your output if you would like to line things up, like you can see here, and you can left- or right-align your output.

So yeah, those are format specifiers. If you found this video helpful, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Constants

Hey everyone, so I'm going to attempt to explain constants in about a minute. A constant is a fixed value that cannot be altered by the program during its execution. I have a variable `pi = 3.1415`, but what if we accidentally – or somebody else – changes the value of `pi`? It's an important number. Now `pi = 42069`. Since this value was changed, this will alter the result of our program. To prevent a variable or value from being changed, we can turn that variable into a constant by preceding the data type with this keyword `const`: `const double PI = 3.1415`. And a common naming convention with constants is that you make all the letters uppercase, although it's not necessary, but it's considered good practice. So if I attempt to take our constant and assign this a different value, we'll run into an error: "error: assignment of read-only variable 'PI'".

That is what a constant is: it's a fixed value that cannot be altered by the program during its execution, and it provides a little bit of security. So if you found this video helpful, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Arithmetic Operators

Well, well, well, welcome back. So we need to talk about arithmetic operators because well, this wouldn't be a full course without them. So as you probably know, arithmetic operators are addition, subtraction, multiplication, division, and there's a few others too unique with programming, such as modulus, increment, and decrement.

So let's go over a few. Let's say that we have `int z`, and if we need to add two numbers, we could say `x + y = z`, and then display the sum, which of course is 7. So subtraction is well, minus: `5 - 2 = 3`. Multiplication is an asterisk: `5 * 2 = 10`. Okay, now pay attention to this with division. So `5 / 2 = 2.5`, right? Well, that's where you're wrong; it's 2 because we're storing the result within an integer, and with integers we can only store whole numbers, so we will lose that decimal portion – it will be truncated. There's a few things we'll need to change. First, we'll need to store the result within a `float` or a `double`, and then let's display this: `%f` for a `float`.

Okay, another thing that we need to change too, and that involves integer division. If we're dividing by an integer, we'll truncate that decimal portion. There's one of two things we can do: we can either change our divisor to a `float` or a `double`, and that will solve that problem – 2.5. Or if we would like to keep this as an integer, we can convert this integer to a `float` or `double` by preceding the divisor with `float` or `double` – either one. So if I would like to keep `y` as an integer and we divide `x` by `y`, we will convert 2 into a `float`, so `2.0`, and store the result within `float z`, and the result is 2.5. So if you're performing division with any integers, you need to pay attention to integer division, and you may need to cast your divisor as a `float` or as a `double`.

Now we have modulus. Modulus gives you the remainder of any division. `5` does not divide by `2` evenly: `int z = x % y`, and if we display `z` – so make sure to change your format specifier if you didn't – the remainder of 5 divided by 2 is 1. If this was 4, 4 divides by 2 evenly, and the result is going to be 0. Modulus gives you the remainder of any division. It's actually pretty helpful to find if a number is even or odd; all you do is say `% 2` or some variable containing the value of 2, either way.

And then we can increment or decrement a number by 1. If I need to increment `x` for some reason – you'll see this when we get to the video on loops – I could say `x++`, and then let's display `x`. `x` incremented by 1 would be 6. And then let's decrement `y`: `y--`, and `y` decremented by 1 equals 1.

So yeah, everybody, those are a few arithmetic operators. A lot of these are fairly simple – you know, addition, subtraction, multiplication, and division. Do pay attention to integer division because that can throw off your program. Then there's also modulus, increment, and decrement. If you found this video helpful, please remember to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Augmented Assignment Operators

Hey, welcome back everybody. Here's a super quick video on augmented assignment operators. They're used to replace a statement where an operator takes a variable as one of its arguments and then assigns the result back to the same variable. Now, what the heck does that mean?

Okay, so let's say that we need to increment the value of `x` by 1 without using an increment operator. We could say `x = x + 1`. So writing this out can be somewhat redundant. There is a shortcut by using an augmented assignment operator. Whatever variable you would like to perform an operation on, you will list that variable, use an arithmetic operator, `=`, and then some value. So writing this would increment `x` by 1.

So let's go over a few examples. We have `int x = 10`. So I could write `x = x + 2` to increment `x` by 2, right? Or I could say as a shortcut: `x += 2`, and that will do the same thing, and that's 12. Now let's try minus: `x = x - 3`. Using the augmented assignment operator, that would be `x -= 3`, which is 7. What about `x = x * 4`? Well, that would be `x *= 4`; `x * 4` is 40. And division: `x = x / 5`; the augmented assignment operator of this equation is `x /= 5`, which is 2. And lastly, modulus. So what about `x = x % 2`? That would be `x %= 2`; `x % 2` equals 0.

Well, yeah, everybody, those are augmented assignment operators. They're basically a shortcut. They're used to replace a statement where an operator takes a variable as one of its arguments and then assigns the result back to the same variable. It's a shortcut. If this video helped you out, you can help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## User Input

Hey, uh, welcome back. In this video, I'm going to show you all how we can accept user input in C. Now, if you're using VS Code, we need to switch from using our output tab to terminal. And one way in which we can make that change is by going to File → Preferences → Settings, search for "Code Runner", and then check "Run in Terminal". So then when we run our code, it will now display in terminal, which accepts user input. Output doesn't because well, it's only for output. And you can ignore this – this is a PowerShell command that will compile and run your C program. But if you prefer instead of PowerShell, you can use Command Prompt, but you would need to manually compile and run your code. Since I'm using Windows, that would be `gcc` followed by the name of your C program: `gcc hello world.c`. That will compile your program into an executable named `a.exe`, then just type that to run it. But I'll stick with using PowerShell just to kind of simplify things.

Okay, now how can we accept user input? Let's declare a variable `age` but not yet assign it. Next, we're going to create a prompt to ask the user for their age, and we'll ask "How old are you?". To accept user input, we can use the `scanf` function. It's kind of the inverse of `printf`. `printf` is used to display something as output; `scanf` is used to read input. What we're going to place within our `scanf` function is the format specifier of the variable we will insert a value into. If we need to accept a number – an integer – as input, the corresponding format specifier is `%d`. Then add a comma, the name of the variable, but precede the variable name with an ampersand – that is the address-of operator.

Let's print a message that contains the value stored within our variable `age`: `printf("You are %d years old\n", age);`. So this is our format specifier; it functions as a placeholder, and I would like to display the value contained within my `age` variable. So things are getting a little bit difficult to read; I'm just going to precede this with a newline.

Okay, let's try that again: "How old are you?" Let's say that I'm 21 – not anymore, but let's pretend that I still am. "You are 21 years old". That's basically how to accept user input. You use the `scanf` function, use the format specifier of the variable, list the variable preceded with the address-of operator.

Let's try this again but instead accept a string from a user, like a name. We need to declare an array of characters and set aside space. So let's create a character array named `name`. Now with character arrays, we can't change the size of the array after the program is already running. Let's set a max size of maybe 25 bytes for this array. If we go over this limit, this will cause a buffer overflow.

And let's ask a user for their name. So we'll create a prompt: `printf("What's your name?\n");`. And I again will use `scanf`: list the appropriate format specifier for character arrays, which is `%s`, then our variable `name`, and use the address-of operator. Then at the end, we'll display our name: `printf("Hello %s, how are you?\n", name);`.

And before we run this, I'm just going to add some newline characters just to make everything easier to read.

Okay, let's try it: "What's your name?" I'll type in just my first name, not including any white spaces. "How old are you?" 21. "Hello bro, how are you? You are 21 years old".

So now this time, let's type in a first and last name because this is going to act a little bit bizarre. "What's your name?" – Bro Code – and this is separated with a white space. Hit Enter. "Hello bro" – it did not include my last name. "How are you? You are 0 years old". So using the `scanf` function, we will read up to any white spaces. So if your user input is going to include a white space, we need to use a different function, and that is the `fgets` function.

`fgets()` – and there are three things we will list within the `fgets` function: the name of the variable – and we do not need the address-of operator, that ampersand, for this – then we need to set an input size. I will set this to 25 to match the size of our array, and then `stdin`, which means standard input. So using this function, we can read any white spaces.

"What's your name?" I'll type in a first name and a last name. "How old are you?" 21. "Hello Bro Code". And notice that our output is actually being displayed on the next line. That's because when you use the `fgets` function, it will include the newline character when you hit Enter. If you need to get rid of that newline character at the end so that it's not included with your input, here's what we can do – it's a little advanced, but we'll cover this in future videos. We'll include this import: `#include <string.h>`. So using this import, we can work with strings. All we're going to do is edit our string and get rid of that newline character at the end. What I'm about to show you will look a little bit advanced, but it's going to make more sense when we get to the video on string functions. Type the name of the variable followed by a set of straight brackets, type `strlen` – this gets the length – subtract 1, and we will set it equal to `\0`. That will get rid of the newline character.

So again, this is a little bit advanced for us, but it'll make more sense in future videos when we get to the video on string functions. And let's try this one last time: "What's your name?" Type in a first name and a last name. Hit Enter. "How old are you?" 21. "Hello Bro Code, how are you? You are 21 years old".

If you need to accept a string from a user that includes white spaces like a first name and a last name, you'll want to use `fgets` in place of `scanf` because `scanf` can't read those white spaces – it stops right there. But it will include that newline character when you hit Enter, so you can do some string formatting just to get rid of that newline character. And like I said, this statement here will make more sense when we reach the video on string functions.

But yeah, basically that's how you can accept user input. You can use the `scanf` function. If you need to accept a string of characters that includes white spaces, you'll want to use `fgets` instead. So yeah, that's how to accept user input in C. If you found this video helpful, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Math Functions

Hey, what's going on everybody? So in this video, I'm gonna show you some useful math functions in C. Now, if we include this math header file – `#include <math.h>` – this contains a lot of the useful functions I'm about to show you.

One useful function is the square root function. Let's say that we have a bunch of variables; we declared them but we have not yet assigned them. I will assign `a` the square root of 9. So after including this math header file, I have access to a square root function. So type `sqrt()`, and within the parentheses we can find the square root of a number. Let's find what the square root of 9 is, and then display it with a `printf` statement. So the square root of 9 is 3.

So let's move on. We can raise a base to a given power by using the `pow` function. The first number is the base. Let's raise 2 to the power of 4, and then display it. 2 to the power of 4 is 16.

We can round a number, and I will store this within an integer. Let's round 3.14. Oh, and then make sure you use the appropriate format specifier for `int`s. 3.14 rounded is 3. Now by using the `ceil` – short for ceiling – function, we can always round a number up. 3.14 rounded up is 4. Likewise, there's a `floor` function where we will always round down. 3.99 rounded down is 3.

We can find the absolute value of a number – that's how far a number is away from zero. So it will take any negative numbers and make them positive. The absolute value of -100, and that would be positive 100.

If you're familiar with logarithms, we can find the logarithm of a number: `log(3)` is 1.098612. And if you know some trigonometry, there's various functions for sine, cosine, and tangent. So what's the tangent of 45? That is supposedly this number: 1.619775.

So yeah, everybody, those are a few math functions that you might be interested in. To use these, just include this header file at the top: `math.h`. If you found this video helpful, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Circumference of a Circle Program

Hey everyone, here's a quick program that we can make to calculate the circumference of a circle. I thought this would be good practice for us now that we know how user input works.

Let's declare all of the variables that we'll need. I'm going to create a constant variable named `PI`, and it's going to be of the `double` data type: `PI = 3.14159`. The reason that I'm making this a constant is that I don't want anybody else to be able to change the value of `PI`. And let's declare but not assign a `radius` quite yet – we'll have the user type that in – and `double circumference` – this will be calculated and displayed.

So we will need to prompt the user to enter in a radius: `printf("Enter radius of a circle: ");`. I'll precede this with a newline. And then I will use `scanf` to accept some user input. We need to list the format specifier of `double`s, which is `%lf`, comma, address-of operator, `radius`. Then the formula for circumference is `2 * PI * radius`, and then we will display our circumference using `printf`: `printf("Circumference: %lf\n", circumference);`.

And let's run it: "Enter the radius of a circle" – let's say that our radius is 10 – maybe this is 10, I don't know, meters. All right, our circumference is 62.83 meters.

Now why not take this a step further? Let's also calculate the area of the circle. I wasn't planning on taking it this far, but hey, let's calculate that as well for practice. So let's declare a `double` variable named `area`, and we will calculate what area is. The formula for the area of a circle is `PI * radius * radius`. Then let's display the area. So `area` – we're using the `double` format specifier – and `area`. Then let's add some newline characters to separate everything.

"Enter the radius of a circle:" let's say 10 meters. "The circumference is 62.83 meters, and the area is 314.00 meters".

All right, everybody, that is a small program to calculate the circumference of a circle, and I guess the area as well just because, well, why not? So yeah, if you found this video helpful, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Hypotenuse Program

Alright, welcome back everybody. In this video, we're going to write a small practice program to find the hypotenuse of a right triangle. We'll need the help of our `math.h` header file because we'll need access to some useful math functions – more specifically, the square root function.

Let's declare all of the variables that we'll need. We'll need sides A, B, and C, and these will be of the `double` data type. We'll ask the user to enter in sides A and B: `printf("Enter side A: ");` and then we will use `scanf`. So the format specifier for a `double` is `%lf`, then I would like to insert a value within `a`, so I need to use the address-of operator, then our variable `a`. Okay, let's do the same thing for side B: `printf("Enter side B: ");` and store the user input within variable `b`.

The formula to find the hypotenuse of a right triangle is the square root of A squared plus B squared. So we will set `c = sqrt(a * a + b * b);`. And then we will display `c`: `printf("Side C: %lf\n", c);`.

And well, let's try it. So side A, let's say, is 3; side B is 4; that means side C is 5. So yeah, I thought that would be a good practice program for us to get used to accepting user input. If this video helped you out, help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## If Statements

Hey, let's talk about `if` statements. `if` statements are used to add some choices to a program. Let's take the small program for example: we have a variable `age`, and we'll ask a user to enter in their age. What if I would like to check their age – maybe they're signing up for a credit card or something? So to check some value, we can write an `if` statement: `if (condition) { ... }`. If some condition that we specify is true, we will execute some block of code – some subsection of code.

What sort of condition should we write? Let's check to see if `age` is greater than or equal to 18. So there's different comparison operators: there's greater than or equal to, greater than, less than, less than or equal to, or you could check to see if two values are equal by using double equal signs. This is the comparison operator. If you use just one, this is the assignment operator, and this would be the same as assigning `age` equal to 18. So if you need to compare if two values are equal, use the comparison operator, which is double equal signs.

But what I would like to do is check to see if `age` is greater than or equal to 18. If this condition evaluates to be true, we will have our program do something. So let's print a message – since we're signing up for a credit card – let's say "You are now signed up". And let's run it: "Enter your age" – let's say that I'm 21 – I hit Enter – "You are now signed up".

But what if this condition is false? Let's say that I'm 12 years old and I'm attempting to sign up for a credit card. Well, we skip this `if` statement. If this condition evaluates to be false, we will skip this block of code and continue on with the rest of the program, ignoring it. Or we could do something else by using an `else` statement. If this condition is false, we will skip this subset of code and instead perform this. Let's print a different message instead: "You are too young to sign up". And let's try that again: "Enter your age" – I am 12 – "You are too young to sign up".

You can check more than one condition before reaching your `else` statement by using `else if` blocks. And that is by using `else if` statements. We can check another statement before reaching our `else` statement. So let's check to see if `age` is less than 0. So obviously somebody's messing with this program then, because you can't be under 0 years old, right? You haven't been born yet. So after running this program, if I say that I'm -6, "You haven't been born yet". So we will check our `if` statement first; if this condition is false, we will move down to the next block and then check this `else if` condition. If all above statements evaluate to be false, we will execute this `else` block as a last resort, so to say. And with these `else if` blocks, you can add more than one. Let's check something else just to demonstrate: `else if (age == 0)`, and we will print "You can't sign up, you were just born". "Enter your age" – I am 0 years old – "You can't sign up, you were just born".

If one of these conditions evaluates to be true, we will skip all of these statements that come after. Then with our `else` block, if all above statements evaluate to be false, we definitely execute whatever's within here.

So yeah, those are `if` statements. They add some choice to a program. You can check to see if some condition is true; if not, you can check something else using `else if` statements; you can perform whatever is within an `else` block, and that's optional. So yeah, those are `if` statements in C. If you found this video helpful, please be sure to help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Switch Statements

Alright, welcome back people. Switches. A `switch` is a more efficient alternative to using many `else if` statements. It allows a value to be tested for equality against many cases.

Here's an example of where a `switch` would be useful. I have a small program: we will tell a user to enter in a letter grade, and depending on their grade, we will print a custom message. If `grade == 'A'`, will print "Perfect!"; `else if (grade == 'B')`, will print a different message, and so on and so forth. So it's considered bad practice to use a lot of `else if` statements. A better alternative is to use a `switch`.

Here's how we can create one: type `switch` with parentheses and curly braces. Whatever value you would like to examine for equality, place within the parentheses. I would like to examine my `grade`. And now we need to write some cases: `case` and then some value you would like to test for equality. So I am comparing characters; I will write the character `'A'` and a colon. Then if these values match, we will execute some subset of code, kind of like an `if` statement. Let's print "Perfect!" and then add a `break` afterwards. Then you can add another case: `case 'B':` – "You did good"; `case 'C':` – "You did okay"; `case 'D':` – "At least it's not an F"; `case 'F':` – "You failed".

Now you can add a `default` case. This functions like an `else` statement. If no other cases match, we will execute whatever's within our `default` case. So that means there are no matching letter grades. So let's print "Please enter only valid grades".

And let's test it: "Enter a letter grade: A" – this will print "Perfect!" – whatever's within our matching case. Let's try it again: B – "You did good"; C – "You did okay"; D – "At least it's not an F"; F – "You failed". And if there are no matching cases, we will execute our `default` case. How about W for win? "Please enter only valid grades".

The reason that we add `break`s after each case is so we can break out of our `switch` and exit. Let me show you what this looks like if we do not have any breaks. Now let's say that we have a C letter grade: "You did okay. At least it's not an F. You failed. Please enter only valid grades." So the reason that we have `break`s is to exit out of our `switch`. If we have a matching case and there are no `break`s, we will continue executing each case that comes after. So it is important to have those `break`s if you want to exit out of your `switch`.

Well, yeah, that's a `switch`, everybody. It's a more efficient alternative to using many `else if` statements. Using a few `else if` statements is okay, but it's considered poor practice to use a lot of them. So yeah, those are switches. If this video helped you out, you can help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Temperature Conversion Program

Hey, uh, everybody, it's Bro, hope you're doing well, and in this video we're going to create a small program where the user will type in a temperature, and we can convert that temperature from Fahrenheit to Celsius or Celsius to Fahrenheit. So sit back, relax, and enjoy the show.

Now before we begin this video, make sure that you include these two imports at the top. We'll be working with string functions, and many of them can be found within this import: `#include <ctype.h>`.

So let's declare the variables that we'll need: `char unit` – unit will be either 'C' for Celsius or 'F' for Fahrenheit – and `float temp` – short for temperature. Let's prompt the user to enter in some user input: `printf("Is the temperature in F or C? ");` and then we will accept some user input. So we will be accepting a character, so use the appropriate format specifier for characters, and we will use the address-of operator, which is an ampersand, `&unit`.

And then let's use an `if` statement to check to see if `unit` is equal to the character 'C'; `else if (unit == 'F')`, we will use the formula to convert Fahrenheit to Celsius. If it's 'C' – Celsius to Fahrenheit. And we should probably add an `else` statement as well. Okay, let's actually test these right now. Okay, this will only be temporary. I'm going to print a message: "The temp is currently in Celsius" and with Fahrenheit: "The temperature is currently in Fahrenheit". So if the user did not type in 'C' or 'F', well then, what the heck did they type in? So within our `else` statement, let's yell at the user. Let's say that whatever they entered in is not valid input. So format specifier: `%c is not a valid unit of measurement`, and then we will display whatever the user typed into our `unit` variable.

So let's test this: "Is the temperature in F or C?" F – "The temp is currently in F". Let's try it again: "Is the temperature in F or C?" C – "The temp is currently in C". Okay, this time we will not type in F or C; how about the word "pizza"? This only accepts the first character: 'p' is not a valid unit of measurement.

Here's one situation that we may run into: C programs are case-sensitive. If I type in lowercase 'f' or lowercase 'c', well technically, neither of these conditions would be true. For example, if I type lowercase 't' – "c is not a valid unit of measurement". To avoid that problem, I can take my user input and use the `toupper` function to make it uppercase. Or you could set these conditions to check for lowercase characters instead and use the `tolower` function.

So let's take our `unit` variable, and I'm going to reassign it after using the `toupper` function, and then pass in our `unit` to make it uppercase. And now if I type in lowercase 'c' or lowercase 'f', this user input will be made uppercase. "The temp is currently in C". So this is optional, but I thought it'd be a good thing to add to this program.

Now what we'll work on next: depending on the unit, there's going to be a different formula – a different calculation. Now we will need the user to enter in the current temperature. So let's begin with our `if` statement: if `unit == 'C'` – Celsius – "Enter the temp in Celsius: ". This time we are accepting a floating-point number. We will use `scanf`: the format specifier for floating-point numbers is `%f`, address-of operator, `temp`. And then we need to calculate the new temperature after it's converted from Celsius to Fahrenheit, and we will reassign it into the same variable `temp`: `temp = (temp * 9 / 5) + 32;`. And then let's print the temperature: `printf("The temp in Fahrenheit is %.1f\n", temp);` – I'm going to use a format specifier `%f`, but I would only like to display one digit after the decimal, so I will add `.1`.

Okay, let's try this: "Enter the temperature in F or C" – currently we only have the Celsius portion set up. So C – "Enter the temp in Celsius" – how about 0 degrees Celsius? "The temp in Fahrenheit is 32.0". Okay, so we know that it's working.

Let's fill out our `else if` statement: `else if (unit == 'F')`. And let's copy some of this: "Enter the temp in Fahrenheit: ". We will reassign our temperature variable: `temp = (temp - 32) * 5 / 9;`. Then let's display the temperature in Celsius: `printf("The temp in Celsius is %.1f\n", temp);`.

"Is the temperature in F or C?" This time it is in Fahrenheit. "Enter the temp in Fahrenheit" – so 32 degrees in Fahrenheit should translate to 0 degrees Celsius, which it is.

So yeah, everybody, I thought that would be a useful practice program for us to get used to accepting user input. I'll post all of this code from this program in the comments section down below if you would like a copy. So if you found this video helpful, you can help me out by smashing that like button, leave random comments down below, and subscribe if you'd like to become a fellow bro.

## Simple Calculator Program

Hey, yeah, what's going on everybody? I thought in this video we could create a simple calculator program in C for practice.

Let's begin by declaring all of the different variables that we'll need: we'll need a character to store an operator – so are we going to add, subtract, multiply, or divide? We'll need `double num1`, `double num2`, and `double result`. Let's ask the user what type of operation they would like to use: "Enter an operator: " – so we can use addition, subtraction, multiplication, or division. And we will use `scanf` to accept some user input. If we're accepting a character, the format specifier is `%c`, and we will use the address-of operator, the name of our variable we would like to store some user input into.

Then let's accept `num1`: "Enter number 1: "; then `scanf` – the format specifier for a `double` is `%lf` – `&num1`. Okay, do the same thing with number 2: replace 1 with 2.

Then to examine our operator, let's use a `switch`. `switch` and we will examine our `operator` for any matching cases. Let's add a `default` case because I might forget to add this later. So if a user does not enter in anything that has a matching case – one of these four symbols – let's print a message: let's say that our operator is not valid.

Our first case will be addition: `case '+':` – `result = num1 + num2;`. And let's display our result: `printf("%.2lf\n", result);` – and the format specifier for a `double` is `%lf`. And then at the end of your case, you should `break` to break out of the `switch`.

Then we can copy this, paste it, and then change any `+` to `-`. Then do the same thing with multiplication, and lastly division. And that is it.

So let's try this: "Enter an operator" – I would like to add. "Enter number 1: 4.20" + 3.14 – that is 7.34. And you can limit the amount of digits after the decimal that is displayed if you would like to adjust that with the format specifier with result: type `.2` than the amount of digits you would like to display. So I'm just going to go ahead and change that real quick. Okay, so by adding `.2` to our format specifier, this will only display it two digits after the decimal, but you can keep it the original way if you'd like.

Okay, let's subtract: so `-` – 4.20 minus 3.14 is 1.06. Okay, multiplication: 3.14 times 4.20 is 13.19. And lastly division: 3.14 divided by 4.20 is 0.75.

And we do have a `default` case if there are no matching cases. Let's type in a character besides one of these four symbols – how about a dollar sign? Unfortunately, we still need to enter in numbers, and then this states our operator is not valid.

So yeah, everybody, that is a very simple calculator program in C. If you would like a copy of all this code, I'll post a copy in the comment section down below. So this calculator can add, subtract, multiply, and divide. There are four cases, but you can expand upon this if you'd like. So yeah, everybody, that was a very simple calculator program in C.

## Logical Operators (AND)

Hey, yeah, what's going on people? Logical operators – there are three logical operators we will discuss in this series: AND, OR, and NOT. But in this video, we're going to focus on AND first. The AND logical operator, which is represented by two ampersands (`&&`), checks to see if two or more conditions are true.

Here's an example: we're going to create a program that will check to see if a given temperature falls within a range. So let's say we have a floating-point number named `temp` – short for temperature – and this will equal some number in Celsius. Let's say 25 to begin with. So using an `if` statement, let's check to see if `temp` is greater than or equal to 0. If that is true, then we will print something: "The weather is good." Else: "The weather is bad."

Okay, so `temp` is 25, therefore the weather is good. Okay, what if our temperature is something extreme like 1000 degrees Celsius? So technically, this condition would still be true – the weather is actually not good; it's fairly catastrophic. So let's check to see if another condition is also true by using the AND logical operator. We're checking to see if `temp >= 0 && temp <= 30`. So if `temp` is at 1000, then the weather is bad – this condition is true, but this one is false. Using the AND logical operator, both conditions must be true in order to execute this statement. Now if our temperature was 25 degrees, well then both conditions are true, and we will execute this statement: "The weather is good."

Now you can add more than one condition. Let's throw in another variable: let's say that we have a boolean variable named `sunny`. Let's say that it's cloudy outside. Now if we're working with booleans, include this header file at the top: `#include <stdbool.h>`. Then let's add another condition: `&& sunny == true`. If you're checking the value of a boolean variable, you don't necessarily have to type out `== true`; you can say `sunny == 1`, or you can just say `sunny` because this would contain `true` or `false`.

So this time we are checking to see if `temp >= 0 && temp <= 30 && sunny`. The `temp` is 25, but `sunny` equals `false`. Therefore, we do not execute this statement. These first two conditions are true, but this one is false, and using the AND logical operator, all conditions must be true.

Now if I set this to be `true`, well then all three of these conditions are true, and we will execute this statement: "The weather is good."

So yeah, that is the AND logical operator. It is represented by two ampersands. It checks to see if two or more conditions are true, and one example we used is to check to see if our temperature falls within a certain range. So yeah, that is the AND logical operator. In the next video, we will discuss the OR logical operator.

So if this video helped you out, you can help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Logical Operators (OR)

Hey again, it's me. So we're gonna talk about the OR logical operator. The OR logical operator, which is represented by two vertical bars (`||`), checks if at least one condition is true.

Let's take the small program for example – it's kind of similar to the last video. So we have a variable named `temp` for temperature. We will first check if `temp <= 0`. If that's true, we will print "The weather is bad." Else if `temp >= 30`, "The weather is bad." Else: "The weather is good."

So you know, this program does work – the weather is good. But another way of writing this is that we can use the OR logical operator, and we can check to see if at least one of two or more conditions is true. So let's take this condition, get rid of this `else if` statement. So we will check to see if `temp <= 0 || temp >= 30`.

So if our temperature is -1000 degrees Celsius, then the weather is bad – this is true, but this is false, and using the OR logical operator, only one of these conditions needs to be true. If both are true, that's fine as well. Or our temperature could be positive 1000 degrees Celsius – the weather is also bad – this is false and this is true, and only one of these conditions needs to be true. But if our temperature is 25, well neither of these conditions are true. At least one condition needs to be true in order to execute the statement.

So yeah, that is the OR logical operator. It checks to see if at least one condition is true, and you can check more than one condition by adding another set of vertical bars for the OR operator.

So if you found this video helpful, please be sure to help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Logical Operators (NOT)

Hey yeah, let's discuss the NOT logical operator, which is represented by an exclamation point (`!`). Its purpose is to reverse the state of a condition.

Let's write a small program. Let's say that we have a boolean variable named `sunny`, and this will be either `true` or `false`. Let's say it's `true` to begin with. So to work with boolean variables, include this header file at the top: `#include <stdbool.h>`. And we will write an `if-else` statement to check to see if it's sunny outside and print a custom message.

So if `sunny == true`, then we will print "It's sunny outside!"; else: "It must be cloudy outside." So this does work: "It's sunny outside."

Another way of writing this is that we could say `sunny == 1` because `true` represents 1, `false` represents 0 – this would also work. Or you could just say `sunny` – this would work as well.

So by using the NOT logical operator, this will reverse the state of condition. By using the NOT logical operator, we're checking to see if something is not true. So if I try this again, this program states "It's cloudy outside." So I think it would be better if we were to switch these print statements around. Now what we're checking is if it's not sunny: `if (!sunny) { printf("It's cloudy outside.\n"); } else { printf("It's sunny outside.\n"); }`. It is sunny outside. And if I change this to be `false`, well then it's cloudy outside.

So yeah, that's the NOT logical operator. You can just precede a condition or a boolean variable with the NOT logical operator, and that gives you a few more options in the way in which you can write a program.

So yeah, that is the NOT logical operator. If you found this video helpful, you can help me out by smashing that like button, leave random comments down below, and subscribe if you'd like to become a fellow bro.

## Functions

Hey, yeah, what's going on? Let's talk about functions. A function is a small section of code that is executed whenever we call it – also known as invoking a function. When we compile and run a C program, we begin with invoking the `main` function.

So here's our task: we need to sing three verses of "Happy Birthday" for some reason. If we are only using the `main` function, we could write it like this: this will be the first verse of "Happy Birthday", and if I need to sing three verses, I could just copy and paste this one section and then paste it two additional times. Then I'm just going to add a newline character at the end. Technically, this would work, but it's considered poor practice to repeat code more than once if you don't have to. Wouldn't it be better if we write this code once and then simply reuse it? Well, we can by using a function.

So let's delete two of these verses, and we will create a new function. So outside of the `main` function, let's declare a new function. So for now, we're going to type `void` and then a unique name for this function. Let's say that it's the `birthday` function, followed by a set of parentheses and then a set of curly braces. So I'm going to take any code I would like to repeat and place it within this new `birthday` function.

And if I need to invoke this function, all I have to do is type the name of the function followed by a set of parentheses. I like to think of the parentheses as a pair of telephones talking to each other – that's one trick I used to remember that's how to call a function. So follow the function name with the set of parentheses. And when I invoke this function once, we will execute any code within this function once. If I need to repeat this code three times, I will just have to call this function three times.

We are calling our `birthday` function three times, and there we go – we have invoked this `birthday` function three times, and we have accomplished our goal of singing three verses of "Happy Birthday".

So basically, that's all what a function is: it's some subsection of code that is executed whenever you invoke it, also known as calling a function. A benefit to using functions is that if you think you're going to use some code more than once, you can stick it within a function, and then to repeat that code, you just call the function as many times as you need.

So yeah, those are functions. If you would like a copy of this code, I will post this to the comments section down below. And in the next video, we will discuss arguments and parameters. So yeah, that's the basics of functions in C.

## Arguments and Parameters

Hey, yeah, what's going on people? So let's talk about arguments and parameters. I have a function named `birthday`, which we discussed in the previous video. This will print two lines of text: "Happy birthday dear X, you are Y years old." What I would like to do is replace X with a user's name and Y with a user's age.

So here's how we can write a program like that. So let's begin by within the `main` function declaring two variables: a character array named `name` and assign this your first name, and an `age` – and this will be of the `int` data type. And let's say that this will be `age` and make up some age. I like to think that I'm still 21 years old.

Okay, so if I try and display a `name` and `age`, you think this would work, right? So I'm going to use a format specifier: `%s` to display a string, and then I will display our `name` variable. And with Y, let's display our `age`: so let's use `%d` for our format specifier to display an integer, and we will display `age`.

Now here's the problem: you can see that we have some red underlines – `name` is undeclared as well as `age`. Here's the deal: functions can't see inside of other functions. Our `birthday` function is unaware of our `name` and `age` variables. One way in which we can make our `birthday` function aware of these is to pass them as arguments when we invoke the `birthday` function.

So based on the last topic on functions, I mentioned that when we call a function, we type the function's name followed by a set of parentheses. I like to imagine the set of parentheses as a pair of telephones, and these two functions are talking to each other. Our `main` function needs to make our `birthday` function aware of our `name` and `age` variables. So what we can do is pass these variables as arguments. So between the parentheses, we can add our variables separated with a comma. So let's pass `name` and `age`. So anything that you're passing to a function are known as arguments.

But we need a matching set of parameters within the function declaration. So between this set of parentheses, we will list our `name` and `age` variables, but precede each with the data type that we're working with. So we have `name` and `age`. `age` is an integer, so precede the variable name with `int`. And `name` is a character array, so we're going to precede `name` with `char` and then add a set of straight brackets after. So these are parameters. Parameters are what this function needs in order to be executed.

So this does work: "Happy birthday dear Bro, you are 21 years old." So with parameter setup, you can only call this function if you pass a character array as well as an integer. If I were to remove these arguments, we can no longer call this `birthday` function: "error: too few arguments to function birthday".

So when you call a function, you can pass some arguments, but you need a matching set of parameters. And the names of these parameters don't necessarily have to be the same. What's important is the order of the arguments and the data type. So let's say `name` is `x` and `age` is `y` – so let's replace that here as well, and that would work too.

So yeah, those are arguments and parameters. Arguments are what you're sending a function; parameters are what a function expects when it's invoked. And the benefits of arguments and parameters is that these functions can talk to each other because functions can't see inside of one another. So if you have some variables within a function, you can pass them to another function as arguments.

So yeah, those are arguments and parameters. If you would like a copy of this code, I will post this in the comments section down below. And well, yeah, those are arguments and parameters in C.

## The Return Statement

Hey, what's going on people? So the `return` statement. The `return` statement returns a value back to a calling function.

Here's an example: I have a function named `square`. `square` is going to accept one argument – a `double` – it's going to square that `double` and return the result back to the calling function. So here's an example: let's say we have `double x`, and I'm going to call the `square` function and then pass in some value – let's say 3.14. So when we call a function, we can also return a value back to the spot in which we call a function.

So within our `square` function, let's set `double result = x * x;` – effectively squaring it. So to return a value back to the calling function, we will use this `return` keyword followed by some value or variable. I would like to return `result`. However, we need to list the data type of what we're returning within the function declaration. Right now, it's `void`. So if we're returning a `double`, we will list `double` here. If this was an integer, we would return `int`; if it was a character, we would return `char` – you kind of get the idea.

So `result` is a `double`, so we need to change this from `void` to `double`, and we will return this `result` back to the calling function. So we're effectively stating that `double x = 3.14 * 3.14;`, and then let's print the result: `printf("The result is %lf\n", x);`. And 3.14 squared is 9.8596.

Now you could shorten this too. We could just say `return x * x;` instead of declaring a local variable – `return x * x;` – and that would work the same.

So yeah, that's basically the `return` statement. You can place it within a function and return a value or variable back to the calling function and the spot in which you invoked that function. But if you're going to return a value or variable, within the function declaration you need to change `void` to the data type of what you're returning.

So yeah, that is the `return` statement. And you may have noticed within our `main` function, we're returning 0. 0 is the exit status if this program runs successfully. So instead of `void` with our `main` function declaration, we have `int` because 0 is technically an integer.

So yeah, that's the `return` statement. If you would like a copy of this code, I will post this to the comments section down below. Well, yeah, that's the `return` statement in C.

## Ternary Operator

Hey, sup people? The ternary operator – also known as the conditional operator – it's a shortcut to using an `if-else` statement when assigning or returning a value.

Here's the formula: we write a condition followed by a question mark. If this condition is true, we return some value if true; or if that condition is false, we return some other value.

Here's an example: first, we'll use an `if-else` statement, and then later we'll switch to the ternary operator. So let's create a function that will find the maximum of two integers. And I'm going to assign that to `int max`, and we will invoke a function `find_max`, but we'll still need to declare it. So let's pass in two integers – maybe 3 and 4 – and then I'm going to display whatever `max` is.

Okay, so let's declare this function. So we're returning an integer; the name is `find_max`; and let's set up some parameters: `int x` and `int y`. So if we're using an `if-else` statement, if we need to return `x` if it's larger, we can check to see if `x` is larger than `y`. If so, then `return x;` else `return y;`. So this does work. The max between 3 and 4 is 4. So if I switch 3 to 5, well then the max is 5.

A shortcut to writing an `if-else` statement like this – if we're returning or assigning a value – is that we could instead use the ternary operator. So let's `return` and then we have a condition: so this is our condition – is `x > y`? Then we add a question mark, then the value we're returning if true. So if `x` is greater than `y`, let's return `x`; colon, then our value if this condition is false, and here within our `else` statement we're returning `y`. And we no longer need this `if-else` statement. And that's all there is to it. So we cut down on all that code and now just have one line of code. So it's kind of like a shortcut, and this works much the same. So the maximum between 5 and 4 is 5, and if I change 5 back to 3, well then the max is 4.

So yeah, that's the ternary operator. It's a shortcut to using an `if-else` statement when assigning or returning a value. You write some condition, add a question mark like you're asking a question, then list some value to return if this condition is true, and then some other value if this condition is false. So you just follow this formula.

So yeah, that's the ternary operator. If you would like a copy of this code, I'll post this to the comments section down below. And well, yeah, that's the ternary operator in C.

## Function Prototypes

Hey, everybody, so let's discuss function prototypes. A function prototype is a function declaration without a body before we declare the `main` function. It ensures that calls to a function are made with the correct number and type of arguments. It has some benefits, which we'll discuss later. Basically, this is another way in which we can declare and define functions.

In the last few topics when we were declaring functions, we were doing so before the `main` function. So let's say `void hello(char name[], int age)`, and what I would like this function to do is print a message using our `name` and `age`: `printf("Hello %s, you are %d years old.\n", name, age);`. So what we're going to do is now move this function from before the `main` function to after the `main` function.

And let's declare some `name` and `age` variables: `char name[] = "Bro";` and `int age = 21;`. Now I'm going to invoke my `hello` function but pass in an incorrect number of arguments. Now here's one of the benefits of a function prototype: it's going to ensure that we have the correct number of arguments when we invoke a function. So the correct arguments for our `hello` function are an array of characters and an integer. What if I'm missing one of these arguments? Let's say we only pass in a `name` and then invoke this function. So this is going to result in unexpected behavior, and we do have a warning here: "conflicting types for 'hello'", but this program will still compile and execute. So here's the result: "Hello Bro, you are 1,512,352 years old." And if I run this again, this will probably be a different number. So this will result in unexpected behavior. We're not ensuring that calls to a function are made with the correct arguments.

One way in which we can do that is to add a function prototype before the `main` function. And to add a function prototype to a given function, we will declare that function but not give it a body before the `main` function, and then we will later add a body and define what this function is going to do. So before the `main` function, we will type the return type of this function – `void` – the name of the function – `hello` – and then add the data type and the order of arguments. So we have a character array and an integer. Then end it with a semicolon. So this is a function prototype. It ensures that calls to a function are made with the correct arguments.

So now if I attempt to call the `hello` function with only one argument when two are required, instead of a warning, we'll receive an error, and it states that there are too few arguments to function `hello`. So this program will not compile and run successfully, which is what we want because we made a mistake. And if I were to add the correct arguments now, well then this program is going to compile and run fine.

So here's some important notes regarding function prototypes: many C compilers do not check for parameter matching. That's why this program was still able to compile and run without a function prototype even though we were missing arguments, and that can result in unexpected and unwanted behavior such as saying that I was over a million years old. So a function prototype causes the compiler to flag an error if arguments are missing.

You can write the functions before the `main` function – that's okay too – but a few advantages of using a function prototype is that it's easier to navigate a program when the `main` function is at the top of your file. It also helps with debugging, and it's commonly used in header files, which is something we need to discuss in a future topic.

So yeah, that's basically a function prototype. We're going to define any functions after the `main` function now, and before the `main` function we will declare a function prototype – one function prototype for each function we have besides the `main` function. And this ensures that we have the correct number and type of arguments, which will prevent any unexpected behavior. It's basically just another way to declare functions that you may run into in the future.

So yeah, those are function prototypes. If you would like a copy of this code, I will post this to the comment section down below. And well, yeah, those are function prototypes in C.

## String Functions

Hey, everybody. So now that we know how functions work, I thought this would be a good opportunity for us to learn about some useful string functions. So there's a lot of string functions that are already written for us. Just include this header file at the top: `#include <string.h>`.

So create two strings: one named `string1` and the other named `string2`. `string1` will be your first name, `string2` will be your last name. And then at the end of this program, I am just printing `string1` using a `printf` statement.

So let's begin. The first useful string function is `strlwr` – so whatever string you pass in as an argument, this function will convert a string to lowercase. So the first letter in my name is uppercase – it's capitalized. So after passing in `string1` into this function, my name is all now lowercase. Otherwise, there's `strupr` that will convert a string to uppercase, and my name is uppercase.

`strcat` will concatenate – as in append – `string2` to the end of `string1`. So we will append the second argument to the first argument. So if I pass in `string1`, then `string2`, this will append my last name to my first name, and these strings are now combined. Or I could append a given amount of characters from `string2` to `string1`. So the third argument is a number. If I append one character from `string2` to `string1`, then this will take the 'C' from my last name and append it to the end of my first name. So that is the `strncat` function.

There's also `strcpy`, and this one is actually fairly common. So this will copy `string2` to `string1`. If I print `string1`, well it now displays "Code" instead of "Bro". This will remove the contents from `string1` and replace them with `string2`. Or you could copy a given amount of characters from `string2` to `string1`. Let's say that I'm going to copy the first character over. So I'm copying the first character from my last name to my first name, and my first name is now "Crow". Or I could set this to 2, and this will copy the first two letters over: "Coo".

All right, here's a few more. So `strset` will set all characters of a string to a given character. I'm going to set all of the characters from `string1` to a question mark. All of the characters within my name are all question marks. And `strnset` will set the first `n` characters of a string to a given character. So I'm going to set the first character of my first name to an 'X', so my name is now "Xbro". And `strrev` will reverse a string. So if I reverse `string1`, my first name is now "orb".

So this next set of functions will return an integer. So I'm going to declare a variable `int result`. And this function is really common: `strlen` – this returns the string length as an integer. If I pass in `string1`, this string has a length of 3 characters, and then I'm going to print my result, and this is an integer. So the length of my first name is 3 characters. This is a fairly common function.

The `strcmp` function will compare all of the characters within two strings. If they're the same, they will return 0; if they're different, they will return a number beside 0. So here's an `if` statement: if `result == 0`, we will print "These strings are the same"; else: "These strings are not the same". So my first name is not equal to my last name – these characters are different. So this code will print "These strings are not the same". And let me get rid of that `printf` statement. Okay, now if I make the strings the same, then `result` is going to be 0: "These strings are the same".

And you can compare a given amount of characters too. So currently I have these strings set to be the same characters. So this will compare only the first character: "These strings are the same". Even if I change the other characters, the first characters will still be the same, so this function will return 0.

There are two additional versions of `strcmp` and `strncmp`: they are `strcmpi` and `strnicmp`. So these will do the exact same things except they ignore case sensitivity.

So yeah, everybody, those are just a few useful string functions. There's still a lot more located within this header file, but we would need to understand how things like pointers work, which we have not discussed yet. But I thought I would at least cover some of the basics.

So yeah, those are a few useful string functions in C. If you would like a copy of all these notes, I'll post them to the comment section down below. And well, yeah, those are a few useful string functions in C.

## For Loops

Hey, yeah, welcome back. So we have to talk about `for` loops. A `for` loop repeats a section of code a limited amount of times.

Here's an example: let's say that we would like to count the numbers 1 through 10. So we can actually write a `for` loop to do that for us, and here's how to create one: type `for`, a set of parentheses, then a set of curly braces. Anything within this set of curly braces, we can repeat a limited amount of times. But before we do so, there's a few statements we have to add to our `for` loop. There are three.

The first is that we need some sort of counter or index, and we can actually declare that within the `for` loop. So we will declare an index: `int index` and set it equal to some number. Let's say 1, so we will start at 1 and count to 10, and then finish the statement with a semicolon. Now a common convention is that a lot of people will shorten `index` to `i` because it's easier to work with. So this is the first statement.

There's two more. The second statement is a condition: how long should we continue repeating this code? So let's continue this `for` loop as long as `i` – our index – is less than or equal to 10, and then add a semicolon at the end. So that is the second statement.

And the third statement is that we can increment or decrement our counter. So let's take `i` and increment it by 1 after each iteration by using `i++`.

So let's just test this: `printf("test\n");` – so this should print the word "test" ten times. Okay, that's much better. Okay, now let's replace "test" with a format specifier. We're displaying an integer, and let's display `i` – our index. And this should count from 1 to 10. Yep, just like that: 1 through 10.

So with this third statement, we can increment or decrement by 1 or a greater number. So this time, let's count by 2. So we can set this to `i += 2`, and we will now count up by 2 starting from 1: 1, 3, 5, 7, 9. Or how about 3: 1, 4, 7, 10. You can also decrement. This time, let's count from 10 to 1. So let's set `i` to equal 10, and we will continue this as long as `i` is greater than or equal to 1, and we will decrement: `i--`. So this will count from 10 to 1 and then stop. Or we could count down by 2: `i -= 2`; then we have 10, 8, 6, 4, 2. Or even 3 or a greater number.

So yeah, that's a `for` loop. It repeats a section of code a limited amount of times. There's up to three statements that we can add: we can declare an index – a counter, so to say – some condition that we check after each iteration, and then some way to increment or decrement our index. And then place any code you would like to repeat within a set of curly braces.

So yeah, that's a `for` loop. If you would like a copy of this code, I will post this to the comment section down below. And well, yeah, those are `for` loops in C.

## While Loops

All right, we're back at it again. So let's talk about `while` loops. A `while` loop will repeat a section of code possibly unlimited times. We will continue some section of code while some condition remains true, and it's possible that a `while` loop might not execute at all depending on what our condition is.

So here's an example: let's create a program that will ask a user for their name. If they attempt to skip that prompt, then we will keep on asking them for their name indefinitely. So here's how we can write a program like that using a `while` loop.

We'll need to begin with a character array. Let's say `name` and this will be 25 bytes. And we will create a prompt using `printf`: "What's your name?" We can use `scanf` for user input, but with names that may contain spaces, I'm going to use `fgets` instead. Refer to the video on user input to learn more about `fgets`. So I would like to assign my variable `name`, set the size of the user input to 25 to match what we have, then type `stdin` for standard input.

Then we just need to get rid of the newline character at the end of our user input. So we can write something like this: `name[strcspn(name, "\n")] = '\0';` – this will remove the newline. And then at the end, we will display the user's name: `printf("Hello %s\n", name);`.

Okay, this is what this looks like currently: "What's your name?" I'll type my name, hit Enter, and it says "Hello Bro". Now what if I don't type in anything, like I just hit Enter? "What's your name?" I'm going to hit Enter. "Hello" – and then there is no name here.

How can I force a user to type in something? Well, I could use a `while` loop, and that will prompt a user to enter their name indefinitely. So here's how to create a `while` loop: `while (condition) { ... }`. And we need a condition. What are we going to check? We will continue this `while` loop while some condition remains true. Our condition to check to see if we have an empty string: we could use the `strlen` function, pass in `name`, and check to see if this is equal to 0. If it is 0, that means that somebody just hit Enter without typing in anything.

So let's print a message to yell at them: "You did not enter your name". And then let's copy this section of code and paste it to re-prompt the user to type in their name. And that's all there is to it. So while this condition remains true, we will execute this code forever.

So let's try it again. Okay, "What's your name?" I'm going to hit Enter. "You did not enter your name. What's your name?" "No, no, no, no." Okay, I give up. "Hello whatever your name is."

So yeah, that's basically a `while` loop. It repeats a section of code possibly unlimited times. There's a lot of overlap where you could use either a `for` loop or a `while` loop, and we execute some body of code while some condition remains true. However, a `while` loop might not execute at all if this condition is false to begin with. So if the user actually does type in something, well this condition is false, and we do not execute this body of code.

So yeah, that's a `while` loop. It repeats a section of code possibly unlimited times. If you would like a copy of this code, I will post this to the comment section down below. And well, yeah, those are `while` loops in C.

## Do While Loops

Hey, everybody. So let's talk about `do-while` loops. A `do-while` loop is a variation of a `while` loop. So a `while` loop first checks a condition, then it executes a block of code if that condition is true. So we may not even execute that block of code at all if that condition is false from the get-go. A `do-while` loop always executes a block of code once, and then we check the condition at the end. If that condition is true, we will continue another loop.

So here's what I'm thinking for a demonstration: we'll create a small program where we will have a user type in as many numbers as they want as long as it's above 0, and then we will find a sum. So if we're writing a program like that, we can first declare two variables: `int number` – I'll go ahead and assign these some values right away – so we'll set `number = 0`; and `int sum = 0` as well, to keep track of the sum.

We'll first begin by creating a `while` loop. So we will use a `while` loop, and our condition is if `number > 0`, then we will continue to ask the user to type in some numbers. If that number is 0 or less, then we stop.

So let's ask a user for a number: "Enter a number above 0: "; and then using `scanf`, we will accept some user input and store this within `number`. And let's check to see if `number > 0`. If it is, we will take `sum`, set this equal to `sum + number` – but you can just shorten the statement to `+= number` – that's fine too. And then at the end, we will print whatever the sum is: `printf("Sum: %d\n", sum);`.

So with our number, I set this to 0, and since our `while` loop is checking the condition first, we're not actually going to execute this body of code. So our program skipped this `while` loop and went straight to the `printf` statement. So a `while` loop checks a condition first. A `do-while` loop will check a condition last.

So to change this to a `do-while` loop, we will take our condition and move it to the end, just after the last curly brace, and add a semicolon. And then before the first curly brace, we will add the word `do`. So we will do this once and then check the condition to see if we would like to continue.

So now if I run this, we get that prompt: "Enter a number above 0: ", and I can type in as many numbers as I want – 1, 2, 3, 4, 5. So we check the condition at the end. So our condition is that if our number is greater than 0, we will continue this loop. So if I type in -1, we will exit, and our sum is 15.

So that's the major difference between a `while` loop and a `do-while` loop. A `while` loop checks a condition first, then executes a block of code if that condition is true. A `do-while` loop always executes a block of code once, then checks a condition. If that condition is true, then we continue again.

So yeah, that's a `do-while` loop. It's a variation of a `while` loop. And if you would like a copy of this code, I'll post this to the comments section down below. And well, that's the `do-while` loop in C.

## Nested Loops

Hey, welcome back. So nested loops – a nested loop is a loop inside of another loop. When you'll encounter them, it's really situational, so I don't really have one good example. But what I'm thinking we'll do is use a nested loop for an exercise. What I'm thinking is that we'll let a user type in a number of rows and columns and a symbol, and print a rectangle of that given symbol, but the user is going to specify a number of rows and columns.

So let's begin by declaring all of the different variables that we'll need: `int rows`, `int columns`, and `char symbol`. We'll let the user type in a number of rows and columns: "Enter number of rows: " then use `scanf` to accept some user input. We are accepting an integer, so use `%d` for the format specifier, address-of operator, `rows`. Then do the same thing with columns: "Enter number of columns: ".

Let's create our nested loops. You can use either `for` loops or `while` loops – it's just the concept of one loop inside of another. So let's use `for` loops for our outer loop and inner loop. The outer loop is in charge of keeping track of the rows; the inner loop will be in charge of keeping track of the columns.

So I need this outer `for` loop to iterate once for every row that we have. So we could write something like this: `for (int i = 1; i <= rows; i++)`. So now let's create a nested `for` loop – we will declare a loop inside of another loop – and this inner `for` loop is in charge of the columns. We should probably not reuse our index of `i`, so let's create a new index. And a common naming convention for an inner `for` loop is to use `j` because `j` comes after `i` in the alphabet. So I will set `int j = 1`; we will continue this as long as `j <= columns`; then increment `j` by 1.

For the time being, until we let a user type in a symbol, let's just print our index. So let's use `printf`: we're displaying an integer, and let's display `j`. And let's take a look at this. Okay, "Enter number of rows" – how about 3 rows and 5 columns? So here's our output: we have the numbers 1 through 5, three times.

So to make this more of a rectangle – a grid – I'm going to add a newline character whenever we finish a row. So `printf("\n")`. Let's try that again: "Enter number of rows: 3", "number of columns: 5". So we have 3 rows and 5 columns.

Basically speaking, to complete one iteration of our outer loop, we have to escape our inner loop first. Once this condition is no longer true, then we will escape the inner loop and complete one iteration of the outer `for` loop. But then once we begin the next iteration of our `for` loop, we're stuck back within our inner `for` loop again. So that's kind of the concept.

Now this time, let's let a user type in a symbol and we will create a sort of rectangle. "Enter a symbol to use: "; then `scanf` – we are accepting a character, so use the `%c` format specifier, address-of operator, our `symbol` variable. Now we're going to replace `j` with our `symbol`, and the format specifier for a character is `%c`.

Then let's try this again. So how about 3 rows and 6 columns? Okay, here's the issue: so we have all of this empty space now. When we entered our number of columns, after hitting Enter, we have the newline character within our input buffer, so our next `scanf` function actually picked that up. So what we need to do is clear our buffer. One simple way of doing that – there's a couple different ways – is that we can just use `scanf` again, and we will read a character, and that's one way to do it. Basically, with this line, we're just getting rid of the newline character after the last time we use `scanf` because that's still within our buffer.

Okay, let's try this one last time: what about 4 rows and 5 columns? "Enter a symbol to use" – how about the dollar sign? There we go. Here's our rectangle: it has 5 columns and 4 rows.

So yeah, that's basically a nested loop – it's a loop inside of another loop. And when you'll encounter them, it's really situational. I thought this would be good practice to understand how they work. To complete one iteration of the outer loop, you have to first escape the inner loop, and that may involve completing all iterations of the inner loop.

So yeah, those are nested loops. If you would like a copy of this code, I will post this to the comment section down below. And well, yeah, those are nested loops in C.

## Continue and Break Statements

Hey, people. I have a super quick video for you today on the differences between the `continue` and `break` statements.

So when using either statements within the context of a loop, a `continue` statement will skip the rest of a section of code and force the next iteration of a loop. A `break` statement will exit out of a loop entirely. Another place where you see `break` statements is when used within a `switch` after each `case`.

So here's an example: let's say that we would like to count the numbers 1 through 20, but I would like to skip the number 13 because 13 is considered an unlucky number. So if I were to write a program like that, it would look something like this.

So let's use a `for` loop, and I will set an index of `i` equal to 1, continue this as long as `i` is less than or equal to 20, and then increment `i` by 1. Then let's print our index: `printf("%d\n", i);`.

Okay, so this is what this looks like: we have the numbers 1 through 20. So if I would like to skip the number 13, I can use a `continue` statement, but we need to check to see if `i` is equal to 13. We can use an `if` statement. So if `i == 13`, then we will `continue`. And let's take a look. So we have the numbers 1 through 20, but we are missing 13. So a `continue` statement will skip the rest of a section of code and force the next iteration of a loop.

Now if this was a `break` statement, this will break out of our loop entirely. So once we reach 13, then we will exit out of this loop entirely. So here we only have the numbers 1 through 12, and then we break – we exit out of the loop.

So that's a quick demonstration of the differences between `continue` and `break`. The `continue` statement will skip the rest of a section of code and force the next iteration of a loop. A `break` statement exits out of a loop entirely.

So yeah, that's a super quick video on the differences between the `continue` and `break` statements. If you would like a copy of this code, I'll post this to the comments section down below. And well, yeah, those are the major differences between the `continue` and `break` statements in C.

## Arrays

Hey, everybody. Let's talk about arrays. An array is a data structure that can store many values of the same data type.

Here's an example: let's say I have a variable named `price`, and I have the price of maybe one item in a fictional store of ours. So by using an array, we can actually store more than one value, but it has to be of the same data type. So I can turn this variable `price` into an array, and I can do that by following the name of the variable and add a set of straight brackets, and then any values I would like to add to this array, I will surround with a set of curly braces. And there we go – we have turned our variable `price` into an array. But I'm going to change the name to `prices` because I think it would be more descriptive because we can store more than one value now. So we can add multiple values, each separated with a comma. So let's say we have another price that is 10, 15, 25, and maybe 20.

Now you may have noticed some parallels. When we create a string, it's really an array of characters. So if I need a name, we would say the data type is `char` and we will create a `name` array followed by a set of square brackets, and I will set this equal to some amount of characters. A string is really just an array of individual characters, and with my name here, I have three individual elements – three individual values.

Now if I need to access one of these values, I need to use an index number. So let's print one of these numbers. So `printf("%.2f\n", prices[0]);` – I'm going to use the format specifier for a `double`, and I'm going to list my array name `prices`, then follow this with a set of straight brackets, then I need an index number. So each spot within an array is known as an element. So we have five elements within our array, and to access one of these elements, I need to list an index number. The first element has an index number of 0 because computers always start with 0. So if I display `prices[0]`, this contains the number 5. I'm actually going to format this: let's display it two digits after the decimal, and I'll precede this number with a dollar sign. Much better.

All right, so then if I display `prices[1]`, that is technically our second number of 10 dollars. So `prices[2]` is 15, `prices[3]` is 25, and `prices[4]` – which is our last element – is 20.

So arrays – they have a fixed size. We can't change the size after we compile and run our program. Another thing that you can do too: if you do not know what values you would like to initialize your array with, you can always just set a size. Let's say I would like a size of 5 elements, but then I'll assign some values later. So later on in our program, we can say `prices[0] = 5;` and I'll do the same thing for the other elements. So `prices[1] = 10;`, `prices[2] = 15;`, `prices[3] = 25;`, and `prices[4] = 20;`. That's another way in which you can initialize an array – you can always set a size and then add elements later.

Another option is that you could combine the two. We could set a size right away. So maybe `prices` will have a size of 10, and we can right off the bat assign some values right away. So we have 5 elements that are currently filled, but then the other 5 are empty. So there's a few different ways in which you can initialize an array.

So yeah, that's basically an array. It's a data structure that can store many values of the same data type. Initializing an array is much like creating a variable, except you will add a set of straight brackets after, and then you can either add some values right away or later on in your program. But you need to list an index number of where you're placing a value within the array. And then to access a value within your array, you type the array name followed by an index number – kind of like a parking spot number.

So yeah, those are arrays. In the next video, I'm going to show you how we can iterate over the elements in an array using a `for` loop. If you would like a copy of this code, I will post this to the comments section down below. And well, yeah, that's an introduction to arrays in C.

## Looping Through Arrays

Hey, welcome back, everybody. In this video, I'm going to show you how we can loop through and print the elements of an array.

So I have an array of `double`s named `prices`, and I just made up some fictional prices. To display one of these elements, I can use a `printf` statement. I will use the appropriate format specifier for the elements displayed within this array. Since this array contains `double`s, I will use the format specifier for a `double`. Then to access one of these elements, I will type the name of my array followed by a set of straight brackets, then an index number. So the first element in an array is 0 because computers always start with 0.

Then if I need to display the other elements, well, I would have to manually type `prices[0]`, then `[1]`, `[2]`, `[3]`, `[4]`, and so on and so forth. So this does work if you have a couple of elements, but what if you have hundreds? This method is not going to be practical.

A better solution is that we could make a `for` loop, and this `for` loop will iterate once and display each element of this array. So let's create a `for` loop: `for (int i = 0; i < 5; i++)`. For the time being, let's set `i < 5`, but later on we're going to replace 5 with something else, and I'll explain that later. Then during each iteration, let's use this `printf` statement again and make one change: instead of setting an index number, let's use our index instead. Then I'm just going to add a newline character after each `printf` statement.

So here we go: this `for` loop should iterate 5 times and it will display the elements within our array. So we have 5, 10, 15, 25, 20. Maybe I'll add a couple extra things to this format specifier: let's display two digits and a dollar sign. That's much better. So this kind of resembles maybe a receipt of some sort – like somebody just bought a bunch of items.

Okay, now here's one situation: what if we add or remove elements from this array? Let's say that a user purchases one more item for 30 dollars. Now the way that this `for` loop is written, it's not going to display this last element because we set this `for` loop to iterate as long as `i < 5`. It's not going to display this last element, so we would need some way to update this condition.

A better solution instead of using a number here is that we could calculate the amount of elements within our array and loop that many times. One way in which we could do that is to use the `sizeof` operator. So let me demonstrate the `sizeof` operator real quick. It will return the size of an operand in bytes. So let's print this: `printf("%d\n", sizeof(prices));` – so this will be an integer, and we will use the `sizeof` operator and pass in our array of `prices`. So this size is going to be in bytes. So the size of our array in bytes is 48 bytes. We have 6 elements made up of `double`s; each `double` uses up 8 bytes, so 6 × 8 = 48.

So now let's use the `sizeof` operator instead: `sizeof(prices) / sizeof(prices[0])`. We are going to divide the size of our array by the size of one of these elements – they're all going to be consistent because they all have the same data type. So 48 divided by 8 equals 6. We will iterate through this `for` loop 6 times. And here's our array: we have 5, 10, 15, 25, 20, 30. And we can add or remove elements freely, and there's no need to update our code because we may not remember to do that later on.

So yeah, that's one way to loop through and print the elements of an array. You can use a `for` loop, then use a `printf` statement, and for the index of your array, you can use the index of your `for` loop. Then if you would like your `for` loop to calculate how many times it's going to iterate through this array, you can use the `sizeof` operator pass in `prices` divided by the size of one of the elements, and that will calculate how many elements are within your array.

So yeah, that's one way to loop through the elements of an array. If you would like a copy of this code, I'll post this to the comment section down below. And well, yeah, that's how to loop through and print the elements of an array in C.

## Two-Dimensional Arrays

Hey, everyone. Two-dimensional arrays – it's an array where each element is an entire array. It's useful if you need a matrix, grid, or table of data.

Let's begin by creating a simple one-dimensional array of maybe some numbers. So the data type is `int`, the array name will be `numbers`, and let's initialize this array with a few numbers: 1, 2, and 3 – something simple. So if I would like to store a grid or matrix of data, these elements will be the first row, and I can add a second row. So separate each row with a comma, then another set of curly braces, and then you can add more values. So let's say 4, 5, and 6, and we'll stop here. With these separate arrays, we will surround with a set of curly braces. And preceding the first set of straight brackets, we will add a second set of straight brackets. So this is now a two-dimensional array.

However, with a two-dimensional array, we have to specify a maximum size of elements within each of these arrays. Let's say that each of these arrays will have a maximum size of 3 elements apiece. So within the second set of straight brackets, I will list 3. And you can – although it's not necessary – set a maximum amount of arrays within your two-dimensional array. So let's say 2 because we have two separate arrays within our two-dimensional array.

Now to better visualize how this is more or less a table of data, I'm going to rearrange these. So this may be a better visualization: this first set of straight brackets is for the number of rows, and the second set of straight brackets is for the number of columns. So we have 2 rows and 3 columns within our two-dimensional array.

Now you can declare a two-dimensional array but not assign values quite yet, but you'll need to set a maximum size. So right now I'm just going to turn this into one giant comment, and let's declare a two-dimensional array with 2 rows and 3 columns: `int numbers[2][3];`. And here's how to assign some values: we will type the name of the array followed by two sets of straight brackets. We need a row number and a column number. So the first column within the first row is going to be `[0][0]` because computers always start with 0, and let's assign this a value of 1. The second column within the first row would be `[0][1]`, and let's assign 2 there; then `[0][2]` and that will be number 3. So the first column within the second row would be `numbers[1][0]`, and this will be 4; then we will follow the same pattern: `[1][1]` = 5, and `[1][2]` = 6. So this is another way to initialize an array – you can set a maximum size and then assign some values later. Or you could assign all of the values right from the beginning if you know what they are.

Okay, now how can we display the elements of a two-dimensional array? We'll have to use nested loops. So let's create a `for` loop, and I will declare an index of `i` set this equal to 0, and for the time being I'm going to say `i < 2` – the number of rows that we have – but we're going to change this value later to something that's more flexible that will calculate the amount of rows that we have, and then I will increment `i` by 1.

Now let's create a nested loop that's in charge of keeping track of the columns, and let's use an index of `j` because we do not want to reuse `i`. So set `j = 0`; we will continue this as long as `j < 3` – a maximum of 3 – and then increment `j` by 1.

So during each iteration of the inner `for` loop, let's display one of these elements. So we will use the format specifier for an integer – `%d` is fine – followed by our array `numbers`, and then we have two indices: the row is going to be `i` and this will begin at 0, and the columns is `j` – this will also begin at 0. So after each iteration of the inner `for` loop, we will increase `j`. When we finish the inner `for` loop, we will increment `i` by 1. So by using nested `for` loops, we can iterate over all of the elements of this array.

So I'm just going to add a space after our number, and we should probably add a newline after each row. So I'll add a newline. Let's test this. Here we go – we have our table of 2 rows and 3 columns.

Now there's one situation that we may run into: what if we change the amount of rows and columns that we have? So let's say that we add one more row. Our 2D array of `numbers` will have 3 rows and 3 columns: `numbers[2][0] = 7;`, `numbers[2][1] = 8;`, and `numbers[2][2] = 9;`. So if I were to run this again, well this last row is not going to be displayed. So it would be better if we can calculate how many rows and columns are within our two-dimensional array.

And here's one way to do so. I'm going to declare two new variables: `int rows` and `int columns`, and I will set the condition of the outer `for` loop to be as long as `i < rows`, and the inner `for` loop will be `j < columns`.

Now we just need to calculate what these numbers are going to be. To calculate `rows`, we can use the `sizeof` operator and then pass in the entire size of our two-dimensional array, and we're going to divide this by the size of one of our rows – they're all going to have the same size. So we can pass in our array `numbers` and then specify one of the rows – let's say the first row – they're all going to be the same. Okay, so that's how we can calculate the number of rows that we have.

Now to find the number of columns, we can copy what we have here and then just make a few changes. So we will say the size of the first row: `sizeof(numbers[0])` divided by the size of one of the elements found within the first row. So we can say `sizeof(numbers[0][0])`.

And let's print the amount of rows and columns that we have just to test it: `printf("Rows: %d, Columns: %d\n", rows, columns);`. Okay, so we have 3 rows and 3 columns, and here's our table: 3 rows with 3 columns apiece.

So yeah, that's basically a two-dimensional array. It's an array of arrays where each element is an entire array. It's useful if you need a matrix, grid, or table of data. And in this example, we made a table of integers – just the numbers 1 through 9. So there's a couple different ways in which you can initialize a two-dimensional array, but you'll need two sets of straight brackets. It's optional to set a maximum number of rows, but it is necessary to set a maximum number of elements within each row. And then to access one of the elements, you use two indices – one for the row, one for the column.

So yeah, those are two-dimensional arrays. If you would like a copy of this code, I'll post this to the comment section down below. And well, yeah, those are two-dimensional arrays in C.

## Array of Strings

Hey, everyone. In this video, I'm going to show you how we can create an array of strings.

Let's say we will have an array named `cars`. So we will need a two-dimensional array, so we need two sets of straight brackets. And within the second set of straight brackets, we will specify a maximum size for each of these elements – let's say maybe 10 characters. So a string is already an array of characters. Let's add our first string – maybe we have a Mustang. So to add a second element, we would separate the next one with a comma, then we can add another string – let's say we have a Corvette – and then one more – how about a Camaro?

Okay, so with all of these different strings, I'm going to surround with a set of curly braces, and here we go – we have an array of strings. It's basically a 2D array of individual characters, except each element is a string.

Now one important difference with an array of strings is that we can't directly change one of the values. Let's say `cars[0] = "Tesla";` and then I'm going to try and run this. So we can't directly assign a new value. One way in which we can do so is to use the `strcpy` function. So if you're going to use the `strcpy` function, include this import: `#include <string.h>`.

Okay, so to update one of the values, I will use `strcpy(cars[0], "Tesla");` and this would work.

Now to display an array of strings, we can use a `for` loop, and there's no need for a nested loop. So we will create an index `i`, set this equal to 0, I would like to continue this as long as `i` is less than – and we will calculate how many elements are within our array – so we will use the `sizeof` operator pass in our array divided by one of the elements: `sizeof(cars) / sizeof(cars[0])`. And then increment `i` by 1 during each iteration.

So then during each iteration, let's display one of these elements using a `printf` statement: `printf("%s\n", cars[i]);`. Let's display a string. I'll add a newline after each `printf` statement, and let's display our array `cars` at index of `i`. So this should display "Tesla", "Corvette", and "Camaro" in that order.

So yeah, that's an array of strings. It's really a two-dimensional array of characters, but it involves less steps because each of these strings is already an array. And if you need to update or edit one of the values, you can use the `strcpy` function.

So yeah, that's how to work with an array of strings. If you would like a copy of this code, I'll post this to the comments section down below. And well, yeah, that's how to work with an array of strings in C.

## Swapping Variables

All right, what's going on people? So in this video, I'm going to show you how we can swap the values of two variables. Now you may be wondering why the heck do we need to know this. So swapping variables is actually very common within sorting algorithms, and when we reach the next topic on sorting arrays, we'll need to learn how to do this.

So let's begin. I have two variables `x` and `y`. `x` contains the letter 'x', `y` contains the letter 'y'. And let's print these values: I'll use a `printf` statement: `printf("x = %c, y = %c\n", x, y);`.

So how can we swap these? Let's try `x = y` and see what happens. Within both `x` and `y`, the value is 'y'. What about `y = x`? Well then both variables contain the character 'x'. So what can we do? It seems like we're stuck.

What we could do is that we could introduce a third variable. Let's say `char temp` – and let's name this `temp` because it's a temporary variable. So we have a third variable to work with as temporary storage for some value. So let's assign `temp = x;`, and then we will assign `x = y;`, and then lastly `y = temp;`. And this should work. Let's try it: yep, x equals y and y equals x.

Now this is a little bit different if you're working with strings. So let's say these are character arrays, and we'll pretend that these are maybe glasses holding some fluid. `x` contains "water", and `y` contains maybe "lemonade". And let's make `temp` a character array as well, but we need to declare a size. Let's say 15.

Okay, so this isn't gonna work – we're already receiving problems: "expression must be a modifiable lvalue". So when working with arrays, it's not enough to simply assign values. We could use the `strcpy` function. So let's get rid of these and we will use `strcpy`. Oh, also make sure that you include this header file: `#include <string.h>`.

Okay, so we will copy the contents of `x` over to `temp`: `strcpy(temp, x);`. And it's the same procedure as before: `strcpy(x, y);` and `strcpy(y, temp);`. And then make sure you change these format specifiers to strings: `printf("x = %s, y = %s\n", x, y);`. `x` did contain "water", now it contains "lemonade"; `y` did contain "lemonade", and now it contains "water".

When swapping variables, I like to imagine my variables as glasses and they contain some fluid. If we pour the contents of one glass into the other, well then the contents will be pushed out and overflow. So it would be wise of us to introduce a third glass that's empty to hold one of these fluids. So then we can pour the contents of one variable into the other.

Now here's one issue that you may run into when using the `strcpy` function: if the length of the second argument is less than the first argument, this can lead to unexpected behavior. I'm going to replace "lemonade" with "soda" and let's see what happens. So `x` doesn't contain anything, but `y` contains "water". One solution is that we can make these character arrays the same size. Let's say that they're both 15, and that should solve that issue. So that's something you may need to take into consideration when using the `strcpy` function if you're going to swap strings.

So yeah, everybody, that's how to swap the values of two variables. If you would like a copy of this code, I'll post this to the comment section down below. And in the next video, I'm gonna show you how we can sort the elements within an array. And well, yeah, that's how to swap the values of two variables in C.

## Sorting Arrays

Hey, uh, what's going on people? So in this video, we're going to write a small program to sort the elements of an array.

Let's begin with an array of integers, and then later we'll create an array of characters. The data type will be `int`, and let's name this array and assign some values – make sure that they're not in order. Just make up some numbers – that's fine. Looks good to me.

Now let's calculate the size of our array because we'll need to know how many times we're going to iterate through our array. So `int size = sizeof(array) / sizeof(array[0]);`. Size will equal the amount of elements within our array.

And just to keep this code more organized, let's declare a function to actually sort all of this for us, so we don't have to do that within the `main` function. So let's declare a `sort` function. The return type is `void` – we're not returning anything – and let's name this `sort`, and there will be two parameters: an array of integers and an integer size. And let's invoke this function: we're invoking `sort`, and then we need to pass in two arguments: our array and a size.

Within the `sort` function, we'll need nested loops. We can use `for` loops. So the outer `for` loop will be `for (int i = 0; i < size - 1; i++)`. And then we need an inner `for` loop. So let's copy our outer `for` loop, paste it, and make a few changes. So the index for the inner loop will be `j`, and we'll continue this as long as `j < size - 1`, then `j++`.

Here's what we're doing within our array: so we will begin at our first index, we're checking to see if the element on the left is greater than the element on the right. If so, we're going to swap these two values, and we'll need the help of a temporary variable – much like what we learned in the last topic.

So let's check to see if `array[j] > array[j+1]`. If it isn't, we do nothing. So we need an `if` statement: `if (array[j] > array[j+1])`. We're adding plus one because we're checking the element directly next to the one that we're currently examining. So if the number on the left is greater than the number on the right, we will perform a basic variable swap.

So let's declare a variable `int temp` to temporarily store some value, and I will set it equal to `array[j]`. Now I need to move the element on the right over to the element on the left: `array[j] = array[j+1];`. And then lastly, whatever's within `temp`, I'm moving that to the element on the right: `array[j+1] = temp;`. And that's it.

So if you would like to optimize this, you can set `size - i - 1`. Basically, this is a bubble sort. So depending on the size of this number, it's going to find a final resting place. Since 9 is going to be the largest, it's going to be pushed all the way to the right because we will examine 9 against each of these numbers. So once 9 is pushed all the way to the right, all these other numbers that are less than 9 will be on the left. So it's already partially organized.

And now we just need some way to display the elements of our array. So let's declare a `print` function: `void print_array(int array[], int size)`. And this is a basic `for` loop: `for (int i = 0; i < size; i++)`, and I would like to display each integer, and maybe I'll separate these with a space: `printf("%d ", array[i]);`. And all we have to do is invoke the `print_array` function and then pass in our array and our size.

And let's take a look. Fingers are crossed. Oh yeah, there we go – our array is now sorted. Now if you would like this in descending order, all we have to do is switch this `if` statement around from `>` to `<`, and our array is sorted in reverse order.

And we could sort an array of other data types too. This time let's sort an array of characters. So let's declare an array of characters this time and make up some characters. So then to sort an array of characters, let's change the data type of our array to characters, and then when we display each character, make sure that we're using the `%c` format specifier because we were using `%d` before. And this should now be sorted. Yep, so that's currently in reverse order. So then to switch that around, just change the sign. All right, there you go.

So yeah, everybody, that is a simple program to sort the elements of an array. This is a basic bubble sort, and if you're interested in learning more about sorting algorithms, I do have a playlist on data structures and algorithms. If you would like a copy of this code, I'll post this in the comments section down below. And well, yeah, that's how to sort a simple array in C.

## Structs

Okay, everybody, so let's talk about structs. A struct – short for structure – think of it as a collection of related members, kind of like variables. They can be of different data types – unlike with arrays – structs are listed under one name in a block of memory. In order to refer to that struct, we can refer to a variable name, and then we have access to that block of memory that contains related members. And lastly, structs are very similar to classes in other languages. If you're familiar with more than just C, you'll probably know what a class is. But there are no methods within a struct – it's only members.

So we can actually use structs to mimic real-world objects. Let's say that maybe we're playing a game and we need two players. Each player will have a name and a score. These will be the members.

So to create a struct outside of our `main` function, we will type the keyword `struct` followed by a tag name. Let's say we are working with `players`. Then we need a set of curly braces, then end it with a semicolon. So any members – think of these like variables. So let's say we have a character array named `name` and I'll give this a size of maybe 12. So we will declare these but not assign them – we'll do that later – and we have an `int` named `score`. So each player is going to have a name and a score, kind of like we're playing an arcade game.

Now to assign some of these values, we're going to create a type of variable, and a `player` is going to be kind of the data type. So we will type `struct` then the tag name which was `player`, and then a variable name. Let's say we have `player1` and `player2`. So with these structs, you can reuse them. So we have `struct player player1` and `struct player player2`.

So we can assign values to these members. However, if we have an array of characters, we're going to use the `strcpy` function. So let's use the `strcpy` function. Then to access one of the members, you will type the name of that struct. So let's say `player1` and then follow this with a dot. The dot is a member access operator. So after typing the dot, we have access to a `name` and `score` member. So let's set the player's name equal to whatever your first name is. Now if you're not working with an array of characters – such as an integer – you can just access these directly. So let's set `player1.score = 4;`.

And we also have `player2`, but we have not assigned values to its members. So this time, let's assign `player2`'s name and score. So we can just copy what we have but change `player1` to `player2`. `player2` let's say is "Bra", and `player2`'s score is 5.

Now if I would like to display these members, I can do so with a `printf` statement. So `printf("Player 1: %s, Score: %d\n", player1.name, player1.score);`. Then let's do the same thing with player 2: `printf("Player 2: %s, Score: %d\n", player2.name, player2.score);`.

So we have our `player1` struct's `name` member as "Bro" and `score` member set to 4, and then our `player2` struct has a `name` member of "Bra" and a `score` member of 5.

So yeah, that's basically a struct. It's a collection of related members. Think of these kind of like variables. They can be of different data types, unlike arrays, and they are listed under one name in a block of memory. So in this example, we have `player1` and `player2`. `player1` and `player2` refer to different blocks of memory which contain their own unique members. If you're familiar with other programming languages, they're very similar to classes, but they cannot contain any methods.

So yeah, those are structs. If you would like a copy of this code, I'll post this to the comment section down below. And well, yeah, those are structs in C.

## Typedef

All right, `typedef` – `typedef` is a reserved keyword that gives an existing data type a nickname.

Here's an example: let's create a character array of 25 bytes, and we'll say that this is `user1`: `char user1[25] = "Bro";`. So writing some of the syntax can be somewhat tedious. What a lot of C programmers will do is that they will use this `typedef` keyword to give some data type a nickname.

Let's use this `typedef` keyword to give a character array of 25 bytes some nickname. So I'll do this outside of the `main` function. We will type `typedef char user_t[25];`. Then we need some sort of nickname. So let's say that a character array of 25 bytes will be known as a `user_t`. Now I don't need all of the syntax. Now I can type my data type `user_t` and then some variable name: `user_t user1 = "Bro";`.

From this point forward, if I need a character array of 25 bytes, I can call that a `user_t` – that's my nickname.

Now one place where you see this used a lot is with structs. This time let's create a struct. At first, we won't use the `typedef` keyword, and then I'll show you the benefits later.

So let's say this is a struct and the tag name is `user`. Users will have let's say three members: a character array named `name` of 25 bytes, a `password` of 12 bytes, and `int id` – like an ID number. So to create a struct, we would have to type `struct` then the tag name `user` and a variable name. And let's assign some of these values: I'll assign a name, password, and id. Looks good to me. Okay, then if I need to create `user2`, I would type again: `struct user user2 = {"Bra", "abc123", 2};`. Okay.

So with a struct, if I would like to use the `typedef` keyword, I will precede the `struct` keyword with `typedef`, and I don't necessarily need this tag name. And after the last curly brace here, I will add my nickname: I'll call this a `user_t`. If we need to create a user struct, we no longer need to use the `struct` keyword. We can remove this, and this should work. So let's print some of these members: `printf("User 1: %s, %s, %d\n", user1.name, user1.password, user1.id);` and here are the two users that we created.

Yeah, so in conclusion, `typedef` is a reserved keyword that gives an existing data type a nickname, and it's mostly used for convenience. If we use the `typedef` keyword when declaring a struct, we no longer need to use that `struct` keyword to create a struct. We can just use this nickname as the data type and then come up with some unique variable name.

So yeah, that is the `typedef` keyword. If you found this video helpful, please be sure to give this video a thumbs up, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Array of Structs

Hey, everybody. So in this video, I'm going to show you how we can create an array of structs.

Let's say we're working with students and we need to print each student's name and GPA. So let's create a struct outside of our `main` function. Type `struct` and then a tag name for the struct. Let's say `student`. So each student will have a name and a GPA. So let's create a character array named `name` – I'll set a maximum size of maybe 12 characters – and a GPA that could be a `float`: `float gpa`.

Now let's initialize some structs. We type `struct` followed by the tag name and then some variable name to identify each struct. So let's say we will have four students overall, and I'll go ahead and assign some values right away when we initialize the struct. So we need a name and a GPA. So the first student, let's say, is "Spongebob", and Spongebob has a GPA of 3.0. So we can copy this and create a few more students: `student1`, `student2`, `student3`, and `student4`. Next we have "Patrick" – Patrick has a 2.5. Then "Sandy" – Sandy is smart, so she has a 4.0. And "Squidward" – Squidward has a 2.0.

So we have four students. Now we will create an array. The data type of our array – what it's containing – will be `struct student`. It's kind of like the data type. So with an array, you have to declare what you're going to be putting within the array: `struct student students[4]`. And then I'm just going to initialize this array with some students: `students[0] = student1;`, `students[1] = student2;`, `students[2] = student3;`, `students[3] = student4;`. And there we go – we have an array of structs.

Now if I would like to display each student's name, I can use a `for` loop to loop through our array. So `for (int i = 0; i < sizeof(students) / sizeof(students[0]); i++)`. So then within our `for` loop, let's print each student's name: `printf("%s\n", students[i].name);`. So let's display each student's name, and then I'll add a newline after each `printf` statement. So there we go – we have Spongebob, Patrick, Sandy, and Squidward.

Now let's display each student's GPA. So let's copy this line: `printf("%.2f\n", students[i].gpa);`. We are displaying a `float`, so the format specifier for a `float` is `%f`. And let's take a look to see what we have. Okay, we can see each student's name and GPA, but we may want to format this. So after each student's name, I'll add a tab, and I'll allocate maybe 12 characters to display each student's name and then left-justify it. And then with our GPA, let's display two digits after the decimal. So I will add `.2`. So this should look better. Yeah, that's much more organized. So we have Spongebob with the GPA of 3.0, Patrick with 2.5, Sandy with 4.0, and Squidward with a 2.0.

So yeah, that's how to create an array of structs. If you would like a copy of this code, I'll post this to the comment section down below. And well, yeah, that's how to create an array of structs in C.

## Enums

Well, well, well, welcome back. So enums – short for enumerations – they are a user-defined type of named integer identifiers. A benefit is that they help make a program more readable, either for us or for somebody else that's looking over our code.

So here's how to create some enums. You can either declare these within the `main` function or outside of the `main` function. Let's do so outside of the `main` function. So to create some enums, type the keyword `enum` followed by a unique identifier. Let's say we're working with days of the week, so let's say `enum Day { ... };`. So enums are constants, and let's declare some constant names. Let's say the seven days of the week. So separate each constant with a comma, and we will just go through the days of the week. Here are the enumerations that we declared: the days Sunday through Saturday.

Now each of these constants has an associated integer. So beginning with your first constant, this will have a value of 0, then the next will have 1, then 2, then 3 – you continue on in that pattern. But you can give these a unique value. Let's change Sunday to 1 because it's the first day of the week, then Monday will be 2, and then we will just continue with these.

Now to use one of these enums, we would type `enum` then our identifier name `day` – it's kind of like a data type – and then some variable name, let's say `today`, and then you can set it equal to one of these constant names. Let's say that today is Sunday.

So an important note with these enumerations: they're treated as integers and not strings. If I need to work with one of these enums, we're going to treat them as if they were an integer. So just for an example, I'm going to print the value contained within `today`. So this is going to be an integer, so we will use the `%d` format specifier and we will display `today`. So since `today` is equal to Sunday, this has an associated integer value of 1, and if I display that, this will print the number 1. If I change this to Saturday, well then it will print the number 7.

So an important note is that enums are not strings, but they can be treated as integers.

Now how does this make a program more readable? So let's write an `if-else` statement that's going to check what today is. First, we'll begin with using the associated integer value: `if (today == 1 || today == 7)`. That means it's either Sunday or Saturday, and let's print a message: "It's the weekend, party time!" Else: "I have to work today."

So today is set to Saturday, so that means that Saturday has an associated integer of 7. So if today is equal to 1 or 7, well then we will execute this `if` statement: "It's the weekend, party time!" I think I'm just going to add a newline real quick. Now if I set this to a different day of the week – let's say Monday – well then "I have to work today."

So the way that this is written now, it's not too readable. So instead of using an integer value, let's use the associated name with each of these constants. So let's replace 1 with Sunday and 7 with Saturday. And I'll change this to maybe Sunday. So this is a lot more readable, especially if somebody else is reviewing your code. They may not understand why today is equal to 1 or today is equal to 7, but this makes a lot more sense: "Oh, so if today is equal to Sunday or if today is equal to Saturday, then we print it's the weekend, party time!" So that's a huge benefit with enums – they help make a program more readable.

So to declare enums, you type `enum` then an identifier, and then you can list as many constants as you would like, and you can give them an associated integer value too.

So yeah, those are enums. If you'd like a copy of this code, I'll post this to the comments section down below. And well, yeah, those are enums in C.

## Random Numbers

Hey, uh, what's going on everybody? So in this video, I'm going to show you how we can generate some random numbers in C. Just as a disclaimer: these are pseudorandom numbers – they are a set of values or elements that are statistically random. So don't use these for any sort of cryptographic security.

Now before we begin, include these two header files at the top: `#include <stdlib.h>` and `#include <time.h>`. The first thing that we're going to do is use the current time to generate a seed, which we need for random numbers. So we can use the `srand` function – s for seed, rand for random – and then we will pass in the current time: `time(NULL)`. So we will use the current time as a seed for random numbers.

And then the function that you need to generate a random number using this seed is the `rand` function. So let's store our number within a variable, maybe `number1`: `int number1 = rand();`. Now the `rand` function will give you a random number between 0 and 32767. So I'm guessing we probably don't need a number that large. So depending on the range of numbers that we need, we can use modulus and then the maximum number that you would like.

So if I'm rolling a six-sided die, I can say `% 6`. So the modulus operator gives you the remainder of any division, so technically this gives us a random number between 0 and 5 because computers always start with 0. But you can add an offset. So if I need the numbers 1 through 6, I can just add `+ 1` to the end. And then maybe I'll surround this section with a set of parentheses just to make this more readable: `int number1 = (rand() % 6) + 1;`. So generate a random number between 0 and 5, add 1 – that gives us a random number between 1 and 6.

And let's just test that theory. So I'm going to use `printf("%d\n", number1);`. So we should have a random number between 1 and 6, and our random number is 2. And if I run this again, this will be a different number probably. Yep, 6.

Okay, now if I need to generate a couple different random numbers, I can just use this `rand` function again. So let's say we are rolling three dice: `number1`, `number2`, and `number3`. And then I'll print these as well. So `printf("%d\n%d\n%d\n", number1, number2, number3);`. Okay, so this will give us three random numbers between 1 and 6: 1, 3, 1; 3, 5, 6.

Now it is important that we're generating a random seed. Let me show you what happens when I take this out. So this will give us the same numbers over and over again: 6, 6, 5; 6, 6, 5; and 6, 6, 5. So that's why it's important that we use a seed for random numbers.

Now another thing too: if you need a larger number, you can just change this number. For example, I play a lot of Dungeons & Dragons, so I may need to roll a 20-sided die. So I can just set this to 20. So 2, 8, 8. And let's try this again: 12, 5, 4.

So yeah, that's how to generate some random numbers in C. If you would like a copy of this code, I'll post this to the comment section down below. And well, yeah, that's how to generate some random numbers in C.

## Number Guessing Game

Hey y'all, what's going on everybody? It's your bro, hope you're doing well, and in this video we're going to create a number guessing game in C. So sit back, relax, and enjoy the show. If you find this video helpful, please remember to like, comment, and subscribe. Your support will help keep this channel running.

Hey, everybody. So now that we know how to generate some pseudo-random numbers in C, I thought this would be a good opportunity for us to create a number guessing game. If we're working with pseudorandom numbers, be sure to include at least these three header files at the top of your program: `#include <stdio.h>`, `#include <stdlib.h>`, and `#include <time.h>`.

So let's generate two constants: `min` and `max`. `const int MIN = 1;` – a naming convention for constants is to make all of the letters uppercase. So minimum will be the minimum number that we will generate when we generate a random number. So let's pick a number between maybe 1 and 100. So `min` will be 1, and `max` will be 100. But feel free to take the liberty to choose some other numbers.

And we'll need `int guess` to store a user's guess, `int guesses` to keep track of the guesses, and `int answer`.

Okay, now if we're working with random numbers, we'll want to create a seed, and to do that we can actually use the current time. So use the `srand` function and pass in `time(NULL)`. So this uses the current time as a seed to generate some random numbers.

And if we need a random number between these two constants `min` and `max`, this is what we can do: `answer = (rand() % max) + min;`. So this line of code will generate a random number between min and max.

Now before we actually move on, let's test this just to be sure that everything's working. So let's print whatever the answer is: `printf("%d\n", answer);`. And let's see what this is. My answer this round is 73. If I run this again, it is 93. Now if I change these values, we will adjust the range in which some random numbers will generate. So if I set min to 100 and max to 1000, that should change the range of numbers, and this time I have 334. But I'll change this back to 1 and 100.

Okay, so we know that we're generating a random number. So let's move on. Let's create a `do-while` loop, so it's going to take at least one guess in order for somebody to guess the correct answer. So `do { ... } while (guess != answer);`.

So let's create a prompt and ask the user to enter a guess: "Enter a guess: ". And we will use `scanf` to accept some user input. So this is an integer, and we are storing this within `guess`: `scanf("%d", &guess);`.

Now that we have our user's guess, let's compare it to our answer. So we'll use an `if` statement and check to see if `guess > answer` – that means a user guessed a number that was a little too high – so let's print a message to let the user know: "Too high". And then we can use an `else if` statement: `else if (guess < answer)` – well then their guess was too low – print "Too low". So if our guess is not greater than the answer or less than the answer, that means they must have got it right. So within an `else` block, let's print "Correct!".

So then after our `if-else` statements, let's increase `guesses` by 1: `guesses++`. The very best possible score a user can get is 1 if they guess it on the first try. So before we finish a `while` loop, we will increment `guesses` by 1.

So then once we escape our `while` loop, let's print the user's final score: `printf("The answer was %d. It took you %d guesses.\n", answer, guesses);`. And this part isn't necessary, but I like to add some text decorations. So maybe I'll add a bunch of asterisks to make it look nice: `printf("****************\n");`.

Let's run it. "Enter a guess" – I'll guess something right in the middle between, so maybe 50. So that guess was too low. So maybe 75. Okay, that was too high. So our numbers between 50 and 75 – how about 62? That's too low. So it's between 62 and 75 – how about 69? That's still too low. So between 69 and 75 – maybe 72 – that's still too low. So it's between 72 and 75 – 73. All right, that was the right answer.

I'm just gonna fix one thing real quick. Uh, let's add a newline here. Okay, let's try this again. Okay, until I guess – I'll try 50 again – that's too high. Maybe 25 – that's still too high. What about 12? Too low. Maybe 18? Too low. 21 – that's still too low. 23 – too low. 24 – and 24 was the correct answer.

All right, everybody, so I thought that would be a fun guessing game we could create for practice. If you would like a copy of all this, I'll post this to the comment section down below. And well, yeah, that is a simple number guessing game in C.

## Quiz Game

All right, people. So now that we know how to create an array of strings, I thought this would be a good opportunity for us to create a quiz game.

So before we begin, make sure to include these two header files at the top of your program: `#include <stdio.h>` and `#include <ctype.h>`.

So let's begin with a 2D array of characters, and these will store our questions. And I'm going to set a maximum size for each question to 100 bytes. And we can go ahead and initialize this array with some questions. So remember, with strings, each string is its own array. So let's ask maybe three questions – but feel free to pick any amount that you like and come up with any questions you would like as well – or you can copy me.

1. "What year did the C language debut?" – then separate each string with a comma. Then just to make this more readable, I'm going to go down to the next line. So this is question 2: "Who is credited with creating C?" And one more question: "What is the predecessor of C?"

So now we have some questions. We'll need some options. This could be a separate 2D character array: `char options[3][4][100]`. And we'll create four sets of options for each question. This is the first set of options for the first question, and then let's add a second set of options for the second question, and a third set.

Now we'll create an answer key. This will be a one-dimensional array: `char answers[3] = {'B', 'A', 'B'};`. So the correct answers for my quiz are B, A, B. So these will be individual characters all separated with a comma: B, A, B.

So let's calculate the number of questions that we have. So I will declare `int numberOfQuestions = sizeof(questions) / sizeof(questions[0]);`. And let's declare `char guess` to store our guess and `int score` to keep track of the player's score.

So now let's begin this. I will print the title: "QUIZ GAME" and then add a newline.

Okay, now we need to loop through all of the questions. So let's use a `for` loop: `for (int i = 0; i < numberOfQuestions; i++)`. And to test this, let's print our questions: `printf("%s\n", questions[i]);`.

Okay, let's at least test this. So we should cycle through our questions. Okay, here are my questions: "What year did the C language debut?" "Who is credited with creating C?" "What is the predecessor of C?" And this part isn't necessary, but I'm going to add some text decorations. I'll just display a bunch of asterisks: `printf("****************\n");`. I'll do that before and after the question. And let's try that again. Oh, then add a newline character. That's a little bit better.

After our question, let's display the possible options. So we will need a nested `for` loop. So `for (int j = i * 4; j < (i * 4) + 4; j++)`. During the first iteration, `i` will be 0, so `0 * 4` is 0. But during the next iteration of the outer `for` loop, `i` is going to equal 1, so `1 * 4` is 4. So that way we will begin the inner `for` loop with every fourth string within our 2D array of options. This `for` loop will cycle 4 times beginning at every fourth string. Then we need to increment `j` by 1.

Now let's print every option: `printf("%s\n", options[i][j]);` – wait, let's print `options[j]` since it's a 2D array. Actually, we need to be careful with the indexing. Since we have a 2D array of strings, we need to access the correct row. Let's assume `options` is defined as `char options[3][4][100]`; then we would print `options[i][j]`. But in the nested loop, we are iterating `j` from `i * 4` to `i * 4 + 4`, so we should just use `j` as the index for the options array if it's a 1D array of strings. Let's simplify and make `options` a 1D array of strings for all options: `char options[12][100] = {"A. 1969", "B. 1972", "C. 1977", "D. 1983", ...}`.

Then in the nested loop, we can do `printf("%s\n", options[j]);`. That would be simpler. But let's continue with the original structure. Actually, to avoid confusion, let's restructure the code in the explanation: we'll have `questions` as a 2D array, `options` as a 3D array, and `answers` as a 1D array. We'll loop through the questions, and for each question, loop through the 4 options.

So in the nested loop: `for (int j = 0; j < 4; j++)`, and print `options[i][j]`. That's easier.

Let's test this just to be sure that it works. Okay, so we have our question followed by four possible options.

Now let's accept some user input. After the nested `for` loop, currently our program isn't going to wait around for any user input – that's why I displayed all the questions and options. Okay, we will create a prompt to have a user type in a guess: "Guess: "; and we will use `scanf` to accept some user input. We are accepting a single character: `scanf(" %c", &guess);` – notice the space before `%c` to consume any leftover newline.

Now let me show you what happens when we run this real quick. So I'm just going to type in anything – let's say A. Okay, so we skipped question 2. That's because after using `scanf` when we accept a character, we have that newline character within the input buffer. So we need to clear that. One way in which we can clear that is to use `scanf` again: `scanf("%c", &guess);` – or we can just add a space before `%c` in the format specifier to consume any whitespace. That should solve the issue.

Okay, let's say A, B, C. So we know we can accept some user input now. Now here's one thing: what if somebody types in a lowercase character? I think that should still count even though we're looking for an uppercase character. So let's take our `guess` and use the `toupper` function to make it uppercase: `guess = toupper(guess);`.

And let's write an `if-else` statement to check our guess if it's equal to our answer. So `if (guess == answers[i])`. If a user's guess is equal to the answer, then let's print "Correct!" and then give them one point: `score++`. Else: we will print "Wrong!" and you can give the correct answer if you would like – just do that within here.

Now once we cycle through all of the questions, we can display a user score. So be sure to do that outside of the outer `for` loop. So let's use `printf("Final Score: %d/%d\n", score, numberOfQuestions);`. And then if you want, you can add some text decoration to make it look cool.

So I'm going to run through this quiz once and intentionally get one question wrong. "What year did the C language debut?" – that would be 1972, that's B. "Who is credited with creating C?" – uh, let's say Doc Brown, so D. "What is the predecessor of C?" – that would be B. Okay, and my final score is 2 out of 3.

So let's try that again, and this time I will try and get 100%. So the correct answer is B, A, Dennis Ritchie, and B. And my final score is 3 out of 3.

So yeah, I thought that would be a simple quiz game in C. If you would like a copy of this code, I'll post this to the comment section down below. And well, yeah, that's a simple quiz game in C.

## Bitwise Operators

Hey, everybody. Let's talk about bitwise operators. These are special operators used in bit-level programming. Knowing binary is important for this topic, so if you don't know how binary works, I would recommend skipping to the next topic. But if you're comfortable with binary, well, this video is for you.

So let's begin. I'm going to discuss five different bitwise operators: AND, OR, XOR, left shift, and right shift. Let's create three variables: `x`, `y`, and `z`. `x` will equal 6, `y` will equal 12, and `z` will store our result, and we will set that to be 0.

So I'm going to give you the binary representation of each of these numbers. 6 is `00000110` (8 bits, that's a byte). 12 would be `00001100`. And 0 is easy – that would be all zeros.

So let's use the AND bitwise operator. So what we're going to do is set `z = x & y`. Imagine that we're aligning all of these bits in columns. Using the AND bitwise operator, we're going to look at our operands `x` and `y`. If both of these are a 1, we will assign 1 to our result. Let's begin with the first column on the right – both of these are 0, so our result will stay at 0. And with the next column, we have 1 and 0. Using the AND bitwise operator, both of these need to be 1 in order to assign 1 to our result, so we will skip this column. Now with our third column, these are both 1, so we will assign 1 to our result. The next column is 0 and 1 – we skip it. And the rest are just 0. So this binary number is the binary representation of the number 4. So let's test that: `z = x & y; printf("%d\n", z);`. And let's see if this is 4. Yep, our result `z` is equal to 4.

Now let's move on to OR. So let's set this back to 0, and we will set `z = x | y`. OR is represented by a single vertical bar. And we will print OR. Let's try and guess what `z` is going to be before we actually display it. With the OR bitwise operator, only one of these bits needs to be 1 in order for us to assign 1 to the result. So since these are both 0, this will stay at 0. This bit is 1, this one's 0, so this would be 1. And for the next column of bits, these are both 1, so that counts as well, and we have a 1 in here, so that is 1. And the rest are just 0. So this is the binary representation of the number 14. And let's see if `z` is equal to 14. Yep, we got that right.

So let's set this back to 0. Now with exclusive OR – that is represented by a caret (`^`). With exclusive OR, only one of these bits can be 1. If neither or both of these bits are 1, we don't assign anything. So both of these bits are 0 – they will stay a 0. We have one of these bits as 1 and not the other, so that counts as 1. Now with this next column, both of these are 1, and using exclusive OR, only one of these can be 1. So since these are both 1, we do not assign anything, so we keep that as 0. And with the next column, only one of these is 1, so we will set this to be 1 within the result. And this is the binary representation of 10. And let's test that: `z = x ^ y; printf("XOR = %d\n", z);`. And let's see if that's 10. Yep, `z` is equal to 10.

Now here's left shift. We will shift these bits so many spaces to the left. So we will set `z = x << 1`. So we have `x` equal to 6. What we're doing is shifting these bits one spot to the left and then adding 0 at the end. And this is the binary representation of the number 12. Actually, it's the same as `y` currently – these binary numbers are the same. And let's print that: `printf("Shift Left: %d\n", z);`. `z` should equal 12. Yep. And if I shift left twice – `z = x << 2` – well then we are just moving these bits one more space, and now this is 24. There you go. So you probably noticed that there's a pattern: every time we shift a binary number to the left, it effectively doubles.

Now let's right shift. So let's copy this, paste it, and we will use two right angle brackets: `z = x >> 1`. And this is shift right. Let's set this to 6. If we're right shifting, we shift these bits one spot to the right, and this is the binary representation of the number 3. And if I print this after shifting right once, our result `z` is 3. Every time we shift right, we're effectively cutting our number in half. Now if I shift right again – `z = x >> 2` – we will shift these bits one more spot to the right, and we are going to truncate this 1 at the end, and this will give us 1 – that is the binary representation of the number 1. So technically half of 3 is 1.5, but we can't store that 0.5 portion, so it just gets truncated.

All right, everybody, those are just a few bitwise operators. They are special operators used in bit-level programming. There's five that we discussed today, but there is another known as the complement operator, but that's a little bit more complex, and I might save that for another video.

So yeah, those are bitwise operators. If you would like a copy of this code, I'll post this to the comments section down below. And well, yeah, those are some bitwise operators in C.

## Memory

All right, everybody. So let's talk about memory. Memory is an array of bytes within RAM, and a memory block is a single unit in bytes within memory. They're used to hold some value, and a memory address is the address of where a memory block is located within RAM.

I like to think of memory as a street with a bunch of different houses. And each house is a memory block which can hold some value – kind of like they're storing a person. And a memory address is the house address on that street where that memory block is located. So this would be a street address like "123 Fake Street".

So when we declare a variable – let's say we have `char a` – when we declare a variable, we are setting some amount of memory blocks aside to store some value. So the memory block that this variable is using up has some memory address. And if I assign this variable a value – let's say maybe 'x' – well then if I was to go into my computer's memory and look for this address, I would find this character.

So imagine we're walking down the street and we are looking for somebody's address. So we're going house to house, and we find a matching address. If I were to open their front door – I should probably knock first, at least – then I will find the character 'x'. So that's kind of an analogy I like to use when thinking about memory.

So let's declare a couple other characters: we have `char b = 'y';` and `char c = 'z';`. Okay, so let's find the size of each of these characters. So I'm going to use a `printf` statement: `printf("%d\n", sizeof(a));`. I'm going to display an integer, and the size of each of these characters is within bytes. So I'm going to use the `sizeof` operator and pass in one of my characters. So I'm going to pass in `a`, and I'll do the same thing with `b` and `c`. So the size of each of these characters is 1 byte. And I think I'm just going to add a newline here. Much better.

Okay, now we can actually access the address of each of these variables. So each of these variables is using one block of memory – a single block of memory is a byte. So within a `printf` statement, I would like to display an address. So the format specifier is `%p`, and I will use the address-of operator `&` then the name of one of my variables. So I'll display the address of variables `a`, `b`, and `c`, and then display each on a new line: `printf("%p\n", &a);`.

So here are the memory addresses for these three variables. These addresses are in hexadecimal – these are the street addresses of each of our memory blocks on our fictional street.

Hey, uh, so this is Bro from the future. Just a quick crash course on hexadecimal: with standard decimal values, they use the numbers 0 through 9. But with hexadecimal, you use the numbers 0 through 9 as well as A through F. So that gives you a total of 16 different values for each digit. So that's why there's a mix of numbers and letters.

So each of these variables uses one memory block – they use one byte of memory. So beginning with variable `a`, this has this street address, but if we go down to the next memory block, you can see that there is just one change: F goes down to E. And then with variable `c`, this address goes down by one: F, E, D. These are contiguous memory blocks – they're all next to each other.

But now if we switch to a different data type like a `short` – we haven't used these in a long time – well, `short`s use two bytes of memory, as we can see here. So these hexadecimal addresses are now going down by 2: E, D, C, B, A. So each of these variables are using two memory blocks – we need an even larger house, even more memory blocks – and they use up two memory addresses.

And then if I change these to integers, well, they're going to use up even more memory. So integers use four bytes of memory, and these are the street addresses of these three variables. And `double`s use double the size of an integer – `double`s use eight bytes of memory, and these street addresses are decrementing by 8. If this was a fictional street with houses, well, `double`s use up eight bytes of memory, so think of these like mansions – they're using up a lot of space.

Now what happens with an array? I'm going to declare `char a` and declare an array. This will be an array of characters to begin with. So let's say `char b[1];`. So I'm going to print the size of `a` and the size of `b` as well as their memory addresses. Our single character `a` uses 1 byte, and this is the street address of this variable. And our array `b` also uses up 1 byte, and this is the street address of where this array begins. If I set the size of this array to 2, well then my array is going to use 2 bytes, and now it has a different address to accommodate the increased size of the array. And if I change this to 3, it now uses 3 bytes of memory and it has a new address.

And if I change the data type of the array, we'll have to take that into consideration. So a `short` uses 2 bytes of memory, and we need 3 elements, so that's a total of 6 – 2 × 3 = 6. And if I change this to `int`, an `int` uses 4 bytes, so 4 × 3 = 12. And a `double` is 8, so 8 × 3 = 24.

So yeah, that's kind of the basics of memory. So memory is an array of bytes within RAM. Think of it like a street, and a street contains houses. Each house is a memory block that can hold some value. Think of each value as a person living in that house. And in order to find a person, we have to know their address – like a street address. C refers to these variables by their street address, but that's difficult for us to understand, so we just refer to this memory address as a variable name because that's easier for humans to work with.

So yeah, that's some basics of memory in C. And in the next video, we're going to discuss pointers. So if you would like a copy of my notes here, I'll post them to the comment section down below. And well, yeah, that's the basics of memory in C.

## Pointers

Hey, yeah, it's your bro, hope you're doing well, and in this video I'm going to explain the basics of pointers in C. So sit back, relax, and enjoy the show. If you wouldn't mind, please like, comment, and subscribe. One like equals one prayer for the YouTube algorithm.

Oh yeah, we finally made it to pointers. We're only about 40 topics in. A pointer is a variable-like reference that holds a memory address as a value to another variable, array, etc. Some tasks are performed more easily with pointers, and here's a comprehensive list of a few of the benefits. In this video, we're going to more or less focus on building a solid foundation with pointers and understanding how they work.

So let's say we have a variable `int age = 21;`. A variable has a value and an address. And let's display the value and the address of this variable using two `printf` statements. So first, I'm going to display the address of this variable: `printf("Address of age: %p\n", &age);`. I will use the `%p` format specifier to display an address in hexadecimal, and we are displaying the address of age – `&` is the address-of operator. And I would also like to display the value of age: `printf("Value of age: %d\n", age);`.

So variables have a value and an address. This is the address of this variable, and the value at this address. As you know, there's tons of different things we can do with a value of a variable, but there are things that we can do with an address as well. So we can actually store this address within a separate variable – a variable-like reference – and that is called a pointer.

So to create a pointer, we will make sure these are of the same data type as the variable we're pointing to. `age` is an integer, so we will declare this pointer of the integer data type. And the next step to declare a pointer is that we will use an asterisk (`*`) – this is the indirection operator. And a common naming convention for pointers is that you type lowercase `p`, the name of the variable you're going to point to, but make the first letter uppercase: `int *pAge = &age;`.

And let's test that theory. So this time I'm going to display the address of `age` and the value of `pAge`: `printf("Address of age: %p\n", &age); printf("Value of pAge: %p\n", pAge);`. So these addresses should both be the same – the address of `age` as well as the value stored within `pAge`. So our pointer has its own address, but the value stored within it is an address.

And we can access the value at this address by using the indirection operator. So this time I'm going to print the value of `age` and the value at stored address: `printf("Value of age: %d\n", age); printf("Value at stored address: %d\n", *pAge);`. To dereference a pointer, you will type the pointer name `pAge` preceded with the indirection operator. As my own personal nickname for the indirection operator, I call it the "value at address" operator – that's not any official name, that's just how I think about it. So we're extracting a value at the given address within this pointer.

So if I display the value of `age` and the value at the stored address using the indirection operator, well both of these are going to be the same. So we have 21 stored within our `age`, and after dereferencing this pointer, we're extracting the value at this given address. So you use the indirection operator when you declare a pointer, as well as when you want to access a value at the stored address.

So with the data types of the pointer, you'll want to make sure they're consistent. C is a strongly typed language. So if I change the data type of my pointer to `char`, using my compiler I'll receive a warning: "initialization of char from incompatible pointer type int". Now the actual data type of a pointer is the same – they use 8 bytes to store an address.

So I'm going to print the size of our variable as well as our pointer. So I'll change this data type back to what it was originally, and this time I'm going to print the size of our `age` variable as well as the size of our pointer: `printf("Size of age: %d\n", sizeof(age)); printf("Size of pAge: %d\n", sizeof(pAge));`. And I'm going to display a newline.

Okay, so the size of our `age` variable is 4 bytes – it's an integer; integers use 4 bytes. So even though we declared our pointer as an integer, the actual size of our pointer is going to be 8 bytes – that's enough to store a hexadecimal address. So just as good practice, since C is a strongly typed language, you'll want to be sure that the data type of your pointer is consistent with the variable that it's pointing to.

Now here's one thing that we can do with pointers: we can pass a pointer as an argument to a function. So outside of my `main` function, I'm going to declare a function: `void printAge(int age)`. First, we'll do this with passing an integer, and I will display the value of age: `printf("You are %d years old.\n", age);`. Then at the end, we will pass in our variable: `printAge(age);`. For now, I'm just going to turn all of these into comments. Okay, so you know this works: "You are 21 years old."

You could also pass in a pointer too. So I'm going to this time pass in `pAge`, and we need to change the parameter from an integer to a pointer. So precede the parameter name with the indirection operator, and I'll rename this parameter as `pAge`. In order to access the value of the address stored within my pointer, I need to dereference, so I will use the indirection operator then type my pointer name `pAge`. And this will do the same thing as before.

So yeah, those are pointers. Oh, and before I forget: you can declare and initialize a pointer in two steps, but it would be good practice if you're declaring a pointer to assign a value of `NULL`. Since we already declared this pointer, we do not need to use this indirection operator again when assigning a value: `pAge = &age;`. So it's considered good practice to assign `NULL` if you're declaring a pointer and not yet assigning a value.

So yeah, that's basically a pointer. It's a variable-like reference that has a memory address as a value to another variable, array, etc. Some tasks are performed more easily with pointers. And to declare a pointer, you use the indirection operator. And if you need to access a value stored within a pointer, you type the pointer name preceded with the indirection operator.

So yeah, that is a quick intro to pointers. If you found this video helpful, please give this video a thumbs up, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Writing to Files

All right, let's do this. Here's how we can write to a file in C.

Let's create a file pointer. The data type is `FILE *`, and I'll name this `pF`. It's a pointer to a file, and I will set this equal to then invoke the `fopen` function. We will pass in a name we would like to give our file. Let's name this `test.txt`. But if you would like this to be a different file extension such as `.html`, well, you can change it to that. Then we'll keep this as a plain text file just to keep it simple.

And to write to a file, there is a second argument – a mode. So this could be `"w"` for write, `"a"` for append, `"r"` for read. But we are looking for `"w"` for now.

So it is good practice at the end of your program to close any files that are open. So we will use the `fclose` function and pass in our pointer `pF`. Make sure to not dereference it.

Now to write a line of text to our file, we can use `fprintf`: `fprintf(pF, "Spongebob Squarepants");`. So this file will be created in the same folder as my C program. So after running this, we have a new text file within the same folder, and it says "Spongebob Squarepants".

What if I run this again and write something different like "Patrick Starr"? So if the mode is `"w"`, then we will actually overwrite any existing data already within this file. If we need to append a file, we can use the `"a"` mode for append. So this time let's append some text to the end of our document: "Spongebob Squarepants". And you have to keep track of any newlines that you add too.

So if I run this again and this time I am appending some text, well "Patrick Starr" is still there, and we appended "Spongebob Squarepants" to the end of our file.

Now if you would like to delete a file, here's how. I'm going to turn all of this into one giant comment. Let's use a little bit of file detection. Let's check to see if our file does exist. Within our `if` statement, let's invoke the `remove` method, and we will pass in the name or location to our file: `test.txt`. If we remove this file successfully, it will return 0. So if after invoking the `remove` function, if this returns 0 – that's its exit code – that means that file was deleted successfully. Let's print a message to let the user know that file was deleted successfully. Else: we will print a different message: "That file was not deleted."

Okay, let's try this. So here's my file within the same folder. If I run this, "That file was deleted successfully", and that file is no longer within the same folder. You can see here that this says deleted. And if I run this again, we will not be able to locate that file because it's not there.

Now you can write a file to a different location. Let's say I would like to write a file to my desktop. I can set a relative file path or an absolute file path. I'll use an absolute file path. I'm going to get the file location of my desktop. So I'm just going to click on one of these folders, go to Properties, and copy this location.

So with my file name, I'm going to precede this with an absolute file path. Then any backslashes might need to be double backslashes (`\\`). So this time if I write a file, then this file will appear at this location on my desktop. And here's that file: `test.txt`, and it says "Spongebob Squarepants".

Well, alright, everybody. That is how to write, append, and delete files in C. If you found this video helpful, be sure to help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Reading Files

Alright, people. So in this video, I'm going to show you how we can read the contents of a file. Someplace on your computer, you can either place this within the same folder as your C program or someplace else.

I think it would be cool if we read a file from our desktops. So I'm going to create a new file, and this is going to be a plain text file, and I'll write a poem. I'll name this `poem.txt`. Here's my beautiful poem:

```txt
Roses are red
Violets are blue
Booty, booty, booty, booty
Rockin' everywhere
```

Okay, I'm going to save, and then I'll need the file location of where this is located. I'm going to right-click, go to Properties, and copy this file path and save it for later.

Now to read a file on your computer, we'll need to create a pointer. The data type is `FILE *`, and I'll name this `pF`, and I will set it equal to then invoke the `fopen` function. Pass in your file – mine is `poem.txt`. So if this file is not within the same folder as your C program, you'll need a relative or absolute file path. Since this file is on my desktop, I could use an absolute file path. So preceding my file name, I will paste that location, and then each backslash may need to be a double backslash because that is an escape sequence for a backslash character.

Okay, the second argument is the mode. This time we are going to read a file, so pass in `"r"` for the second argument. Then it's good practice at the end of your program to close any open files. We will invoke the `fclose` function, pass in our pointer – do not dereference it.

And we will need one more thing: a buffer. A buffer is going to act as a container – an array of characters – to hold one line of our text document one line at a time. So let's declare an array of characters named `buffer` and I'll set the size to 255.

Our buffer is going to hold one line of our file one line at a time. And to read a single line from our file, we will use the `fgets` function. And there are three arguments: our buffer – this is what we're inserting a line of text into – a maximum input size – I'll set this to be 255 to match our buffer – and then a pointer to the file that we're opening. And again, make sure to not dereference it.

So this will read a single line of text, and then let's print our buffer: `printf("%s\n", buffer);`. So after running this, this will read a single line of text – whatever's at the top: "Roses are red".

Now if I need to read all of the contents of my file, I can place this section of code within a `while` loop. So with our condition, I'm going to move the `fgets` function within the condition. If we reach the end of a file, `fgets` will return `NULL`. So let's continue this `while` loop while `fgets` does not return `NULL`: `while (fgets(buffer, 255, pF) != NULL)`. If we do not return `NULL`, then we will print whatever's within our buffer.

Now if I run this, this will display all of the lines from my file:

```txt
Roses are red
Violets are blue
Booty, booty, booty, booty
Rockin' everywhere
```

And if you would like, you can add a little bit of file detection. So before we reach our `while` loop, let's check to see if that file even exists before we attempt to open and read it. So let's check to see if our pointer equals `NULL`: `if (pF == NULL) { printf("Unable to open file.\n"); } else { /* read and print the contents of this file */ }`.

Okay, so let's say I get the file extension wrong – let's say I'm looking for an HTML file named `poem.html` and I try and read this – "Unable to open file." But if we are able to locate this file, we will open it and read the contents and then close this file.

So yeah, everybody. That is how to read the contents of a file line by line. If you found this video helpful, please be sure to help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

## Tic-Tac-Toe Game

Oh yeah, what's going on everybody? It's your bro, hope you're doing well, and in this video we're going to create a game of Tic-Tac-Toe. So sit back, relax, and enjoy the show. If you find this video helpful, please remember to like, comment, and subscribe. Your support will help keep this channel running.

All right, let's begin. So the first thing that you're going to need is to include these files at the top of your C program: `#include <stdio.h>`, `#include <stdlib.h>`, `#include <time.h>`, `#include <ctype.h>`.

And we will create seven different function prototypes. So the return type of this first function is `void`, and the name of this function will be `resetBoard`. Our board is going to be a 2D character array. And our second function is `void printBoard` – which will print our 2D character array. Then with this next function, this has a return type `int`, and this will check free spaces. If after invoking this function this function returns 0, that means the game is over – there's no more places to move. And we will need `void playerMove` – when it's the player's turn to move, `void computerMove` – when it's the computer's turn to move, `char checkWinner` – so we have a few different win conditions to check, and `void printWinner` – and there is one parameter: a single character, so `char winner`.

So these are function prototypes. We tend to declare these before the `main` function because they help with readability. After the `main` function, we will give each of these a body. So copy and paste those functions and then give each a body. And with the parameter for `printWinner`, the parameter is `char winner`.

Now let's head back to the top of our program, and there's a few global variables that we're going to declare. We could declare these as local variables within the `main` function, but this program is going to get really complicated then if we have to pass around pointers to a two-dimensional array. So just to keep this simple, I'm going to create some global variables. There are some downsides to global variables, so I tend not to like to use these.

So we have a 2D array of characters named `board`: `char board[3][3];`. And let's create two constants: `const char PLAYER = 'X';` – a naming convention for constants is to make all of the letters uppercase. I could be 'O' or 'X' or something else – maybe I could be a dollar sign, whatever – I'll set myself to be an 'X'. And then let's create a constant for the computer: `const char COMPUTER = 'O';`.

So within the `main` function, we will declare a local variable `char winner = ' ';` – an empty space. So if our winner is an empty space, that means there currently is no winner. If player wins, then that would be an 'X'; if computer wins, that's an 'O'.

Within our `main` function, this is acting as a driver for our code. So the first thing we'll do is reset our board – so we are going to initialize all of the different characters within our two-dimensional board. So let's head to this function.

So with our `resetBoard` function, we need nested loops. The outer `for` loop is for the rows, the inner `for` loop will be for the columns. `for (int i = 0; i < 3; i++)`, and then we need an inner `for` loop: `for (int j = 0; j < 3; j++)`. And for each index within our 2D array at index of `i` and `j`, I will set it equal to an empty space: `board[i][j] = ' ';`. So when we call the `resetBoard` function, each element within this 2D array of characters will be an empty space – effectively clearing it.

So back within the `main` function, after resetting our board, let's print our board and fill in this function. So you can get creative with this. Here's one thing that I'll use: I'm going to print a space, a character, a space, a vertical bar, space, character, space, vertical bar, space, character. These three format specifiers are placeholders. The first character I'm going to display is our board at index of `[0][0]` – that is row 0, column 0 – followed by `board[0][1]`, then `board[0][2]`.

And with the next `printf` statement, let's display something like this: a newline, three dashes, a vertical bar, three dashes, another vertical bar, three dashes, then a newline.

Okay, so let's copy these, paste it once, and we need to change these indices. So with this third `printf` statement, these indices will be `[1][0]`, `[1][1]`, `[1][2]`. And then do this again – copy paste – `[2][0]`, `[2][1]`, `[2][2]`. Then at the end, I'll add a newline: `printf("\n");`.

All right, now back within our `main` function, we're going to create a `while` loop, and we'll surround our `printBoard` function within this `while` loop. So our condition is if `winner == ' '` – that means there currently is no winner – and after invoking the `checkFreeSpaces` function, the value returned does not equal 0.

So let's fill in this `checkFreeSpaces` function. Within the `checkFreeSpaces` function, let's declare a local variable `int freeSpaces = 9`. Then we need nested `for` loops: `for (int i = 0; i < 3; i++)`, `for (int j = 0; j < 3; j++)`. And within the inner `for` loop, we're going to write an `if` statement, and we are checking to see if our 2D array of characters `board` at index of `i` and `j` does not equal an empty space. If whatever spot we're on is currently occupied, we will take our `freeSpaces` local variable and decrement it by 1. Then outside of our `for` loops, we will `return freeSpaces`. If we return 0, that means the game is over – there's no more places a player can move.

So heading back to our `main` function, it will be let's say the player's turn to move first. So invoke the `playerMove` function, and we'll need to fill this in.

With the `playerMove` function, we will declare two local variables: `int x`, `int y`. And we will ask a user to enter in a row number and a column number of where they would like to move to. So using a `printf` statement: "Enter row number (1-3): ", and then use the `scanf` function to accept some user input. So this will be an integer, and use the address-of operator `&x`. So a user is going to enter in numbers 1 through 3 for which row that they need, but with arrays they always begin with 0, and a user is not going to know that. So with whatever the user types in, we will decrement `x` by 1 – so this gives us rows 0 through 2 technically. Then do the same thing with our columns: "Enter column number (1-3): " – address-of operator `&y` – then decrement `y`.

We will check to see if the coordinates that the user gave are occupied or not. So using an `if` statement, we will check to see if our board at index of `x` and `y` does not equal an empty space – that means that this spot is currently occupied by another character. So let's print something to let a user know: "Invalid move". Else: that spot is open – so take our board at index of `x` and `y`, set it equal to our player character: `board[x][y] = PLAYER;`.

So we're going to take all of this code and place it within a `do-while` loop. So write `do`, place your code that you just wrote within there, and our condition is: if our board at index of `x` and `y` does not equal an empty space – if the spot that the player would like to place their character is currently occupied, then we will ask them again to enter some coordinates. Then within our `else` statement, we need to `break` out of this `while` loop.

Okay, so that is everything for the `playerMove` function.

So then heading back to the `main` function, after the player moves, we will check to see if there's a winner: `winner = checkWinner();`. And we will fill in this function next.

So find the `checkWinner` function, and we need to check all of the different win conditions. So first we will check each row using a `for` loop. So this section of code we will check our rows. We'll need a `for` loop to iterate 3 times – one for each row: `for (int i = 0; i < 3; i++)`. So this `if` statement is going to get a little bit funky. We need to check each set of horizontal elements. So let's begin with `board[i][0]` – so that would be the top-left element – and we are checking to see if the character here is equal to this character: `board[i][0] == board[i][1]`. And we're checking to see if `board[i][0] == board[i][2]`. So here we're checking to see if this element is equal to this element and this element is equal to this element. If they're all consistent, we have a winner. So we will return whatever character is within one of these elements. Let's say this one: `return board[i][0];`.

This section of code will check all of the win conditions for each row. But now we need columns. So check columns, and we can copy most of this. So copy it and paste it, then we just need to change these indices around. So if `board[0][i] == board[1][i] && board[0][i] == board[2][i]`, then we will return whatever character is within `board[0][i]`.

So this section of code will check for any column win conditions.

Then next we have diagonals – there's only two. Check diagonals. So let's copy this section of code, paste it. So our indices are `[0][0]` is equal to `[1][1]` – `[1][1]` is in the middle – and `board[0][0]` is equal to `board[2][2]`. If so, then return `board[0][0]`. Then we have one more diagonal. So copy this, paste it, and here are the elements: if `board[0][2] == board[1][1] && board[0][2] == board[2][0]`, that is the top-right corner right here. So if we have a diagonal, we have a winner. So return `board[0][2]`.

Let's say if after checking all of these different win conditions there is no winner, then let's return an empty character: `return ' ';`. That means there currently is no winner.

So then head back to the `main` function. After invoking the `checkWinner` function, let's write an `if` statement to see if the game is over. So our condition is if `winner != ' '` – that means there is a winner – or after invoking the `checkFreeSpaces` function and the value returned is 0, then we will `break` out of this `while` loop.

This is everything done for the player. Now we need to create a section of code within our `while` loop for the computer. So copy this section of code and paste it, and this time it will be the computer's move: invoke the `computerMove` function, and we will need to fill in the `computerMove` function.

Within the `computerMove` function, the computer's move will be randomly generated, and to generate some random numbers we'll need a seed. So to create a seed to generate random numbers, invoke the `srand` function: `srand(time(NULL));`. And we will declare `int x`, `int y`. We will generate two random numbers between 0 and 2.

Now before we generate some random numbers, let's check to see if we even have any free spaces available. So our `if` statement is going to be: `if (checkFreeSpaces() > 0)`. Then we will generate some random numbers, and we'll do so within a `do-while` loop. So within this `do-while` loop, we will generate two random numbers between 0 and 2: `x = rand() % 3; y = rand() % 3;`. With our condition, let's check to see if the spot generated is even open: `while (board[x][y] != ' ');`. So we will keep on generating random numbers until there is an open space, then escape this `while` loop.

So if we find an open space, let's take our board at index of `x` and `y`, set it equal to our computer player: `board[x][y] = COMPUTER;`.

This is all within an `if` statement. Else if there are no more spaces available, we will invoke the `printWinner` function and pass in an empty space – this means that there is no winner, it's a draw.

Now let's fill in this `printWinner` function. This function is fairly easy: if `winner == PLAYER`, then we will print "You win!"; else if `winner == COMPUTER`, then we will print "You lose!"; else if there is no winner, then it's a tie: "It's a draw!".

Within the `main` function, we just have a few more things to add. So outside of our `while` loop, we will print our board and print the winner: `printBoard(); printWinner(winner);`.

So let's run this once. "Enter row number (1-3): " – let's say 1 and 1 – so I moved here, and the computer moved to row 3, column 2. Uh, let's say row 3, column 3. Okay, so I moved here and the computer is up here. So I moved to row 3, column 3, and our computer is at row 1, column 3. Uh, then I'll move to the middle – 2, 2 – and it looks like I won this round.

So let's try this again, and we will intentionally lose. 1, 1; 2, 1; 1, 2; 2, 2. And unfortunately it looks like I lost this time.

Let's attempt to tie, and it looks like it's a tie.

So it looks like this game is working. So what if we would like to ask the user if they would like to play again? We can easily place our code within a `do-while` loop.

So within our `main` function, let's create `char response`. And we will create a `do-while` loop. So take all of this code after the `do-while` loop – beginning with `resetBoard` – copy it, delete it, and then paste it within the `do-while` loop. At the top of our `do-while` loop, let's reset `winner` and `response`: `winner = ' '; response = ' ';`.

Then heading to the bottom of our `do-while` loop, let's ask if the user would like to play again. So after displaying the winner, let's create a prompt: `printf("Would you like to play again? (Y/N): ");`. And I'm just going to clear our buffer by using `scanf` and accepting a character just in case there is a newline character within our buffer. Then we will use the `scanf` function and accept a character after clearing our buffer, and we will use the address-of operator `&response`.

Now just in case somebody types in lowercase 'y', I would still like to count that as yes. So I'm going to take our `response`, set it equal to invoke the `toupper` function: `response = toupper(response);`. And with this condition, we will continue playing while our response is equal to the character 'Y': `while (response == 'Y');`. And at the end, let's print "Thanks for playing!".

Okay, let's run this one last time. All right, I win. "Would you like to play again?" I'll type in 'Y' for yes, and we have a new game. All right, it looks like I win. So this time I will exit by typing 'N'. "Thanks for playing!"

So yeah, everybody, that is a game of Tic-Tac-Toe. If you would like a copy of this code, I'll post this to the comments section down below. Hey, if you found this video helpful, you can help me out by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.
