# By Bro Code

Hey guys, in this video you're going to write your first C++ program, so sit back, relax, and well, enjoy the show. Hey, if you wouldn't mind, please like, comment, and subscribe—one like equals one prayer for the YouTube algorithm.

I'm going to tell you why you need to learn C++. C++ is a fast language, like really fast. It's commonly used in advanced graphics applications. A few examples would include Adobe applications, video editing software—anything that's graphics intensive. C++ is considered a middle-level language; therefore, it's commonly used with embedded systems, and most importantly, it's commonly used with creating video games. I like video games, like a lot.

Compared to other programming languages, you could say that C++ is a middle-level language. Programming languages tend to be on a spectrum. The higher level a programming language is, the more it resembles human language. Languages that are closer to being lower level resemble hardware instructions. Higher-level languages such as Python, Java, and C# are very easy to write with and to understand, but they tend to be slower. C++ and C take a little more effort to write, but they're very fast. They have the benefit of working closely with machine hardware while still somewhat resembling human language. Just a fair warning: there is a learning curve with C++, but if you can learn it, it's worth it.

There's two things you'll need to get started. One is a text editor. A few options include but are not limited to VS Code, Code Blocks, or even Notepad. VS Code and Code Blocks are also considered IDEs (Integrated Development Environments). They are a text editor as well as a workshop that contains a lot of useful developer tools. In this video, I'm going to show you how to download VS Code, but feel free to use any text editor that you're comfortable with. Secondly, we'll need a compiler. A compiler is a piece of software that will parse source code to machine instructions, and that's really it. If you're using Windows or Linux, you'll probably want to go with GCC. If you're running Mac, you'll probably go with Clang. Okay, Clang has a really cool logo—it's Blue-Eyes White Dragon.

So let's get started. Well, all right then, everybody. Now we are going to download VS Code, that text editor I was talking about. Head to this URL: `code.visualstudio.com`. Then select the correct download for your operating system. I'm running Windows; I'll select Windows, then I will open this. Read the agreement—yes, I actually did read it that fast. I accept the agreement. Next, next, next. I'll create a desktop icon—why not? Next and install. We might as well launch it. Finish.

In VS Code, there's two extensions I would recommend. Go to the left toolbar under extensions; we will look up `C/C++` and we would like to download this extension. Let's pretend that this wasn't already installed, so I'm going to install it. Then the next extension I recommend is Code Runner. Here it is, then just click this blue button to install it. Okay, let's close out of this.

We're going to create a new folder to hold our C++ projects. Go to the left toolbar, explore, open folder. I'll create a new folder on my desktop—new folder. I'll name this `C++ Projects`—that sounds good to me. Then select folder. Within this folder, we'll create a new file. I'll name this `hello world.cpp`. Make sure to get that `.cpp` extension at the end—that means it's a C++ file. Okay, we now have a C++ file to work with.

Now we just need to download that compiler that parses source code to machine instructions. There's a great set of instructions at this URL: `code.visualstudio.com/docs`. Let's head to C++. There's different installation instructions depending on your operating system. You'll be downloading GCC on Linux if you're running Linux, GCC on Windows for Windows, and Clang for Mac OS.

Downloading a compiler for Linux and Mac is actually really easy. I can cover that in like 30 seconds. Windows is a little more complicated. But let's begin with Linux. So all you're going to do is open up terminal and enter the following command: `gcc --version`. That will check to see if it's currently installed. If it's not, you enter this command in, then you install the GNU compiler tools by typing in this command right here, and that's all you need to do with Linux.

If you're on Mac, you'll download Clang. Open Terminal, type in this command. If Clang isn't installed, all you type is this command, and that's it. So pretty easy, right?

If you're using the Windows operating system, there's way more steps. So let's head to step three. We'll need to install MSYS2 64-bit. You can click this link to the installer. This is an executable. I'll open this. When it's done, click next, next, next. Wait for it. We might as well run this, then finish.

Now we will follow the installation instructions on this website. Under step five, we will type `pacman -Syu`. Type `y` then enter to proceed with the installation. Type `y` then enter again to confirm to proceed. Now we'll need to find this program from the start menu: MSYS2, then type this command: `pacman -Su`. Type `y` then enter to proceed with the installation.

Now we'll need to enter this command in. There's a lot to type here: `pacman -S --needed base-devel mingw-w64-x86_64-toolchain`. Then enter, then just hit enter. Proceed with the installation. Type yes, type `y` enter again, then give it a moment, then we can close out of this window.

We'll have to find the `bin` folder of MinGW-w64. It's likely going to be within your `C:` drive. Go to `C:\msys64\mingw64\bin`, then copy this address. We'll need to add that path to the Windows path environment variable. To do so, search settings—settings. We'll search "edit environment variables." Go to path, edit. Let's pretend that this wasn't here. I'm going to go to new, paste that address. Okay, okay. Close out of this window.

Just to be sure that our compiler is working and available, let's open up command prompt—command prompt. Then type in this command: `g++ --version`. Enter. Yeah, it looks like it's good to go. We have now successfully installed our compiler.

All right, everybody. Let's write our first C++ program. At the top of our C++ file, we are going to type `#include <iostream>`. `iostream` is a header file that contains functions for basic input and output operations. By writing `#include <iostream>`, we're including that header file. Then we have access to a whole bunch of useful input and output operations.

Now we'll need a `main` function. The `main` function is where the program begins. We'll type:

```cpp
int main() {
    // code
    return 0;
}
```

We begin the program by invoking the `main` function and read any code within the `main` function starting at the top and working our way down. At the end of our `main` function, we'll want `return 0`; then add a semicolon. If we reach `return 0`, that means there were no problems in this program. However, if one is returned, that means there was a problem—there was an issue. So place `return 0`; at the end of your `main` function.

What we'll do in this lesson is write some basic output. To write some output, you'll type `std::cout`. Contrary to what you might believe, in this case it doesn't mean sexually transmitted diseases; it means standard. Follow `std` with two colons, then type `cout`. `c` means character, `out` means output. Altogether, this means standard character output. We're going to display some characters as output.

Then follow `cout` with two left angle brackets (`<<`). These characters mean output—it's also known as the left shift operator when used with numbers. What characters would we like to display as output? Within quotation marks, let's write something. What's a food you like? I like pizza. I'll type that. Then follow this statement with a semicolon. At the end of statements, we add a semicolon. That lets the compiler know that this statement is done. It's sort of like the period at the end of a sentence—that's when you know the sentence is complete.

So I'm going to save this. I'll hold `Ctrl + S` or you can go to File > Save. Then click this button to run it. And there's my output: "I like pizza".

On the next line, I'll type `std::cout << "it's really good";`. Then I'll run this again. You can press this icon to clear your output. Uh-oh, we have a problem: "I like pizza it's really good"—all of this text is on one line.

What if you need the next line of text to be on the next line? When you need to move your cursor down to the next line, you can follow some string of text with left angle brackets for output: `std::endl` (that means end line). And I'll do the same for my second line. I'm going to save, clear my output, run this again. Yeah, there we go:

```txt
I like pizza
it's really good
```

Each line of text is on a different line. Another option for a new line that's better performance-wise is to add a newline character within single quotes: type `\n`. And let's replace that here as well. So I'm going to save, clear my output, run this again:

```txt
I like pizza
it's really good
```

Adding a newline character does the same thing and it's better performance-wise. However, the benefit of using `std::endl` is that `std::endl` will flush the output buffer. Really, you can use either one, but I thought that might be a nice trick to show you.

Now you can write a comment. A comment is ignored by the compiler. To write a comment, you use two forward slashes: `// this is a comment`. Comments are used for yourself for notes, or for notes for another developer. So if I were to run this again, this comment is ignored—it's not used as output or anything like that.

If you need a multi-line comment, you type `/*` wherever you need your comment to end, you'll place `*/`. Again, this is a multi-line comment, and you can see that all of this is ignored as well. So comments are used as notes for yourself or for other developers.

Yeah, that's a quick introduction to getting started with C++. I'll post this code in the comment section down below if you would like a copy. Hey, if you enjoyed this video, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

Hey guys, I'm going to explain what variables are. A variable—you probably remember from middle school math class—is a representation of some number or value. There are two steps to creating and using a variable: declaration and assignment.

We'll begin with declaration. To declare a variable, we need to list the data type of what we're storing exactly. In programming, you can store more than just numbers; you can store characters, even whole sentences, etc. Let's work with whole numbers. To store a whole number, we will type `int` (for integer). Then we need a unique identifier for this variable. For now, let's just say `x`. We're used to working with like `x` and `y` in math class, right? We will end the statement with a semicolon. This step is declaration.

Now to assign a variable, you take the variable's name (that unique identifier), then we will set this equal to some number. Since we declared this variable as an `int`, it will store an integer—maybe like `5`. Now this variable behaves as if it was the value that it contains; it will behave as if it was the number `5`.

Then to display a variable, we can use standard output: `std::cout << x;`. And let's see what we have—there's our value `5`. This first step is declaration; the second step is assignment.

The nice thing about doing this in two steps is that you can later assign your variable a value. If you know what value you would like to give your variable right away, you can do that at the beginning of your program. You could combine both of those steps: `int x = 5;` and that would do the same thing. In cases where you don't know what value you would like to give a variable, you could assign it later, such as when you accept user input—you don't know what the user is going to type.

So let's create another `int y = 6;` then let's display whatever `y` is. I'll add a new line. Let's copy this, paste it. Okay, `x` is `5`, `y` is `6`. We could even do something like this: let's say `int sum = x + y;` then we'll display whatever our `sum` variable is: `std::cout << sum;`. The sum of `x + y` is `11`.

Now there's different data types depending on what you need to store in a variable exactly. The `int` data type stores a whole integer. Let's think of a few examples of whole integers. What about an age? That's typically a whole number: `int age = 21;`. Let's think of two more examples. What about a year: `int year = 2023;`. How about days: `int days = 7;`.

The `int` data type can only store a whole number. With days, what if we assign this a value of `7.5`? Let me show you what happens. All right, I will display `days`. All right, that decimal portion is truncated. When I display `days` and we attempt to assign `7.5`, well this variable can't store that decimal, so it's truncated.

If you need a number that includes a decimal portion, there's a different data type for that, and that is a `double`. This is a number including decimal. A few examples of a `double` would be maybe a price—there's dollars and cents: `double price = 10.99;`. What about a GPA (a grade point average) that includes a decimal: `double GPA = 2.5;`. Uh, then maybe a temperature: `double temperature = 25.1;` (I guess this could be either Celsius or Fahrenheit). Then let's display maybe `price`: `std::cout << price;`. Yeah, and that decimal portion is not truncated, much like what you see with whole integers. If you need a number that includes a decimal portion, use a `double`.

Now we have the `char` data type that stores a single character. Type `char`. Maybe we're working with student grades. I'll name this variable `grade` equals—then to store a single character, you use single quotes: `grade = 'A';`. This student has an A.

Two more examples. What about an initial—singular, not initials: `char initial = 'B';`. So I'm going to display `initial`: `std::cout << initial;`. Okay, we have our single character of `B`. Now check this out: what if I attempt to store more than one character? I'll add `C`: we have a warning—we have an overflow in conversion from `int` to `char`. So what's displayed is the last character, just `C`. So `char`s can only store a single character.

Here's one more example of a `char` data type. What if we're working with currency? What type of currency will we work with? `char currency = '$';`. If we're working with a different type of currency, we could change this to a different symbol. Yeah, that's the `char` data type—it stores a single character.

Next on our list is Boolean. A Boolean variable has only two states: `true` or `false`. To create a Boolean variable, you type `bool`, then a variable name. So these are applicable to anything that has two states. What if somebody is a student? They're either a student or not a student: `bool student = true;`. If they're not enrolled in classes or they graduated, you could set to be `false`.

Think of a light switch—the light switch can either be on or off. You could say a light switch is Boolean—there's only two states, true or false. How about `bool power = true;`? Is something powered on or not? If it's turned off, that could be `false`. Maybe we have a store and we need to mark if something is for sale or not—like is it available? `bool forSale = true;`. If an item isn't for sale (it's not available), we could set this to be `false`. So that's the idea behind Boolean values—it has two states: true or false.

The last data type I'll cover is strings. A `string` is technically an object that represents a sequence of text. Think of it as the `char` data type but we can store more than one character—even whole sentences like a name or an address. Strings are provided from the standard namespace. To declare a `string`, we would type `std::string` then a variable name. What about just `name`? Like we're storing a user's name. Place your text within a set of double quotes, then why don't you type your first name. Then we will store that within this variable `name`. Then to test it, let's display it: `std::cout << name;`. And there is your first name.

Let's create a couple more examples. What about a day of the week: `std::string day = "Friday";`. What about food: `std::string food = "pizza";`. I'll store this series of text as a string. Then maybe an address: `std::string address = "123 Fake Street";`.

Basically speaking, a `string` is a type of object that represents a sequence of text, such as a name, a day, an address, etc.

Now I'm going to show you how we can display a variable along with some text. I would like to display `"hello "` then whatever your `name` is. I will type what is known as a string literal—we're literally printing a string `"hello "`. Follow this string of text with a variable—my variable `name` is good. Then let's display it: `std::cout << "hello " << name;`. Then whatever your first name is. But you do have to pay attention to spacing. After my word "hello", I'm going to add a space there: `"hello "`. Then let's display our age. So I'm going to add a newline character: `std::cout << "you are " << age << " years old";`.

There: "hello bro you are 21 years old". Uh, make sure to pay attention to the spacing as well because it's easy to mess that up.

All right, so those are variables. We covered a few of the basic data types, but there's more advanced data types once we gain a little bit more experience with this that I'll cover. We have `int`s which store a whole number, `double`s which are numbers that include a decimal portion, `char`s are single characters, `bool`s are either `true` or `false`, then `string`s represent a sequence of text. An important note with strings is that you can include numbers, but they're treated differently.

So yeah, those are variables in C++. Your assignment is to, in the comment section, post an integer variable, a double, a character, a Boolean, and a string. Think of some examples—preferably some examples that I may have not covered already. That would be good practice. Well yeah, and that's an introduction to variables in C++.

---

All right, welcome back everybody. In this video we're going to discuss the `const` keyword. The `const` keyword specifies that a variable's value is constant. It tells the compiler to prevent anything from modifying it, so that it's effectively read-only.

Here's an example: let's create a program to calculate the circumference of a circle. We'll first define the variables that we'll need. We have `double pi = 3.14159;` then we have `double radius = 10;` (pick some radius). Then `double circumference = 2 * pi * radius;`. Then we will display our circumference: `std::cout << circumference << " cm";`.

Our circumference is `62.83` cm. Any variable we do not want to be able to be changed at all, we can turn into a constant. Let's say that somebody goes into our program and changes `pi` to a different number like `42069`. Well then this is going to change the result of our program; we may have not realized that somebody changed the value of `pi` to `42069`. So any variable you do not want changed, you can prefix this keyword: `const double PI`.

Now a common naming convention for constants is to make all of the letters uppercase. So let's change `PI` from lowercase to all uppercase, and we'll need to make that change here as well. Now let's try and change `PI` to `42069` again, then see what happens. Okay, we have an error: assignment of read-only variable `PI`. So by including constants, it adds some data security. We can't normally change any value that's a constant.

A couple other examples of variables that you could turn into constants could be maybe the speed of light—maybe you have a physics calculator. So `const double LIGHT_SPEED = 299792458;` (the speed of light in meters per second). Let's think of one more example. Perhaps you're working with screen resolutions: we have `const int WIDTH = 1920;` then `const int HEIGHT = 1080;`. These may be a few examples of variables you do not want to be changed or altered at all—you only want them to be read-only.

Yeah, that's a `const`, everybody. It's a keyword that will modify a variable or some value so that it's read-only and can't be changed. You should use constants as often as possible only if you know that a variable is not going to be changed at all. Your assignment is to think of a constant and post in the comment section.

Hey, if you're enjoying the series, please be sure to smash that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

Hey everyone, I have a quick video on namespaces. A namespace provides a solution for preventing name conflicts, especially in larger projects. Each entity needs a unique name. A namespace allows for identically named entities as long as the namespaces are different.

Now what the heck does that mean? Suppose we have variable `int x = 0;`. Each variable needs a unique name. I couldn't create a second variable named `x` and give this a different value. If I were to compile and run this program, we would run into an error: redefinition of `int x`. So each entity needs a unique name. But if we use namespaces, then two or more entities can share the same name.

To create a namespace, let's do so outside of the `main` function. I will type `namespace first {` then a set of curly braces. I could create a different version of `x`—I'll give this a different value like `1`. Well this would run and compile just fine. You can have different versions of the same variable as long as they're within a different namespace.

Just for fun, let's create a second namespace: `namespace second { int x = 2; }`. This is also valid.

So just to demonstrate a few things, I'm going to display what `x` is. If I don't explicitly state what namespace we're using, we will use the local version of an entity. If I display `x`, `x` would be `0`. If I would like the version of `x` that is found within the `first` namespace, I would take that entity (in this case `x`) and prefix the namespace—let's say `first::x`. The two colons is known as the scope resolution operator. I'm referring to the version of `x` that is found within the `first` namespace, and that version of `x` has a value of `1`. If I need the value of `x` found within the `second` namespace, I would precede that entity with the `second` namespace followed by the scope resolution operator. So that version of `x` is `2`.

So entities can have the same name as long as they're within a different namespace.

Now one line that you may see is `using namespace first;`. If we have some entity without a prefix of the namespace, it's assumed that we're using the entity found within that particular namespace. So if I was to display `x` while we're `using namespace first`, `x` would be `1`, and I don't need to add that prefix. But if I need `x` found within the `second` namespace, I would still need to prefix it with `second::x`—that's `2`. If I changed `using namespace second;`, it's implied we're using the `second` namespace, and I don't need that prefix for `2`, but I still would if I need `x` from the `first` namespace—`first::x` is `1`.

Now there's this evil line called `using namespace std;` (for standard). Now the reason that people include this line is to save a little bit of typing. If we're `using namespace std;`, we don't need to include that prefix when we declare strings or we display output with `cout`. Just for example, like this would still compile and run. However, the standard namespace has hundreds of different entities—let me show you: standard. There's a high likelihood of a naming conflict. For example, we have an entity named `data`. One alternative is that we could say `using std::cout;`—that will cut down on some of the repetitions—or `using std::string;`. It's a safer alternative to `using namespace std;`.

In the future, I'm not going to be `using namespace std;` because I would like to steer people away from that. But just in case you see that line, you know what it's there for.

So in conclusion, a namespace provides a solution for preventing name conflicts. Each entity needs a unique name, and namespace allows for identically named entities as long as the namespaces are different. So those are namespaces.

Hey, if you're enjoying this series, let me know by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

Hey everyone, in this topic I'm going to explain `typedef`s and type aliases. Now `typedef` is a reserved keyword used to create an additional name for another data type—kind of like a nickname. It's a new identifier for an existing type. One of the reasons that people use `typedef` is that it helps with readability and reduces typos.

Here's an example. In this example, I'll need to include this header file: `#include <vector>`. Suppose we have this very long data type and I would like to give it a nickname, an alias. I would type the keyword `typedef`, then list the original data type. So we're used to strings, ints, doubles—well here's a really complicated one (and of course I don't expect anybody to know this at this level yet): `std::vector<std::pair<std::string, int>>`. This is one really long data type—this could be a data type for a pair list. But I don't want to have to type all of this. So what I could do is give this data type an alias using this `typedef` keyword. After the original data type, I'll come up with a new name, a new identifier—let's say `pairlist_t`. That's a lot easier to write than all of this for the data type. A common convention when using the `typedef` keyword: the new identifier usually ends with `_t` for type.

Now suppose I declare a variable of this data type: `std::vector<std::pair<std::string, int>> pairlist;`. In place of using the original data type, we can use the new identifier `pairlist_t`. So that's one of the main benefits of using the `typedef` keyword—we can give a new identifier to an existing data type. It helps with code readability and helps reduce typos.

This data type is way beyond our level of understanding right now. Let's try some simple examples. I'll turn this line into a comment, then get rid of that.

Let's create a `typedef` for standard strings: `typedef std::string text_t;`. In place of using `std::string` as the data type, I'll create a new identifier for this data type as maybe just `text_t`. If I need to create a string, I could use this new identifier in place of saying `std::string`. Then maybe `std::string firstName;`—I can replace the data type with the new identifier if I choose to: `text_t firstName;`. And I'll set my first name equal to whatever my first name is (feel free to set it to your own first name). And this variable behaves exactly like a string. So let's display it: `std::cout << firstName;`. And then we should have our first name. Yeah, there we are.

Okay, now let's try this with an integer: `typedef int number_t;`. We list the old data type `int`. Let's create an identifier for `int` as `number_t`—that's more descriptive. Although it's more to write technically, in place of using the `int` data type, I could use `number_t` and this is technically an integer. Uh, let's say `age`, then make up some age. `std::cout << age;` then I will add a new line. Yep, we have our first name and our age.

Now `typedef` has largely been replaced with the `using` keyword. That's because the `using` keyword works better with templates, which is a topic for another video. So in place of using `typedef`, I recommend using the `using` keyword. So I'm going to turn these lines into comments now. If we were to use the `using` keyword, we would type `using text_t = std::string;`. Then let's do that with number: `using number_t = int;`. And that would work the same—we have our first name and our age.

The `using` keyword is more popular than `typedef` nowadays just because it's more suited for templates, and like I said, that's a topic for another video.

All right everybody, that is the `typedef` keyword and type aliases. `typedef` along with the `using` keyword—they're used to create an additional name, an alias or nickname, for another data type. It's a new identifier for an existing data type. It helps with readability and it reduces typos. However, you should really only be using the `typedef` and `using` keywords when there is a clear benefit.

So yeah, that is `typedef`s and type aliases. Your assignment is to post a `typedef` in the comment section down below. And well yeah, those are `typedef`s and type aliases in C++.

---

All right everybody, welcome. We are going to discuss arithmetic operators. Arithmetic operators return the result of a specific arithmetic operation, such as addition, subtraction, multiplication, and division.

Let's say we have 20 students: `int students = 20;`. If a new student joins our class, we would like to add one student. Well, if we're working with the variable, we could say `students = students + 1;`. Then we could display this: `std::cout << students;`. The current number of students that we have are `21`.

There is a shorthand way of writing this too. In place of saying `students = students + 1;`, we could shorten this to `students += 1;`. That would do the same thing—`21`. If we need to add two students, this would be `students = students + 2;` or `students += 2;`. Then we have `22` students.

If you need to add one to a variable, you could also use the increment operator. This is another option and the preferred way if you only need to add one. You would say `students++;`—we now have `21` students. You tend to see this in a lot of loops, which we'll cover later.

Okay, now we have subtraction: `students = students - 1;`—there are now `19` students. We could shorten this to `students -= 1;`—there are `19` students. If you need to subtract two, we could say either `students = students - 2;` or `students -= 2;`—that would do the same thing. There are `18` students. Another option is the decrement operator. If you need to decrement a variable by one, you would say `students--;`—this only subtracts one from a variable. There are `19` students. So that's subtraction.

To use multiplication, you use an asterisk (`*`). I'm going to double the amount of students that we have: `students = students * 2;`—there are `40` students. Or we can shorten this to `students *= 2;`—and again there are `40` students.

For division, you use a forward slash (`/`). I'm going to divide our class in half: `students = students / 2;`—there are `10` students. The shorthand way is `students /= 2;`—there are `10` students.

Now check this out: we have `20` students. What if I divide students by `3`? We're working with an `int` variable, so this variable can't hold any decimal portion. `20 / 3` is `6`, so any decimal portion is lost—it's truncated. But if we change `students` to be a `double`, well then that decimal portion is retained: `6.66` repeating.

If you need the remainder of any division, you can use the modulus operator (`%`). Let's create a new variable: `int remainder = students % 2;`. We'll divide our group of `20` students into groups of two. Then I'll display the remainder. Okay, `20` divides by two evenly, so there's no remainder. But what if we divide students by `3` and get the remainder? Our class of students is being divided into groups of three for maybe like a project, but `20` doesn't divide by three evenly. Therefore our remainder is `2`—there will be six groups of three students and one group of two students.

Now using the modulus operator is a great way to find out if a number is even or odd. Take some value or variable you would like to check: `number % 2`. If that number divides by two evenly where the remainder is `0`, well it's even. If the remainder is `1`, well then it's an odd number. `21` doesn't divide by two evenly. So that is the modulus operator—it gives you the remainder of any division.

These arithmetic operators have an order of precedence. We resolve any arithmetic operations that are first within parentheses, then multiplication and division, then lastly addition and subtraction. Perhaps we have this formula: `students = 6 - 5 + 4 * 3 / 2;`. So what do we solve first in this equation? We would check any parentheses first, which there aren't any. Then we resolve any multiplication and division. So let's go through this: we have some multiplication here—we would resolve `4 * 3` first—that is `12`. Then we have some division: `12 / 2` is `6`. Then any addition and subtraction: `6 - 5` is `1`, `1 + 6` is `7`. And let's check to see if that's right. So `students` should be `7`. Yep, `students` is `7`.

Now you can force operator precedence by surrounding some part of your equation with parentheses. I'll surround this part of the equation with a set of parentheses. The new result is `-7`.

Well yeah everybody, those are some basic arithmetic operators. They return the result of a specific arithmetic operation. Hey, if you would like a copy of this code, I'll post this in the comment section down below and pin it to the top. And well yeah, those are some basic arithmetic operators in C++.

---

Hey, what's going on everybody? In this video I'm going to explain very basic type conversion. Type conversion is the conversion of a value of one data type to another. Two ways in which we can do this are implicit and explicit. Implicit is done automatically; if done explicitly, we precede a value with the new data type within a set of parentheses—you list the new data type, put it before a variable or a value.

Let's perform an implicit cast. Suppose we have variable `int x = 3.14;`. Integers can only hold a whole number. If I were to display `x`: `std::cout << x;`—well the value is `3`—we truncated the decimal portion and implicitly converted this number into an integer.

What if `x` was of the `double` data type? `double x = 3.14;`—well then we would retain that decimal portion. What would happen if I cast `3.14` as an integer then assigned it to a variable? Before the value, add a set of parentheses, then the new data type. I will convert `3.14` to an integer, then store it within this `double x`. `x` now equals `3`—it's a whole integer. That is one example of implicit and explicit type conversion.

Here's a few other examples. I have `char x = 100;`. If I were to display what `x` was: `std::cout << x;`—well we will implicitly cast this number `100` as a character. We'll convert it using the ASCII table to whatever its equivalent is. The number `100` converted to a character is the letter `d`.

Let's try an explicit cast. I will display the number `100` explicitly cast to a character: `std::cout << (char)100;`. And that value is the letter `d` as output.

How is this useful? Suppose we have an online exam. We have to give the user a score: how many questions did they get right divided by how many questions were total. Let's write something like this: `int correct = 8;` (the user has eight questions that are right), `int questions = 10;` (there are 10 total questions). I need to calculate the score as a percentage. We could say `double score = correct / questions * 100;`. Then let's display whatever the result is: `std::cout << score << "%";`. `8 / 10` is `.8`, right? Times `100` that should give us `80%`. Uh, we have `0%`. Well that's because we're using integer division. `questions` is of the data type `int`—when we're dividing `8` by `10`, we're truncating that decimal portion, getting rid of it, then multiplying whatever remains by `100`. I'm going to explicitly cast `questions` as a `double` of the `double` data type, and we should retain that decimal portion: `double score = correct / (double)questions * 100;`. Yeah, there we go—`80%`.

Where you'll use type conversion really varies, but you should be aware that you can do it, such as when using integer division. So yeah, that's type conversion in C++. Hey, if you're enjoying this series, let me know by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

All right, let's get started everybody. In this video I'm going to show you how we can accept some user input in C++. We're familiar with `std::cout` followed by the insertion operator (`<<`). Well, to accept some input we would type `std::cin` for character input, followed by the extraction operator (`>>`).

Here's a demonstration. Let's ask a user for their name. I'll create a string variable: `std::string name;`. Then I'll create a prompt which will ask the user what their name is: `std::cout << "What's your name? ";`. Then to accept some user input, we would type `std::cin >> name;`. At the end of our program, let's display what the user's name is: `std::cout << "Hello " << name;`.

Okay, we're going to have one problem though. If we're using VS Code as our text editor, we need to begin using the terminal tab. Previously we've been using output, so I can't actually type in anything to this 'cause it's well, output. If you're using VS Code, this is what we'll need to do. If you're not, you can skip the step. We're going to go to File > Preferences > Settings. Look up "Code Runner", then we are looking for "Run in Terminal", which is right about here—check that. Close this tab. Let's stop this from running and we'll run it again.

Okay, here we go: "What's your name?" I'll type in my first name, hit enter. "Hello bro" or whatever your first name was.

This time let's ask a user for what their age is. I'll store this within a variable named `age`: `int age;`. `std::cout << "What's your age? ";`, `std::cin >> age;`. `std::cout << "You are " << age << " years old";`. And I think we'll need some newline characters right about here—just one. Okay, this should work.

Let's try it: "What's your name?" I'll type in my first name, hit enter. "What's your age?" I'll make up an age—I like to think that I'm 21 still—hit enter. "Hello bro, you are 21 years old."

So that's how to accept some user input. You can use `std::cin` for character input. But there's just one problem though: if you type in a string that has spaces, well once we hit a space, we stop reading that string.

This time let's ask a user to type in their full name. Okay: "What's your full name?" "Bro Code". "What's your age?" "Hello bro, you are 0 years old."

If we need to read a stream that could contain spaces, there's a function that we can use to help us with that—that is the `getline` function: `std::getline(std::cin, name);`. Now we should be able to type in a string including any spaces. "What's your full name?" Type in your own first name and last name, hit enter. "What's your age?" I'll type in 21. "Hello bro code, you are 21 years old."

If you need to accept a string that includes any whitespace, you're better off using the `getline` function. And if you forget, I'll post this in the comments section so you can always take a look at it if you don't remember.

Okay, there's just one issue with this though. I'm going to move the second question above the first. Let's take a look to see what happens. "What's your age?" "21". "What's your full name?" "Hello, you are 21 years old."

Here's the issue: if we accept some user input with `std::cin` followed by `getline`, well in our input buffer there's a newline character, and we don't pick up that newline character. When we reach the `getline` function, it accepts the newline character that's still within the buffer. So to prevent that from happening, there's one change that we can make to the `getline` function. After `std::cin`, add this extraction operator: `std::ws` (for any whitespace). This portion will eliminate any newline characters or any whitespace before any user input.

So let's try this again: "What's your age?" I'll type in 21. "Type in your full name." And there we go: "Hello bro code, you are 21 years old."

So yeah everybody, that's how to accept some user input. Basically you can just use `std::cin` followed by the extraction operator, but if you need a string that could include spaces, I recommend using the `getline` function. So yeah, that's how to accept some user input in C++. Plus, if you would like a copy of all this code, I'll post this in the comment section down below. And well yeah, that's how to accept some user input in C++.

---

Hey guys, in this video I'm going to show you eight useful math-related functions in C++. Let's begin by creating three variables: `double x = 3;`, `double y = 4;`, then `double z;` (we will declare this but not assign it).

The first useful math-related function is the `max` function, which will return the greater of two values or variables. I'll assign the result within `z`: `z = std::max(x, y);`. Then let's display the result: `std::cout << z;`. The greater number between `3` and `4` is well, you guessed it, `4`.

Alternatively, there's the `min` function: `z = std::min(x, y);`. So the minimum between these two values would be `3`. So that's `max` and `min`.

Now the rest of these functions are found within the `cmath` header file. At the top of our file, let's include `#include <cmath>`.

We have the `pow` function to raise a base to a given power: `z = pow(2, 3);`—`z` would be `8`. `2` to the power of `4` would be `16`. That's the power function.

Then we have square root: `z = sqrt(9);`. What's the square root of `9`? Well, the square root of `9` is `3`.

Then we have absolute value: `z = abs(-3);`. If you place a negative number within the absolute value function, it will give you the positive version of that number—how far it is away from zero. So `-3`—the absolute value of `-3` would be `3`. That is the absolute value function.

Next we have the `round` function. Let's change `x` to `3.14`: `z = round(x);`. `3.14` rounded would be `3`.

If you need to round up, there's a ceiling function: `z = ceil(x);`—ceiling means ceiling. Let's round `x`—`x` rounded up is `4`.

Alternatively, there's the `floor` function which will always round down. Let's change `x` to `3.99` to test it: `z = floor(x);`—`x` rounded down is `3`.

So yeah everybody, that is a super quick video on a few useful math-related functions. If you head to this URL: `cplusplus.com/reference/cmath/`, there's a lot more useful math functions that you may be interested in. But we just covered a few of the basics.

In the next topic, we're going to create a practice program to find the hypotenuse of a right triangle. So yeah, those are a few useful math-related functions in C++.

---

Okay everybody, this is going to be a practice project to calculate the hypotenuse of a right triangle, which we can find with this formula: `c = sqrt(a² + b²)`.

We'll begin by declaring our variables: `double a;`, `double b;`, `double c;`. Make sure you include `cmath` as well, because we'll be using the power function as well as the square root function.

At this point we'll accept some user input for sides `a` and `b`: `std::cout << "Enter side a: ";`, `std::cin >> a;`. Then we'll need side `b`: `std::cout << "Enter side b: ";`, `std::cin >> b;`.

We can handle this formula step by step. We could reassign `a` equal to `pow(a, 2)`, `b` equals `pow(b, 2)`, side `c` equals `sqrt(a + b)`. Then at the end we will display whatever side `c` is: `std::cout << "Side c: " << c;`.

Okay, let's try this. Enter side `a`: I'll type in `3`. Side `b` will be `4`. Side `c` is `5`.

We could shorten this code too. We could say `c = sqrt(pow(a, 2) + pow(b, 2));`. Then we no longer need these two lines. That's another way of writing it in less lines of code.

Let's try this again. This time side `a` will be `4`, side `b` will be `5`. Side `c` is `6.4`.

So yeah everybody, that's a simple practice project just to get us used to accepting user input as well as some math-related functions. If you would like a copy of this program, I'll post this in the comment section down below. And well yeah, that's a simple practice project in C++.

---

All right guys, we are on if statements. With an `if` statement, you do something if a condition you set is true. If not, then don't do it. It's as simple as that.

We'll ask a user what their age is. If their age is greater than or equal to `18`, they'll be allowed into our site. If they're under `18`, well we won't let them in.

Let's declare variable `age`: `int age;`. Then we'll create a prompt: `std::cout << "Enter your age: ";`, `std::cin >> age;`.

Okay, this is how to write an `if` statement. You type `if`, then a set of parentheses, then a set of curly braces. If some condition within the parentheses is true, you perform some subset of code.

We are going to check if `age >= 18`. Greater than or equal to is a comparison operator. There's other comparison operators such as less than or equals to, less than, greater than. If you need to compare if two values are equal, you use two equal signs (`==`). You don't want to say `=` because then you're setting `age` equal to `18`—equals is the assignment operator.

So let's check to see if `age >= 18`. Then we'll print a message: `std::cout << "Welcome to the site";`.

Okay, let's try this. Enter your age—let's say that I'm `12`. Well it doesn't do anything since this condition evaluated to be false. We skip over this body of code. If it were true, then we execute it. This time my age is `21`, I hit enter: "Welcome to the site".

If you would rather do something else if a condition is false, you can use an `else` statement. An `else` statement you will place at the end—there is no condition. `else` we will print: `std::cout << "You are not old enough to enter";`.

Okay, let's try this again. Enter your age—I'll say that I'm `12`: "You are not old enough to enter". That's an `if` statement: if some condition is true you do something, if not you can do something else or nothing at all.

There are more conditions you can check by using an `else if` statement. We can check another condition by adding `else if`. If this condition is false, check this `else if` condition. Uh, let's check to see if `age < 0`—that means somebody hasn't been born yet: "You haven't been born yet".

Okay, now check this out. Let's say that my age is `-10` and I hit enter: "You haven't been born yet". Since this condition was false, we skip the section of code, then we check the `else if` statement. Since this condition was true, we execute this body of code, then skip over the `else` statement.

Let's add one more `else if` statement: `else if (age >= 100) { std::cout << "You are too old to enter this site"; }`. Okay, enter your age. I am `120` years old, I hit enter. "Welcome to the site"—we check these conditions one by one starting from the top. We stated that our age was `120` years old. Even though we were expecting to execute this body of code, we instead executed this body of code within the `if` statement. That's because our age was technically still greater than or equal to `18`. So the order of your `if` and `else if` statements does matter—it makes a difference.

If we need to execute this body of code if somebody's age is greater than or equal to `100`, well then we should probably move that to the top, then turn it into an `if` statement: `if (age >= 100) { ... } else if (age >= 18) { ... }`. Let's try this one more time. Enter your age—I am `120` years old, I hit enter: "You are too old to enter this site".

So yeah, that's an `if` statement. You do something if a condition is true. If not, then you don't do it. If you would rather do something else, you can use an `else` statement. If there's other conditions you would like to check before reaching the `else` statement, you can use an `else if` statement, and there's really no limit to these.

If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, those are `if` statements in C++.

---

All right everybody, today we're going to discuss switches. A `switch` is an alternative to using many `else if` statements. It compares one value against many matching cases.

Here's an example of what you don't want to do. I have this program. We have variable `month`—`month` is of the integer data type. The user will type in a number `1` through `12` to represent the month. If `month == 1`, it is January. `else if (month == 2)`, it is February. `else if (month == 3)`, `4`, `5`, so on and so forth. This is what you don't want to do because it's inefficient. It's how the game Yandere Simulator was created—if you know what that is.

A better solution would be to use a `switch`. This is how to write one. I'm going to delete all of this. We will type `switch (month) {` curly braces. What value would we like to examine against matching cases? Let's examine our `month`.

To write a case, we would type `case` then the value. Let's check to see if `month == 1`. So `case 1:` on the next line, what we want to do if `month == 1`. Let's display a message: `std::cout << "It is January";`. At the end of this case, add `break;` to break out of the switch. So that is `case 1`. Let's work on `case 2`: `case 2: std::cout << "It is February"; break;`. I think the rest is self-explanatory. I'll speed up the footage—we have our 12 cases, 1 through 12, each case corresponding with a month of the year.

Let's run this. Enter the month—let's say that the month is `4` for April: "It is April". One more time—the month is `12`: "It is December".

So a `switch` is an alternative to using many `else if` statements. It's more efficient and easier to read.

If there are no matching cases, we can execute a `default` case. Type `default:` then what would we like to do? `std::cout << "Please enter in only numbers 1 through 12";`. Enter the month—uh, let's type `42`: "Please enter in only numbers 1-12". So the `default` case is kind of like the `else` statement. If there are no matching cases, we execute whatever is within the `default` case.

Let's try one more example. This time we'll have a user enter in a character—a letter grade. We'll display a custom message depending on what grade they have. `char grade;` `std::cout << "What letter grade: ";` `std::cin >> grade;`. Then we'll create a `switch`: `switch (grade) {`. We're examining our letter grade against matching cases.

The first case will be the character `'A'`. What will we display if somebody receives an `A`? `std::cout << "You did great"; break;`. `case 'B': std::cout << "You did good"; break;`. `case 'C': std::cout << "You did okay"; break;`. `case 'D': std::cout << "You did not do good"; break;`. `case 'F': std::cout << "You failed"; break;`. Then let's add a `default` case: `default: std::cout << "Please only enter in a letter grade A through F";`.

Let's try it. "What letter grade?" I received an `A`: "You did great". "What letter grade?" `F`: "You failed". Then let's test our `default` case. "What letter grade?" `pizza`: "Please only enter in a letter grade A through F".

So yeah, that's a `switch` everybody. It's an alternative to using many `else if` statements. It's more efficient and easier to read. Your assignment is to create a `switch` and post it in the comment section. And well yeah, those are `switch`es in C++.

---

Hey guys, in this video we're going to create a simple calculator program. Now that we know how switches work, this will be a very simple program.

Let's begin by declaring our variables at the top. We'll need a character for an operator: we'll name this `op`. The operator will be either addition, subtraction, multiplication, or division. `double num1;`, `double num2;`, `double result;`.

This next part isn't necessary, but I'm just going to add one line of text when we begin the program. I'll add a bunch of asterisks: `std::cout << "********** Calculator **********\n";`. Wherever my program ends, I will create another line of asterisks. And I can get rid of that newline character. Our code for our program will be within these two lines of output.

Let's ask the user what operand they would like: `std::cout << "Enter either +, -, *, or /: ";`, `std::cin >> op;`. `std::cout << "Enter number 1: ";`, `std::cin >> num1;`. Let's copy these two lines, paste them, change one here and here: `std::cout << "Enter number 2: ";`, `std::cin >> num2;`.

Now we need a `switch`: `switch (op) {`. We're examining our operator against matching cases.

The first case will be addition. Make sure the operand is within single quotes because it's a character. If the user wants to add two numbers: `case '+': result = num1 + num2;` then display the result: `std::cout << "Result: " << result << "\n";` then `break;`.

Then we need a case for subtraction: `case '-': result = num1 - num2; break;`. Multiplication: `case '*': result = num1 * num2; break;`. Division: `case '/': result = num1 / num2; break;`.

What if somebody doesn't type a valid operator? Let's add a `default` case: `default: std::cout << "That wasn't a valid operator\n"; break;`. I'll add a newline too.

Okay, we are good to go. Let's save, run this.

Calculator: let's add two numbers. Enter number 1: `1.23`. Enter number 2: `3.14`. The result is `4.37`.

Let's run this again. We will subtract two numbers. `1.23 - 3.14` is `-1.91`. Let's multiply two numbers. `1.23 * 3.14`—that's `3.8622`. Now we will divide two numbers. `1.23 / 3.14`—that is `0.39172`.

Let's type in an operator that's not valid—how about `w`? Enter number 1: `1.23`, `3.14`. "That wasn't a valid response." Actually, I think it would be better if we said "That wasn't a valid operator."

All right everybody, that is a simple calculator program in C++ using a switch. If you would like a copy of this code, I'll post this in the comment section down below. If you're enjoying this series, please let me know by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

Okay guys, we are talking about the ternary operator, which is represented by a question mark followed by a colon. It's a replacement to using an `if-else` statement. You write a condition, then add a question mark—kind of like you're asking a question: is something true? If that condition is true, we can do some code. If it's false, we do some other code.

Here's an example. We have a grade: `int grade = 75;`. If `grade >= 60`, I'll output "You pass"; else will output "You fail". My grade is `75`, therefore I pass.

Another way of writing this is to use the ternary operator. First we write a condition. So let's get rid of this `if` statement. After our condition, we'll add a question mark. Now parentheses are optional. Then we write some expression: `std::cout << "You pass";`—we do this if our condition is true. Colon: what will we do if that condition is false? Well, let's use whatever is within our `else` statement: `std::cout << "You fail";`. And this would work the same. If my grade is `75`: "You pass". If it's `50`: "You fail".

Let's come up with a few other examples. Let's check to see if a number is even or odd. `int number = 9;`. We write a condition. We'll check if `number % 2 == 1`. Remember, modulus gives you the remainder of any division. Does `number` divide by two evenly? So this returns a `1` or a `0`. If `number % 2 == 1`, question mark, then let's display "Odd". If it's false, we'll display "Even". Okay, `number = 9`—"Odd". Let's change `number` to `8`—now it's "Even".

You don't necessarily need `== 1` or `== 0`. The number `1` does correspond to `true` and `0` corresponds to `false`. So you could write it like this too: `number % 2 ? "Odd" : "Even"`. `8` divides by two evenly—that's even. If it's `9`, that is odd.

Okay, last example. Let's examine a Boolean variable: `bool hungry = true;`. Let's write our condition: `hungry == true` question mark. Now if you're examining to see if a Boolean variable is `true`, you don't necessarily need `== true`—you can just say that Boolean variable: `hungry ?`. Like you're asking a question. So if `hungry` is `true`, we will do this: `std::cout << "You are hungry";` colon. What will we do if it's false? `std::cout << "You are full";`.

`hungry` is set to `true`: "You are hungry". If it were `false`: "You are full".

If we're displaying output, there's a couple different ways in which we could write this. It's up to you how you want to handle it. So another way of writing the same code would be: `std::cout << (hungry ? "You are hungry" : "You are full");`. This would work as well. Let's just check that `hungry` is set to `false`: "You are full". Let's set it to `true`: "You are hungry".

So yeah, that's the ternary operator everybody. It's a question mark followed by a colon. You write a condition as if you're asking a question. If that condition is true, you do some expression. If not, you do some other expression. It's a replacement to an `if-else` statement.

Your assignment is to post a use of the ternary operator in the comment section. And well yeah, that's the ternary operator in C++.

---

Hey guys, in this video I'm going to discuss the AND, OR, as well as NOT logical operators.

We'll begin with AND. The AND logical operator (`&&`) will check to see if two conditions are true.

Here's an example. We'll ask a user what the temperature is: `int temp;` (short for temperature). `std::cout << "Enter the temperature: ";`, `std::cin >> temp;`.

With the AND logical operator, we check to see if two or more conditions are true. Let's see if our temperature falls within a certain range. `if (temp > 0 && temp < 30) {`. In order for us to execute this `if` statement, both of the conditions must be true. This condition AND this condition must be true. If one of them is false, we skip over this `if` statement. So if our temperature falls within that range: "The temperature is good". `else { std::cout << "The temperature is bad"; }`.

Okay, let's try it. Enter the temperature—uh, let's say it's `25°C`: "The temperature is good". Let's try it again—uh, what about `-100°C`? "The temperature is bad"—yeah, no kidding. One more time—positive `100°C`: "The temperature is bad".

So with the AND logical operator, we check to see if two or more conditions are true.

There's another way of writing the same program too—we can use the OR logical operator, which is represented by two vertical bars (`||`). It checks to see if at least one of two conditions are true. `if (temp <= 0 || temp >= 30) { std::cout << "The temperature is bad"; } else { std::cout << "The temperature is good"; }`. In order for us to execute this `if` statement, only one condition has to be true. If both of them are false, we don't do anything.

"What's the temperature?" The temperature is `25`—that's within that range. "The temperature is good". One more time—enter the temperature: it is `100°C`: "The temperature is bad".

All right, so that's the AND as well as the OR logical operator.

There's one more: the NOT logical operator, which is an exclamation point (`!`). It reverses the logical state of its operand—meaning if a condition is `true`, it becomes `false`; if it's originally `false`, it becomes `true`.

Let's create another variable. This will be a Boolean: `bool sunny = true;`. I'll write another `if` statement: `if (sunny == true) {`. Now if you're examining to see if a Boolean variable is `true`, you don't necessarily need to say `== true`—you could just type the name of the Boolean variable: `if (sunny) {`. If `sunny` is `true`, we'll display a message: `std::cout << "It is sunny outside"; } else { std::cout << "It is cloudy outside"; }`.

Okay, one more time—enter the temperature: it's `20°C`. I should probably add some newline characters there. Enter the temperature: it's `25°C`. "The temperature is good. It is sunny outside."

If we use the NOT logical operator, we can precede a condition with an exclamation point. We're checking to see if it's NOT sunny: `if (!sunny) {`. That means we would want to change our output: `std::cout << "It is cloudy outside"; } else { std::cout << "It is sunny outside"; }`. Let's change `sunny` to be `false`. Enter the temperature: it is `50°C`. "The temperature is bad. It is cloudy outside."

So yeah everybody, those are logical operators: AND, OR, NOT. Your assignment is to use either the AND, OR, or otherwise NOT logical operator, then post it in the comment section down below whatever you wrote. So yeah, those are logical operators in C++.

---

Okay guys, in this video we're going to create a temperature conversion program to convert from Fahrenheit to Celsius or Celsius to Fahrenheit.

At the top of our program, let's declare our variables: `double temp;` (temp is short for temperature), then `char unit;`—will the user select Celsius or Fahrenheit?

Now with my programs, I like to add a title at the beginning: `std::cout << "********** Temperature Conversion **********\n";`. It's totally not necessary but it's something that I like to do. Then I'll add another line of output at the end of my program to show the user that the program is over. I'll just add a bunch of asterisks. Like I said, totally not necessary, but it's something I just like to do.

I will display a couple lines of output: `std::cout << "F = Fahrenheit\n";` (I can never spell Fahrenheit right—I think that's okay). I'll add a newline. `std::cout << "C = Celsius\n";`. `std::cout << "What unit would you like to convert to: ";`, `std::cin >> unit;`. The user will hopefully type in `F` or `C` depending on what they want to convert to.

Let's check to see if the user types in `F` first. `if (unit == 'F' || unit == 'f') {`. If the user would like to convert a temperature to Fahrenheit, these are the steps we can do: `std::cout << "Enter the temperature in Celsius: ";`, `std::cin >> temp;`. To convert our temperature from Celsius to Fahrenheit, we can assign `temp` equal to: `temp = (1.8 * temp) + 32;`. Then we will display the temperature: `std::cout << "Temperature is " << temp << " degrees Fahrenheit\n";`.

If the user would like to convert to Celsius, I'll add an `else if` statement: `else if (unit == 'C' || unit == 'c') {`. We can copy these two lines of code and reuse them—we'll just repurpose them. "Enter the temperature in Fahrenheit: ", `std::cin >> temp;`. Here is the formula to convert from Fahrenheit to Celsius: `temp = (temp - 32) / 1.8;`. Then let's display our temperature. I'll copy this line of code, paste it, change "Fahrenheit" to "Celsius".

Now what if the user doesn't type in a valid response? `else { std::cout << "Please enter in only C or F\n"; }`. And that should be everything.

Let's try this temperature conversion program. "What unit would you like to convert to?" I would like to convert to Fahrenheit. "Enter the temperature in Celsius: " So what's `0°C` converted to Fahrenheit? That is `32°F`.

Let's go again. Let's convert to Celsius. "Enter the temperature in Fahrenheit: " What's `100°F` in Celsius? `37.7°C`.

Let's type in a response that's not valid: uh, I would like to convert to Pizza. "Please enter in only C or F."

All right everybody, that is a program to convert from Fahrenheit to Celsius or vice versa. I thought we could use some practice using conditional operators as well as `if` statements. If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's a temperature conversion program in C++.

---

Hey, what's going on everybody? So in this video I'm going to explain some useful string methods that you might be interested in.

Let's begin by creating a variable named `name`: `std::string name;`. We'll accept some user input. We'll need a prompt: `std::cout << "Enter your name: ";`. A user's name may contain spaces—we're better off using the `getline` function: `std::getline(std::cin, name);`.

The first useful method is the `length()` method. Type your string `name`, follow it with `.length()`. The `length` method will give you the length of a string. Let's write this within an `if` statement: `if (name.length() > 12) { std::cout << "Your name can't be over 12 characters"; } else { std::cout << "Welcome " << name; }`. Enter your name—type in your full name: "Welcome whatever your name is". Okay, now what if our name is over 12 characters? Type in your full name, then just add a bunch of characters: "Your name can't be over 12 characters". That is the built-in `length` method of strings. You type a string, follow it with `.length()`. Wherever you invoke this method, in that spot you will return the length of that string in characters.

The `empty()` method will return if a string is empty or not. Type your string `name.empty()`. This returns a Boolean value. If `name` is empty, we'll display a message: "You didn't enter your name". `else { std::cout << "Hello " << name; }`. Okay, I'm just going to hit enter: "You didn't enter your name". But if I do enter my name, it works normally: "Hello whatever your name is". That is the `empty` method of strings—you'll check to see if a string is empty or not. A useful case of this is to check to see if somebody enters in some user input.

Another is `clear()`: `name.clear();`. Then let's display our name: `std::cout << "Hello " << name;`. Enter your name: type in your first name and last name. "Hello "—and we don't have a name anymore because that name has been cleared. So that is the `clear` method.

We can `append()` a string to another string. After my name: `name.append("@gmail.com");`. `std::cout << "Your username is now " << name;`. Enter your name—your username is your name with `@gmail.com` appended to it. That is the `append` method.

We can return a character at a given position within a string: `std::cout << name.at(0);`. So the first character in a string has an index of `0`. I'll display whatever that character is. Enter your name—so the first character in my string is a capital `B`. The character at index `1`—well that would be `r`.

We can `insert()` a character at a given position. Type your string, follow it with `.insert()`. There will be two arguments—we'll list within the parentheses: an index (so the beginning of our string would have an index of `0`), comma, then what would we like to insert. I'll insert the `@` sign at the beginning of my name. Then let's display our name. Okay, so we now have the `@` sign inserted at the beginning of our string. Or you could pick a different position—the index of `1` would be the second character technically. So yeah, pick a position, then you can insert a string.

Now we can `find()` a certain character. I would like to find if there's any spaces within my name: `name.find(' ')`. This method will give me the position of the first space. Type in your first name and last name. The index of the first whitespace within my name has an index of `3`. The first character is always `0`, `1`, `2`, `3`. Okay.

Then lastly, `erase()`: `name.erase(0, 3);`. We can erase a portion of a string. We'll need a beginning index and an ending index. I'll eliminate the first three characters. Then we will display our name. Enter your name. Okay, and that's what's left in my name—I deleted the first three characters. The first number is the beginning index, the second is the ending index—it's not inclusive though.

So yeah, those are a few helpful string methods. If you would like to know more, head to the string class on the `cplusplus.com` website, and there's a fairly extensive list.

Hey, if you're enjoying the series, let me know by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

Hey hey everybody, in this video I'm going to explain while loops. A `while` loop is much like an `if` statement except we can repeat some code potentially an infinite amount of times.

Here's an example of where a `while` loop would be useful. Let's say that we'll have a user entering their name: `std::string name;`. At first I'll use an `if` statement: `if (name.empty()) {`. Did the user actually type in something? If `name` is empty, we'll create a prompt: `std::cout << "Enter your name: ";`, `std::getline(std::cin, name);`. Once we exit the `if` statement, we'll display a message involving the user's name: `std::cout << "Hello " << name;`. Enter your name. I'm just going to hit enter and not entering anything. "Hello " and I don't have a name.

What if we need to force the user to do something in order to continue with the rest of the program? Well, we could change this `if` statement to a `while` loop. If this condition remains true, we will execute this code a potentially infinite amount of times. Once we reach the end of this code block, we check the condition again. If it's still true, we repeat the code again.

Enter your name. I'm going to hit enter. "Enter your name:"—hit enter again. "Enter your name:"—hit enter again. So I can't actually continue with the rest of my program until I type in something. I'll type in my full name, hit enter. "Hello whatever your name is."

Basically speaking, a `while` loop is kind of like an `if` statement except it can repeat some code infinitely. As long as this condition remains true, we check this condition once when we enter the `while` loop, then anytime we finish the `while` loop, we check the condition again. If the condition is false, we exit then continue on with the rest of the program.

You do want some way to exit the `while` loop. Let's write a condition that we won't be able to change at all: `while (1 == 1) {`. There's no way we can escape this `while` loop. So this is what's known as an infinite loop. I'll display a message: `std::cout << "Help! I'm stuck in an infinite loop!\n";`. Then when I run this, yeah we're stuck in an infinite loop and we can't actually move on or do anything.

So yeah, that's basically a `while` loop everybody. While some condition that you set remains true, you will continue to execute some code. A great use of a `while` loop is that you can force a user to do something in order to continue with the rest of the code.

Your assignment is to use a `while` loop then post it in the comment section down below. And well, yeah, those are `while` loops in C++.

---

All right everybody, `do-while` loops. A `do-while` loop does some block of code first, and then you repeat that block of code if a condition is true.

Here's an example. Let's write a program that will ask a user to enter in a positive number. First we'll use a `while` loop—that'll demonstrate how a `do-while` loop would actually be better for the situation.

We have an integer `number`: `int number;`. I'll write a `while` loop: `while (number < 0) { std::cout << "Enter a positive number: "; std::cin >> number; }`. Outside of the `while` loop, at the end of our program, let's display the number: `std::cout << "The number is " << number;`.

So this isn't going to work normally. Here's why: let's run this. "The number is 0". So this is what's going on. We've declared our `number` but have not assigned a value quite yet. When we reach the `while` loop, we check the condition. If the condition is true, we execute this block of code. Since we've declared an integer variable but have not assigned it a value, it's defaulting to just `0`. `0` is not less than `0`, so this condition is false. That means we skip the `while` loop and continue on.

Another way in which we could write this—but it's not the best solution—is that we could copy what's within this block of code, then run it once. If `number` is still less than `0`, we would then execute this block of code repeatedly. Let's try this again. Okay, "Enter a positive number:" `123`—"The number is 123". Let's type in a negative number: `-1`. "Enter a positive number:" `-1`. "Enter a positive number:" `1`. So I can't actually continue until I enter in a positive number.

You know, this does work, but there's a much better way of writing this because we're repeating at least two lines of code when we really don't need to. We need to run this block of code once and then repeat it if this condition is true. Well, you know what would be great for that? A `do-while` loop.

Let's eliminate these two lines of code. To create a `do-while` loop, we will move this condition to the end: `while (number < 0);`. Preceding the left curly brace: `do {`. Do this code once and then check the condition. Make sure you have a semicolon at the end.

Let's try it again. "Enter a positive number:" I'm just going to type in a negative number: `-1`. Nope. `1`—nope. How about a positive number: `123`—"The number is 123".

So that's a `do-while` loop. You do some block of code first, then you repeat it again if the condition is true. It's an optional way to repeat some code.

One good use of a `do-while` loop that comes to mind: maybe we're playing a game. We would like to run the game once. At the end of the game, a user can choose if they would like to play again. Based on the user's input, if they would like to play again, we can run the game one more time repeatedly.

So that's a `do-while` loop everybody. I'll post this code in the comment section down below. And well yeah, that's a `do-while` loop in C++.

---

All right guys, in this video I'm going to explain for loops. A `for` loop is a loop that will execute a block of code a specified amount of times.

To create a `for` loop, we type `for ( ; ; ) {`. Within the `for` loop, there are up to three statements that we can add. The first is that we can create an index—a sort of counter: `int index = 1;`. I'll set the equal to be—we'll start at `1`. Then finish the statement with a semicolon. Now what a lot of people do instead of saying `index` is they'll just shorten this to `i`. The second statement is a stopping condition: let's count up to `3`—I'll continue this as long as `i <= 3`. Then semicolon to finish that statement. The third statement is that we can increment or decrement our counter—our index. I'll increment my index by one by saying `i++`.

Okay, let's repeat something three times: `std::cout << "Happy New Year\n";`. This code should be repeated three times:

```txt
Happy New Year
Happy New Year
Happy New Year
```

I should probably add a newline. Now let's try this five times. We'll begin `i` at `1`, we'll continue this as long as `i <= 5`. Okay, 1, 2, 3, 4, 5—that's it.

This time let's count up to `10`, then display "Happy New Year". Once we exit out of the `for` loop, I'll move this line to outside of the `for` loop. I'll set `i` to be `1`; we'll continue this as long as `i <= 10`. During each iteration of the `for` loop, I will display whatever `i` is: `std::cout << i << "\n";`.

Okay, here we go. We're starting at `1`, then we're counting up to `10`, then we escape the `for` loop. Once we escape the `for` loop, then we print "Happy New Year".

When you increment or decrement your counter, you can skip iterations. Let's increase `i` by `2` after each iteration: `i += 2`. Now we're counting up by twos: 1, 3, 5, 7, 9. Happy New Year.

We can even set our index to be a different number. Let's begin at `0`—we're still counting up by twos: 0, 2, 4, 6, 8. Happy New Year.

We could even increment `i` by `3`: 0, 3, 6, 9. Happy New Year.

Or we could decrement and go backwards: `i--`. This time we will begin at `10`, then continue as long as `i >= 0`. So this would be a countdown: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0. Happy New Year.

Okay, let's decrement `i` by `2` after each iteration: `i -= 2`. 10, 8, 6, 4, 2, 0. Happy New Year.

So yeah everybody, that's a `for` loop. There's a lot of overlap where you could use either a `while` loop or a `for` loop. `for` loops tend to be better in situations where you only need to repeat code a certain amount of times.

Your assignment is to post a use of the `for` loop in the comment section down below. And well yeah, those are `for` loops in C++.

---

Hey everybody, so in this video I'm going to explain the `break` and the `continue` keywords.

The `break` keyword will break out of a loop. Another place where you see this is a `switch`—within a `switch` statement. `continue` will skip the current iteration.

Here's an example. Let's create a `for` loop that will count up to the number `20`. I'll set `i` equal to `1`, I will continue this as long as `i <= 20`, then increment `i` by one. `std::cout << i << "\n";`. Then let's take a look. So we have the numbers 1 through 20.

I would like to skip the number `13` because 13 is considered an unlucky number—I know it's a weird example. What I'll do is use an `if` statement within my `for` loop: `if (i == 13) {`. First we'll `break`; then see what happens. If we `break` where `i == 13`, then we have the numbers 1 through 12. Once we hit 13, we break out of the loop—we do not finish the rest of the iterations.

If we replace `break` with `continue`, this is instead what happens: we have the numbers 1 through 20, but the number 13 isn't there. So using the `continue` keyword, we skip the current iteration.

So yeah, that's the `break` and the `continue` keywords. These keywords are available if you need them, but where you'll use them it really depends. But just so you know they exist. And that is the `break` and the `continue` keywords in C++.

---

All right guys, we are on nested loops. A nested loop is just a loop that's inside of another loop. It doesn't matter what kind of loop you're working with—it can be a `while` loop or a `for` loop or whatever.

Here's an example. We'll create a loop to count the numbers 1 through 10. We'll count to 10 three times. So let's create a basic loop for now: `for (int i = 1; i <= 10; i++) { std::cout << i << " "; }`. This loop will count up to 10 just like that.

So now I would like to count up to 10 three times. Well, I can stick this loop in another loop. So let's create the outer loop: `for (int i = 1; i <= 3; i++) {`. I'll continue this as long as `i <= 3`, then increment `i` by 1. So I'm going to take this loop and stick it within the curly braces of the outer `for` loop. However, you don't want these loops to have the same index. A common naming convention for the inner loop is to use `j` as the counting index: `for (int j = 1; j <= 10; j++) {`.

Okay, let's take a look. Okay, now we count up to 10 three times. But what I think I'm going to do is that every time we exit the `for` loop—the inner `for` loop—I'll just print a newline character: `std::cout << "\n";`. Yeah, that's much better.

So yeah, a nested loop is just a loop inside of another loop.

Just as a practice project, let's create a program that will print a rectangle made out of symbols. We'll let a user specify how many rows and columns. We'll use our nested loop that we created previously.

So we have `int rows;`, `int columns;`, then `char symbol;`. We're going to ask for some user input. We'll need some prompts: `std::cout << "How many rows: ";`, `std::cin >> rows;`. Let's copy this, paste it, change `rows` to `columns`. Then "Enter a symbol to use: ", `std::cin >> symbol;`.

We'll continue printing rows as long as `i <= rows`—whatever we typed in. We don't want any more rows than what the user wants. The inner loop is going to be in charge of the columns: `j <= columns`. In place of printing `j`, let's print our `symbol`—whatever the user picked. And we do not need to separate these with any spaces.

All right, let's try this. "How many rows?" What about `3` rows? Then `6` columns. "Enter a symbol to use:" what about the `@` sign? And there's our rectangle—there's three rows and six columns.

Let's try it one last time. How about `4` rows and `5` columns? I'll use a dollar sign (`$`). Okay, we have four rows (1, 2, 3, 4) and five columns (1, 2, 3, 4, 5).

So yeah everybody, that's a nested loop—it's a loop that's inside of another loop. When you'll use these it really depends on the situation. I thought this would be a fun practice project.

If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, those are nested loops in C++.

---

Hey, this is Bro from the future. Before you begin this topic, to work with random numbers you may need to include this header file: `#include <ctime>`.

Hey everybody, in this video I'm going to show you how we can generate some random numbers. Just so you know, these are pseudo-random numbers—they're not truly random but they're close. Maybe if you need to roll a six-sided die for a game, well then this would work perfect.

To generate some random numbers, we'll need to initialize the random number generator by typing `srand(time(NULL));`. Within the `srand` function, we'll need a seed. What programmers typically do is that they'll use the current calendar time as a seed. Within the parentheses, type `time(NULL);`. I'll store the first random number within a variable: `int num = rand();`. Then I'll display this. Let's take a look to see what we have: `std::cout << num;`. Okay, the random number that we have is `3231`.

Using the `rand` function, this will generate a random number between `0` and `32767`. But we don't necessarily need a number that large. I just need to roll a six-sided die. Well, what we're going to do is follow this with modulus than the range of numbers we would like. If I'm rolling a six-sided die, I'll type `% 6`. Modulus gives you the remainder of any division. So take whatever number we roll, divide it by six, take the remainder, and that's our number. But there's one issue with this: we have `5`, `2`, and `0`—technically the range of numbers is currently `0` through `5`. If we need `1` through `6`, what we can do is add one: `+ 1`. This should give us a random number between `1` and `6`. There it is—`6`.

I tend to play a lot of Dungeons & Dragons. There's polyhedral dice. One die that we commonly roll is a 20-sided die. So if I need a random number between `1` and `20`, I would say: `rand() % 20 + 1`. My random number is `1`—wow, that's surprisingly low. Then I have a `14`.

Maybe you need a random number between `1` and `100`: `rand() % 100 + 1`. My random number between `1` and `100` is `67`.

Now I need to roll three six-sided dice. I'm going to create three variables: let's name this `num1 = rand() % 6 + 1;`. Then let's copy this, paste it twice. We have `num1`, `num2`, `num3`. Let's display `num1`; I'll add a newline. Then do this two more times for `num2` and `num3`. So our three dice that we're rolling are `5`, `2`, `2`. Then again: `3`, `1`, `4`.

Yeah everybody, that's how to generate some pseudo-random numbers. They're not truly random but they're close. If you have a simple game you're working on, this would work perfect.

If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's how to generate some random numbers in C++.

---

Hey everybody, in this topic we're going to create a random event generator using random numbers and a switch. This might be useful maybe if you're writing a game—you need some random event to occur, like random monsters show up or the weather changes, anything like that.

We'll be working with random numbers. You may need to include this header file: `#include <ctime>` because we need access to the `time` function.

To work with random numbers, will need to generate a seed: `srand(time(0));`. This function will use the current time as a seed to generate random numbers.

We'll create a local variable to store our random number: `int randNum = rand() % 5 + 1;`. I would like the numbers `1` through `5`, but this will give us `0` through `4`, so I'm going to add `1` to the end. My integer `randNum` will be a random number between `1` and `5`.

I'm going to create a `switch` to examine this random number against many matching cases. So we have `case 1` through `5`. If the random number is `1`, what would you like to do exactly? So in this program, I think we're going to give away prizes—like it's a random prize generator. Depending on the random number, we'll give a participant a random prize.

`std::cout << "You win a bumper sticker!\n";`—that will be the lowest tier prize. Then we should probably add a `break` to break out of the switch.

Okay, let's think of some others, and I should probably `break` after these. Prize two will be a t-shirt. Prize three: how about a free lunch? Prize four: maybe a gift card. Case five: concert tickets. That sounds good.

So when I run this program, we'll generate a random number between `1` and `5`. Depending on what that number is, we'll execute the code found within one of these cases. Let's see what I won—I won a free lunch. If I try this again, there's a good chance it'll be a different prize. This time I won a bumper sticker. I want a bumper sticker again—come on, I want those concert tickets. I'll take a gift card—that's not bad.

Now if you don't add these `break` statements, you'll just fall through the switch: "You want a gift card, you want concert tickets." So if you only want somebody to win one prize, you'll want to exit out of the switch by including this `break` statement.

So yeah everybody, I thought that might be an interesting program. You can generate some random event—maybe it's for a game or something. I thought maybe a random prize giveaway would kind of be interesting. This program is more or less for practice.

Your assignment is to write a switch with some random events, then post it in the comment section down below. And well yeah, that's a random event generator using C++.

---

All right, welcome back everybody. In this video we're going to create a simple number guessing game.

Let's declare our variables: `int num;`—our number will be randomly generated. `int guess;`—this variable will hold the current player's guess. `int tries;`—how many tries is it going to take for the user to guess the correct number.

We'll be using the `srand` function to generate some random numbers: `srand(time(NULL));`. We will assign our variable `num` a random number between `1` and `100`: `num = rand() % 100 + 1;`. This function will give us a random number between `1` and `100`.

Start with a `num`. Just for some decorations, I'm going to create a title for this game: `std::cout << "********** NUMBER GUESSING GAME **********\n";`. Then add a newline.

I'll place all of this code within a `do-while` loop: `do {` while our `guess != num`. We will have the user type in another guess. We'll create a prompt: `std::cout << "Enter a guess between 1 and 100: ";`, `std::cin >> guess;`. Once the user types in a guess, we will increment our `tries` variable by one to keep track of the score.

Now we'll have to examine the guess versus the number. If `guess > num`, let's display "Too high!"—I'll add a newline. `else if (guess < num)`, then we'll display "Too low!". `else if (guess == num)`, the guess must be equal to the number: `std::cout << "Correct!\n";`. We'll display the number of tries: `std::cout << "Number of tries: " << tries << "\n";`. And I'll just add a line of text for decoration at the bottom: `std::cout << "****************************************\n";`. Once we exit the game, that should be everything.

Let's run this. Number guessing game. I'll guess something right in the middle: `50`—"Too low!" Okay, so the number is between `50` and `100`. I'll guess right in the middle of that range: `75`—"Too high!" Something between `50` and `75`—perhaps `62`—that's still too high. `56`—"Too high!" `53`—"Too low!" `54`, `55`—all right, the correct guess was `55`. It took me seven tries. I don't really think that's too good, but it works.

Okay everybody, that is a simple number guessing game involving the use of `do-while` loops and generating random numbers. If you would like a copy of this code, I'll post this in the comment section down below. If you're enjoying the series, please let me know by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

Well well well everybody, we have a pretty important lesson today. Today we're going to talk about functions. A function is a block of reusable code. If you ever think that you're going to use some section of code more than once, you might as well stick it within a function.

Here's an example. I'll create a function to sing Happy Birthday. Currently our program is within the `main` function. To begin the program, we call the `main` function. Before the `main` function, we can create a new function. For the time being, we're going to type `void` then a unique function name. The function name should be descriptive of what it does. If I'm going to sing Happy Birthday, let's name this function the `happyBirthday` function. Then add a set of parentheses, then a set of curly braces. You can see that this is almost identical to our `main` function except with the `main` function we have a return type and `return 0`.

What would we like to do when we invoke this function? Let's sing some of the lyrics to Happy Birthday: `std::cout << "Happy birthday to you!\n";`. I'll repeat this a couple times: `std::cout << "Happy birthday dear you!\n";`, `std::cout << "Happy birthday to you!\n";`.

To invoke this function, all we have to do is within the `main` function type the function name followed by a set of parentheses: `happyBirthday();`. This will call—or otherwise known as invoke—the function. I like to think of the parentheses as a pair of telephones that are talking to each other. To use a function, you have to call the function—call it up on the phone.

So when I run this code, we have the lyrics to Happy Birthday. This function is reusable. I can call this function as many times as I want. I'll call this function two additional times. Just to separate these lyrics, I'm going to add an additional newline character. Okay, we now should have three verses of Happy Birthday—1, 2, 3. That's because I called the function three times.

A function is just a block of reusable code.

Now what a lot of people do is that they'll declare and define their functions after the `main` function because it's more readable to many people. But there's one issue with this: `happyBirthday` was not declared in this scope. Our programs are read from the top down. Since we're invoking the `happyBirthday` function before we even know what it is, well the compiler doesn't recognize it.

A solution to this is that before the `main` function, you can declare functions but define them later. Let's declare `happyBirthday` before the `main` function: `void happyBirthday();`. Then make sure you add a `void` or a return type. We can now use this function even though it's after the `main` function. A lot of people like to define their functions after the `main` function—it's another way in which you can write it. Just be sure to at least declare them before the `main` function.

Now check this out: what if we have a variable `std::string name = "Bro";`? I'm going to use this `name` that's declared in the `main` function and use it within the `happyBirthday` function. Let's replace "you" with the user's name: `std::cout << "Happy birthday to " << name << "!\n";`. I'll add a newline. Then I'll copy this, paste it, and let's change this line as well.

All right, now when I run this, here's the issue: `name` was not declared in the scope. Think of each function as a house. The `main` function is your house. Functions outside of the `main` function would be your neighbors—their house. Functions can't see what's going on inside of other functions. You can't see what's going on inside of your neighbor's house. You're only familiar with what's going on inside of your own house.

In order for the `happyBirthday` function to use the `main` function's `name` variable, it needs to be made aware of it. To do that, when you invoke a neighboring function, you can pass that variable or some other value as an argument. So within the parentheses when you invoke that function, place your values or variables. I would like to make my `happyBirthday` function aware of this `name` variable within the `main` function.

When you send some data over to a function, that data is also known as an argument. However, the receiving function needs a matching set of what are called parameters. If this function is going to receive this data—this `name`—you need a matching parameter. To set up a parameter, you first list the data type—we will receive a `std::string`—then we can list a parameter name. Let's say `name`.

Now this `happyBirthday` function can use this `name` variable within the `main` function. If you have a function declaration at the top of your program, you'll have to add that parameter there as well: `void happyBirthday(std::string name);`.

And we can run this: "Happy birthday to whatever your name is". Functions aren't aware of what's going on inside of other functions, but you can make them aware of any local variables or values by passing them as an argument. But you'll need a matching set of parameters.

The name or otherwise unique identifier of your parameter doesn't necessarily need to have the same name, so to say. You can name it something else. Instead of naming our parameter `name`, let's say `birthdayBoy` or `birthdayGirl`—`std::cout << "Happy birthday to " << birthdayBoy << "!\n";`. And that should work the same. So you can rename parameters.

But let's revert that back. Now let's pass an age: `int age = 21;`. I would like to send my age over to the `happyBirthday` function. So I will pass that as an additional argument. Separate each argument with a comma. We'll send our `name` as well as `age`. Now we need a matching set of parameters. Right now the `happyBirthday` function is only equipped to receive a `name`. So we list the data type `int age`. And if you have a function declaration, change that there as well: `void happyBirthday(std::string name, int age);`. Then I'll add one more line: `std::cout << "You are " << age << " years old\n";`. Then this should work.

Okay: "Happy birthday to whatever your name is. You are whatever your age is years old."

So that's a function everybody. It's a block of reusable code. If you think you're going to perform some code more than once, you can stick it within a function. Whenever you need it, you just simply call it. If you need to make your function aware of any variables, you can send them as arguments to that function, but you'll need a matching set of parameters in the function definition and the declaration.

So yeah, those are functions everybody. Your assignment is to create a unique function and post it in the comment section. And well yeah, those are functions in C++.

---

All right everybody, we are on the `return` keyword. The `return` keyword will return a value back to the spot where you called the encompassing function. The `return` keyword is commonly found at the end of a function, much like the `main` function. When we invoke a function, we can return some value back.

Here's an example. I'll create a function that will calculate the area of a square, but we'll need to pass in a length—the length of one side. This will be `double length = 5.0;`—that's good.

Then we'll need to declare and define a function at the top of my program. I'll add a function declaration for the time being. We'll write `void` but that will change soon: `void square(double length);`. We will square a length—list any parameters—we will accept a `double` value which we will name `length`.

Then I'll need a function definition. I'll add that after the `main` function. `void square(double length) {`. I'm going to create a temporary variable named `result`—it will be of the `double` data type. We will take `length * length` to calculate the area. Then I will use that `return` keyword: `return result;`. If we're returning a value, we need to change this keyword `void` to match the data type of what we're returning. We're returning a `double`, so I will change `void` to `double`. And then make sure you change that within the function declaration as well: `double square(double length);`.

You could do this in one line of code—you don't necessarily need to. We could simply just `return length * length;`. That is also valid—that's probably how I would write it.

We now have this function that will calculate the area of a square once we pass in a length. I'm going to create a new variable called `area`—it will be of the `double` data type. And I will set this equal to—then let's invoke the `square` function, pass in our `length` variable as an argument. At this point of the program, `area` should be assigned a value. Let's display it: `std::cout << area << " cm^2\n";`. The area of our square is `25 cm^2`.

And I could change this to a different number, like `6`—the area is now `36 cm^2`.

Let's create another function. This function will find the volume of a cube if we know the length of a side. We'll return a value of the `double` data type, but I will name this `cube`. We will still accept the `length` of the `double` data type. Let's copy this, paste it, change `square` to `cube`, `return length * length * length;`. `double volume = cube(length);`. Then I will display whatever the volume is: `std::cout << volume << " cm^3\n";`. If the side of a square is `6` cm, the area would be `36`. If it was a cube, the volume would be `216 cm^3`.

If you need to return a value back to the spot in which you invoked a function, be sure to list the data type of what you're returning.

Let's try another example involving strings. I'll create a function that will take a user's first name and last name and create a new string called `fullName`. Let's declare our variables: `std::string firstName = "Bro";` (add your first name), `std::string lastName = "Code";` (add your last name).

Then I'll create a function to concatenate two strings together. We're returning a `string`. I will list the data type as `std::string`. I'll name this function `concatStrings`. We will have two arguments—two `std::string`s: `std::string string1`, `std::string string2`.

So we have our function declaration. Now we just need to define it: `std::string concatStrings(std::string string1, std::string string2) { return string1 + " " + string2; }`.

I'll create a third variable: `std::string fullName = concatStrings(firstName, lastName);`. Then let's display the full name: `std::cout << "Hello " << fullName;`.

"Hello Bro Code" or whatever your first and last name is.

So yeah everybody, that is the `return` keyword. Wherever you invoke a function, you can return a value back to that spot in which you invoked that function. If you're returning a value, just be sure that you change the return type of that function to match the data type of the value being returned. In this example I returned a `string`—a `std::string`—so the return type of this function would be a `std::string`.

So that's the `return` keyword everybody. Your assignment is—in the comment section—to post a function that returns some value. So yeah, that is the `return` keyword in C++.

---

Hey guys, in this topic I'm going to explain overloaded functions in C++. And actually with many other programming languages, you can have different versions of the same function.

Here's what I mean. I have a function to bake a pizza because well, I like pizza. `bakePizza()`—this function will have no parameters. All I'm going to do within this function is display the words "Here is your pizza". Then I'll add a newline. Uh, then I should probably add a declaration at the top: `void bakePizza();`. Then to invoke this function, I would type the function name: `bakePizza();`. "Here is your pizza".

This time I would like to bake a pizza that has toppings. Right now we just have a plain pizza with no toppings, and that's kind of lame. I'm going to create an additional version of this `bakePizza` method, but it's going to have different parameters: `void bakePizza(std::string topping1) {`. We will accept one topping as an argument. `std::cout << "Here is your " << topping1 << " pizza\n";`. Then be sure to add your function declaration too: `void bakePizza(std::string topping1);`.

This time we are accepting a `string`. It is valid for functions to share the same name, but you need a different set of parameters. A function's name plus its parameters is known as a function signature. I can bake a pizza that has no toppings: "Here is your pizza". Or I could pass in a topping like "pepperoni": "Here is your pepperoni pizza".

Let's create an additional function that accepts two toppings: `void bakePizza(std::string topping1, std::string topping2) { std::cout << "Here is your " << topping1 << " and " << topping2 << " pizza\n"; }`. Then add your function declaration: `void bakePizza(std::string topping1, std::string topping2);`.

Now I can bake a pizza that has two toppings. I would like "pepperoni" and "mushrooms": `bakePizza("pepperoni", "mushrooms");`. "Here is your pepperoni and mushroom pizza".

So yeah everybody, those are overloaded functions. Functions can share the same name, but you need a different set of parameters. A function's name plus its parameters is known as a function's signature, and each function signature needs to be unique—kind of like an ID.

So yeah, those are overloaded functions. If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, those are overloaded functions in C++.

---

Okay everybody, we got to discuss variable scope. I'll explain local variables and global variables. Local variables are declared inside of a function or block of curly braces, such as within the `main` function or inside of another function. Global variables are declared outside of all functions—you tend to see them at the top of your program. There's some major differences between the two.

Let's begin with local variables. Suppose I have some number: `int myNum = 1;`. If I need to display `myNum`, I can use `std::cout << myNum;`. And of course this will display `myNum` which is `1`.

Now what if I have a function to display `myNum`: `void printNum() {`. Let's move this line of code to our `printNum` function. I'll need to add a function declaration to the top of my program: `void printNum();`. Then we will invoke this function: `printNum();`.

Okay, this isn't going to work, and here's why: `myNum` was not declared in this scope. Functions can't see inside of other functions. My function `printNum` has no idea what this `myNum` variable is. `myNum` is a local variable to the `main` function. That's why we pass arguments to functions—we'll make the function aware of this value, but you'll need a matching set of parameters: `void printNum(int myNum) {`. Then add that to the function declaration: `void printNum(int myNum);`. And this would work—that displays the number `1`.

But let's get rid of these parameters. It is legal to reuse the same variable name as long as it's within a different scope. Within the `printNum` function, I'll also have a `myNum` variable that has the same name, but I'll give this a different value: `int myNum = 2;`. When printing `myNum`, it prints `2`. We have two versions of the same variable, and this is fine because they're within different scopes.

Now a global variable is declared outside of all functions. You see these at the top of your program. I will declare `int myNum = 3;`. I'm going to delete these two local variables. If I was to invoke the `printNum` function and print `myNum`, well then that number is `3`. This global variable is also available within the `main` function, so I will print `myNum` here as well within the `main` function: `std::cout << myNum << "\n";`.

So we have `3` and `3`. It's best to avoid global variables if you can because it pollutes the global namespace. Also, variables declared within a function are much more secure because like I said, functions can't see inside of other functions.

If we had both local and global variables, `myNum` within the `main` function will be `1`, within the `printNum` function it will be `2`. If I was to display `myNum` for both of these—I'm going to add a newline to each: `std::cout << myNum << "\n";`. A function will use any local variables first before resorting to any global variables. That's why our `printNum` function prints `2` and the `main` function prints `1`.

If you'd rather use the global version, you can use the scope resolution operator (`::`). So precede your variable name with two colons: `std::cout << ::myNum << "\n";`. That is the scope resolution operator. I'll do that here as well. In place of using the local version of `myNum`, we will use the global version and we will print `3`. We're using the global version of `myNum` instead of the local version.

So yeah, that's variable scope. Local variables are declared inside of a function or anytime you see a set of curly braces. A variable declared inside a set of curly braces is hidden to the outside world. A global variable is declared outside of all functions and is accessible to all functions within the program. Like I said, you should try and avoid using global variables if you can because it pollutes the global namespace and these variables are less secure.

So yeah, that's variable scope. Hey, if you're enjoying this series, let me know by smashing that like button, leave a random comment down below, and subscribe if you'd like to become a fellow bro.

---

Hey guys, in this topic we're going to create a banking program for practice. We'll be able to deposit money, withdraw money, and show a balance. This is more or less just for practice.

Let's begin by creating our functions: `void showBalance(double balance);`, `double deposit();`, `double withdraw(double balance);`.

Let's fill in a few things within the `main` function: `double balance = 0;` as well as `int choice = 0;`. We'll use a `switch` to determine if the user wants to show their balance, make a deposit, a withdrawal, or exit.

Let's display some output, some prompts: `std::cout << "Enter your choice: ";`. And I'm just going to add some text decorations because I think that'll be cool: maybe a bunch of asterisks. And one more.

Okay, we have option 1: show balance. 2: deposit money. 3: withdraw money. 4: exit. Then we'll accept some user input: `std::cin >> choice;`.

Now we're going to create a `switch`. We're examining the user's choice: `switch (choice) {`. We have `case 1`, `case 2`, `case 3`, `case 4`, then a `default` case.

Okay, `case 1`: the user wants to show their balance. We'll invoke the `showBalance` function, but we need to pass in our `balance`: `showBalance(balance);`. And then we are going to `break;`.

`case 2`: the user wants to deposit money. So we're going to take our balance: `balance = balance + deposit();`. Actually, we can shorten this too: `balance += deposit();`. Then we are going to `break;`.

`case 3`: withdraw money: `balance -= withdraw(balance);`. We're withdrawing money from our balance once we verify it. Then we're going to `break;`.

We'll exit with `case 4`: I'll display some output: `std::cout << "Thanks for visiting!\n";`. Then I'm going to `break;`.

`default`: `std::cout << "Invalid choice\n";`.

Okay, now we're going to place all of this code within a `do-while` loop: `do {` all of this `} while (choice != 4);`. `4` is what we used to exit. We'll need to add some function definitions, but I'm going to fill these in later. We'll need to return something, so let's `return 0;` for the time being for two of these functions at least.

Okay, let's run and compile this just to test our `do-while` loop. Okay, "Enter your choice:" 1—show balance (that doesn't show our balance yet, but it will), deposit money, withdraw. Now we should be able to exit by pressing 4: "Thanks for visiting". Okay, so we know that the `do-while` loop is working.

Let's fill in our functions. Let's begin with `showBalance`. Now with the `showBalance` function, we're receiving our `balance` as an argument. So I'm going to display: `std::cout << "Your balance is: $" << balance << "\n";`. So let's say we have $123 in our account. I'm going to show my balance: "$123"—even, but I would like to display cents. I'll need two decimal places after the decimal. So there's one thing we can include: we'll include this header file: `#include <iomanip>`. There's a function in here to set some precision for floating-point numbers. I'm going to make this change after the dollar sign: `std::setprecision(2) << std::fixed`. This will display our balance up to two decimal places after the decimal point.

So let's try that again. Okay, show balance: "$123.00". If I were to change this to `123.01`, we should display two decimal places: yep, "$123.01".

Okay, that is the `showBalance` function.

Let's work on the `deposit` function. Okay, now we're within the `deposit` function. I'm going to create a local variable named `amount`—set this equal to `0`. We'll ask the user how much they would like to deposit: `std::cout << "Enter amount to be deposited: ";`, `std::cin >> amount;`.

So I'm going to set balance back to `0`, then let's test it. Show balance: "Your balance is $0.00". I would like to make a deposit: `$420.69`. Okay, now I would like to show my balance after we make a deposit. So within`case 2`, after making a deposit, let's show our balance—pass in the`balance` variable. Let's do so after a withdrawal too.

Okay, let's try that again. Show balance: "$0.00". Make a deposit: `$420.69`. "Your balance is $0.00"—so what we're going to do is`return amount;` at the end of this function. `return amount;`.

All right, we have our balance. The user is able to enter in negative money. "Enter amount to be deposited: `1000`"—your balance is now `$1000`. We need to prevent somebody from making a negative deposit. So before we return our `amount`, let's use an `if` statement: `if (amount > 0) { return amount; } else { std::cout << "That's not a valid amount\n"; return 0; }`.

Okay, let's try that again. Deposit money: `-1000`—"That's not a valid amount". Your balance is `0`. I'm just going to add a newline like right here. Then let's make a legitimate deposit. Deposit money: I will deposit `$1000.01`—your balance is `$1000.01`.

Okay, that is the `deposit` function—that is complete.

Then we have the `withdraw` function. We'll create a local variable named `amount` of the `double` data type. We'll create a prompt: `std::cout << "Enter amount to be withdrawn: ";`, `std::cin >> amount;`. And at the end of this program we will `return amount;`.

Okay, let's test it. Okay, I need to deposit some money first. I will deposit `$1000.01`. Then let's withdraw money. I will withdraw `$100.01`—my new balance is `$900`. But we can overdraw our account still. So I'm going to withdraw a million dollars and one cent—our balance shouldn't be negative.

So let's prevent our user from overdrawing their account. Within our `withdraw` function, let's add an `if` statement: `if (amount > balance) { std::cout << "Insufficient funds\n"; return 0; }`. Okay, I'm going to withdraw `$1000000.01`—"Insufficient funds". Your balance is `0`.

Okay, now what if the user would like to deposit negative money? Withdraw money: `-1000`—your balance is `$1000`. We'll need to make sure that the amount is a legitimate amount. I'll add an `else if` statement: `else if (amount < 0) { std::cout << "That's not a valid amount\n"; return 0; }`. Now `else { return amount; }`.

Okay, let's withdraw money. "Enter amount to be withdrawn: `-1000`"—"That's not a valid amount"—that's good. Let's withdraw again. I would like to withdraw `$100`—"Insufficient funds"—my balance is `0`. Let's deposit some money: `$99.99`—our balance is `$99.99`. Let's withdraw again. Let's try and withdraw `$100`—nope, we can't. Let's withdraw again: `$99.99`—your balance is `0`. That's good.

Then let's exit—press 4 to exit: "Thanks for visiting".

Okay, so these functions are done. There's just one more thing we should add. If I type in some characters like the word "Pizza", well this will break our program. We'll want to clear the input buffer. So after our `choice`, let's add these two lines: `std::cin.clear();` and `std::fflush(stdin);`. So I haven't talked about this function. This function will reset any error flags when the standard input fails to interpret the input. Then follow this with `fflush(stdin);`—this is a function—pass in `stdin`. This will clear the input buffer. Basically speaking, once we hit enter, we have a newline character within our input buffer, so we just need to flush that and get rid of it. That should prevent our program from going crazy.

So let's type in some characters: "Invalid choice". Cool. Then I would like to exit.

All right everybody, that is a banking program for some practice. If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's a banking practice program in C++.

---

All right everybody, in this video we're going to create a game of rock paper scissors.

Let's create our function declarations first: `char getUserChoice();`—`char` in this case would be the return type—we'll be returning a character. `char getComputerChoice();`—`void` there is no return type. `void showChoice(char choice);`. Then the last function is `void chooseWinner(char player, char computer);`.

Let's define these functions. Let's copy all of these after the `main` function, I will paste them, then add a set of curly braces after each. Currently if I were to run this program, we do have some warnings because with these two functions (`getUserChoice` and `getComputerChoice`), we're not returning anything even though we stated that we're returning a character. Just for the time being, I'm going to `return ' ';` just so that those warnings go away. But we'll correct these momentarily—so we shouldn't have those warnings.

Within the `main` function, we will declare two characters: one for player—`char player;`—that's us, and `char computer;`—that's the opponent. We will take our `player` then assign this a value of whatever is returned from the `getUserChoice` function: `player = getUserChoice();`. Then we need to fill in this function.

Within the `getUserChoice` function, I will create a local variable of `player` as well: `char player;`. I'll create a message to begin our game: `std::cout << "Rock Paper Scissors Game!\n";`. I'll add a newline. Uh, this part isn't necessary, but I'm just going to add a bunch of asterisks afterward just because I think it would look cool.

Underneath our title, let's list our choices: `std::cout << "r for rock\n";`. Let's copy this: `p for paper\n`, `s for scissors\n`. `std::cin >> player;`.

I'm just going to test that this works: `std::cout << player;`. "Rock Paper Scissors Game! r for rock, p for paper, s for scissors"—I'll pick `r`—that would give us the character `r`. Okay, so we know that that works.

I'm going to place some of this code within a `do-while` loop because the user might not type in `r`, `p`, or `s`. So `do {`—I'm going to stick my code within the `do-while` loop. I'm just going to add one more line of output: "Choose one of the following: ". All right, we'll continue this `while` loop as long as our `player != 'r' && player != 'p' && player != 's'`. Then at the end of this function, we will `return player;`.

We can't escape this `while` loop until we pick either `r`, `p`, or `s`—that's how this condition works.

Let's test it. "Rock Paper Scissors Game! Choose one of the following: r for rock, p for paper, s for scissors." Uh, I will pick `w` for "Wombo"—"Choose one of the following: r, p, or s". Uh, I like the letter `x`—nope, can't pick that. Uh, let's go with `s` for scissors. Okay, `s` is a valid choice.

Okay, that is the `getUserChoice` function—that is complete. So I'm going to close out of this function.

After we assign our `player` variable, let's display the user's choice: `std::cout << "Your choice: ";`. Then we will invoke the `showChoice` function: `showChoice(player);`. There is one parameter—we have to pass in a choice as an argument. We will pass in our `player`—that's a character.

Within the `showChoice` function, I'm going to create a `switch`: `switch (choice) {`. We're examining some value against matching cases. We'll examine our `choice` argument that we receive. If our choice matches the case `'r'`, what would we like to do? I'm going to display some output: `std::cout << "Rock\n";`. Make sure to `break;`. Then `case 'p'`: `std::cout << "Paper\n"; break;`. `case 's'`: `std::cout << "Scissors\n"; break;`.

Let's close out of this function, then test it. Okay, I'll type `r` for rock: "Your choice: Rock". `p` for paper: "Your choice: Paper". `s` for scissors: "Your choice: Scissors".

Okay, the `showChoice` function is done.

Now we need to get the computer's choice: `computer = getComputerChoice();`. Then we'll need to fill in this function (`getComputerChoice`) right here. We'll need to generate a random seed: `srand(time(NULL));`—you may need to include this header file at the top of your program just in case this doesn't work: `#include <ctime>`.

We'll generate a random number between `1` and `3`: `int num = rand() % 3 + 1;`. We'll examine this number against matching cases: `switch (num) {`. The first case will be the number `1`. If our random number is `1`, let's `return 'r';`. Since we're returning a value, we don't necessarily need to add that `break` statement—we're already breaking when we return, so we can omit this. `case 2: return 'p';`. `case 3: return 's';`.

Okay, we can close out of the `getComputerChoice` function—that's all done.

Back within the `main` function, let's display the computer's choice: `std::cout << "Computer's choice: ";`—we'll invoke the `showChoice` function, but pass in our `computer`: `showChoice(computer);`.

Let's run it to test it. I'll pick `r` for rock: "Your choice: Rock. Computer's choice: Paper". Let's try it like two more times. Okay, we chose paper—the computer chose Rock. Let's pick `s` for scissors: "Your choice: Scissors. Computer's choice: Scissors". Okay, so the computer is picking a random choice—that's good.

Now we'll have to decide who won. At the end of our program, we will invoke the `chooseWinner` function: `chooseWinner(player, computer);`.

Then within the `chooseWinner` function, let's create another `switch`. We will examine our `player` against matching cases. If our player chooses Rock (the character `'r'`), I think the best way to do this would be to use `if` statements within each case. If the player chooses Rock and if the computer chooses `'r'` for rock—that means there's a tie: `std::cout << "It's a tie!\n";`. `else if (computer == 'p')`—that means we lose: `std::cout << "You lose!\n";`. `else`—well, there's only one option left—Scissors—because if the computer didn't choose rock or paper, that means they picked scissors—rock beats scissors. So let's display that the user won: `std::cout << "You win!\n";`. Then be sure to add a `break;` at the end to break out of the switch.

This is the case if the player chooses Rock. Let's copy all of this code, paste it, and let's move this over.

Now if the user chooses Paper, we have some different results: Paper beats Rock—I'll change this line of output to be "You win!". If the user chooses Paper and the computer chooses Paper—that means it's a tie: "It's a tie!". If we choose Paper and the computer chooses Scissors—that means we lose: "You lose!".

One more case: if the player picks Scissors and the computer picks Rock—"You lose!". Scissors beats Paper—"You win!". Else, Scissors ties with Scissors—"It's a tie!". And that is everything.

So let's close this function and run this program.

Okay, I'll pick `r` for rock. We picked Rock, the computer picked Scissors—"You win!". `p` for paper—the computer also picked paper—"It's a tie!". I'll pick Scissors—I picked Scissors, the computer picked Rock—"You lose!".

Well, all right then everybody, that is a game of rock paper scissors. If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's a game of rock paper scissors in C++.

---

We have a big topic today. I need to discuss arrays. An array is a data structure that can hold multiple values. Values are accessed by an index number. Think of an array as kind of like a variable that holds multiple values. It's a little more complicated than that, but that's a good way of thinking about them.

Perhaps we have the name of a car. This will be a `std::string`—I will name this `car`, assign this a value of whatever car that you like. One car that I like is a Corvette. Then I will display whatever our car is: `std::cout << car;`. So of course, this car is a Corvette.

We can transform this variable into an array by making the following changes: after the variable name, add a set of square brackets (`[]`), then enclose your values with a set of curly braces (`{}`). There we now have an array. My variable `car` is now an array. Now this variable can hold multiple values—multiple cars—kind of like it's a parking garage. Separate each value with a comma. This time I'll add a Mustang, then a Camry.

Now take a look at this. I will display `car`. Now what the heck is this? So this is a memory address of where our array is located—like "123 Fake Street". If I need one of these elements—one of these values that's found within the array—in order to access it, I have to do so by an index number. After the array name, I will add a set of square brackets, then an index number. The first element in an array has an index of `0` because computers always start with zero. And we have our Corvette. It's kind of like a parking spot number—that's why I went with this example of cars.

If I need the next element within my array, I would access element number `1`. Then I should probably add a newline just to separate these: `std::cout << car[0] << "\n";`, `std::cout << car[1] << "\n";`. Then we have our third element which would have an index of `2`. So we have our three elements: our Corvette, our Mustang, and our Camry.

You can reassign values too. I'm going to change the first element within this array: take the array name, select an index number—I'll set this equal to a Camaro (a Chevy Camaro). Now at parking spot number zero, we have our Camaro, then our Mustang, then our Camry.

I'm going to rename `car` as `cars` just so people know that it's plural, although it's not necessary.

One thing with arrays is that they can only contain values of the same data type. I'll try and stick a number within here: `1`—so our compiler doesn't like it that there's a number in here with all these strings. So arrays should all be of the same data type.

Now if you don't know what you want to place within an array, you can simply declare an array then assign values later. I'm going to declare an array of cars and then later assign some values: `std::string cars[3];`. `cars[0] = "Corvette";`, `cars[1] = "Mustang";`, `cars[2] = "Camry";`. See, we still have an error though: "array size missing in cars". You can declare an array then assign values later—we need to set a size to this array. It's a static data structure. If I'm only going to place three cars within this array, I'll set the size to be `3`. So within the square brackets, you can set an array size, and this would work the same. You can declare an array, be sure to set the size, and then assign values later.

Let's try one last example. I'm going to create an array of prices—these will be of the `double` data type: `double prices[] = {5.00, 7.50, 9.99, 15.00};`. I'll display these prices: `std::cout << prices[0] << "\n";`. Let's copy this line of code and paste it a couple more times. We have prices at index `0` (that is the first element), then `1`, `2`, and `3`. And here are the prices.

So yeah, that's an array. Think of it as a variable that can hold multiple values. It's a little more complicated than that—it's a type of data structure—but that's a good way of thinking about them. To change a variable into an array, after the variable name add a set of square brackets, place your values within a set of curly braces (that's if you're assigning values right away), or otherwise you can set a size and then assign values later—that's another option.

So yeah, those are arrays. Your assignment is to post an array in the comment section down below. And well yeah, those are arrays in C++.

---

You guys ready? All right, let's talk about the `sizeof` operator. The `sizeof` operator determines the size in bytes of a variable, data type, class, objects, etc. Whatever you would like to find the size of, you stick within the parentheses of the `sizeof` operator.

Here's an example. Let's create a `double`: `double GPA = 2.5;`. To determine the size in bytes of my variable or a data type, I will just place within the set of parentheses. I'll display this: `std::cout << sizeof(GPA) << " bytes\n";`. Let's take a look—the size of my `GPA` variable is `8` bytes. That's the maximum size allocated to my `double` variable. If I was to replace `GPA` with a data type such as `double`, well this would be the same—`8` bytes.

This will be helpful in the future when we begin working with the... So let's try a couple other variables. I'll create a `std::string name = "Bro";`. Then I will find the size of the string: `sizeof(name)`. The size of a `string` is `32` bytes because a `string` really just holds an address to where some text is located. The address of where the string of text is located is `32` bytes. Even if I were to change the size of the string—"Bro code is awesome"—well this size is still going to be the same, `32` bytes, because a `string` is a reference data type.

Let's try a couple other examples. How about a character: `char grade = 'F';`—I will find the size of this character: `sizeof(grade)`. The size of a character is `1` byte.

Let's try a Boolean: `bool student = true;`—I'll place `student` within the `sizeof` operator. A Boolean variable also takes `1` byte of memory.

This time let's find the size of an array in bytes. I'll create an array of characters: `char grades[] = {'A', 'B', 'C', 'D', 'F'};`. I'll place my array within the `sizeof` operator: `sizeof(grades)`. The size of this array `grades` is `5` bytes. Remember that characters take up one byte of memory. An array of five characters would be well, five bytes.

We can use the `sizeof` operator to calculate how many elements are within an array. If we have the total size of our array, we could divide this by the size of one element: `sizeof(grades) / sizeof(grades[0])`. So I should have these many elements—`5` elements within my array of grades. If I were to add one more grade like an `E` (even though that's not a typical grade), well then the total elements within that array would be `6` elements. That's a useful trick to calculate the size of an array—how many elements are within that array.

One more—this will be a bonus question. I'll create an array of strings: `std::string students[] = {"SpongeBob", "Patrick", "Squidward"};`. To calculate how many strings are within this array—how many students we have—we can find the size of my array `students` divided by the size of a `string`: `sizeof(students) / sizeof(std::string)`. I have `3` elements within this array of students. Then I could add one more, and this equation should calculate that. I'll add "Sandy": `sizeof(students) / sizeof(std::string)` would give me `4` elements.

So yeah, that's the `sizeof` operator everybody. It will return the size in bytes of a variable, data type, class, objects—all sorts of things. It will be really helpful when working with arrays because we can determine the size of an array, but we'll get some practice with that in the future.

And well yeah, that's the `sizeof` operator in C++.

---

All right guys, in this video I'm going to show you how we can iterate over the elements of an array.

Suppose we have an array of students—these will be strings: `std::string students[] = {"SpongeBob", "Patrick", "Squidward"};`. Suppose I would like to display all these students normally. To do that, I would type `std::cout << students[0] << "\n";`. And my first student is SpongeBob. If I need to display all of the elements of this array, I would have to one by one access each element. Then I'll just add a newline. We have SpongeBob, Patrick, and Squidward.

If I need to display all of the elements of an array, a better approach would be to use a `for` loop. I'm going to type `for (int i = 0; i < 3; i++) {`. We'll need an index: `int i = 0;` because the first element in our array has an index of `0`. I'll continue this as long as `i < 3` (the length of our array—currently it's `3`), then increment `i` by one. During each iteration I would like to display each element: `std::cout << students[i] << "\n";`. Now instead of an index number like `0`, `1`, `2`, whatever, I'm going to use my counter variable `i`—students at index of `i`. During the first iteration, `i` will be `0`, then `1`, then `2`. Once we reach `3`, we'll stop.

This `for` loop will print the elements of my array: SpongeBob, Patrick, Squidward.

There's one issue with this though. What if we add another student such as Sandy? Well this `for` loop will stop once `i` reaches `3`. If we make any adjustments to this array, we would have to go into our code and make some changes—such as setting this `for` loop so that we discontinue when `i` reaches `4`. This would work but it's not the best solution.

For our stopping condition, in place of just setting `i` to be less than some number, let's calculate how many elements are within this array. To do that, we can use the `sizeof` operator. I'll type: `sizeof(students) / sizeof(std::string)`. This will give me the total size in bytes of my array divided by the size of the data type `string`. This will loop through all of the elements of this array: SpongeBob, Patrick, Squidward, Sandy. If we change the number of elements, well then there's no need to touch this `for` loop—it will calculate the size automatically. See, now we just have SpongeBob and Patrick.

Let's create one last example. I'll create an array of grades: `char grades[] = {'A', 'B', 'C', 'D', 'F'};`. If I need to iterate over this array of characters, I would find the size of my array `grades` divided by the size of a `char`. The character data type. During each iteration, I will display `grades[i]`—our counter—and this will display all of the elements of this array.

So yeah, that's how to iterate over an array using a `for` loop. In the next topic I will explain the `for-each` loop, which has different syntax. And well yeah, that's how to iterate over an array using a `for` loop in C++.

---

All right guys, the `for-each` loop. The `for-each` loop is a loop that eases the traversal over an iterable data set. An array is an example of an iterable data set.

Suppose we're using a standard `for` loop and I have this array of strings named `students`: `std::string students[] = {"SpongeBob", "Patrick", "Squidward"};`. Using a standard `for` loop, I would need three statements: an index, a condition, then we could increment or decrement our index. This does work, but there is another way of writing this using a `for-each` loop. There's less syntax than a typical `for` loop, but it's less flexible. Using a `for` loop, we can go forwards, backwards, or even skip iterations of something we're iterating over. Using a `for-each` loop, we start at the beginning and go to the end—there's less flexibility.

So let's change this to a `for-each` loop. First we'll add the data type of what we're iterating over—we're iterating over `string`s. Then we'll need a name for the current element that we're on. We have an array of `students`—let's name the current element `student`. Colon (`:`), then our iterable data set which would be our array `students`. During each iteration, let's display whatever the current element is which I named `student`: `std::cout << student << "\n";`. And there we go, we have our three students.

Then you could change the amount of students if you would like. Let's add Sandy—now we have SpongeBob, Patrick, Squidward, Sandy.

Let's try a different example. Let's work with grades this time. These will be of the `int` data type: `int grades[] = {65, 72, 81, 93};`. The data type of what we're iterating over is not a `string` this time—it is an `int`—integers. Let's name each element simply `grade`. Colon, the name of my iterable data set, which would be my array `grades`. For every `grade` in `grades`, let's display each grade: `std::cout << grade << "\n";`. And here are the grades: 65, 72, 81, 93.

So that's a `for-each` loop. It's a loop that eases the traversal over an iterable data set. There's less syntax involved in a `for-each` loop, but it's less flexible. If you just need to display the elements of an array, a `for-each` loop would work perfect.

So yeah, that's a `for-each` loop everybody. Your assignment is to post a `for-each` loop in the comment section down below. And well yeah, that's the `for-each` loop in C++.

---

All right everybody, so in this video I'm going to show you how we can pass an array to a function.

Suppose we have an array of prices—these will be of the `double` data type: `double prices[] = {49.99, 15.05, 75.00, 9.99};`. We'll create a function to find the sum of these prices and print a total. Let's say `double total = getTotal(prices, size);`—we still need to declare and define this function. So let's do that now.

We'll return a `double`: `double getTotal(double prices[], int size) {`. We need to accept an array of `double`s—`double prices[]`—and for the size: `int size`. Now when we pass an array to a function, you only need to pass the array name—you don't need a set of square brackets. Then we'll need a function declaration: let's do that before the `main` function.

Then at the end of my program, I will display the total: `std::cout << "$" << total << "\n";`.

Within the `getTotal` function, I'm going to declare a separate local instance of a `total` variable. Remember that variables can have the same name as long as they're within a different function. So we have `double total = 0;`. I'm going to iterate over my array using a `for` loop. Normally what we would do is: `for (int i = 0; i < size; i++) { total += prices[i]; }`. At the end of our program, we will `return total;`.

Now this isn't going to work the way it's written now. Here's why: when we pass an array to a function, it decays into what's known as a pointer—which we haven't discussed yet but we will in future topics. Within this function, we're not working with an array anymore; we're working with a pointer that points to the address of where the array begins. This function has no idea how big this array is anymore—we can't calculate how many elements are within this array.

What we could do is that when we invoke this function, we can pass in the array as well as the size of the array. Since this function no longer knows how big the array is, we can explicitly let the function know what the size is. So let's calculate what the size is: `int size = sizeof(prices) / sizeof(prices[0]);`. Now when we invoke this function, I'm going to pass the size as a second argument: `double total = getTotal(prices, size);`. Then we'll need a matching set of parameters: `int size`. Be sure to add that with your function declaration too if you have one. I would like to continue this `for` loop as long as `i < size`. Now this should work.

Let's verify that—yep, and our total is `$150.03`.

In conclusion, when you pass an array to a function, you only have to pass the array name—you don't need a set of square brackets. When you do so, however, when a function receives an array, it decays into a pointer and the function no longer knows what the size of the array is. So we could pass that as an additional argument to let the function know what the size is, which we could then use to iterate over the array.

So that's how to pass an array to a function. Your assignment is to post a function that accepts an array as an argument in the comment section down below. And well yeah, that's how to pass an array to a function in C++.

---

Hey welcome back. So in this video I'm going to show you how we can search an array for an element.

Let's create an array of numbers—something simple: `int numbers[] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};`. We'll probably need this later. I'm going to calculate the size of the array: `int size = sizeof(numbers) / sizeof(numbers[0]);`. We'll need to keep track of an index—like what index did we find something that we're searching for: `int index;` (I'll declare this variable but we don't need to assign it), as well as `int myNum;`—`myNum` will be the number that we're looking for.

Let's accept some user input. We'll create a prompt: `std::cout << "Enter element to search for: ";`, `std::cin >> myNum;`.

I'm going to create a function that will search an array for us. Let's define that function outside of the `main` function. This function will return an integer—that will be our index. The return type is `int`. I'll name this function `searchArray`. There are a couple parameters—we'll have three parameters: an array of integers (`int array[]`), the size of the array (`int size`), then some element that we're searching for (`int element`). Then we should probably add a function declaration at the top: `int searchArray(int array[], int size, int element);`.

This function will return an integer—the index of the element that we're searching for. We will take our `index` variable, set this equal to `searchArray(numbers, size, myNum);`. So we're passing in our array `numbers`, the size of the array that we already calculated, and the element that we're searching for—`myNum`.

Within the `searchArray` function, we will iterate from the beginning of the array to the end and see if there's any matches. We can do that with a `for` loop: `for (int i = 0; i < size; i++) {`. This would be technically a linear search—we'll start at the beginning and check every value until we reach the end. So let's check using an `if` statement within the `for` loop: `if (array[i] == element) { return i; }`. If we search through this entire array and don't find that element that we're searching for, we'll return `-1`. In programming, `-1` serves as a sentinel value. If you see `-1`, that typically means that something wasn't found.

We'll return either `i` or `-1`, then assign it to this `index` variable.

Within the `main` function, using an `if` statement, we'll check to see what that value is. If `index != -1`, that means the element that we're searching for is somewhere within our array. Let's display the index: `std::cout << myNum << " is at index " << index << "\n";`. `else { std::cout << myNum << " is not in the array\n"; }`.

Okay, let's see if this actually works. "Enter element to search for:" let's search for `1`—`1` is at index `0` (remember that computers always start with zero). "Enter an element to search for:" let's search for `10`—`10` is at index `9`. "Enter an element to search for:" `42069`—`42069` is not in the array.

For additional practice, let's search through an array of strings such as food. We'll create an array of strings: `std::string foods[] = {"pizza", "hamburger", "hot dog"};`. Let's rename `numbers` as `foods`. `int size = sizeof(foods) / sizeof(foods[0]);`. Let's rename `myNum` as `myFood`—that's the food that we're searching for, and that will be of the `string` data type. In place of `std::cin` when working with strings, let's use `getline` because the user input may contain spaces: `std::getline(std::cin, myFood);`.

Within the `searchArray` function that we created, we will pass our array `foods`, the size can stay the same, then pass in `myFood`—that's what we're searching for. Within the `if`/`else` statements, replace `myNum` with `myFood`. Then we'll need to change the data types of this function: we're accepting an array of strings—replace `int` with `std::string`. Do that with your `element` as well. Then we need to change the function declaration at the top of our program: `int searchArray(std::string array[], int size, std::string element);`.

Okay, we can now search through an array of strings. "Enter element to search for:" let's search for "pizza"—"pizza is at index 0". "hamburger"—"hamburger is at index 1". "hot dog"—"hot dog is at index 2". Then let's search for something that's not within this array—what about "sushi"? "Sushi is not in the array".

Yeah everybody, that is how to search through an array. This would technically be a linear search—you begin at the first element of an array, check to see if the values are equal, if they're not equal you move to the next element until you reach the end, and that's basically it.

If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's how to search through an array in C++.

---

Hey everybody, in this topic I'm going to show you how we can sort an array. First I'll explain the logic behind it, then we'll write a C++ program to actually handle it. We'll use a standard bubble sort—it's an easy sorting algorithm to write, although there are more efficient sorting algorithms—we're still learning, so let's stick with a bubble sort.

So with a bubble sort, we begin at index 0—the beginning of our array. We'll examine the element directly to the right. If the element on the left is larger than the element on the right, we need to swap these two elements. I will take this element, move it within some temp storage like a temporary variable, take the element on the right, move it to the left, take whatever is within temp and place it within that opening. Again we take our value, examine the element to the right—if it's larger, we swap them. Then we would just repeat this until we reach the end. So that would be one element. We would repeat this process with the rest of the elements.

Now for the next iteration: `1` is not greater than `9` so we leave it alone. Then we check the next element: `9` is greater than `2`—we would swap these two values. I'll speed up the footage. That is a quick demonstration of a bubble sort.

So let's actually write this in code now. Okay, let's create an array—this will be an array of integers. Make up some numbers—make sure they're not in order. Let's calculate the size of the array: `int size = sizeof(array) / sizeof(array[0]);`. At the end of our program, we will iterate over our array. I'll use a `for-each` loop: `for (int element : array) { std::cout << element << " "; }`. And here's our array—obviously unsorted.

So let's change that. I'll create a `sort` function: `void sort(int array[], int size) {`. Let's add a function declaration at the top of our program: `void sort(int array[], int size);`. Before we print our array, let's invoke the `sort` function that we just created: `sort(array, size);`.

Okay, so let's head to our `sort` function. What we'll need to do is iterate over our array once for every element that's within the array. We'll need the help of a temporary variable to swap some values. Then we'll need nested loops: `for (int i = 0; i < size - 1; i++) {`. The reason that the condition is `size - 1` is because we don't need to compare the last element to anything—the larger values will naturally gravitate towards the end of the array. Increment `i` by one. Then we'll need a nested `for` loop. Let's use index `j` because `i` is already taken: `for (int j = 0; j < size - i - 1; j++) {`. Once we place the larger elements all the way to the right, they should already be in order—we don't need to sort any elements that are already sorted.

Then what we have to do is use an `if` statement to check to see if the current element that we're on (`array[j]`) is greater than the element on the right (`array[j + 1]`). If the element on the left is larger than the element on the right, we just have to swap those two values. We'll take `temp`—which we declared up here—equals `array[j]`. `array[j] = array[j + 1];`. Then lastly, `array[j + 1] = temp;`. And that should be it.

Let's run this. Yeah, and our array is now sorted in ascending order.

So if you need descending order, within this `if` statement, use less than (`<`)—and now this array is in descending order.

Well okay then everybody, that's one way in which you can sort an array. We used what's known as a bubble sort. It's easy to write but it's not as efficient as some other algorithms that are out there—this is a good one for beginners.

If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's how to sort an array using C++.

---

Hey everybody, in this topic I'm going to explain the `fill` function. The `fill` function fills a range of elements with a specified value. There's three arguments: a beginning address of a data structure, an ending address, then some value.

Suppose we have an array of strings: `std::string foods[10];`. I'll go ahead and fill this array with the same food. I'll fill all 10 elements with the word "pizza": `foods[0] = "pizza";` ... `foods[9] = "pizza";`. So these all have the same value. Now this really isn't practical, although it does work just to demonstrate.

I'll display the elements with a `for-each` loop: `for (std::string food : foods) { std::cout << food << "\n"; }`. So we have 10 elements all filled with pizza.

You know, this does work but it's not practical to initialize all of these elements manually. What if we had an array of 100 elements? I would have to type the word "pizza" 100 times. There's a few solutions, one of which would be the `fill` function which would make this process a lot easier.

I'm going to declare this array but not fill it in quite yet. We have an array of 100 elements to store strings: `std::string foods[100];`. I'm going to fill all 100 elements with "pizza". So we type `fill(begin(foods), end(foods), "pizza");`. There we go—all 100 elements have been filled with pizza.

Now if you do change the size of this array, let's say we have 150 elements, you would have to go and change that within the `fill` method too. What I would do in place of adding some number to my array, I will add a `size` variable: `const int SIZE = 100;`. Then `std::string foods[SIZE];`, and `fill(foods, foods + SIZE, "pizza");`. So again, all 100 elements are filled with pizza.

Now here's a few exercises. If I'm filling the first half of this array with pizza: `fill(foods, foods + SIZE / 2, "pizza");`. I'll just go ahead and put that within some parentheses for clarity. Then if I were to run this, the first half of this array contains pizza and the second half contains nothing—it's empty.

To fill the second half of this array with "hamburgers", I would invoke the `fill` function again. We will begin where we left off: `fill(foods + SIZE / 2, foods + SIZE, "hamburgers");`. There we are—the first half is all pizza, the second half is all hamburgers.

Here's a challenge round: we'll fill the first third of our array with pizza, the second third will be hamburgers, and the last third will be hot dogs. But 100 doesn't divide by 3 evenly. Just to make this simple, I'll set our array to be 99 elements: `const int SIZE = 99;`. We're filling the first third of our array with pizza: `fill(foods, foods + SIZE / 3, "pizza");`. Hamburgers will begin at `foods + SIZE / 3` and end at `foods + SIZE / 3 * 2`: `fill(foods + SIZE / 3, foods + SIZE / 3 * 2, "hamburgers");`. Then we'll invoke the `fill` function one more time—we'll continue where we left off and we will end at `foods + SIZE` and fill this with hot dogs: `fill(foods + SIZE / 3 * 2, foods + SIZE, "hot dogs");`.

Here we go—so we have pizza, hamburgers, then hot dogs.

So yeah, that is the `fill` function. We can fill a range of elements with a specified value. It's great if you have a lot of elements to work with and you don't manually want to type all the values.

If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's the `fill` function in C++.

---

Hey welcome back everybody. In this video I'm going to explain one of a few ways in which we can accept user input and place it within an array. There's no one-size-fits-all way to do it—I'll show you one way that's good for beginners.

Let's begin by creating an array. I'll create an array of strings named `foods`. We're not going to be assigning values to this array quite yet—that's where the user input will come in. If we're not assigning values right away when we initialize this array, we'll have to specify a size. For the time being, let's say `5`—something small. Now arrays are static data structures—while our program is running, we can't change the size of this array. The max size is stuck at `5`, and that might be a problem if we would like to enter in more than 5 items. We'll discuss dynamic memory in a future video.

Then I'm going to calculate the size of this array: `int size = sizeof(foods) / sizeof(foods[0]);`. Let's create a `for` loop to iterate over the elements of this array: `for (int i = 0; i < size; i++) {`. Let's create a prompt: `std::cout << "Enter a food you like #" << i + 1 << ": ";`. If we're working with strings, we should probably use the `getline` function just because what the user enters may contain spaces: `std::getline(std::cin, foods[i]);`.

At the end of our program, let's display a message: "You like the following food:". I'll use a `for-each` loop to iterate over the elements of this array: `for (std::string food : foods) { std::cout << food << "\n"; }`. And that should be good.

Now take a look at this. "Enter a food you like #0"—we're on number `0`. I'm going to add `+1` to `i` when we display our prompt. The user is not going to be sure why there's a number `0`, but we know that's the beginning index of an array. So I'm just going to change that here: `"Enter a food you like #" << i + 1 << ": ";`.

Enter a food you like: #1: pizza, #2: hamburger, #3: hot dog, #4: ramen, #5: sushi. And these are the five elements: "You like the following food: pizza, hamburger, hot dog, ramen, sushi". Okay, that's pretty good so far.

Suppose the user only wants to enter in three elements—not all five. We should add some way to escape out of this `for` loop based on some user input. I'm going to add this line: "Enter a food you like (or 'q' to quit): ". Now check this out—if the user types in `q`, we would like to exit. If `foods[i] == "q"`, then I would like to `break;` out of this `for` loop—the user is done entering input.

But there's a problem with this. "Enter a food you like (or 'q' to quit): #1: pizza, #2: hamburger, #3: hot dog." Now I'm going to press `q` to quit. We don't have any more prompts to enter in food. We went to the results: "You like the following food: pizza, hamburger, hot dog, q". I'd rather not put the letter `q` in my foods array.

I'm going to create a temporary variable just to hold some user input: `std::string temp;`. In place of directly putting my user input into my foods array, I'll place it temporarily within my variable `temp` using `std::getline(std::cin, temp);`. I'm going to check if `temp == "q"`. Else, we'll take `foods[i] = temp;`. That way we're not directly assigning our user input to our array until we check what it is. If the user types in `q` to quit, we don't want to put that within our foods array.

So let's try this again—it should be better. "Enter a food you like (or 'q' to quit): #1: pizza, #2: hamburger, #3: hot dog, `q` to quit." Okay, pizza, hamburger, hot dog—well the letter `q` isn't here. But when we display what's within the array, we have these empty spaces—we did not assign a value to these.

If one of our elements is empty, I don't want to display it. So we can make this following change: in place of a `for-each` loop, let's use a standard `for` loop: `for (int i = 0; i < size; i++) {`. Now here's the condition—we're used to saying `i < size`, right? I'd like to propose a change—we'll write a different condition. I will check if the current element is empty: `!foods[i].empty()`. We'll continue our `for` loop as long as the current element is not empty. Then we'll display our array: `std::cout << foods[i] << "\n";`. This `for` loop shouldn't display any elements that are empty.

"pizza, hamburger, hot dog, q to quit"—yeah, and we only have three elements: pizza, hamburger, hot dog.

One disadvantage of arrays is that they have a limited size—they're static. Once we declare a size, we can't change it. We're limited to only storing five foods. You could declare a larger size, but you may be wasting memory if a user doesn't want to type in all 10. So in future topics, we'll need to discuss both dynamic memory and vectors, which should be coming up sometime in the future.

So yeah, that is one way out of many ways to enter in user input into an array. If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's how to enter user input into an array using C++.

---

Hey everybody, in this topic I'm going to explain multi-dimensional arrays—more specifically 2D arrays. It's an array made up of separate arrays. They're useful because they can represent a grid or matrix of data with rows and columns.

Here's an example. I'll create a two-dimensional array of car names. The data type will be `std::string`. I will name this array `cars`. With arrays, they have one set of square brackets, but if you're creating a two-dimensional array, you need two sets of square brackets. The first set of square brackets is for the number of rows—let's say `3` in this example. The second set of square brackets corresponds to the number of columns—if we have `3` rows and `4` columns, `3 * 4` is `12`, so that would give us `12` elements. If you're initializing your 2D array right away, you don't necessarily need to set a row size, but you do need a column size. I'll just set the amount of columns to be `3`—just something small.

Okay, so let's fill in the first array. This first row will be cars manufactured by Ford. I'll add a Mustang, then a Ford Escape, then maybe a Ford F-150. Okay, this is our first array. I'm going to create a second array after the first array—I'll add a comma. What I like to do—I like to organize my 2D array kind of like it's a grid. So now we have a second array. This next array will be cars manufactured by Chevrolet: I'll pick a Corvette, then an Equinox, and a Silverado.

Let's add one last array. These will be cars manufactured by Dodge: Challenger, Durango, Ram 1500. All right now, to finish this two-dimensional array, we will enclose all of these inner arrays with another set of curly braces, then add a semicolon to the end. That is our two-dimensional array.

You can see that there's rows and columns in this example. Each row corresponds to a manufacturer, so it's kind of like a grid—a matrix. Then if you were to access one of these elements, you need two indices. Just to demonstrate, let's display all of them: `std::cout << cars[0][0] << " ";`—row 0, column 0—that's my Mustang. Let's print the next element: that would be row 0, column 1—that is my Ford Escape. Then we have row 0, column 2—that's the Ford F-150.

I'm going to display a newline character. Now we are on row 1. So let's copy these, paste them. Row 1, column 0; row 1, column 1; row 1, column 2. So this next row is our cars manufactured by Chevrolet—we have our Corvette, our Equinox, then our Silverado. Then we will display row 2: row 2, column 0; row 2, column 1; row 2, column 2. And these are the cars manufactured by Dodge—we have our Challenger, Durango, Ram 1500.

So yeah, you can see that a two-dimensional array is kind of like a grid made up of rows and columns.

Now if we need to iterate over a two-dimensional array and display the elements, here's one way in which we can do that. We can use nested loops. But just to make it easy, I'm going to calculate the amount of rows and columns that we have. Let's begin with the rows: `int rows = sizeof(cars) / sizeof(cars[0]);`. Then to calculate the amount of columns that we have, we could do something like this: `int columns = sizeof(cars[0]) / sizeof(cars[0][0]);`. In this example, we should have `3` rows as well as `3` columns.

Now let's create a `for` loop to iterate over the rows: `for (int i = 0; i < rows; i++) {`. I'm going to display `cars[i]` just for the time being, then for now I'm just going to add a newline between each. So if I was to display `cars[i]`, that should give us three memory addresses—one address for every inner array. This memory address is for the first array, then the second array, then the third array.

What I need to do now to get the elements within each array is to create an inner loop. Let's use an inner `for` loop to iterate over each element within each array: `for (int j = 0; j < columns; j++) {`. Now I'm going to display `cars[i][j]` and a space between each of these. Okay, now we have one long line of text. So once we escape the inner `for` loop, I would just like to print a newline: `std::cout << "\n";`.

Okay, and here's our two-dimensional array. The first row are cars manufactured by Ford, then Chevrolet, then Dodge.

That's how to iterate over a two-dimensional array. You have the outer loop that's in charge of the rows, the inner loop which is in charge of the columns.

So that's a two-dimensional array everybody. It's just an array where each element is its own separate array. You have two indices: the first for the rows, the second for the columns. To access one of the elements, you have to specify the row then the column that element is found.

So those are two-dimensional arrays. Your assignment is to post a two-dimensional array in the comment section down below. And well yeah, those are two-dimensional arrays in C++.

---

Hey everybody, in this video we're going to create a quiz game using C++.

Let's begin by creating an array of questions. These will be of the `string` data type. I will name this array `questions` and then let's think of some questions—really add any questions that you want. Here's a few that come to mind for me: "What year was C++ created?" That is the first question. I'll add an additional string: "Who invented C++?". Third question: "What is the predecessor of C++?". And I couldn't think of a fourth question, so I'm going to ask: "Is the Earth flat?" Good enough.

With each question, there will be four corresponding options. I think a two-dimensional array would be perfect for this. This will be a two-dimensional array of strings named `options`. We'll need to set the number of columns: `4` columns is good.

This first array will be for the options for the first question: `"A. 1969"`, `"B. 1975"`, `"C. 1985"`—1985 is the correct answer—`"D. 1989"`.

Now we have our next array: "Who invented C++?" `"A. Guido van Rossum"`—he's the creator of Python, so that's not the correct answer. `"B. Bjarne Stroustrup"`—I'm sorry if I mispronounce your name, dude—hopefully you're not watching right now. `B` is the correct answer in this case. `"C. John Carmack"`, `"D. Mark Zuckerberg"`.

We're on question three: "What is the predecessor of C++?" The correct answer is C, but that would be option A: `"A. C"`, `"B. C--"`, `"C. C++--"`, `"D. B++"`.

Okay, last question: "Is the Earth flat?" `"A. Yes"`, `"B. No"`, `"C. Sometimes"`, `"D. What's Earth?"`. All right then.

I just need to surround all of these arrays with another set of curly braces, and there is our two-dimensional array named `options` to hold all of the options for our questions.

We'll need to create an answer key next. This will be an array of characters: `char answerKey[] = {'C', 'B', 'A', 'B'};`. Here are the correct answers: 1985, Bjarne Stroustrup, the language C—that is option A—and no, the Earth is not flat (I looked it up on Wikipedia just now).

Let's calculate the size of our `questions`—how many questions do we have? `int size = sizeof(questions) / sizeof(questions[0]);`. We'll create a character to hold our guess: `char guess;`, and `int score = 0;` to hold the score.

Now we'll need to iterate over our questions: `for (int i = 0; i < size; i++) {`. We will iterate once through all of the questions we have. `std::cout << questions[i] << "\n";`. I'll add a newline. Just for some text decoration, I'm going to add a bunch of asterisks before and after the question. So let's get rid of this—I think that'll look pretty cool. There we go.

Then we'll need to iterate over our 2D array. We'll use an inner `for` loop for that. We'll need a different index—`i` is already taken. Let's pick `j`: `for (int j = 0; j < 4; j++) {`. We'll display our options: `std::cout << options[i][j] << "\n";`.

So if I were to run this, this should display all of the questions and all of the options. Yeah, here we are:

"What year was C++ created?"
"Who invented C++?"
"What is the predecessor of C++?"
"Is the Earth flat?"

After all of the options are laid out, we will accept some user input: `std::cin >> guess;`.

Then just in case the user types in something that's lowercase—like a lowercase `c`—we're looking for capital `C`. So let's take the user's guess, then make it uppercase: `guess = toupper(guess);`. So that will capitalize the character the user enters in.

Then let's check to see if the user's guess is equal to the answer. We'll need to access the answer key at index of `i`—that's the current numbered question. If those two values are the same, we will display "Correct!"—I'll add a newline—then increment the user score: `score++;`. `else { std::cout << "Wrong!\n"; }`. Then we will display the correct answer: `std::cout << "Answer: " << answerKey[i] << "\n";`.

Okay, let's drive this so far. "What year was C++ created?" `C`. "Who invented C++?" That would be `B`. "What is the predecessor of C++?" That is C—the language C—but it's option A. "Is the Earth flat?" `D`. "Wrong! Answer: B".

Okay, so we know that we can cycle through the questions.

Outside of the `for` loop, we will calculate the player score. So right here, I'll display the word "Results": `std::cout << "********** RESULTS **********\n";`. Actually, now that I think of it, I'm going to steal some of these text decorations—let's make it look pretty. Something like this would look cool, but not necessary: `std::cout << "Correct guesses: " << score << "\n";`, `std::cout << "Number of questions: " << size << "\n";`. Then we will calculate a percentage—what percent of the questions did they get right? `double percentage = (score / (double)size) * 100;`. Then we'll add `%`: `std::cout << "Score: " << percentage << "%\n";`.

So at first, this isn't going to work because we're using integer division, but I'll explain that momentarily about type casting. Uh, so let's run this once. Let's say `A`, `B`, `C`, `D`. Correct guesses: 1. Number of questions: 4. Uh, our score was 0% even though we got one right.

All right, we'll need to add a cast to the divisor. Let's cast `size` as a `double` to hold that decimal portion, then this should work. `A`, `B`, `C`, `D`: Correct guesses: 1. Number of questions: 4. Our score was 25%.

Now let's go for 100%—remember that the correct answers are C, B, A, B. 1985, Bjarne Stroustrup, the language C but that's option A, is the Earth flat? No—B. Correct guesses: 4. Number of questions: 4. Score: 100%.

Well yeah everybody, that is a quiz game you can make in C++. You can impress your friends or have your friends take the quiz. You know, you can change your questions around if you want.

If you would like a copy of this code, I'll post this in the comment section down below. And that is a quiz game written using C++.

---

Hey everybody, welcome to the exciting world of memory addresses. A memory address is a location in memory where data is stored. In C++, a memory address can be accessed with an ampersand (`&`)—known as the address-of operator.

Suppose we have some variables. I'll create a `string`: `std::string name = "Bro";`. I'll create `int age = 21;`. Then a Boolean: `bool student = true;`.

A variable is a container for some data, but these variables need to exist somewhere—well, they exist in your computer's memory at a given address. We can find that address with the address-of operator. I'll display that: `std::cout << &name << "\n";`. Here's the address of my `name` variable in my computer's memory—it's a bunch of weird letters and numbers. Well this is a hexadecimal address. Every time we run this program, that number is likely to change.

Let's display the addresses of `age` and `student`: `std::cout << &age << "\n";`, `std::cout << &student << "\n";`. Here are the memory addresses again—all in hexadecimal.

So these are kind of like street addresses. Hey, for fun, let's decode these to decimal. You can easily find tools online to convert hexadecimal to decimal. Let's see what these numbers are—here are the hexadecimal memory addresses but converted to decimal. They're like house numbers.

Different data types take up more or less room than other data types. If we look at the distance between my `name` variable and `age`, well that has a gap of `4` memory addresses. But the gap between my `age` and `student` variables is only `1` because well, Booleans only take up one byte of memory. That's one of the reasons we use data types—we need to know how much memory we need to allocate to fit a certain value. If we're working with a Boolean variable, well we only need one byte of memory. That's why the distance between the memory address of `age` and `student` is only `1`—`40 - 39 = 1`. Integers take up four bytes of memory—`44 - 40 = 4`—4 bytes.

So that's an introduction to memory addresses. It's going to be helpful in the next topic when we discuss pointers. If you would like a copy of this code, I'll post this in the comment section down below. And that is an introduction to memory addresses in C++.

---

All right everybody, so I'm going to explain the differences between pass by value and pass by reference.

In this example, we'll swap two variables. Suppose we have two imaginary cups. I'll name the first cup `x`—`x` will contain Kool-Aid. Then we have cup `y` which contains water. I need to swap these two values. We'll need the help of a temporary variable: `std::string temp;`. To swap two variables, we would assign `temp = x;`, `x = y;`, `y = temp;`.

Let's display these variables: `std::cout << "x: " << x << "\n";`, `std::cout << "y: " << y << "\n";`. This should work: `x` now contains water, `y` contains Kool-Aid.

Now check this out—what if we create a function to swap two variables for us? The return type will be `void`. I'll name this function `swap`. There will be two parameters: `std::string x`, `std::string y`. Let's copy this section of code, delete it, then paste it within the `swap` function. Then you'll need a function declaration at the top of your program: `void swap(std::string x, std::string y);`. Then we will invoke this function: `swap(x, y);`.

Let's see what happens. Okay, what the heck? `x` still contains Kool-Aid, `y` still contains water—these values weren't switched within my variables `x` and `y` even though we invoked this function.

So why didn't it work? Well, that's because normally when we pass a variable to a function, we're passing by value. When we invoke this function, we're creating copies of the original values. What we have now are two copies of the variable `x` and `y`, and all we're doing is switching the two copies and not the original values. So that's pass by value—we're creating copies of the arguments.

If I need to change the original values of these variables, I could instead pass by reference—a reference as in a memory address—an address in your computer's memory where a value is located. I will prefix the address-of operator (which is an ampersand `&`) to these parameter names: `void swap(std::string &x, std::string &y)`. Then add that to your function declaration as well: `void swap(std::string &x, std::string &y);`.

Now let's see what happens. Yeah, those two variables were switched—`x` contains water, `y` contains Kool-Aid.

When we passed by value, we created copies of `x` and `y` with the parameters. When we use the address-of operator, we're passing memory addresses to where the original `x` and `y` variables are located, and then swapping the values.

Just to reinforce this idea, let's revert to passing by value. I'm going to display the addresses of `x` and `y`. Then within our `swap` function, let's get rid of this code, then I will also display the addresses of `x` and `y`. See, we have four different addresses. Our original `x` variable has a different memory address than the one that's within the function—same thing goes with `y`. These two addresses are different. We have two `x` variables and two `y` variables. Originally within that `swap` function, we were switching the values of the `x` and `y` copies.

If we instead pass by reference—let's use that address-of operator again—well now `x` and `y` are referring to the same place. They have the same memory addresses. That's why the `swap` function worked when we passed by reference in place of pass by value.

So that's the main difference between pass by value and pass by reference. You should use pass by reference as often as possible unless you have a reason to pass by value.

If you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's the main difference between pass by value and pass by reference in C++.

---

Hey everyone, in this topic I'm going to explain `const` parameters. A `const` parameter is a parameter that is modified with the `const` keyword that makes it effectively read-only. There's a couple reasons why you might want to declare a `const` parameter: your code is more secure within a function, and it conveys the intent to other programmers. It's especially useful for references and pointers.

Here's an example of `const` parameters in action. I have `std::string name = "Bro";` and `int age = 21;`. Then suppose I have a function to print my info: `void printInfo(std::string name, int age) {`. Be sure to add a function declaration if you're missing it. Then if I need to call this function, I would invoke the function name: `printInfo(name, age);`. Then we can print our info: `std::cout << name << "\n";`, `std::cout << age << "\n";`. This of course does what you expect—it prints our name and our age.

To make this function more secure, we can instead use `const` parameters. That means that we can't change the values that we receive—`name` and `age` in this case. Just as a test, let's set `name = " "`; and `age = 0;`. I don't want this to be able to happen at all. Now when I run this, we don't have a name and we don't have an age.

To make these parameters read-only, we can precede the parameters with that `const` keyword: `void printInfo(const std::string name, const int age) {`. And you would probably want to add that to your function declaration as well just to display intent. There we have an error: assignment of read-only parameter `age` and `name` is somewhere up here.

When we pass our string and our integer as arguments, what we're doing is effectively making a copy of `name` and `age`. Technically we're not modifying the original variables in this case. Using the `const` keyword when we pass a variable by value isn't really that big of a deal, but it at least conveys intent.

If we were working with reference data types—now we'll pass by reference—well now it's a bigger deal. We don't want anybody modifying the original `name` and `age` variables.

All right everybody, those are `const` parameters. They are parameters modified by the `const` keyword that effectively make them read-only within a function. Your code is more secure and it conveys intent—it tells other programmers, "Hey, don't mess with these values." They're useful with references so that nobody can change the value found at that reference. Then in the case of pointers, nobody can change the address of where a pointer is pointing to.

So yeah, those are `const` parameters in C++.

---

Hey everybody, in this topic we're going to create a program to validate if a credit card number is valid or not. To do so, we'll need to utilize the Luhn algorithm, which I've broken into these steps.

If you need some test credit card numbers, you can always Google them. I found a bunch on this website. Let's just take this one for example, and to make this more readable, I'll divide this number into groups of four.

Step 1: We double every second digit from right to left. If the doubled number is two digits, split them. I'm only concerned with every second digit from right to left, so we can eliminate some of these that we won't be using. Then we're going to double these numbers. So `2` doubled is `4`; `9` doubled is `18`—since we have the number `18`, that's two digits, we need to split them—we'll split `18` to `1` and `8`; then `6` doubled is `12`—we'll split that.

Step 2: We need to add all of these numbers together to create a sum. The sum is `29`.

Step 3: Add all odd-numbered digits from right to left with the original number. So now we're only concerned with the odd numbers. Then we just add these numbers together—no need to double them. The sum is `21`.

Step 4: We sum the results of steps 2 and steps 3—`29 + 21 = 50`.

Step 5: If step 4 is divisible by `10`, that number is valid. We could say our result `% 10`; if that number is divisible by `0`, that number is valid. `50` is divisible by `10`, so that number is valid.

We'll create a program that will do all of this for us.

Let's create our functions. We'll need three: `int getDigit(const int number);`, `int sumOddDigits(const std::string cardNumber);`, `int sumEvenDigits(const std::string cardNumber);`. Let's copy these functions and add some declarations. We do need to return something—otherwise we'll get a warning. For the time being, I'm just going to `return 0;` as a placeholder.

Okay, let's begin with the `main` function. We'll need a credit card number that will be a `string`: `std::string cardNumber;`, then `int result = 0;`. Okay, we'll prompt the user to enter in their credit card number: `std::cout << "Enter a credit card number: ";`, `std::cin >> cardNumber;`.

`result = sumEvenDigits(cardNumber) + sumOddDigits(cardNumber);`. We'll need to fill in these functions.

Let's begin with `sumEvenDigits`. We can get rid of this `return 0;`. I'll create a local variable named `sum` to keep track of the sum. What we'll need to do is iterate over our card number in reverse order. We can treat a `string` as an array of characters and we can iterate over that. So we'll need a `for` loop, and we will iterate over this card number in reverse order starting from the end: `for (int i = cardNumber.size() - 2; i >= 0; i -= 2) {`. Arrays always start with zero, so we're going to subtract `1`. However, if we're summing the even digits beginning from the right, we'll need the second-to-last digit, so that would actually be `-2`. The very last digit would be `-1`. Our index `i` will begin from the second-to-last position. I would like to continue this `for` loop as long as `i >= 0`. Then we will decrement `i` by `2`: `i -= 2` because we need every even digit.

So we will take `sum += getDigit((cardNumber[i] - '0') * 2);`. However, there's one more thing that we'll need to do with `cardNumber[i]`: we will subtract the character `'0'`. And here's why: we're currently working with a string of characters. You can also treat a string as an array of characters. Each character according to the ASCII table has an associated integer value—a decimal value. If I'm passing one of these characters as an argument to my `getDigit` function, we'll treat that character as if it was its decimal equivalent according to the ASCII table. The character `'0'` has a decimal value of `48`; the character `'1'` is `49`; `'2'` is `50`; then all the way up to `'9'` which has a decimal value of `57`. So if I'm passing in the character at index of `i`, what we'll end up working with is the decimal representation of that character. If we subtract the character `'0'` (or its equivalent `48`), that would give us a range of numbers `0` through `9`. For example, the decimal equivalent of the character `'9'` is `57`; `57 - 48` would be `9`. You could subtract either `48` or the character `'0'`—that would give us numbers `0` through `9` according to the ASCII table. Then we're multiplying that number by `2`. Then at the end we will `return sum;`.

Let's fill in this `getDigit` function. Within the `getDigit` function, the digit that we're working with was doubled. Whatever number we passed in may take two digits, for example like `9 * 2` is `18`—we need to split those two numbers to get `1` and `8`. So I'm going to `return number % 10 + (number / 10 % 10);`. That will split the two numbers. For example, let's say our number that we're passing in as an argument is `18` (`9 * 2`)—`18 % 10` would give us `8`; `18 / 10` that would give us `1` (since we're using integer division); `1 % 10` is `1`; `8 + 1` is `9`—then we're just returning that number `9`.

Okay, that is the `getDigit` function.

Then we need to sum the odd digits. And really we could just copy all this then paste it, but there's a couple changes to make: `for (int i = cardNumber.size() - 1; i >= 0; i -= 2) {`—we need to begin at the end—and then `sum += cardNumber[i] - '0';`. When summing the odd digits, there's no need to double the odd digits—that's only with the even digits.

And that is all the functions. Let's close out of these. So we'll have a `result`—the sum of the even digits plus the sum of the odd digits. If `result` is divisible by `10`, that number is valid: `if (result % 10 == 0) { std::cout << cardNumber << " is valid\n"; } else { std::cout << cardNumber << " is not valid\n"; }`.

Okay, let's try this. I'm going to enter in that original number that we worked with—that Discover card. Okay, "Enter a credit card number:" I'm going to paste this, hit enter—that number is valid. Let's try that again. So I'm going to enter in the same card number except I'll add one to the end—that number is not valid.

Hey, if you have your own credit cards, feel free to try them too and see if it works. All right everybody, that is a credit card validation program—mostly for practice. If you would like a copy of this code, I'll post this in the comment section down below. Please be sure that you do not enter in your own credit card into the comment section. And well yeah, that is a credit card validation program using C++.

---

All right everybody, we finally made it to pointers. A pointer is just a variable that stores a memory address of another variable—that's it. The reason that we use pointers is because well, sometimes it's just easier to work with an address.

Here's an example. I have a stack of maybe 20 pizzas that I'm going to give out for free to my neighborhood. Instead of going around house to house carrying the free pizza and handing it out, it's a lot easier to go door to door and tell people where the pizza is located: "Hey, there's free pizza at my house at this address—come and get some." And that's one of the uses of pointers—sometimes it's easier to just work with an address. I'll tell people where the free pizza is rather than carry it around with me.

So when working with pointers, you need to use the address-of operator (`&`) as well as the dereference operator (`*`).

Let's begin with the name. I'll create a pointer to a name: `std::string name = "Bro";`. Then we'll create a pointer to `name`—where is my name located in my computer's memory? To create a pointer, it should be of the same data type as the variable it's pointing to. I'm creating a pointer to a `string`. This pointer will be of the `string` data type, then type asterisk (`*`)—that dereference operator—then a common naming convention for pointers is you type `p` then the variable name, but I'm going to make the first letter uppercase: `std::string *pName = &name;`. And there we go—we have a pointer.

So if I was to display this pointer: `std::cout << pName << "\n";`—my pointer contains this value—it contains a memory address as its value. To access the value at this address, you would use the dereference operator: `std::cout << *pName << "\n";`. I'm accessing the value of that address that's stored within this pointer, which contains my first name. By using this dereference operator, I'm accessing the value that's at this given address, which contains my first name.

Let's create a couple other pointers. Let's create a variable `age`: `int age = 21;`. I'll create a pointer to `age`—the data type of the pointer should be the same as the variable: `int *pAge = &age;`. Then let's display whatever value is located at the address that's stored within my pointer: `std::cout << *pAge << "\n";`. So we have my first name and then an age. I think I'm just going to add a newline real quick.

Going back to that analogy with the free pizzas, I'll create an array: an array of strings—`std::string freePizzas[5] = {"pizza1", "pizza2", "pizza3", "pizza4", "pizza5"};`. Like I said in my example, it's a lot easier instead of carrying around five free pizzas house to house giving away pizza—I can just tell people where the pizza is located. I'll give them an address. I'll create a pointer to this array. We'll use the same data type—we're storing strings: `std::string *pFreePizzas = freePizzas;`. Now I'm going to attempt to set this to the address of `freePizzas`—now we're going to run into a problem. My array is already an address, so I don't need to use the address-of operator. Let me demonstrate: `std::cout << freePizzas << "\n";`—when accessing my array `freePizzas`, it's already a memory address. If I display the value contained within my pointer to my free pizzas: `std::cout << pFreePizzas << "\n";`—it's going to be a memory address. Then if I was to use the dereference operator, that would give me the first element within that array: `std::cout << *pFreePizzas << "\n";`—that would be "pizza1".

So those are pointers. It's a variable that stores a memory address of another variable. Sometimes it's easier to work with an address. Instead of carrying five free pizzas with me and going house to house giving it away, I'll just tell people where the free pizza is.

So those are pointers. Your assignment is to post a pointer in the comment section down below. And well yeah, that's an introduction to pointers in C++.

---

Hey, what's up everybody? So let's talk about null pointers. But first, we'll need to know what a null value is. A null value is a special value that means that something has no value. When a pointer is holding a null value, that means that pointer is not pointing to anything—that's what we would call a null pointer.

There is a keyword that represents that: `nullptr`. `nullptr` is a keyword that represents a null pointer literal.

One of the reasons that we use null pointers is that they're helpful when determining if an address was successfully assigned to a pointer. If we create a pointer but don't assign it a value, we don't know where it's pointing to. It would be good practice that that pointer doesn't point anywhere. So let's create a null pointer: `int *pointer = nullptr;`.

If I'm not going to assign this pointer an address right away, it would be good practice to assign this pointer `nullptr`. Later on in your program, if you need to assign an address, let's say `int x = 123;`, I would just take my pointer, set this equal to the address of my variable: `pointer = &x;`.

If you dereference a null pointer, it can lead to undefined behavior. Or if you dereference a pointer that's not assigned a value, well that can lead to undefined behavior too. What some programmers do is that they'll check to see if their pointer is a pointer before continuing—kind of like a system of checks and balances. We assigned our pointer the address of `x`. I would like to check to see if my pointer contains a valid address before dereferencing it. So we could say: `if (pointer == nullptr) { std::cout << "Address was not assigned\n"; } else { std::cout << "Address was assigned\n"; }`.

Was my pointer assigned an address or is it still a null pointer? If my pointer is still a null pointer, that means we did not successfully assign an address to my pointer. There may be situations such as when working with dynamic memory where you attempt to assign an address to your pointer and it fails—this would be a good way to check to see if that failed or not if your pointer still remains a null pointer.

So let's run this. Currently our pointer is pointing to the address of `x`—"Address was assigned". Now if for some reason we did not assign an address—I'll turn this line into a comment to represent that—well our pointer is still going to be a null pointer: "Address was not assigned".

If your pointer is still a null pointer, it's not safe to dereference that pointer. If I need access to the value that's at that pointer, it would be safe to do so within this `else` statement: `std::cout << *pointer << "\n";`. So my pointer contains the number `123`. If I were to dereference this null pointer, that would lead to undefined behavior—I have no idea what's going to happen. Don't try this at home, kids.

`nullptr` is a keyword that represents a null pointer literal. When declaring a pointer, it's good practice that our pointer is pointing to a valid address or this null pointer keyword, because otherwise we don't know where it's pointing originally. They're helpful when determining if an address was successfully assigned to a pointer. When using pointers, be careful that your code isn't dereferencing a null pointer or pointing to any free memory that we're not using, because that can lead to undefined behavior.

So yeah everybody, those are null pointers in C++.

---

Hey guys, in this topic we're going to create a game of Tic-Tac-Toe. We'll be working with random numbers—you may or may not need to include this header file: `#include <ctime>`.

We'll add some function declarations then some definitions: `void drawBoard(char *spaces);`—there will be one parameter: a pointer to an array named `spaces`. `spaces` will be a one-dimensional array that will keep track of all the markers—like what spots are taken, what spots are occupied. `void playerMove(char *spaces, char player);`, `void computerMove(char *spaces, char computer);`, `bool checkWinner(char *spaces, char player, char computer);`, then lastly `bool checkTie(char *spaces);`.

Okay, let's add some function declarations. So after the `main` function, let's paste these. We do need to return some value for `checkWinner` and `checkTie` because there is a return type. Just for now, as a placeholder, I'm going to `return 0;` but we'll change that later.

Let's head to the `main` function and declare everything that we'll need. A character array named `spaces`—the size will be `9` (nine spaces, nine elements): `char spaces[9] = {' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '};`. Good. `char player = 'X';`—pick a character that you'd like to be—you could do `X` or something else. `char computer = 'O';`—pick a character for the computer—let's begin with `O`. `bool running = true;`.

When we begin our game, we will immediately invoke the `drawBoard` function, then pass in our array. So remember, when we pass an array to a function, it decays into a pointer, so we don't need to create a pointer for this array.

Within the `drawBoard` function, we will display a grid. So let's write something like this: `std::cout << "     |     |     \n";`. Then we'll have a line that displays the elements: `std::cout << "  " << spaces[0] << "  |  " << spaces[1] << "  |  " << spaces[2] << "  \n";`. Then we'll create a horizontal bar: `std::cout << "_____|_____|_____\n";`. We'll copy this line, replace the spaces with underscores—right about there.

Okay, let's see what we have. Yeah, something like this—we'll have a player or the computer right in the center. So let's copy this line on top, paste it underneath. Copy this line that displays elements of the array, paste it underneath, but change the element to numbers `3`, `4`, `5`. And we'll copy this line, paste it underneath. Let's double check to see what we have. Okay, we're getting somewhere. Let's copy this line, paste it. Copy one of these lines where we display the elements of the array, paste it underneath. So we are missing elements `6`, `7`, `8`. Let's copy one of these empty lines, paste it underneath.

Then before and after we display this grid, I'll just display a newline: `std::cout << "\n";`. And let's do that after. Okay, let's see what we have. Yeah, not too bad—there's our grid of nine spaces.

Okay, that is the `drawBoard` function—we can close out of this. We're done with that.

When we invoke the `drawBoard` function, we will pass in our array which decays to a pointer and then prints our board.

Let's add a `while` loop after the `drawBoard` function: `while (running) {`. `running` is set to `true` initially. When we exit out of the game, we'll set `running` to `false`.

The first thing that we'll do is invoke the `playerMove` function: `playerMove(spaces, player);`. Then let's fill in the `playerMove` function.

Okay, `playerMove`—I'll create a local variable named `number`. The user will enter in a number between `1` and `9` depending on what space they'd like to occupy with their marker. I'll create a `do-while` loop: `do {` while the condition will be `number < 0 || number > 8`. The user can only enter in a number between `0` and `8`—those numbers correspond to the elements of our array (elements with indices `0` through `8`). Within the `do-while` loop, we'll ask for some user input: `std::cout << "Enter a spot to place a marker (1-9): ";`, `std::cin >> number;`. The user will enter in a number between `1` and `9`, then we will decrement the number by one because the array starts with zero: `number--;`.

If `spaces[number] == ' '`—if that space isn't occupied—we'll add that marker to that spot: `spaces[number] = player;`. Then we like to `break;` out of this `while` loop.

So after the player moves, let's draw the board again to reflect any changes: `drawBoard(spaces);`.

Okay, "Enter a spot to place a marker:" how about `1`? Yeah, and there's our marker. Let's try it again—how about `9`? Yep, and we are in the last spot—the bottom right corner. Let's enter in a number that's outside of this range, like `100`—"Enter a spot to place a marker:" uh, `1`—okay. So we're limited to the numbers `1` through `9`. Even if I were to type `0`, we still can't—uh, so let's try something in the middle—that would be `5`: `1`, `2`, `3`, `4`, `5`—yeah, and there's our marker. I'm just going to add a colon then a space.

Okay, and that is the `playerMove` function—we can close out of this function.

Let's work on the `computerMove` function next. Within the `while` loop, let's invoke that function: `computerMove(spaces, computer);`. Then we will draw the board again right after just to update it.

Within the `computerMove` function, we'll create a local variable named `number`. We'll need a seed to generate a random number: `srand(time(NULL));`. And we should be able to generate some random numbers. So I'm going to create a `while` loop: `while (true) {`. I would like to generate a random number between `0` through `8`: `number = rand() % 9;`. `number` will be random between `0` and `8`. If we pick a spot number that is occupied already, we'll need to reroll a random number. If `spaces[number] == ' '`, we'll take `spaces[number] = computer;` then `break;` out of this `while` loop.

Let's test this function. After we pick a spot, the computer will pick a spot too. Yep, so the computer picked a spot right in the middle. Let's write one more time—I'll pick the spot in the middle again, so that would be `5`, and our computer picked spot number `2`. Cool.

Let's close out of the `computerMove` function.

After the player moves, then we draw the board again, we will check a winner. I'll use an `if` statement—within the condition of the `if` statement, we will invoke the `checkWinner` function. The `checkWinner` function returns a Boolean value, so that's why we're placing it within the `if` statement. But we need to pass in a couple arguments: `spaces`, the `player`, and the `computer`. If there's a winner—if this evaluates to be `true`—we will set `running = false;` and we will `break;`. Let's add this `if` statement to after the computer moves too.

Okay, let's fill in the `checkWinner` function. So write down here. We'll need to check all of the different win conditions—there's several. Normally I would use a `switch`, but it's going to get very complicated especially for beginners. I think just to make this easier, we'll use a bunch of `if` and `else if` statements.

Within the first condition of the `if` statement, we'll check to see if the first row all has matching characters. We can do that by saying: `if (spaces[0] != ' ' && spaces[0] == spaces[1] && spaces[1] == spaces[2]) {`. If all three characters in the first row are the same, that means that somebody won. I'm going to use the ternary operator here. We have to determine who won—the player or the computer. Let's check to see if the first index `spaces[0] == player`: ternary operator—like we're asking a question. If the player occupies the first row, then we'll print `std::cout << "You win!\n";`; otherwise `std::cout << "You lose!\n";`. And I'm just going to add a newline here and here.

Okay, there's one more thing we have to do with this condition, and I'll explain that. So let's run this—oh, I'll pick spot number `9`—"You lose!" The reason that we lost is that we're checking to see if the first row all has the same characters. They're technically all empty spaces, so our program thinks that somebody won because all of these characters match—there are three empty spaces. I'm going to amend this `if` statement: we'll want to ensure that none of the spaces are empty, and really we only need to check the first space. I'll make this amendment: `spaces[0] != ' '` and all these other conditions. If you'd like to keep this more organized, you can always surround some of these conditions with parentheses—I think it's more legible that way.

Let's try that again just to be sure that it's working. I'll pick something in the middle. Okay, yeah, so the computer doesn't win automatically if there's three empty spaces in the first row.

Okay, so that is the first win condition. Let's copy this condition—I'll add `else if`. Now we'll check the second row: `else if (spaces[3] != ' ' && spaces[3] == spaces[4] && spaces[4] == spaces[5]) {`. Does `spaces[3] == player`? Okay, so that is row 2.

Let's copy and paste that `else if` statement, then we'll need to check the last row: `spaces[6] != ' ' && spaces[6] == spaces[7] && spaces[7] == spaces[8]`. So these conditions will check all of the rows.

Then we'll need columns. Let's copy one of these `else if` statements, paste it. So we have `0`, `0` is `0` equal to `3` and is `3` equal to `6`? Okay, now time for the second column: `spaces[1] != ' ' && spaces[1] == spaces[4] && spaces[4] == spaces[7]`. Copy this again, paste it. Then we have the third column: `spaces[2] != ' ' && spaces[2] == spaces[5] && spaces[5] == spaces[8]`.

Okay, now the diagonals: `spaces[0] != ' ' && spaces[0] == spaces[4] && spaces[4] == spaces[8]`. Then the last diagonal: `spaces[2] != ' ' && spaces[2] == spaces[4] && spaces[4] == spaces[6]`.

If there's no win conditions, we'll have an `else` statement: we will `return false;`. Then all we have to do at the end of this function is to `return true;`—somebody won.

Okay, so let's test this. I'll try and win with the first row: `1`, `2`, `3`—"You win!" This time I'm going to try and lose: `1`, `2`, `4`, `7`—whoops, Seven's taken—uh, `8`—there we go—"You lose!"

We can close out of the `checkWinner` function—we know that it's working.

Then we just need to check to see if there's a tie—if there's no more spaces available. Within the `main` function, after our `if` statements, we'll add `else if`—we'll invoke the `checkTie` function, pass in our `spaces`. `checkTie` returns a Boolean value. If it's `true`, we will set `running = false;` and `break;`. Then add that after the computer move section too—so right here.

Then let's fill in this function. Within the `checkTie` function, we'll iterate over the elements of our array `spaces`. We'll use a `for` loop: `for (int i = 0; i < 9; i++) {`. If `spaces[i] == ' '`, that means we can continue—`return false;` (there's still empty spaces). If we iterate over our array and there's no empty spaces, well then we'll display `std::cout << "It's a tie!\n";` and we will `return true;`. And we can get rid of that.

Okay, so let's close out of this `checkTie` function.

Then after we exit our game, outside of this `while` loop, let's display a message: `std::cout << "Thanks for playing!\n";`.

All right, and that's everything. Let's run this. I'm going to try and get a tie this time: `1`, `2`, `6`, `7`, `8`—"It's a tie! Thanks for playing!"

All right everybody, that is a game of Tic-Tac-Toe for beginners. If you would like a copy of this code, I'll post this in the comments section down below. And well yeah, that's a game of Tic-Tac-Toe using C++.

---

Hey everybody, we finally made it to dynamic memory. Dynamic memory is memory that is allocated after the program is already compiled and running. To allocate dynamic memory, we use the `new` keyword. It's an operator that allows us to allocate memory in the heap rather than the stack. It's useful when we don't know how much memory we'll need. It makes our programs more flexible, especially when accepting user input, because we have no idea what the user is going to type in.

Here's an example. We'll start with a basic integer variable, but we'll allocate memory in the heap rather than the stack by using that `new` keyword. I'll create a pointer: `int *pNum = nullptr;`. It's good practice when you declare a pointer but don't assign it right away to give it a value of `nullptr` (meaning no value). To allocate memory in the heap rather than the stack, I'll take my pointer, set this equal to `new int;`. I'll use up enough space in the heap for one integer. The `new` operator will return an address—we're storing that address within `pNum` because it's a pointer—it's pointing to a memory location where we're going to store an integer later on.

In your program, whenever you would like to store a value, we can use the dereference operator: `*pNum = 21;`. I don't know, just for fun. I'm going to display the address that's stored within the pointer: `std::cout << "Address: " << pNum << "\n";`. Then I'll add a newline, as well as the value: `std::cout << "Value: " << *pNum << "\n";`. Our pointer is storing this address, and at this address in the heap, that address contains this value: `21`.

Now it's very good practice if not expected that whenever you use the `new` operator, you'll also want to use the `delete` operator when you're no longer using that memory space. So at the end of this program or earlier if you choose, we will `delete pNum;`—we're freeing up the memory at this address. If you don't, you may cause a memory leak, and it's best to avoid that. Whenever you use the `new` operator, you probably should be using the `delete` operator some place within your program.

Here's another example. We're going to dynamically create an array. Let's create an array of grades: `char *pGrades = nullptr;`. If we're not going to assign this pointer right away, then to dynamically create an array, we will take our pointer, set it equal to `new char[size];`. If this is an array, we add a set of square brackets—within the square brackets we will list a size. If I have five grades to enter in, I would type in `5`, but if we already know the size of the array before we even run the program, we might as well do that normally—like create a normal array. There's no point to allocating memory dynamically. We would want to do that when we don't know what the size is going to be.

So I propose we ask for some user input. Let's say `int size;`. We'll create a prompt: `std::cout << "How many grades to enter in: ";`, `std::cin >> size;`. We'll dynamically allocate enough memory in the heap depending on how many grades the user has to enter in. I'll just create a `for` loop so that we will ask the user to enter in some grades: `for (int i = 0; i < size; i++) { std::cout << "Enter grade #" << i + 1 << ": "; std::cin >> pGrades[i]; }`.

Then let's display all of the grades: `for (int i = 0; i < size; i++) { std::cout << pGrades[i] << " "; }`. And remember, if we no longer need this array, we should `delete[] pGrades;` to prevent a memory leak. If we have to delete an array, we'll add a set of square brackets after `delete`.

Let's try it. "How many grades to enter in?" So we don't know what the user is going to type—let's say `6` grades. "Enter grade #1: A", "#2: B", "#3: C", "#4: D", "#5: F", "#6: A". And here are the grades.

So that's why dynamic memory is useful. It's memory that is allocated after the program is already compiled and running. We use the `new` operator to allocate memory in the heap rather than the stack. It's useful when we don't know how much memory we will need. It makes our programs more flexible, especially when accepting user input.

So that is an introduction to dynamic memory. We'll have more practice with this in the future, so don't worry. If you would like a copy of the code that we worked on, I'll post that in the comments section down below. And well yeah, that's an introduction to dynamic memory in C++.

---

Hey guys, I got to explain recursion. Recursion is a programming technique where a function invokes itself from within. We break a complex concept into repeatable single steps. Many problems we can approach iteratively or recursively. Some of the advantages of recursion include less code and typically it's cleaner. It's also useful for sorting and searching algorithms. However, some of the disadvantages of recursion is that it uses more memory and is slower. There's a trade-off. It's up to you if you'd rather use an iterative approach or a recursive approach.

Here's an example. We'll break a complex concept—maybe such as walking—into repeatable single steps. To accomplish the task of walking, we would take a single step and then just repeat that a bunch of times. We'll do this first iteratively, then recursively.

So let's create a function to walk: `void walk(int steps) {`. Let's define this `walk` function. We'll use an iterative approach first. To do that, we can use a `for` loop: `for (int i = 0; i < steps; i++) { std::cout << "You take a step\n"; }`. So we will invoke this function, pass in how many steps we would like to walk. I would like to walk `100` steps, and here we go—we printed "You take a step" 100 times. This is an iterative approach.

If we were to take a recursive approach, we would invoke this function from within itself. So I'm going to turn this `for` loop into an `if` statement. We'll need a base case—when do we stop? If `steps > 0`, we will display "You take a step". Then I'm going to invoke the `walk` function from within itself: `walk(steps - 1);`. This would be a recursive approach—we're invoking the `walk` function from within itself. You'll end up with a function within a function within a function within a function, so on and so forth. So when I run this, this would do the same thing, but we've done so recursively.

The advantages with recursion is that the code tends to be easier to write. I find this `if` statement a lot easier to understand than that `for` loop, although they're both pretty simple. However, with recursion it uses more memory and it takes more processing time. In the case with our `walk` function, I would probably stick with an iterative approach—there's really not much benefit in this case. But in the case of let's say a searching algorithm or navigating a tree data structure, recursion would really help us with that.

So let's say we don't have a base case—that's when we stop. What if I just call the `walk` function forever? Well, we end up in an infinite loop, and we would encounter what's called a stack overflow. When you invoke a function, you add what's called a frame to the stack. When your stack is overloaded, you'll encounter a stack overflow. So that's one problem with recursion.

So let's try a different example. We'll create a factorial function. If you don't remember, factorial is a mathematics concept where you take a number and you multiply that number times the previous number minus one, times the previous number minus one, until you reach one. You multiply all these numbers and you're given a result. I'm going to demonstrate a function to do that both iteratively then recursively.

Let's begin with an iterative approach. We will return an integer. This function will be named `factorial`. We'll pass in an integer named `num`. I'll immediately display the output: `std::cout << factorial(10);`. Let's define this function. If I was to take an iterative approach, I would write something like this: `int result = 1;`. I'll create a `for` loop: `for (int i = 1; i <= num; i++) { result *= i; }`. At the end of this program, we will `return result;`. `factorial(10)` would be `3,628,800`.

If I was taking a recursive approach, I would write something like this. We would need a base case—when do we stop? If `num > 1`, we will `return num * factorial(num - 1);`. Else, we will simply `return 1;`. This would do the same thing but recursively. `factorial(10)` is `3,628,800`.

Those were two different approaches to the same problem. When we did this recursively, we have a function call inside of a function call inside of a function call inside of a function call—you get the idea. Personally I find a recursive approach to be a lot easier to read and understand, although remember it uses more memory and is slower.

When you start to learn about sorting algorithms, that's when recursion is really going to help you quite a lot—it will simplify the steps.

So that's recursion everybody. It's a programming technique where a function invokes itself from within. We break a complex concept into repeatable single steps. Whenever you see a function invoking itself from within, you'll know that that's recursion.

Hey, if you would like a copy of this code, I'll post this in the comment section down below. And well yeah, that's recursion in C++.

---

Hey everyone, let's discuss function templates. A function template describes what a function looks like. They can be used to generate as many overloaded functions as needed, each using different data types.

How is this useful? Suppose we have a `max` function that will accept and return an integer: `int max(int x, int y) { return (x > y) ? x : y; }`. This function is compatible with integers as arguments. Let's display: `std::cout << max(1, 2);`. So this would return the number `2`. But what if I would like to use this function with doubles, such as `1.1` and `2.1`? Well, we're truncating that decimal portion—we're returning `2`, not `2.1`. If I want this function to be compatible with doubles, normally I would have to create an overloaded function that accepts doubles and returns a double: `double max(double x, double y) { return (x > y) ? x : y; }`. And I guess this would work technically—the value returned is `2.1`. What about characters? How about the character `'1'` and the character `'2'`? Technically we could use the `max` version that accepts integers because there's an associated ASCII value with each of these characters, but I would like an overloaded function that accepts and returns characters: `char max(char x, char y) { return (x > y) ? x : y; }`. So this would return the character `'2'`.

This is a lot of work—creating three overloaded functions that each do the same thing. The only difference is that they accept and return different data types. What if we could write one function that will accept any data type? Well, that's what function templates are.

To create a function template, take your function and replace any data type with `T`. We're returning an integer—let's instead return `T`. The data type of `x` will be `T`; same thing with `y`. Using `T` as a common naming convention—I like to think of it as "thing"—like we're not sure what the data type is, we're returning a "thing"—that's just how I think of it. However, our compiler doesn't know what `T` is exactly. We'll need to add a template parameter declaration before this function template definition: `template <typename T>`. And that's it. This function template will work with many data types: characters, doubles, integers, you name it. So yeah, just replace the data type with `T`, then be sure to add a template parameter declaration.

Now here's a scenario: what if you need to mix and match the data types? I'll find what the `max` is between the integer `1` and the double `2.1`. Well, we have a problem: no matching function for call to `max(int, double)`. With this function template, it's only set up to receive arguments of the same data type. Now we're passing in two different data types. What we could do within our template parameter declaration is add another template name. I'm going to add `typename U` because `U` comes after `T` in the alphabet. Then if you needed more, you could add `V`, `W`, `X`, so on and so forth. I'll change one of these `T`s to a `U`: `template <typename T, typename U>`. This function template is set up to receive up to two different data types as arguments. But there's one more change we need to make so we don't have that error anymore. But the decimal portion of our double is truncated—it's returning `2`. That's because we're still returning `T`, and `T` we set to be an integer in this case. Do we set the return type to be `T` or `U`? Actually better yet, we can set this to `auto`—using the `auto` keyword, the compiler will deduce what the return type should be. This should return `2.1`.

All right everybody, that is a function template. It describes what a function looks like. They can be used to generate as many overloaded functions as needed, each using different data types. I like to think of it like a cookie cutter—we're determining what the shape is, but the arguments (the dough that we use for our cookies) can be different, but the cookies will end up having the same shape. One of the main benefits of using function templates is that we only have to write a function once and then it's compatible with different data types, so you don't need multiple versions of the same function. We'll generate functions using this template as needed.

So yeah, those are function templates everybody. Your assignment if you choose to do so is to write a function template in the comment section down below. And well yeah, those are function templates in C++.

---

Well, okay then everybody, we got to talk about `struct`s. A `struct` is a structure that groups related variables under one name. Think of an array—an array can store multiple values of the same data type. Well, a `struct` can store multiple values of different data types—we can store strings along with ints, doubles, booleans, etc.

To create a `struct`, let's do so outside of the `main` function. Type `struct Student {`. Then we need an identifier—this is kind of like the data type. Suppose we're going to group related variables for students. I'll name this identifier `Student`. Within the structure of `Student`, variables that we declare are known as members. I think each student should have a `name` member—this will be of the `string` data type—I'll declare this but not yet assign it: `std::string name;`. As well as a `GPA`—that could be of the `double` data type: `double gpa;`. Then a Boolean variable if they're currently enrolled or not enrolled: `bool enrolled;`. Then be sure to end your `struct` with a semicolon.

Our `struct Student` is kind of like its own data type. We can use this data type to declare variables. I'll create a `Student` variable of this data type, and that variable will have these three different members: a `name`, a `GPA`, and a Boolean variable for being enrolled. Much like with creating a variable, we type the data type `Student` and then some name—some identifier. Let's name the first student `student1`. `student1` will have its own `name`, `GPA`, and `enrolled` status.

If I would like to assign the `name` member of `student1`, I would type the name of the student—`student1`—followed by a dot (`.`). Members can be accessed with a dot—also known as the class member access operator. I'll assign the `name` member and set this equal to "SpongeBob": `student1.name = "SpongeBob";`. I'll assign `student1`'s `GPA`: `student1.gpa = 3.2;`. Then I could set his `enrolled` status: `student1.enrolled = true;`.

Then we could access these members. I'll display them: `std::cout << student1.name << "\n";`, let's do the same thing with `GPA` and `enrolled`: `std::cout << student1.gpa << "\n";`, `std::cout << student1.enrolled << "\n";`. This is what this looks like: we have a student variable—the `name` member is "SpongeBob"; SpongeBob has a `GPA` of `3.2`; when accessing Boolean variables, `1` corresponds with `true`, `0` corresponds with `false`—`enrolled` is set to `true`, so that would return `1`.

Let's reuse the `struct` to create a second student. I'll just copy what we have here then paste it. We'll give the second student a different identifier such as `student2`. `student2` will have a `name` member of "Patrick", a `GPA` of `2.1`, and he will be enrolled—that's set to `true`. Let's display `student2`'s members: `std::cout << student2.name << "\n";`, `std::cout << student2.gpa << "\n";`, `std::cout << student2.enrolled << "\n";`. These first members correspond with student1—SpongeBob, `3.2`, `1` for `true`. The second set is for student2—Patrick has a `GPA` of `2.1` and Patrick is currently enrolled.

Okay, one last example. Let's create student3. Let's copy what we have, paste it. `Student student3;`. `student3.name = "Squidward";`, `student3.gpa = 1.5;`, let's set `enrolled = false;`. Then display student3's members: `std::cout << student3.name << "\n";`, `std::cout << student3.gpa << "\n";`, `std::cout << student3.enrolled << "\n";`. And here are student3's members: "Squidward", `1.5`, and `0`—that means `false`.

Now with members, you can set a default value. I'll set `enrolled` to be `true`: `bool enrolled = true;`. Then we don't need to explicitly state that underneath—SpongeBob, Patrick, and Squidward—their `enrolled` member is all set to `1`. With members, you can set a default value.

So yeah, those are `struct`s. It's a structure that groups related variables under one name. `struct`s can contain many different data types. Variables in a `struct` are known as members, and members can be accessed with a dot (`.`)—the class member access operator.

So those are `struct`s. Your assignment is to post a `struct` in the comment section down below. And well yeah, those are `struct`s in C++.

---

Hey everybody, in this topic I'm going to show you how we can pass a `struct` to a function in C++.

Suppose we have a `struct`. The identifier of the `struct` will be `Car`. Then we'll create some members related to cars: how about a `model` (`std::string model;`), a `year` (`int year;`), then a `color` (`std::string color;`).

Then let's go ahead and create two car `struct`s: `Car car1;`, `Car car2;`. Then we'll assign the members: `car1.model = "Mustang";`, `car1.year = 2023;`, `car1.color = "Red";`. Let's do the same thing with car2: `car2.model = "Corvette";`, `car2.year = 2022;`, `car2.color = "Blue";`.

Suppose we have a function to display the members of a car: `void printCar(Car car) {`. We'll need some parameters—the data type of what we're passing in are car `struct`s, so we'll list that as the data type, then some nickname for the argument that we receive—how about just `car`. Then I will display the members: `std::cout << car.model << "\n";`, let's do the same thing with `year` and `color`: `std::cout << car.year << "\n";`, `std::cout << car.color << "\n";`.

Let's test this by printing car1: `printCar(car1);`. We'll pass the name of a `struct` as an argument. Uh, then I think we're just missing a function declaration. So if you're missing that, be sure to add that there: `void printCar(Car car);`.

Now let's run this. Okay, here's our car: Mustang, 2023, and the color is Red.

Now with `struct`s, they're passed by value rather than passed by reference. If we pass a `struct` as an argument, what we're doing is creating a copy of the original `struct`. To demonstrate that, let's display the address of `car1` before and within the function: `std::cout << &car1 << "\n";`. Then let's do that within the function too—the parameter name is `car`, not `car1`. So let's try that. These addresses are different. When we pass the `struct` to a function, the function will create a copy of it—it's pass by value. We're displaying the members of the copy rather than the original.

If you need to work with the original `struct`, you can use the address-of operator: we're passing a reference to the original car `struct`: `void printCar(Car &car) {`. Then be sure to change that within the function declaration as well: `void printCar(Car &car);`. So let's take a look at the addresses now. Yeah, these addresses are the same.

Car2 is feeling pretty lonely, so let's print car2 as well: `printCar(car2);`. Pass in car2 as an argument to this function. So we should have car1 and car2.

This time, let's change one of the members within a function. Let's create a function to paint a car a different color: `void paintCar(Car &car, std::string color) {`. There will be two arguments: an address to a car as well as a color which will be of the `string` data type. Be sure to add a function declaration if you're missing it: `void paintCar(Car &car, std::string color);`. Then within this function, we will take our `car.color = color;`.

Now before we print our cars, let's paint them a different color: `paintCar(car1, "Silver");`. We have two arguments this time: a car `struct` and a new color. Let's paint car2 maybe "Gold": `paintCar(car2, "Gold");`. Then let's display this. Okay, our Mustang is now "Silver" and our Corvette is now "Gold".

So if we didn't use the address-of operator when painting our car, let me show you what happens—our cars are still the original colors: Red and Blue. What we did within this function is that we created a copy of our car `struct` and changed the color of the copies rather than the originals. So if you need to make any changes to the original, you would want to use the address-of operator.

So that's how to pass `struct`s to functions. You can pass by value which can be expensive, or you can pass by reference.

Your assignment if you choose to do so is to post a function that accepts a `struct` as an argument. And that's how to pass `struct`s to functions in C++.

---

Hey everybody, we got to talk about enums. Enums (also means enumerations) is a user-defined data type that consists of paired named integer constants. They're great if you have a set of potential options.

Here's an example. Suppose we have a day of the week: `std::string today = "Sunday";`. Normally you can't use strings within switches, but we can use enums which are kind of similar. Let me explain. So I'm going to create a switch—we will examine `today`. Normally we can't do this because it's a `string`. We'll examine `today` against many matching cases: `case "Sunday":`. And I'll speed up the footage. Okay, here's my switch—depending on what day of the week it is, we'll display a custom message. It is either Sunday through Saturday—one of these days.

So normally we can't use strings within switches. This is what happens when we attempt that: error: switch quantity not an integer.

Something similar that we can use are enums. They're paired named integer constants—we have a name and an associated value. They're interchangeable.

At the top of my program, I will declare `enum Day {Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday};`. You can associate a value with each of these names: `Sunday = 0`, `Monday = 1`, then we'll just continue on with the rest of these. I'm going to group these together like that.

Okay, we have our enum setup. This identifier is kind of like the new data type. We're not working with strings anymore—we're working with days. These are a set of potential options. Each option is a pair of a name and some associated value. You can really pick any value—I went with the numbers `0` through `6` to represent the day of the week.

I'm going to set `today` to `Sunday`: `Day today = Sunday;`. This name we can now use within a switch—there's an associated integer value. But we'll change the cases from strings to that enum data type: `case Sunday:`. And this would work: "It is Sunday". Within the cases, you could use the associated values as well. I'm going to change `today` to be `Friday`—`case 0` is Sunday, Monday is `1`, `2`, `3`, `4`, `5`, `6`—it is Friday. So that also works, but I don't think it's as readable.

Another cool thing with enums is that enum variables take only one value of the set. If I try and make up some value like "PizzaDay"—well, we can't do that—"PizzaDay was not declared in this scope".

Here's a few other enum examples. You could create a set of enums for flavors: `enum Flavor {Vanilla, Chocolate, Strawberry, Mint};`. An important note is that if you're working with enums and you don't assign an integer value to each of these names, you'll implicitly assign `0` to the first name, then `1`, `2`, `3`—kind of like what I did up here, but we explicitly assigned those values.

We have six colors, or maybe planets: `enum Planet {Mercury = 1, Venus = 2, Earth = 3, Mars = 4, Jupiter = 5, Saturn = 6, Uranus = 7, Neptune = 8};`. The associated integer is the size of each planet in kilometers.

So yeah, those are enums. They're a user-defined data type that consists of paired named integer constants. They're great if you have a set of potential options.

Your assignment is to post a set of enums in the comment section down below. And well yeah, those are enums in C++.

---

Hey everybody, so we have finally made it to object-oriented programming. An object—think of it as a collection of attributes and methods. Attributes are characteristics of an object; methods are functions that an object can perform. Objects can be used to mimic real-world items.

So look around you right now. Next to me I have a phone, a book, and a dog. Think of attributes as characteristics. What kinds of characteristics would a phone have? Maybe a version number, a charge, a service provider. Objects can also contain methods. What kinds of actions can a phone perform? They can make calls, receive calls, play games. Now with a book—some of the attributes of a book could be maybe an author, number of pages. Let's see what kinds of methods can a book perform—really not much—you can open a book and you can close it. So those are just a few. Okay, lastly, how about a dog object? Some of the attributes of a dog could be a name, an age, maybe a breed of dog. Then what kinds of actions can dogs perform? They can eat, they can bark, they can sleep, maybe play fetch.

So I think you get the idea—an object is a collection of attributes and methods.

Now to create an object, we can use a class. A class acts as a blueprint to create objects. Let's create a class to create human objects. I will type `class Human {`. I'm going to add a `public` access modifier—we'll learn about access modifiers pretty soon. I would like these attributes and methods to be publicly accessible. Let's start with the attributes of humans. What kinds of characteristics can humans have? How about a `name`—this will be of the `string` data type—I'll declare this attribute but not yet assign it. Maybe an `occupation` (like a job): `std::string occupation;`. Then maybe an `age`: `int age;`. Our class `Human` has these attributes: humans have a `name`, an `occupation`, and an `age`—that's good enough for this example.

Now let's cover methods. A method is a function that belongs to a class—it's something that an object can do—an action it can perform. What sorts of actions should our humans be able to perform? How about an `eat` method: `void eat() { std::cout << "This person is eating\n"; }`. Humans can drink: `void drink() { std::cout << "This person is drinking\n"; }`. Okay, one last example—how about sleep: `void sleep() { std::cout << "This person is sleeping\n"; }`. Good enough. Oh, then make sure we add a semicolon to the end of the class. Perfect.

Okay, so we now have a `Human` class. We can use this class as a blueprint to create human objects. Each human object will have a `name`, an `occupation`, and an `age`. They can also eat, drink, or sleep—they have their own functions which we call methods.

So to create a human object, we will type the name of the class `Human` then a unique identifier—how about `human1`—that's creative. So `human1` is an object. `human1` has a `name`, an `occupation`, and an `age`, but we have not assigned these attributes. Let's say `human1.name = "Rick";`, `human1.occupation = "Scientist";`, `human1.age = 70;`.

Let's verify that this worked by printing out these attributes: `std::cout << human1.name << "\n";`, then let's repeat this for `occupation` and `age`: `std::cout << human1.occupation << "\n";`, `std::cout << human1.age << "\n";`. Human1's name is Rick, his occupation is a scientist, his age is 70 years old.

So this part is kind of similar to `struct`s. However, objects can also perform actions—they have methods. Rick can eat, drink, and sleep. So to invoke those methods, I would type the name of my object—`human1`—and let's have human1 eat: `human1.eat();`. Okay, "This person is eating". Let's also test drink and sleep: `human1.drink();`, `human1.sleep();`. Okay, "This person is eating, this person is drinking, this person is sleeping"—and that is our human human1.

For more practice, let's create a second human: `Human human2;`. I'm going to copy these lines, let's change `human1` to `human2`. Human2's name will be "Morty", occupation will be "Student", age—what about `15`? I'm going to display the attributes of human2 this time, then I'll have human2 invoke its methods: eat, drink, then sleep. Okay, human2's name is Morty, their occupation is a student, Morty is 15 years old. Then Morty can perform these actions: eat, drink, and sleep.

Now you can assign some default attributes. So let's say that all humans we create will be named "Rick"—it's kind of like we're cloning him. His occupation will be "Scientist", age will be `70`. I'm not going to assign these attributes—what I did is that I added some default attributes: `std::string name = "Rick";`, `std::string occupation = "Scientist";`, `int age = 70;`. So we have human1 and human2. I'll display the attributes of human1 first, then human2. Human1's name, occupation, age—then we have human2's attributes as well. So remember, I am not assigning these attributes within the `main` function. We have two humans—they're both named Rick, they're both scientists, and they're both age 70.

Okay, now here's one last example to really get the hang of objects. Let's create a different class—this time how about cars? `class Car {`—let's add a `public` access modifier. Then what kinds of attributes would cars have? Perhaps a `make` (`std::string make;`), a `model` (`std::string model;`), a `year` (that would be an `int`), then maybe a `color` (`std::string color;`). You can add some default attributes, but I'll just leave those empty for now. You can add some methods. What kinds of actions can cars take? I guess you can accelerate: `void accelerate() { std::cout << "You step on the gas\n"; }`. Then maybe brake: `void brake() { std::cout << "You step on the brakes\n"; }`. Then be sure to add a semicolon to the end of your class because I always forget to do that.

Okay, we now have a `Car` class. It acts as a blueprint to create car objects. To create an object, we would type the name of the class—`Car` in this example—then a unique identifier for the object. Let's say `car1`. Then we can assign some of the attributes of this car object: `car1.make = "Ford";`, `car1.model = "Mustang";` (I like Mustangs), `car1.year = 2023;`, then a color: `car1.color = "Silver";`. Okay, then just to test these, let's print these attributes: `std::cout << car1.make << "\n";`, let's copy this line, paste it three times, then we'll display the `model`, `year`, then `color`. Okay, our car object is a Ford Mustang, the year is 2023, the color is Silver.

Not only does our car have attributes, but it has methods—actions it can perform as well. Our car can accelerate and it can brake. Let's test that: `car1.accelerate();`, `car1.brake();`. Okay, "You step on the gas, you step on the brakes."

Then if I need a second car object, I can type `Car car2;`, then I can assign the attributes and I have access to its methods.

So yeah, that's an object everybody. It's a collection of attributes and methods. Attributes are characteristics of an object; methods are functions that an object can perform.

So yeah, those are objects everybody. In the next video we're going to cover constructors. Your assignment is to post a class in the comment section down below. So yeah, that's an introduction to object-oriented programming in C++.

---

Hey everybody, welcome back. So in today's video we're going to discuss constructors. A constructor is a special method within a class that is automatically called when an object is instantiated. It's useful for assigning values to attributes as arguments.

Before, when we were assigning attributes to an object, we would say for example `car1.make = "Ford";`. Well, with a constructor, we can do that automatically.

Here's an example. This time let's create a `Student` class: `class Student {`—I'll add a `public` access modifier. What attributes should students have? How about a `name` (`std::string name;`), `int age;`, `double gpa;`—sounds good to me.

Then if I need to create a student object, I would type the name of the class `Student`, a unique identifier for this specific object—let's say `student1`—then to assign some of the attributes right away, I could use a constructor. We do have a constructor that is automatically called behind the scenes, but we could explicitly set one up.

The constructor has the same name as the class—in this case `Student`. Add a set of parentheses and a set of curly braces. Think of this as a function. We can set up parameters. When we instantiate a student object, we will automatically call this function—the constructor—and pass arguments.

Let's set up some parameters: `Student(std::string name, int age, double gpa) {`. Then when I instantiate a student object, I will add a set of parentheses after the object name, then pass in my arguments. Let me just zoom in real quick. Okay, in order to instantiate a student object, we need to pass in a `name`, an `age`, and a `gpa`. So for the first student, student1's name will be "SpongeBob", his age will be—I don't know how old SpongeBob is—let's say he's `25`, SpongeBob's GPA will be a solid `3.2`. When we instantiate our student object, we will pass these values as arguments to the constructor.

Now to assign these attributes with these parameters, we first need to select these attributes. In this example, I gave them the same name. Just to remove ambiguity, if I'm referring to these attributes, I will type `this->name = name;`, `this->age = age;`, `this->gpa = gpa;`. This `name` equals my `name` parameter; `this->age` equals my `age` parameter; `this->gpa` equals my `gpa` parameter.

So now let's test this. I will display student1's name, age, and GPA: `std::cout << student1.name << "\n";`, then we have `age`, then `gpa`. Okay, we got SpongeBob, he's 25 years old, his GPA is `3.2`. So you can see that we don't need to necessarily add these values to these attributes manually—you can do that automatically with a constructor.

So another way in which you may see this constructor set up is with the parameter names being different from the attribute names. Perhaps instead of `name`, `age`, and `gpa`, let's say `x`, `y`, then `z`. If the attribute names are different from the parameter names, you don't need the `this` keyword—you could say `name = x;`, `age = y;`, `gpa = z;`. And this would work too. If you prefer this way of doing things, you can do that. Uh, just my own personal preference—I like to use the `this` keyword and then keep my parameters the same, but that's just me—you do you.

Let's create a couple more students—and it's kind of nice because we can reuse this constructor. Let's create student2: `Student student2("Patrick", 40, 1.5);`. Okay, to test this, let's display student2's name, age, and GPA. Okay, we got Patrick, he's 40 years old, GPA is `1.5`.

One last student: `Student student3("Sandy", 21, 4.0);`. Okay, now we'll display student3's name, age, GPA. Okay, we got Sandy, her age is 21, GPA is `4.0`.

Let's do one last example just to reinforce our understanding of constructors. Let's create an entirely new class. Let's go back to our `Car` class. I'm going to get rid of all this. So we need a class: `class Car {`—set of curly braces, add a semicolon to the end. I will add a `public` access modifier. In the last topic we decided that cars had four attributes: a `make` (`std::string make;`), a `model` (`std::string model;`), a `year` (`int year;`), and a `color` (`std::string color;`).

Now we'll create a constructor for our car objects. It has the same name as the class name—`Car`. Set of parentheses, set of curly braces. We can set up some parameters: we have `make`, `model`, `year`, and `color`. I think I'm just going to copy this to save time. You can rename these if you want, but I like to keep them the same. Then I will assign: `this->make = make;`, `this->model = model;`, `this->year = year;`, `this->color = color;`.

When we create a car object, we'll need to pass in these arguments. I will create `Car car1("Chevy", "Corvette", 2022, "Blue");`. I'm going to display the attributes: `std::cout << car1.make << "\n";`, then I will display the `model`, `year`, then `color`. Car1 is a Chevy Corvette, the year is 2022, the color is Blue.

Let's create a second car: `Car car2("Ford", "Mustang", 2023, "Red");`. I will display car2's attributes. We have a Ford Mustang, the year is 2023, the color is Red.

So yeah, that's a constructor everybody. A constructor is a special method that is automatically called when an object is instantiated. It's useful for assigning values to attributes as arguments. When you create an object from the class, add a set of parentheses, then add your arguments. Within the constructor, you can assign those arguments to the attributes of that class.

In the next topic we'll cover overloaded constructors. If you're looking for some additional practice, in the comment section down below post a class that contains a constructor. And well yeah, those are constructors in C++.

---

Overloaded constructors are when we have multiple constructors with the same name but different parameters. They allow for a varying number of arguments when instantiating an object.

Here's an example. We'll create `Pizza` objects from a `Pizza` class. Let's type `class Pizza {`—add a set of curly braces, a semicolon to the end. We'll make our members publicly accessible. So pizzas—they can have a variable number of toppings, right? You can have no toppings, one topping, two toppings, three toppings.

Suppose we have just one topping to begin with—`topping1`—and that will be of the `string` data type: `std::string topping1;`. Then I will create a `Pizza` constructor. It has the same name as the class name—`Pizza`. Parentheses, curly braces. We'll set up some parameters: `std::string topping1`. In order to construct a pizza, we have to pass in one topping. So let's do that. We have `Pizza pizza1("pepperoni");`. Then we'll just need to assign this argument to this attribute: `this->topping1 = topping1;`.

Then to test this, let's display topping1: `std::cout << "Pizza 1: " << pizza1.topping1 << "\n";`. Okay, we have pizza1 that contains pepperoni.

Now what if you would like a pizza that has two toppings? Suppose we have `Pizza pizza2("mushrooms", "peppers");`. Well, when I run this program, we're going to have an error: error: no matching function for call to `Pizza` with two arguments. We can create an additional constructor that accepts different arguments. Let's copy what we have and paste it. This constructor will take two `string` arguments: `topping1` and `topping2`. So we have two toppings this time, and I should probably create another attribute for a second topping: `std::string topping2;`. `this->topping2 = topping2;`. So now with pizza2, let's display topping1 as well as topping2: `std::cout << "Pizza 2: " << pizza2.topping1 << " and " << pizza2.topping2 << "\n";`. Now pizza2 contains mushrooms and peppers.

What if you would like a pizza with no toppings—like a plain cheese pizza? Well, we could set that up. `Pizza pizza3;`. I'm going to attempt to add a set of parentheses after `pizza3`, but pass in no arguments—but we have a warning. Our compiler is saying we should get rid of the parentheses if we're passing in no arguments, so we don't need that set of parentheses. But we still have an error here: no matching function call for `Pizza` with no arguments. If we're creating an object and passing in no arguments, we'll need a matching constructor. So at the top, I'll create a `Pizza` constructor with no arguments: `Pizza() { }`. And that should make that error go away. So this should run and compile just fine. Then yep, no errors.

So yeah, those are overloaded constructors. You can have multiple constructors with the same name as long as the parameters are different. We have three constructors with the same name—we can create a pizza with no toppings, one topping, or two toppings. Overloaded constructors allow for multiple objects with a varying number of attributes.

If you're looking for some additional exercises, post a class with overloaded constructors in the comment section down below. And well yeah, those are overloaded constructors in C++.

---

Hey everyone, let's talk about getters and setters. Getters and setters are used within this concept of abstraction where we hide any unnecessary data from outside of a class. Getters are functions that make a private attribute readable. Setters are functions that make a private attribute writable.

Here's an example. I'm going to create a `Stove` object: `class Stove {`. Then I will instantiate a stove object: `Stove stove;`.

In previous topics when we created attributes, we would use the `public` access specifier, then write any attributes. In this example, let's say `int temperature = 0;`. Since this attribute `temperature` is `public`, it's accessible from outside of the class—that means that people can change it. For example, I will take my `stove` object, set the `temperature` attribute to a really high setting that doesn't exist—like a million: `stove.temperature = 1000000;`. This is fine. Then I can display the temperature: `std::cout << "The temperature setting is: " << stove.temperature << "\n";`. The temperature setting is 1 million.

I don't want people to mess with my temperature attribute. What I could do instead is set these attributes to be `private`. We're following that rule of abstraction—we're hiding any unnecessary data from a user that they don't need. We no longer have access to this `temperature` attribute from outside of the class. You can see we have some red underlines—"temperature is private within this context". This is a hidden attribute from the outside world.

If I need access to the value found within this `temperature`, I can write a getter. It's a function that will make an attribute readable. I'll add a `public` access specifier, then write a getter. We're returning an integer. I'll write `getTemperature()`: `int getTemperature() { return temperature; }`. I can no longer update or change the temperature—it's readable but not writable.

So I'm going to turn this line into a comment. In place of accessing this attribute directly, I'm going to invoke the `getTemperature` method: `stove.getTemperature()`. Add a set of parentheses. Now the current temperature setting is set to `0`.

Adding a getter will make an attribute readable. If you need a private attribute to also be writable, you can add a setter: `void setTemperature(int temperature) { this->temperature = temperature; }`. In order for a user to change the temperature, they would need to invoke the `setTemperature` method. Then they can pass in a new temperature: `stove.setTemperature(1000000);`. Using this setter, they can still set the temperature to whatever they want, like a million. In the previous example, the temperature setting is set to 1 million.

Within a setter, we can add some additional logic or checks before we do set the temperature. Let's check to see what the temperature is. If the temperature the user passes in is less than `0`, we will set this temperature to be `0`. Else if the temperature is greater than or equal to `10`—suppose this is a knob with different settings, the numbers `0` through `10`—`this->temperature = 10;`. In case they type in a million, it'll just max out at `10`. Else `this->temperature = temperature;`.

I could attempt to set the temperature to a million, but it would just max out at `10`. Or we could try a negative number like `-3`—well now the temperature setting is set to `0` as if the stove was off. Or anything in between—maybe `5`—something right in the middle—the temperature setting is `5`.

So yeah, that's kind of the purpose of getters and setters. They make a private attribute either readable or writable or both if you use both.

One additional step you can take too is that if you have a constructor, you can invoke the setters within a constructor. Within my `Stove` class, I have a constructor. If we were to receive a temperature, we could set the temperature right away. So we already have this line of code within our setter, so we don't necessarily need this line again—we would instead invoke the setter: `setTemperature(temperature);`. Then if I was to instantiate a stove object, I would have to pass in a temperature: `Stove stove(0);`. And this temperature setting is set to `0`.

So yeah, those are getters and setters everybody. A getter makes a private attribute readable; a setter makes a private attribute writable. Within the getters and setters, you can perform additional checks or logic which is pretty nice.

If you're looking for some additional practice, post a class that has a getter and setter in the comment section down below. And well yeah, those are getters and setters in C++.

---

Hey guys, let's talk about inheritance. Inheritance is when a class can receive attributes and methods from another class. The receiving class is known as a child class; the class that's being inherited from is known as the parent class. It's kind of like how children will inherit their parents' genes and some of their physical traits—it's kind of the same concept.

A benefit of inheritance is that it helps to reuse similar code found within multiple classes.

Here's an example. We will create an `Animal` class—the `Animal` class will be the parent class: `class Animal {`. I'll make these members publicly accessible. All animals will have a Boolean attribute that we will name `alive`: `bool alive = true;`. If you're an animal, you're alive. Then let's add a method—maybe an `eat` method. All animals should be able to eat: `void eat() { std::cout << "This animal is eating\n"; }`.

I'm going to create two classes: a `Dog` class and a `Cat` class. They will inherit from the `Animal` class. Let's begin with `Dog`: `class Dog : public Animal {`. To inherit from another class, you would add a colon, then `public`, the name of the parent class. `Dog` will inherit from the `Animal` class. Then a set of curly braces, semicolon at the end. And we now have a `Dog` class.

Now check this out: if I create a `Dog` object, it will have a Boolean variable named `alive` as well as an `eat` method. So let's create a dog object: `Dog dog;`. So I'm going to display that Boolean variable: `std::cout << dog.alive << "\n";`. If I display this attribute, this will give me `1` which means `true`. This dog object also has an `eat` method: `dog.eat();`. "This animal is eating". So even though there's nothing within this `Dog` class, it's inheriting everything from within the `Animal` class.

And we could add some additional attributes and methods as well. Maybe just a method this time. I would like to give my dog the ability to speak. So let's make this `public`: `void bark() { std::cout << "The dog goes woof\n"; }`. My dog is alive and it can eat; my dog can also bark as well—it has its own attributes and methods too. I would like my dog to bark: `dog.bark();`. Okay, my dog is alive—that's set to `1`; the animal is eating; the dog goes "woof".

So now let's create a `Cat` class: `class Cat : public Animal {`. The `Cat` class will inherit from the `Animal` class. I'll make its members publicly accessible. I will give cats a `meow` function: `void meow() { std::cout << "The cat goes meow\n"; }`. There, okay.

Now we can create a `Cat` object: `Cat cat;`. Let's print the `alive` Boolean variable of my cat: `std::cout << cat.alive << "\n";`, `cat.eat();`. Now I'm going to try and use the `bark` method of a cat—which we don't have. Let's attempt to use that: `cat.bark();`—"class Cat has no member named bark". That's because that method is found within the `Dog` class and not the `Cat` class. Cats have a `meow` method—I'm instead going to use the `meow` method: `cat.meow();`. "Are cats alive? The animal is eating. The cat goes meow."

So that's kind of how inheritance works. A class can inherit attributes and methods from another class. It helps with code reusability.

You know, technically you could add these attributes and methods to each of these classes—for example, I'll just add the Boolean variable `alive` to each of these classes as well as the `eat` method. You know, this would work too, but we're repeating ourselves. And with programming, we try not to repeat ourselves if we don't have to. Especially because if we have to make a change to the `eat` method—let's change `eat` to "nom nom"—well I would have to go to each class and make that change manually, and that can be inconvenient if I have hundreds of different classes. It would be a lot easier if I just had to make that change in one place.

So I'm going to revert all those changes. If I need to make a change to one of these methods, I'm going to change `eat` to display "nom nom"—well then I just have to make that change in one place instead of for every individual class.

Let's try another example. We'll create a class named `Shape`—this will be the parent class. We'll make the members publicly accessible. Any class that inherits from the `Shape` class will have a `double` attribute that we will name `area` for surface area, `double volume;`. In this example we won't have any methods this time—just some attributes.

I'm going to create `class Cube : public Shape {`. `Cube` is the child class—it will inherit from the parent class `Shape`. Even though there's nothing within my `Cube` class, my `Cube` class has an `area` and `volume` attribute. Then let's make a `Sphere` class: `class Sphere : public Shape {`.

There we go. I'm going to add a `public` access modifier. All cubes will have a `double side;` property; then with spheres, they will have `double radius;`. Then I'm going to add a constructor for both cubes and spheres. Let's begin with `Cube`: `Cube(double side) {`. Then for the sphere: `Sphere(double radius) {`.

In order to instantiate a cube object, I need to pass it a side as an argument when I construct an object. For the sphere, we need a radius.

I think what we'll do is that when we construct a cube object and a sphere object, we'll calculate the `area` and the `volume` based on either the `side` that we pass in for a cube or the `radius` for a sphere. Let's begin with the cube first. Let's assign the length of a side. Remember, with a cube, the length, the width, and the height are all the same: `this->side = side;`. To calculate the `area`, we can use this formula: `this->area = side * side * 6;` (because there's six sides to a cube). Then if you need the volume, you could say `this->volume = side * side * side;`—just to keep it simple.

Now with the sphere, it's a little more complex. First let's assign the radius: `this->radius = radius;`. Let's calculate the area of a sphere: `this->area = 4 * 3.14159 * radius * radius;`. Then let's calculate the volume: `this->volume = (4 / 3.0) * 3.14159 * radius * radius * radius;`. Make sure to divide by `3.0` and not `3` because in this case we would be using integer division—we would like to keep that decimal, so `3.0`. And there we go.

Okay, so let's create a cube object to begin with. `Cube cube(10);`. Then in order to construct a cube object, we need to pass in the length of a side—let's say `10`. So my `Cube` class inherits the `area` and `volume` attribute from the `Shape` class. Within the constructor of the `Cube` class, we will calculate what the `area` and the `volume` is going to be. And I will display that: `std::cout << "Area: " << cube.area << " cm^2\n";`, then let's do the same thing with volume: `std::cout << "Volume: " << cube.volume << " cm^3\n";`. If the length of a side is `10`, the area is going to be `600 cm^2`; the volume is `1000 cm^3`.

Now let's try this with our sphere. `Sphere sphere(5);`. I would like to display the sphere's area and the sphere's volume: `std::cout << "Area: " << sphere.area << " cm^2\n";`, `std::cout << "Volume: " << sphere.volume << " cm^3\n";`. The area would be `314 cm^2`; the volume is `523 cm^3`.

So yeah, that's inheritance everybody. A class can inherit attributes and methods from another class. If you have multiple classes and they share similar attributes or methods, you can place them within a parent class and all of those individual classes can inherit from that one common class. It helps with code reusability and you don't have to repeat yourself.

If you're looking for some additional practice, post a parent class and a child class in the comment section down below. And well yeah, that's an introduction to inheritance in C++.
