# By Flutterly

Hello everyone, I'm Wicked, and welcome to my Dart from Novice to Expert complete course. So chances are that recently you heard some news about Flutter getting really popular and you decided to give it a try. Well, I was in the same position as you a couple of years ago, and what I can tell from experience is that a big mistake you can make is thinking you can learn Flutter without learning its underlying language.

At first, I noticed this tendency in which developers find a new amazing framework and focus only on the framework itself. They think, "Well, if you learn how the framework works, you'll also get a taste of the language it was developed on." While that statement is mostly correct, I can tell from experience that getting a taste of the language is not the best nor the most optimal approach to becoming a good developer on that specific topic. Therefore, in this course, I will teach you how to become an expert in the Dart language. This being the absolute first course you should take into consideration if you decided to start learning Flutter, or if you feel like you can't advance in learning Flutter because your Dart knowledge is limited.

If you're not familiarized with my style of teaching, here's a brief introduction of how this course will be structured in the long run. Whiteboard animations: while these animations take absolutely an immense amount of time and work to create, I can state without any doubt that they are the foundation of everything you'll find in this course. That is because, as humans, we assimilate the information much more easily and efficiently when we see it as images or animations.

Moving to coding samples and background: while animations are definitely an eye-catchy feature of all my courses, they would serve absolutely zero purpose without some real actual coding. Therefore, mostly every video from this course will cover both the technical and, most importantly, the practical part of the Dart language.

Finally, in such a detailed course like this, being organized is the key to success. I structured the course by splitting it into multiple parts, chapters, sections, and subsections so that you'll get a really in-depth explanation of each and every topic we'll cover up next.

Finally, if I haven't convinced you yet to follow up this course, I'm sure some of the tutorials up next will. So without further ado, I'm really looking forward to seeing each and every one of you in the next video, in which I'll make you a thorough introduction to the Dart language. Until then, take care. Wicked is out. Bye bye.

---

## Introduction to Dart

Hello everyone, I'm Wicked, and welcome back to my Dart from Novice to Expert complete course. Today I want to give you a brief introduction on Dart so that you'll have somehow a better understanding on the particularities of the Dart language. I will make sure that every short topic I'll address in this video will have its separate more in-depth tutorial later on in this course. Therefore, today I just wanted to make an overall idea on the entire Dart ecosystem. Without further ado, let's get right into it.

So what is Dart? I'm sure most of you never ask yourself this simple question, but I find it really interesting to know the story of Dart as something tangible or perceivable before diving into all its particularities. Therefore, if you take a look at the logo of Dart, at first glance you might say that well, it's just a weirdly designed shape, but as soon as you look closely, you can notice the shape is actually the rear end of a dart arrow.

Think about this for a second: a player can throw this dart arrow at a dartboard during a dart game. It might seem a little bit funny, but in the previous analogy lies the entire definition of the Dart language—or so I think it does. We think of the dart arrow as being the Dart language, the dart player as being the Dart developer, and the dartboard as being the entire ecosystem of Dart-based apps.

Now think about the particularities of a dart arrow. First and foremost, the dart arrow has to be really, really precise—that is, to be as optimized as possible in order for the player to throw it precisely at the dartboard. Secondly, it also better be fast. The average speed of a dart hitting a board is around 64 kilometers per hour, which is a lot for such a small object. This means that the language not only has to be designed in a minimalist way, easy to understand for everyone, but it also needs to have really fast compilation targets on web, mobile, and desktop platforms.

It also has to be tough. Even though the dart arrow is small-sized, when thrown at the board, the last thing a player wants is for it to completely shatter into pieces. This translates into the language being stable enough to maintain scalability, maintainability, and readability over time. Not only that, but the player can retrieve the arrow back and throw it again and again and again as many times as it's needed. The dart has to behave the same way each and every time, thus the Dart language's amazing feature of hot reload.

And as always, there is no such thing as playing darts without having a stable game platform built on the principles of a dart. The Dart language forms the foundation of Flutter in this case, which is a really popular framework widely used around the world. So having all these particularities in mind, if we sum them up, we'll notice that these are the main features of the Dart language. Each and every one of them is included in Dart's technical envelope, which contains the choices made during development that shape the capabilities and strength of a language—that is, in our case, the Dart language.

Now it's time for us to talk about some of the particularities of the Dart language. Let's start with the beginning. Dart is a type-safe language. In short, this means that the only operations that can be performed on data in the language are those allowed by the type of the data. If your data is of type `X` and type `X` doesn't support operation `f`, then the language won't allow you to execute `f` of `X`. It's that simple.

So for example, if you have a variable `x` of type `int`, you can't perform operations sanctioned by the `String` type like `toUpperCase()` or `toLowerCase()`, since the `int` type doesn't support those. At the same time, if you have a variable `y` of type `String`, you can't assign it to a value of type `int`, since the `String` type does not allow the assignment operation to an `int`. I hope it makes sense.

Now you may wonder, "Well then, Dart must have a tool analyzing whether the developer is writing type-safe code or not, right?" And indeed it has. Dart uses a combination of static type checking at compile time held by the Dart static analyzer, and also runtime checks in order to determine if the code is type-safe or not. It's really important to understand these two types of checks, since we'll use this terminology a lot in the following minutes. These type checks will make sure that if there's an error somewhere in the code, either compilation fails or a runtime exception is thrown. This is sometimes referred to as a sound type system. In short, Dart won't allow the code to run into undefined states.

But why exactly is it called sound? Well, I'd like to imagine that whenever you type code on your keyboard, you're making noise, right? Imagine that for every key you press, the sound print is being sent to the Dart static analyzer. He checks everything and makes sure that the code you wrote is type-safe. When he detects that something isn't right, it will display an error and won't let you run the program at all until the issue is solved. So a static type check is more like a local check, preventing the developer from writing wrong types. A runtime check is more like a double-check—a further check over the static type check that occurs when the program runs.

There are specific moments when you'd want the Dart analyzer to stop listening to the code you're writing. We'll talk more in depth about these moments in future tutorials, but the thing is that Dart allows you as a developer to tell the analyzer, "Well mate, I really know what I'm doing here; you don't have to track me for each type I write." To do this, you'll need to use the `dynamic` type. Whenever you use the `dynamic` type, the static analyzer won't care about that data anymore. You can name a variable `b` of type `dynamic`, assign it to something, call perhaps a completely random method on it, and the analyzer won't say a single word.

However, after all, if there is no static check available, somebody still has to do the checkups, and the checkups still need to be 100% legit, right? Indeed, these fire checkups are done at runtime, and if something goes wrong at runtime, Dart will throw an exception. And if you ain't checking for exceptions in your code, then the program will crash. So you see, the `dynamic` type can become kind of dangerous. But as I said, there are moments where you really need this functionality, and we'll talk about them later in this course.

Also, if you notice from the exception, Dart automatically knew the type you assigned a variable to, even though we initially assign it to `dynamic`. How is it possible? We'll find out by studying the next topic called **type inference**.

So right until now, we established that types are absolutely mandatory inside Dart, being a type-safe language. But even though types are always mandatory, you don't have to specifically annotate them each and every time. That's because Dart can also infer types. You can let Dart statically infer the type of fields, methods, local variables, and more generic type arguments by using the `var` keyword. The moment you assign something to it, the Dart analyzer automatically converts it to the type of the value it was assigned to, and for the rest of its life, it can only be of that specific type. From this, we can deduce that by using the `var` keyword, this conversion is happening using the static Dart analyzer and not at runtime.

However, as we said, there are some cases in which you would want the check to be done at runtime rather than statically at compile time. If you don't want the static Dart analyzer to be in your way, you can mark the variable as being of a `dynamic` type. You can let Dart dynamically infer the type of fields, methods, local variables, and more generic type arguments by using the `dynamic` keyword. As we said before, in this case, Dart checks types at runtime, so only at runtime it will decide what the real type of the data is.

As an example, assigning a type of `dynamic` to `x` won't let Dart right away know that the type is `double`, even though you know for sure that it is indeed a `double`. Dart will only find that at runtime when you'll run the program. That means this `x` variable can be set to multiple types of data inside the code, since at runtime Dart will automatically convert it to the right type every time it's needed.

For beginners, `dynamic` and `var` may create some confusion. Therefore, to better see the difference between them, take a look at these two programs. First and foremost, you need to understand an important aspect: `var` isn't a type; it's just a keyword for telling the static Dart analyzer, "Hey, I want you to statically design the type for this specific data." `dynamic`, on the other hand, is a standalone type on its own.

In the first case, you'll see that there are no analyzer errors. That is because for the variable named `a`, the static analyzer is completely deactivated by annotating its type to `dynamic`. The checkup and type inference is done at runtime. As you can see during the runtime workflow, it is completely normal for the variable `a` to have multiple types—one time it's an `int`, then it's a `double`, then it's a `String`. This is what `dynamic` means in the end: having the ability of some data to have multiple types, but only at runtime.

In comparison, taking a look at the second program, using the `var` keyword forces the Dart static analyzer to set the type of variable `b` to `int`. From that moment during its lifetime, the `b` variable can only be of type `int`. As you can see, it can't be set to other types of data; the analyzer won't allow that and will throw an error.

But now you may wonder, what happens when you write this line of code? What happens when the Dart analyzer is forced to set a type to a variable and doesn't have enough information about the type it should set? Well, the analyzer will play it safe and set it to `dynamic`, therefore passing the job to the runtime checker. And if the runtime checker still doesn't know what type it should have, it will set it to `null` by default.

However, setting a variable to `null` is not a good practice, and Dart recently introduced the most expected feature of all time: **sound null safety**. Null safety means that values can't be `null` unless you say they can be. Sound null safety means Dart can do these checks through its static code analysis via the trusty analyzer, while also combining it, as we said before, with the runtime checks. That means during its life cycle inside Dart, data can either be nullable or non-nullable, but never both. Unlike many other null-safe languages, when data determines that a variable is non-nullable, that variable will always be non-nullable, and that means the non-nullability is retained at runtime. Null safety is a really, really important topic, and I'll make a separate tutorial for it later in this course.

Now that we understand in big words how Dart uses these static and runtime checks, it's time to move on to how Dart turns your code into working programs. So let's say you wrote a Dart program. How does Dart transform this code into a functional program onto all of its supported platforms? This is a really important question, so make sure you pay as much attention as possible.

As any other language, Dart uses a compiler, which is a tool that converts the source code you wrote in the Dart language into other intermediate languages or machine code that can run on a specific platform in a Dart virtual machine. However, Dart uses different compilers for different specific jobs. For example, on the CPU architecture listed on the screen right now, usually found on desktops and phones, Dart uses a Just-In-Time (JIT) compiler and an Ahead-Of-Time (AOT) compiler. Whereas on the web, obviously it should use a JavaScript compiler, since it needs to translate the code into JavaScript language.

In order to understand what all these different types of compilers are designed for, you need to understand that when you're writing code, there might be two or more stages during your development process, but always at least two: one should be the development phase, and the other one should be the production phase. As developers, during the development phase, we want our code to be flexible, easy to test, and debug. Therefore, during this phase, the running application should benefit from multiple features like rich debugging support, live metrics collections, and perhaps fast coding cycles to iterate faster between code changes.

Now imagine that you need a specialized compiler that lets you have all these features. In the case of Dart, in order to run an application in the development phase, the recommended way of doing it is by having the source code compiled with JIT, which stands for Just-In-Time compiler. The Just-In-Time compiler, as its name implies, compiles just the amount of code it needs just when it needs it. So let's say if your code has 10,000 lines of code, JIT would only compile the amount of lines it needs for the moment and not the entire code. This also means that whenever you run the app again, it will use the already existing code compilation if nothing changes with that code. JIT also comes with incremental recompilation so that it will only recompile the modified part when needed. The JIT compiler is the main star that enables hot reload in Dart during development. Perhaps you heard about this amazing feature in the Flutter framework when you can modify a widget property when the app is running, and it will automatically hot reload the changes into the app itself.

However, you may see that the JIT compiler may come with a lot of features during the development stage, but you might imagine that it's not the best nor the fastest and most optimal way to expose a program into the production phase. First of all, the JIT compiler doesn't transform source code written in Dart into specific machine code language, but rather into an intermediary language that can be run by the Dart Virtual Machine. This ensures that changes in development happen at a faster rate and without sacrificing a lot of type—i.e., you won't have to recompile the entire code every time you modify an integer value, for example.

Secondly, I guess you can understand by yourself that while into production, an app doesn't need to have nor the hot reload, live metrics, or rich debugging support. The only thing that matters for the ordinary user is for the program or app to run with really fast startup times and to behave fast overall with no lag or whatsoever. The only way an app or program can run really fast is by compiling its source code into native machine code on their specific platforms. Therefore, Dart should also benefit from a compiler that aids towards this, and indeed it does. It's called the AOT compiler, where AOT stands for Ahead-Of-Time.

Compared to the Just-In-Time compiler, the Ahead-Of-Time compiler compiles the entire source code into the machine code supported natively by the platform. It does this ahead of time before the platform runs the program. That means when you decided to promote your code from the development state to the production state, you need to use this compiler to do its specialized job and to benefit from the best and most optimized version of your code. This has a drawback though: of compiling the same code from scratch over and over again, and thus it's not the best solution for testing or developing an app into the development stage.

In terms of web apps, Dart also has its own development and production compilers. This time though, they'll convert the Dart code into JavaScript code to be able to run it on the web. Again, we'll talk about all these compile methods more in depth in future tutorials so that you'll have a more practical approach to them.

Anyways, this was a tutorial for today. I hope you really have a brief idea on what the Dart language is, what are its most important particularities, and how it can run code on multiple platforms. In the next video, we'll take an in-depth look at how to install the Dart SDK on Windows, macOS, and Linux, and we'll also take a brief look over the Dart command-line interface.

If you like this tutorial, don't forget to hit the like button, subscribe to my channel, and share the video with all your colleagues and friends in search of top-tier development. Until next time, take care. Wicked is out. Bye bye.

---

## Installing the Dart SDK

Hey, what is going on everyone? I'm Wicked, and welcome back to my Dart from Novice to Expert complete course. Today I will show you how to get and install the Dart SDK on your personal computer, whether it's a Windows, Linux, or macOS machine. I'll get you covered in this complete video. So without further ado, let's get right into it.

First of all, let's talk a little bit about the Dart SDK. What exactly is the Dart SDK, and more precisely, what is an SDK? Well, SDK stands for Software Development Kit, and as you may observe from its name, it is mainly a collection of software development tools—tools that facilitate the creation of different applications. Some of the tools include compilers, debuggers, libraries, and perhaps the software framework aiding towards the development process of creating an app.

Therefore, in the case of Dart, the Dart SDK comes packed with the Dart analyzer and the compilers we discussed in the previous video, and perhaps many other tools that we'll cover in future videos, like libraries and debuggers. However, before we get into the installation part, you need to know a couple of important things.

First of all, installing the Dart SDK will only allow you to develop Dart command-line, server, and non-Flutter web apps. That means you can't build Flutter apps with only the Dart SDK installed on your machine. In order to do that, you'll also need the Flutter SDK. Second of all, since Flutter became such a popular framework, as of Flutter version 1.21, the Flutter SDK includes the full Dart SDK. So if you have Flutter greater than 1.21 installed on your PC, chances are that the Dart SDK is already installed on your machine.

However, since this course is 100% related to Dart and not Flutter, and based on the fact that a priority to learning Flutter is you should definitely learn Dart, I'll assume that most of my viewers watching these tutorials don't have either the Flutter SDK nor the Dart SDK installed on their personal computers.

Another thing you should take into consideration is that you don't need the Dart SDK in order to go throughout this tutorial. You can simply use the DartPad web editor by accessing [dartpad.dev](https://dartpad.dev). Here you can type and run your Dart code without any problem. However, I don't recommend this approach at all. I only use DartPad to test some short containers of code and check if it works as I think it should—that's all. For example, here I wanted to check if the `clamp` method gives me the output I was expecting.

What you need to realize is that getting to know and understand the Dart SDK is a critical step in understanding Dart, and DartPad doesn't really offer that in-depth experience. Therefore, I'll continue by showing you how to install the Dart SDK standalone on your machine.

So by the time I'm making this tutorial, the Dart SDK is supported on Windows, Linux, and macOS. Regarding the Windows platform, only Windows 10 is supported, both Intel 32 and 64-bit architectures. Regarding the Linux platform, every recent Linux version should be supported on either of these four architectures. And regarding the macOS platform, the latest three major versions are supported. As for this date, macOS Big Sur, Catalina, and Mojave are all supported on their 64-bit architecture. The support for the new amazing Apple M1 silicon chip built on ARM64 architecture is currently in progress; it is expected to be supported in the June beta release of the SDK.

And since we got the beta version of the SDK into discussion, you need to know that the Dart SDK has three release channels: the **stable channel**, the **beta channel**, and the **dev channel**.

The stable channel contains stable releases of the Dart SDK suitable for production use, and it is updated roughly every 3 months. The stable channel releases have `x.y.z` version strings, where `x` is the major version, `y` is the minor version, and `z` is the patch version.

The beta channel contains preview releases of the Dart SDK. That means what is usually introduced in beta will eventually get introduced into the stable channel later on, of course if the new features run stable enough. The beta channel is recommended only to preview new Dart features or to test compatibility of your already existing apps with future releases, and it is usually updated every month.

The dev channel contains pre-releases that may be broken, unsupported, and may contain unwanted breaking changes. They also contain the most recent code changes introduced in Dart and are usually updated twice a week.

The beta and dev channel releases have `x.y.z-a.b` and the `-beta` or `-dev` version strings. For the `x.y.z`, it follows the stable version scheme, and the `a` and `b` after the hyphen are the pre-release and pre-release patch versions, while the keyword `beta` or `dev`, as you may think, stands for the channel they were released into.

Okay, so since we want our workflow to be steady and stable, we'll go on and install the latest stable release of the Dart SDK, which at this time and date is version 2.12.4. Now there are different methods on how you can install the Dart SDK on Windows, Linux, and macOS. However, we'll go with the fastest and most scalable method over time, and that is by installing it with a package manager. Choosing this path allows us to have a more organized structure of every package we'll install in the future, while also being able to simply update them fast from the command line.

### Windows Installation

I'm going to start by installing the Dart SDK on the Windows platform, and in order to do that, we'll use the Chocolatey package manager. If you have already installed Chocolatey, feel free to skip to the Dart SDK installation part.

So in order to install Chocolatey, you need to browse to [chocolatey.org/install](https://chocolatey.org/install). Then you'll have to open a Windows PowerShell as Administrator. You'll need to follow these instructions in order to ensure that the `Get-ExecutionPolicy` is not restricted on your machine. Then all you have to do is to copy and paste this line of code into your PowerShell and hit Enter. Chocolatey will be installed in a few moments.

If you close and reopen the PowerShell as Admin again, you should be able to see the Chocolatey version when you type the `choco` command. And as you can see, it worked perfectly for me.

Now we're done with installing the package manager. Now it's time for us to search for the Dart SDK Chocolatey package. In order to do that, we'll browse the Chocolatey Community and search for "dart sdk". As you can see, we can also filter the results by stable and pre-release versions. In our case, we'll stick to the latest stable version of Dart as we said before.

All we need to do now is to copy this line, paste it in the PowerShell, and hit Enter. The installation should take about one or two minutes. As you can see, the terminal prompted us with the location where it installed the Dart SDK. What's also great about Chocolatey is that it will automatically add the Dart SDK to the environment path variables inside Windows, so that you won't need to do that manually.

Having that said, we can restart the PowerShell one more time and type in the `dart` command. We'll be greeted with the amazing Dart command-line interface, meaning that the Dart SDK has been successfully installed on our Windows machine.

### Linux Installation

On Linux, installing the Dart SDK is perhaps the easiest out of all three platforms because of the fact that it comes by default pre-installed with the Advanced Package Tool (APT). I'm using Pop!_OS as it is my favorite Linux distribution, but you can use whatever distro you may like the most. So all you have to do now is to browse to [dart.dev/get-dart](https://dart.dev/get-dart), copy these lines of code one by one in the terminal in order to configure the download files, and then copy, paste, and run these two last commands that will install the Dart SDK.

It is also really convenient that the environment path variables are again automatically configured with the path to the Dart SDK folder. As you can see, the installer finished, and if we type and run the `dart` command, we'll also be greeted by the Dart command-line interface, meaning that the Dart SDK has been successfully installed on our Linux machine. Hooray!

### macOS Installation

On macOS, installing the Dart SDK is again done by a really popular package manager: Homebrew. If you have already installed Homebrew, feel free to skip to the Dart SDK installation part.

So in order to install the Homebrew package manager, all you need to do is to go to [brew.sh](https://brew.sh), copy this entire line of code, open a terminal, paste it, and run it. The installation of Homebrew will take a while, so be patient. After the installation is finished, you can tap and run the `brew version` command to see if it was successfully installed on your Mac.

Now in order to install the Dart SDK, we'll again need to go to [dart.dev/get-dart](https://dart.dev/get-dart), copy these two lines of code, and run them one by one. After the installation finished, you should be able to type the `dart` command into the terminal and be greeted by the Dart command-line interface, a sign that the Dart SDK has been successfully installed on your macOS. And voila!

### The Dart Command-Line Interface

We have already seen the Dart command-line interface on all three platforms we installed Dart on, but what exactly is it and how can we use it to our benefit? Running the `dart` command from the terminal means that the path to our Dart SDK—which is just a folder on our PC containing all the goodies from inside Dart—is set as an environment variable. This environment variable is accessible from the terminal no matter what path it's open inside it. Notice that if I change the path to a different one, the `dart` command will still work.

What actually happens when you run this command is simply the terminal calling the `dart` executable from inside that SDK folder, as the path to this file is exposed globally by the environment variable. That's all the magic it does. Therefore, the Dart CLI incorporates all the commands that the Dart SDK offers in order to facilitate the coding process for every developer.

Take a moment and analyze every line displayed by the CLI in order to briefly understand it. This is an important step in learning anything: step back from the keyboard and glass over the subject you're interested in. Now, as you may think, some of the commands here look really familiar to those we discussed in the previous video. The `analyze` command, for example, will put a static analyzer to the test in the current folder in order to scan for compile-time errors. Inside the `compile` commands, there are different types of compilers like JIT and AOT you can compile your Dart files with—we discussed them in a previous video.

What I can tell you is that we'll explore every command and feature of the Dart CLI more in depth in the next video when we'll finally create our first Dart project. Until then, I advise you to take a look at every command by adding the `--help` suffix and make an idea about what they're all about.

That was it for today. If you like this tutorial, don't forget to hit the like button, subscribe to my channel, and share the video with your colleagues and friends in pursuit of top-tier development. Until next time, take care. Wicked is out. Bye bye.

---

## Creating, Running, and Debugging Your First Dart Project

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In the previous video, we successfully managed to install the Dart SDK on our personal computer. Today, the time has come to put the SDK to practice by creating, running, and debugging our first Dart project. I also made sure to include a flowchart containing the topics we'll cover up in this video, as well as how nicely they will integrate with the ones I'll cover up in the next tutorial. So without further ado, let's get right into it.

As an introduction, I would like to tell you that my favorite editor for developing Dart programs is Visual Studio Code. During this entire course, personally I'll be using VS Code mostly because it's really popular, lightweight, and because it comes packed with a list of really useful plugins and extensions for developing Dart programs.

Here's a list I would like you to definitely take a look at before we dive straight into creating our first Dart project:

- **Dart Code extension** – One of the most important extensions you have to install is the Dart Code extension, because it will integrate the entire Dart SDK into VS Code.
- **Rest of them** – The rest of them will mostly help you code faster and also bring more functionality to Dart and, why not, to the VS Code editor itself.

I have summarized them bit by bit, but nevertheless, I invite you to take a glance over them. And obviously, if you have other extensions that you find really useful in this context, I suggest you write them down in the comment section.

Now let's fire up a Windows terminal in which we'll access the Dart CLI by typing `dart`. If you remember, this is where we left in the previous tutorial, inside of which we learned that the tools of the Dart SDK are listed as commands inside the Dart command-line interface. Since we're interested in creating a new Dart project, the command we should look into is the `create` command.

If we type in `dart create -h`, the Dart CLI will display us further information related to the `create` command. We can observe that the only way to create a new Dart project is by picking one of these templates. The template from which we can learn the most and that we can also use as a follow-up in the next tutorial is the `console-full` template. Therefore, we'll type `dart create -t console-full` plus the name of the project.

After the project was successfully created, we can change our path to the project folder and open it up inside VS Code.

Now what you need to know is that if you don't like working with the CLI, you have an alternative. By installing the Dart Code extension, you can create a new Dart project directly from inside VS Code. If you hold `Ctrl+Shift+P` and type in "Dart," you can see that there is a "New Project" option available right there. Picking it up will make VS Code ask us to choose one of the four templates we previously saw inside the Dart CLI.

What we can deduce from this is that some of the commands from the Dart CLI have been translated into VS Code as a user-friendly alternative. In reality, what happens with this approach is that VS Code runs the same `dart create` command we previously ran, this time inside its own hidden terminal. So as I said, some of these commands are mainly a wrapper over the original commands found inside the CLI.

Some developers might argue that the terminal is the holy bible of programming and that all commands should be executed inside of it. My personal opinion on this subject is that you should get to know all available options. Knowing only one side of the story won't make you an expert in Dart, and since this course is named on purpose "Dart from Novice to Expert," it is mandatory to understand, practice, and use the most appropriate tool for your specific scenario.

Now that we sorted this out, I'd like to welcome you to the most common structure of a Dart project. Don't worry, we'll cover up each and every component, folder, and file of the structure in the next tutorial. Currently, we're only interested in how to create, run, and debug our first Dart project. We tackled up how to create it; now it's time to focus on how to run it.

As with many other programming languages, Dart needs a `main` function in order to know where to start the execution of your code. As you can see, our `main` function is located inside the `bin` folder in a Dart file which is identically named to our project. As expected, our project will print out the most popular phrase among programmers: "Hello world". Dart devs were kind enough to go even further, appending the answer to life, the universe, and everything to the string.

What we can also observe is that we can pass a list of `String` arguments to the `main` function. Let's actually make use of that. We'll get a glimpse of how amazing the Dart language is by calling the `fold` method on the arguments list so that we can directly append the sum of the elements to the existing "Hello world 42" string.

Now that we coded the output of our program, the big question is: how do we run it? Well, there are two main ways you can do it: from inside the editor or from inside the CLI.

### Running from the CLI

Before we dive into how we can run the project though, it's really important that you know how Dart picks the right file to run out of the entire project. It's actually not that complicated. By default, Dart is assigned to run the Dart file located inside the `bin` folder—a file that has the same exact name as the project name.

If we switch back to our terminal, you can notice there is a `run` command inside the CLI. If we type it, notice we didn't mention any file to run, but it would still print the right thing. Dart automatically knew how to retrieve that specific file and run it.

We can also type in `dart run` plus the name of the project, which will do the same exact thing. The only difference is that this time you're able to also append a list of arguments at the end. Notice that right now it prints the right sum, but the real question now is: what if we move this file to another location, or perhaps what if we rename it to a different name? Well, in this case, you'll notice that you won't be able to run the project by typing in just the `dart run` command alone. Dart is set to retrieve that specific file, and since there's no such file at the predefined location, it won't be able to run anything.

However, we can still run the file from the CLI by typing `dart run` and the path of the file. You just need to help Dart with a hand in order to run the project. A big plus of running the project from the terminal is that you can easily mention the list of arguments again. If we set it to be `1 2 3 4`, we'll retrieve the output of 10, which is the sum of all elements.

As you saw, I also wrapped the code into a `try-catch` block so that if the user provides something different than an integer, the program will warn us. What I can recommend you is however to leave the Dart file where it was originally placed, right inside the `bin` folder. This way we're maintaining the standardized structure of a Dart command-line application.

### Running from VS Code

So we saw the methods on how we can run our app from the terminal, but how can we run it inside VS Code? Well, inside VS Code I'm all about convenience, so I usually run the project via quick keyboard shortcuts. If we go right up here to the "Run" tab, we can see that you can run your code without debugging by pressing `Ctrl+F5`. Therefore, if we switch our view to our Dart file containing the `main` function and click `Ctrl+F5`, you will see that the code runs perfectly inside the debug console.

However, this is only because VS Code knows what file to run. If we switch to another file, however, you can see that the command won't work anymore, and that VS Code automatically created a configuration file for us. This configuration file is a way we can tell VS Code what are the run parameters it should take into consideration when we press `F5` or `Ctrl+F5`.

We're interested in two parameters right now:

- The `program` parameter: we should point out to the path of the file we want to run.
- The `args` parameter: containing the list we want to pass to the `main` function.

If we save and run the project again, no matter what file you have open in your editor, VS Code will know where to find the specific file to run, and indeed it outputs what it should.

So there you go—this is how you can run your Dart project. As you saw, there are multiple options to choose from, but it's better to know all of them so that you'll pick one that fits you and your scenario the best.

### Debugging

Moving on, we have only one topic to cover before we can wrap up this tutorial. Along with running our project, debugging it is definitely another crucial step if something doesn't work as expected. From my experience, the easiest and most familiar way to do it is inside the editor because you have faster control over your breakpoints, steps, live updating variables, expressions, and so on and so forth. It's just a more pleasant experience overall.

However, if you want to get your hands dirty, you can also debug your app in a more advanced environment by using the Dart DevTools. To do so, first and foremost we need to make sure we have installed the DevTools package onto our machine. So we'll open up a terminal and type in:

```dart
dart pub global activate devtools
```

Take in mind that your terminal might say that the location to where `pub` installs executables isn't listed on your environment path. In that case, we'll need to add it manually by browsing into the environment variables and pasting its path right there in Windows. After we've done that, we'll also need to restart all terminals, including the VS Code editor, for the changes to take effect.

Having this said, power up two terminals inside our project. In the first one, we'll simply type the `devtools` command and hit Enter. A browser tab with the DevTools web service will open. In the second terminal, you can start typing:

```dart
dart run --observe --pause-isolates-on-start
```

to run the app both in debug mode and pause it right on start. As you can notice from the terminal, Dart provides us with a link we'll have to copy and paste right into the DevTools service, and we're finally inside the advanced DevTools service page. Right from the start, I hope you can already notice how advanced it is. We have multiple tabs like Performance, Memory, Network, Logging, and we can also debug our program line by line, breakpoint my breakpoint, just like we're used to inside VS Code.

As I said, this is really an approach for advanced debugging purposes because it offers a lot of important performance metrics. I will definitely have a separate lecture on Dart performance later on this course, but I hope you understood the basics on how you can debug a Dart app.

Finally, it's time to wrap up this tutorial. I really hope you understood how to create, run, and debug your first Dart project. However, there's a ton of more information to cover on the structure and components of a Dart project. In the next tutorial, we'll do just that.

If you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Components of a Dart Project

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In the previous video, we successfully managed to create, run, and debug our first Dart project. In this tutorial, we're going to take a brief look into the components of a Dart project so that after you finish this video, you'll understand a lot more about packages, libraries, lint rules, and tests. So without further ado, let's get right into it.

OK, so this is where we previously left in the last tutorial. We managed to create this Dart project based on a `console-full` template. Right now, all I need to do is to completely focus on the project structure. I'll be extracting the components because I know that will help you greatly understand their purpose and what goes where inside the project.

Even better:

- The `.dart_tool` folder, `.packages`, `pubspec.yaml`, and `pubspec.lock` files are associated with Dart packages.
- On the other hand, the `lib` folder is related to libraries.
- The `analysis_options.yaml` file is related to how the static Dart analyzer scans the code by following a set of rules—a process called linting.
- The `test` folder is obviously linked to Dart testing.
- The `bin` folder is reserved for command-line apps just like ours, and Dart uses them to directly run the project—you already know this from my previous video.
- We also encounter the `.vscode` folder, and you know that it is associated with VS Code run configurations.
- The `.gitignore`, `CHANGELOG.md`, and `README.md` are Git source control-related files, and you probably already know them if you worked with Git before.

### Dart Packages

Now as you can probably tell, the first component we're going to discuss today is Dart packages. Pay as much attention as possible because what I'm going to tell you right now will probably blow up your mind. What if I tell you that the concept of a Dart project doesn't really exist? There is no such thing as a Dart project. The terminology you should use instead is **Dart package**. Therefore, what we have here is not a Dart project, but rather a Dart package. I invite you to delete the `project` keyword from your mind because from now on, we'll refer to our project as being a package.

But what exactly is a Dart package? In big words, a Dart package is the main component of the Dart ecosystem. Everything inside the ecosystem spins around Dart packages. There is actually a place where Dart developers from the entire world gather and upload their Dart packages to. You might have heard about it—it's called the [pub.dev](https://pub.dev) platform. Pub.dev has an immense upgrading collection of published Dart packages.

But why exactly does this pool of packages exist in the first place, and what is its purpose? Well, the main idea when having all these packages is that we as developers can help each other out. What do I mean by that? Well, let's say that inside our current package, we'd want to retrieve some data from an API, parse the JSON to a local instance of a specific class, and then store the content into a local and fast database. I'm completely sure that if you'd have to implement all of these features from scratch, you'd probably lose your mind—or if you wouldn't, it will probably take you a really long period of time.

So here comes the power of Dart packages. What's really amazing is that there is an already existing Dart package for every feature I've previously mentioned:

- You can retrieve data from an API by using the `http` package.
- Parse the JSON to a specific class by using the `json_serializable` package.
- Store the content into a local and fast database by using the `hive` package.

Therefore, the main characteristic of a Dart package named `A`, for example, is that it can depend on other Dart packages named `B`, `C`, or `D`. But the others can also depend on package `A`, of course. The latter is only available when the package `A` is uploaded to Pub.dev. Ours obviously isn't, and it won't be since it doesn't bring any good value to the ecosystem. Therefore, we can only depend on other packages. A package that is not going to be publicly posted on Pub.dev is called an **application package**, while a package that will be indeed posted is called a **library package**.

So we understood that our project is actually a package and that we can depend on other packages inside of it. Then you might say, "There must be a package manager that has the job of controlling everything related to our package and to the packages it depends on, right?" And indeed there is. The Dart package manager is called `pub`, just like the website containing all packages.

If we open up the Dart CLI, you'll see that there is a separate command named `pub` containing a bunch of other sub-commands related to package handling. We'll talk about these more in depth inside the full tutorial on Dart packages. However, you might notice that inside each package, there must be a file organizing the properties of that package, and that is including its dependencies on other packages. Indeed, its name is `pubspec.yaml`.

Inside of this file, it is mandatory to specify the `name` of your package and the `sdk` constraints that denote on which Dart version your package actually works on. As I mentioned before, the `dependencies` you see here represent a list of external packages your package will depend on. Currently, our package depends on two external packages called `pedantic` and `test`. That means we can find them on Pub.dev and see what they're all about. It's really convenient that the `pedantic` package is related to the linting topic, while the `test` package is related to the testing topic—topics we'll cover up later in this tutorial.

But before that, let's talk a little bit about these files. What I can tell you about them is that they have been automatically generated by `pub` when we ran `dart pub get`. But did we run that command? Well, we didn't manually run it, but whenever Dart creates a new package or whenever we save the `pubspec.yaml` file, it will get called automatically. Notice from the CLI that this exact command is responsible for retrieving the current package's dependencies. So what it actually did is went and downloaded the `pedantic` and `test` packages from Pub.dev—and not only that, but obviously also all the packages they depend on.

We can actually notice all the imported packages by going into the `package_config.json` file and man on hand. As you can see, there are lots of them. The `.packages` file is just a deprecated version of the `package_config.json` file, and the `pubspec.lock` mainly links our package to the exact same versions of the packages we depend on. All and on, they mostly contain the same kind of information associated with packages.

But one keynote I want you to observe before we wrap up this topic is that at the end of the `package_config.json` file, you can notice one interesting fact: the name of our package is also listed up there, proving what I have previously said—that our Dart project is actually a standalone Dart package.

### Libraries

Moving on, we learned that developers incorporate inside packages different implementations and algorithms associated with oftenly requested features. Huge and mad respect for them. But how do they expose their work from inside their own package, you might ask? The answer to that question is through **libraries**.

The relationship between a package and a library is that a package can contain one or multiple libraries. Please pay attention to what I'm telling you right now because it's really important: libraries are the only part of the package that is publicly accessible to everyone. So whenever you're importing a specific package, you only have access to the libraries written inside the `lib` folder and nothing else. If a package like ours contains a `bin` folder and is uploaded to Pub.dev, others won't be able to import it since all they can access is the `lib` folder containing our implementations.

These rules mostly apply to library packages—packages that will be on Pub.dev and that can be dependent on. However, this doesn't mean that in an application package like ours, which won't be posted online, we're free to place every file everywhere in a haywire manner. It's still a great idea to stick to these existing implementation rules from inside the Dart ecosystem. This way, not only we'll learn more about it, but will also be more organized and structured.

Unfortunately, in our own package, the `lib` folder isn't properly structured since this implementation should have been posted in a `src` subfolder within a file that should be publicly exported as a component of our library. I'll make a separate tutorial in which I'll talk more in depth about libraries and these rules, but the key fact to be understood is that we let packages communicate between one another via the implementations we write inside the `lib` folder.

### Dart Linting

It is time to move on to the next component we'll cover up today: Dart linting. You might remember a while ago in my first tutorial of this series when I introduced you to the static analyzer. His job was to take a look over the code and signal any potential warning or error in real time. Now you might wonder: how is the static analyzer programmed to check for this kind of warnings and errors? The answer is by reacting on a predefined set of rules called **lint rules**. This process is actually called **linting**.

We saw that by default, the `pedantic` package was included as a dependency. This package contains the lint rules used internally at Google when developing apps. But how is this `pedantic` package set as a default analysis option, and how can we see the lint rules it incorporates? To answer both of these questions, we'll head over to the file that is responsible for the job: the `analysis_options.yaml` file. This is the file the static analyzer communicates with to retrieve all its rules.

You can see at the top that there's a line of code including the specific `analysis_options` library file from inside the `pedantic` package. How can we see that file though? The easiest way to browse for a specific dependency package folder is to go right down here into the VS Code explorer, click on the "Dependencies" tab, and search for your desired one. After we find the package and follow the imports path to the actual file, we can finally see the entire set of lint rules from inside the `pedantic` package. Most of them are self-explanatory—take `avoid_init_to_null`, for example.

If we go back into one of our Dart files, you'll see that the static analyzer won't allow us to initialize a variable to `null`, and if we hover over the warning, you can observe that it is actually the same exact lint rule we previously saw.

The `pedantic` package is not the only package specialized into providing a set of lint rules for our analyzer. There are a bunch of other ones available on Pub.dev; some of them stricter than others. One I can recommend you check out is the `very_good_analysis` package, which is actually used internally at Very Good Ventures.

Again, in the future, I will make a separate tutorial on Effective Dart and lint rules, in which I'll explain best practices that will help you have a consistent, robust, and maintainable code workflow. For now, I hope you understood how the static Dart analyzer scans the code you type.

### Tests

It is now time to move on to the last components of today's video. It is probably the most omitted yet really, really important component of any Dart package. I'm obviously talking about **tests**. Tests represent one of the pillars that add a lot of value onto the development and maintenance aspects of a project. They are the pieces of code that we write in order to make sure the features and implementations we coded behave and output things as expected. Ideally, for every feature or added functionality, we should have a test checking if it is working good or not.

In Dart, tests are written inside the `test` folder in files appending `_test.dart` at the end. In our case, we have a test verifying if the output of the `calculate` function is really the expected number of 42. This is called a **unit test** and is the simplest test we can write.

But how do we run it? As you have probably guessed by now, you can do it from inside the editor or from inside the Dart CLI.

- **Inside the editor**: we actually have a dedicated panel we can go to called "Testing". At the top, we have multiple buttons to run the tests. We're interested in running them all, so we'll click the play button and wait. Our test obviously passes.
- **Inside the CLI**: you can also observe there is a `test` command we can run that will automatically run all tests. And again, our only test passes with 100% success rate.

There are so many aspects of writing Dart unit tests, and obviously I can't cover them right now since that's not really the purpose of this video. As I've previously mentioned, many of these components I'm covering up today will have their own separate tutorials, and tests make absolutely no exception.

It is finally time to wrap up this tutorial. I really hope you understood the components we discussed today. There is one more important subject we need to tackle on, and that is what happens behind the scenes when we run a Dart program and what's the difference between all the available compile methods. In the next tutorial, we'll do just that.

If you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Behind the Scenes: Running Dart Programs

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In the previous video, we learned that Dart projects are actually Dart packages. Alongside, I introduced you to the most common structure of a Dart package and we briefly discussed all of its components like packages, libraries, lint rules, and testing. Today I want to tackle a more advanced topic, and that is what actually happens behind the scenes when we run a Dart program. Without further ado, let's get right into it.

So before we dive into the running workflow of Dart, we should first and foremost focus on what are the main phases a package goes through during its lifetime. From my experience, there are two main phases: the **development phase** and the **production phase**.

### Development Phase

In order to thoroughly understand how Dart was designed to run a project, we should first take a look at what are the particularities and what developers and users actually expect Dart to behave like during these two main phases. We'll go on and start with the development phase, as it is the first phase developers encounter when starting a new package.

During this phase, we as developers have high expectations from Dart to deliver a fast and stable development workflow—that is, to benefit from:

- A quick analyzer
- Reformatting tools
- Fast compilation and, most importantly, recompilation times
- Code flow optimization techniques
- Last but not least, intuitive debugging tools and workflows

As you can observe, this phase is primarily focused on the development and also the developer experience of writing, running, and debugging Dart code. I hope you can also realize that future users of the application won't have any input inside this phase. They don't really care about how the app was developed, in which way it was compiled, how many changes have been done, and so on and so forth.

### Production Phase

On the other hand, what they really focus on is when the app switches from the development process right into the production phase. As opposed to the development phase, the production phase—oftenly referred to as deployment—is primarily focused on the user experience of using and interacting with the app. What users actually want from an application is for it to have:

- A fast startup time
- To be useful, reliable, stable, good-looking, and amazingly interactive

However, the job of developers isn't over yet. Primarily, before releasing the project into the production phase, developers have only one intermediary but really important job to do, and that is to test the performance and stability of the app in a real-world scenario and not in development mode.

In comparison to the development phase, you can realize that in the production phase, nobody cares about the analyzers, the debugging tools, the compilation and recompilation times. Both users and developers only care that the final product has a fast startup time and is pretty much as optimized as it can get.

### JIT vs AOT

If we zoom out and compare both phases, you will see that both of them have absolutely different perspectives and targets. Therefore, Dart has to have different approaches for both phases, aiding the developers towards the development workflow and also providing enough optimization techniques to extract and eliminate the development tools from an application so that users can enjoy a fast and reliable experience.

As you might remember from my first video when I made a brief introduction into the JIT and AOT compilers, the JIT compiler was mainly designed for the development phase, whereas the AOT compiler was designed for the production phase. Now that we remembered and established all of these, it's time to move over and talk about the running workflow of a Dart app.

So how does Dart run a program? What are the invisible layers our code goes through from the raw state to a running state on a machine?

### The Dart VM

I'm going to start by introducing you to the **Dart VM**, which is a collection of components aiding towards natively executing our Dart code. Some of the notably components include:

- The runtime system
- Development components like debugging and hot reload
- Just-In-Time and Ahead-Of-Time compilation pipelines

One thing to be noted is that you shouldn't think of the Dart VM as perhaps a slow virtual machine running interpreted code. The Dart VM is mainly a virtual machine in a sense that it provides an execution environment for our Dart programming language. This means that even native machine code—which is the code found inside the production phase of an app—is also executed inside a stripped version of a Dart VM without the bells and whistles like debugging support and hot reload normally found inside the usual Dart VM.

### Isolates

So we understood that the Dart apps, programs, and packages run inside the Dart VM. What is actually again worth mentioning is that any code within the VM is running within some **isolate**, which can be described as an isolated Dart universe with its own memory (also known as heap), its own thread of control called the mutator thread, and its own helper threads.

- The **heap** is a garbage-collection managed memory storage for all the objects allocated by the code running in this specific isolate.
- The **garbage collector** attempts to reclaim memory which was allocated by the program but is no longer referenced.
- Each isolate has a single **mutator thread** which executes the Dart code, but benefits from multiple helper threads which handle VM's internal tasks.

But the real important question now is: what is the process in which our source code is subjected to in order to be run by the VM, and what are the underlying components aiding towards this?

The Dart VM can execute Dart code in the following ways:

1. It can execute the code from source by using a JIT or an AOT compiler.
2. It can execute code from different snapshots like AOT and JIT snapshots.

The main difference between these lies in when and how the VM converts Dart source code to executable code. The runtime environment that facilitates the execution remains the same.

In today's video, we'll tackle the first part on executing the code from source by using the JIT and AOT compilers. Following that, in the next tutorial, we'll discuss the snapshot alternative.

### JIT Compilation

Let's go ahead and see what happens when we run the code from source by using the JIT compiler. This is actually related to what happens in detail when we type in the `dart run` command inside the terminal.

We'll start right from the Dart source code containing our `main` function, and let's refactor this `print` statement so that it will only print "Hello world". It's much easier to see it in this way. From here, our code has to be directed to the Dart VM in order to be run. However, the thing is that the Dart VM doesn't have the ability to execute raw Dart code. Instead, it expects some **kernel binaries**, also called **DIL files**, which contain serialized kernel Abstract Syntax Tree (AST). The Dart Kernel is a small, high-level intermediary language derived from Dart. Therefore, the Kernel AST is actually based on this intermediary language. The task of translating Dart source code into Kernel AST is handled by a Dart package called the **Common Frontend (CFE)**.

Now just for you to have an idea on how an Abstract Syntax Tree looks like when translated from a piece of source code, here is the Euclidean algorithm and here is its corresponding Abstract Syntax Tree. You can pause the video and take a more thorough look at it. However, obviously our Kernel AST won't look like this. I mean, we can actually take a peek on how the corresponding file looks like for our package. Open up the Dart CLI, type in the `dart compile kernel` command and the path to the `.dart` file we want to run. Then we can go check out its content in Notepad++ for example. Here's how it looks. So this is the file that's being sent right to the VM.

In the next step, once the kernel binary is loaded into the VM, it is being parsed to create objects representing various program entities like classes and libraries. However, this is done lazily—that means first and foremost it parses basic information about these entities. Each entity keeps a pointer back to the kernel binary so that later on it can be accessed if needed. Hence the name JIT (Just-In-Time), which is similar to "just when it's needed". The information about the classes is fully deserialized only when the runtime needs it. Keep in mind that all those entities lie inside the VM heap, which is the VM's allocated memory.

At this stage, the rest of the entities like fields, functions, and procedures are read from the kernel binary. However, only their signatures are deserialized at this stage. Currently, there's enough information loaded from the kernel binary for the runtime to start invoking methods, for example. This is when the runtime may start to invoke our `main` function.

From this step, the first time our function is compiled, it happens sub-optimally. That means the compiler goes and retrieves the function body from the kernel binary, converts it into an intermediate language, and then later on this intermediate language is lowered directly—without any optimization passes—right into pure machine code. The main goal of this approach is to produce executable code quickly.

However, the next time this function is called, it will use optimized code. That means instead of directly lowering that intermediate language into machine code, the optimized compiler—based on the information gathered from the sub-optimal run—proceeds to translate the unoptimized intermediate language through a sequence of classical Dart-specific optimizations, for example: inlining, range analysis, type propagation, and so on and so forth.

Finally, the optimized intermediate language is again lowered into machine code and run by the VM. And that is it. This is what actually happens when you run your Dart program by typing in the `dart run` command inside the Dart CLI. This JIT approach is used inside the development phase we've previously talked about, since during this phase a fast developer cycle is critical for iteration. Therefore, since the Just-In-Time compiler comes with incremental recompilation enabling hot reload, multiple optimization techniques, and rich debugging support, it's the perfect choice for this job.

### AOT Compilation

Now let's move on to what happens when we run the code from source this time by using the AOT compiler. This is related to what happens when we type in `dart compile exe` in the terminal.

What you need to understand at first is that the AOT compiler was originally introduced for platforms which makes JIT compilation impossible, so it was mainly an alternative to JIT. Therefore, we'll discuss this approach as being kind of a comparison between JIT and AOT.

One advantage that arises from the AOT compilation approach is that it comes with fast startup times and consistent performance, whereas JIT is the king of peak performance, lacking in the startup time area mainly because of its long warm-up steps. What you need to understand overall is that both come with amazing features and both are specialized into specific phases of the development. As I have said, since AOT comes with the best startup time and consistent performance, it's best to be used as a compilation method for the production phase—this is what users actually want. On the other hand, the JIT approach will come in handy for developers thanks to having a peak performance and multiple other optimization techniques built for fast iteration.

You'll be surprised however at how similar the AOT running flow is compared to the JIT. At the same time, there are some subtle key differences worth noting. Compared to the JIT, the AOT compiler must have access to executable code for each and every function that could be invoked during application execution. To satisfy this requirement, the process of AOT compilation does global static analysis—also called **Type Flow Analysis (TFA)**—to determine which parts of the application are reachable from the set of entry points. Based on this analysis, it will remove unreachable methods, dead code, and virtualized method calls. The virtualization is a compiler optimization that replaces indirect or virtual function calls with direct calls. These analyses rely however on the side of how correct and optimized the code was written in the first place, as opposed to the JIT analysis which can rely on the side of performance because it can always optimize, de-optimize, and re-optimize the code to the correct behavior based on previous information.

One thing you might not know is that the AOT compilation toolchain is based on the JIT compiler, so it undergoes the parts of the Kernel library method by method through the same steps as JIT. The only difference is that, as I previously said, there are no speculative optimizations that can be applied in AOT mode.

The standalone architecture-specific executable file that was generated from the AOT compilation can be run directly on your operating system right from the terminal. And here we go—it runs absolutely instantly, as we discussed.

It is finally time to wrap up this tutorial. In the next tutorial, we'll discuss what happens with the second approach of running Dart programs from snapshots.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Snapshots

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In the previous video, we learned the underlying processes of running a Dart program from raw source by using both JIT and AOT compilation methods. We also went into the differences between them and explained why JIT is the default choice for the development phase whereas the AOT is for the production phase. Today I want to discuss the second approach of running a Dart application, and that is by using snapshots. So without further ado, let's get right into it.

Running the code right from a Dart snapshot—pretty interesting topic to be discussed. But first of all, obviously we need to settle down to what exactly is a Dart snapshot. You might remember from the previous tutorial that in the first section of running a Dart code, some entities like classes, libraries, and functions were allocated onto the heap of the Dart VM. I also want you to remember that the main difference between running the code from source and running it from snapshots lies in when and how the VM converts the Dart source code to executable code.

A Dart snapshot contains an efficient representation of all those entities allocated on the Dart VM heap—entities which are needed to start the execution process. This heap is traversed and, just before calling the `main` function, all objects from inside of it are written (or should I probably say serialized) into a simple file called a snapshot. A snapshot is optimized for fast startup times so that instead of parsing the same Dart source all over again while gradually creating the VM data entities, all this specific process is contained into the snapshot file. Therefore, the Dart VM can just immediately run the code by quickly deserializing the snapshot and accessing all the necessary data.

### Types of Snapshots

Currently, there are three snapshot types you can run:

1. **JIT Snapshot**
2. **AOT Snapshot**
3. **Kernel Snapshot**

#### Kernel Snapshots

We have actually seen the kernel snapshots in the previous tutorial. These are the ones containing the binary form of the Kernel Abstract Syntax Tree. You can run the snapshots from the terminal and they will follow the JIT compilation approach we saw in the previous video at their core. The kernel snapshots won't contain anything besides the code that's been parsed into the intermediary format of Kernel language. Therefore, no parsed classes, functions, and no architecture-specific compiled code. This also means a kernel snapshot is portable between all CPU architectures. As a consequence, however, this means the Dart VM must still compile the snapshot with the compile functions that are used on the specific architecture our snapshot will run on.

#### JIT Snapshots

Having this sorted out, it's time to focus on the other two available snapshot types: the JIT snapshot and the AOT snapshot.

A JIT snapshot includes all the parsed classes and compiled code that is generated during a training run of our program. This means that when running an application from a JIT snapshot, the Dart VM doesn't need to parse or compile the classes, functions, or any other entity that was already generated during that training run. As a result, the Dart VM will start running the code sooner.

To put this better into perspective, let's do a performance comparison between the stock JIT and the JIT snapshot compilation approaches. We'll start by running our package with the stock JIT `dart run` command. As you can see, it takes roughly about 800 milliseconds for each run. But what's going to happen with the running performance after we'll do a training run of our code by creating a JIT snapshot? What do you think about that?

We can do that by typing in the `dart compile jit-snapshot` command followed by the path to the file we want to run. What is worth noting is that the command not only generated the JIT snapshot file, but it also ran the code, proving that it actually did a training run. The major difference right now is when we'll run the JIT snapshot instead of our original Dart file. Notice that the execution time got reduced by almost half, which as you can probably tell is amazing from a development perspective that needs to increment changes in the code and run them as fast as possible.

#### AOT Snapshots

On the other hand, running the code from an AOT snapshot does not use any training run, so it won't run the app before creating the snapshot. Instead, what it does is a priori compiling the entire program as we previously saw in the standard AOT compilation approach. This way, the VM can later run it directly from that generated snapshot without having to redo all compilations and optimizations.

But now you might wonder: what is the difference between the standard AOT compilation method and the AOT snapshot one? In the first approach, by running the `dart compile exe` command, Dart will generate a standalone architecture-specific executable file. This `.exe` file can be easily run directly from the terminal as it comes with its own internal Dart VM runtime. However, one must know that this standard approach also outputs an AOT snapshot during its internal steps, but it makes sure, as I said, to incorporate it with a Dart VM runtime so that it can be directly run from the terminal.

With the AOT snapshot approach on the other hand, Dart will only generate an AOT snapshot architecture-specific file, this time with no Dart runtime, meaning that it needs to be run with the specialized stripped Dart VM. This can be achieved by using the `dart aot-runtime` command with the path to the AOT file. This variant obviously excludes components related to JIT like incremental updates or debugging support, since from the AOT perspective they're useless.

So there you go—I hope you can finally understand the when and how snapshots act differently compared to the default JIT and AOT compilation methods and what are their pros and cons.

It is finally time to wrap up this tutorial. I really hope you understood the underlying process our code has to go through in order to be run by Dart. In the next tutorial, we'll take a more in-depth look over Dart packages, the `pub` package manager, and the `pubspec.yaml` file.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Dart Packages and Pub

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. A couple of tutorials back, I introduced you to the components of a Dart project. Not only that, but we also established that every Dart project is actually a package. As I promised back then, today I'll do a more thorough explanation on Dart packages—a crucial topic you should definitely understand before proceeding to the next tutorials. So without further ado, let's get right into it.

OK, so in tutorial number four, we learned that a Dart package is a directory containing at minimum a `pubspec.yaml` file. We also learned that the Dart ecosystem uses packages to manage shared software such as implemented libraries and tools, and that in order to get and manage Dart packages, you use the dedicated `pub` package manager which can communicate with the `pubspec.yaml` file.

Let's get more in depth on these topics, shall we? Let's create an empty folder that will be a new Dart project. If we fire up a terminal here and type in a `dart pub` command, you'll see that it warns us it couldn't find any `pubspec.yaml` file inside the root of our folder. This actually means currently our project isn't a package. An important fact to be extracted from here is that if you don't want your project to be a package, don't want to depend on other packages, and don't want to benefit from any of their advantages, you don't actually need a `pubspec` file. You can simply go right ahead and create a Dart file containing a `main` function and run it directly by the `dart run` command. There's nothing wrong with this.

However, as I said, the main idea here is that the entire ecosystem uses packages, so it's preferable that you turn your project into a package even if you don't want to share it with the community or perhaps benefit from their advantages. Therefore, let's create this `pubspec.yaml` file.

The simplest possible `pubspec.yaml` contains only two fields:

- The `name` of the package
- The `environment` containing the `sdk` constraints your package will be bound between

Now if we run `dart pub get`, our project will be initialized as a package. You can observe the newly generated files we've previously encountered a couple of tutorials back.

### The `pubspec.yaml` File

For now, let's focus on the `pubspec.yaml` file. It's really important that you understand the fields this file supports. So here's a complete file containing all of them. Know that on Flutter, the `pubspec.yaml` will contain additional fields.

- **Name**: Every package needs a name. It's how other packages refer to yours and how it appears to the world. The name should be all lowercase with underscores to separate words.
- **Version**: Every package also needs to have a version. A version number is required to host your packages on the Pub.dev site, but it can be omitted for local-only packages. A version number is three numbers separated by dots: the first number is the major, the second is the minor, and the third is the patch. It can also come with build or pre-release suffixes.
- **Description**: The description is optional for your own personal packages, but if you intend to publish your package, you must provide a description which should be in English language. Think of the description as the sales page for your package—users see it when they browse for packages.
- **Homepage, Repository, Issue Tracker, and Documentation**: These fields are all optional and should contain the URLs with their desired websites, but only if you'll share the package with the world.
- **Executables**: A package may expose one or more of its scripts and executables that can be run directly from the command line. Entries are listed as key-value pairs, one being the name of the executable and the other one being the Dart script from the `bin` folder inside your package. We'll talk about this later on this tutorial.
- **Publish To**: The default uses the Pub.dev site. Specify `none` to prevent the package from being published.
- **Environment/SDK Constraint**: What you need to also understand is that a package has an implicit dependency—the Dart platform itself. The Dart platform evolves over time and the package might only work with certain versions of the platform. A package can specify those versions using an `sdk` constraint. This constraint goes inside a separate top-level `environment` field in the `pubspec.yaml` file. As of Dart 2.12, omitting the `sdk` constraint is an error.
- **Dependencies**: And now I left this part at the end because it's one of the most important fields of any `pubspec.yaml` file. Dependencies are one of the core concepts of Dart—you really need to understand them. A dependency is just another package that your package depends on in order to work, and they are specified in the `pubspec.yaml` file under the `dependencies` field.

### Types of Dependencies

Now while developing with Dart, most of the time you'll hear about:

- **Immediate dependencies** vs **Transitive dependencies**
- **Regular dependencies** vs **Dev dependencies**

To understand the difference between immediate and transitive dependencies: if your package depends on `A`, which in turn depends on `B`, which depends on `C`, then `A` is an immediate dependency and `B` and `C` are transitive ones. Therefore, this is mainly related to whether the dependency is direct or indirect with respect to your package.

And to understand the difference between regular and dev dependencies: the regular ones are those your package will use during both the production and development phases, while the dev ones will only be used during the development phase, thus being ignored when building the app. As an example, say our package uses the `test` package to test its functionality. If someone just wants to use this package, it doesn't actually need the `test` package. Therefore, the `test` needs to be a dev dependency.

Now as you may have seen from the `pubspec.yaml` file, for each dependency you specify the name of the package you depend on and the range of versions of that package that you allow inside your app. The Dart community uses semantic versioning, which helps you have an idea on which versions should work.

The general rule everyone uses is that if you know your package works fine with perhaps a version `1.2.3` of some dependency, then semantic versioning tells you that it should work with any subsequent stable release before `2.0.0`. This is why when introducing breaking changes, you'll often find package developers bumping up the package's major version so that people depending on it won't experience the breaking changes unless they'll upgrade the dependency version.

You can express version constraints using either **caret syntax** or **traditional syntax**:

- Caret syntax is a compact way of expressing the traditional syntax version constraint. For example, `^1.2.3` is equivalent to `>=1.3.3 <2.0.0` and `^0.1.2` is equivalent to `>=0.1.2 <0.2.0`.
- Using the traditional syntax may give you a little bit more flexibility over version constraints as it is more abstract, but in the end I highly recommend you use the caret syntax as it's mostly what everyone else uses.

What I forgot to mention about these versions is that after they get downloaded, `pub` will automatically generate the `pubspec.lock` file containing the exact version of the dependencies your package actually works with. This is why when working on a local package, it's recommended to put this file into source control so that everyone working on the project is based on the same dependencies versions.

### Dependency Sources

Now speaking of dependencies, I'm sure most of you may think that you can retrieve dependencies only from Pub.dev, and that's not true at all. You can depend on packages from multiple sources:

1. **Hosted packages**: First and foremost, indeed you can depend on hosted packages. But hosted packages doesn't necessarily mean Pub.dev only. Even though Pub.dev is the most popular approach, you can also depend on packages hosted on other HTTP servers that speak the same API as Pub.dev.
2. **Git packages**: Sometimes you just want to work on the latest version of a package that hasn't been formally released yet. To make that easier, you can depend directly on a package stored in a Git repository. Here you have the ability to fine-tune your version by depending on a specific commit, branch, or even a tag.
3. **Path packages**: Sometimes you might find yourself working on multiple related packages at the same time. Maybe you are creating a big application that depends on other multiple small packages. In those cases, during development you really want to depend on the live version of that package. This way, changes in one package are instantly picked up by the one that depends on it, facilitating the development speed and workflow.
4. **SDK source**: Last but not least, you can depend on packages from inside an SDK source. This is used for any SDKs that are shipped along with packages which may themselves be dependencies. Currently, Flutter is the only SDK that is supported right here.

### The Pub Cache

And speaking of retrieving packages, you might wonder: where does `pub` store all these packages after it downloads them from a remote source? When `pub` gets a remote package, it downloads it into a single system cache directory maintained by `pub`. This directory is platform-specific. However, you can actually specify a different location using the `PUB_CACHE` environment variable. I've set myself to a folder which is more accessible to me inside one of my drives.

Once packages are in the system cache folder, `pub` creates a `.packages` file and a `package_config.json` file mapping each package used by your application to the corresponding package in the cache. The `.packages` file is deprecated and will be removed in favor of `package_config.json` file in the future. As you can see, these files mainly contain the names and the path to the packages.

### Practical Example

Now in order to put everything we learned to practice, let's open up our previous `console-full` project. What we want to do inside of it is create an internal calculator library package with various simple calculator functionalities. Then we'll set it as a dependency to our `console-full` package via the path method so that we can work on both packages live. While doing so, we'll also take a brief look over the `dart pub` commands with all of its features.

So right now we've opened the `console-full` package. What we want to do first is to create a `packages` folder into the root of our directory. Then we'll go right ahead and create our package, which is going to be called `calculator`. As we learned today, what takes for a directory to become a Dart package is the `pubspec.yaml` file. Therefore, this is what we're going to create next.

Dart automatically warns us that there is no `name` or `environment` fields inside of it, so we'll specify the package name as being `calculator` and set the `sdk` constraints of the `environment` as we previously did. If we save this file, VS Code will automatically run the `dart pub get` command, which will initialize our package by generating the specific files and retrieving the dependencies.

Now since we're concurrently working on two packages, we shall open up two terminals side by side so that we can interact with both of them. Then we need to make sure our `calculator` package also benefits from analyzer lint rules. So we'll go right ahead and create an `analysis_options.yaml` file and include the `analysis_options` file from inside the `pedantic` package. Of course, this means we'll have to also add our first package dependency, which is going to be the `pedantic` package.

Since we're at this step, why don't we glass over the `calculator` terminal and check one of the `dart pub` commands that will help us add whatever dependency we want to our `pubspec.yaml` file. I'm talking about the `dart pub add` command. Therefore, if we type in `dart pub add pedantic`, Dart will automatically add the `pedantic` dependency to our `calculator` `pubspec.yaml` file. Then in order to retrieve the dependencies, as I told you earlier, we need to run `dart pub get`. If we switch our view to the `package_config.json` file, we'll observe indeed that the `pedantic` package was successfully added as a dependency to our `calculator` package.

Now since we're creating a library package—which means that other packages will be able to depend on it, and by other packages I mean our local `console-full` package—we need to structure its implementations inside a library. So we'll create a `lib` folder and a `calculator.dart` file that will expose the calculator implementations. The implementations will lay inside a `src` subfolder. In this subfolder, we'll create four files: `add.dart`, `subtract.dart`, `multiply.dart`, and `divide.dart`. In each of these files, we'll have a function similarly named that will take two integers as parameters and return their appropriate calculated values. After we've done this, it's time to export them inside the `calculator.dart` library file.

Currently we have two standalone working packages: one is the `calculator` and the other one is the `console-full` project. What we want now is the `console-full` package to depend on the `calculator` package we created inside the `packages` subfolder. To do that, we'll go into the `pubspec.yaml` and set it as a dependency by mentioning its path. Then we'll go ahead and type in the `dart pub get` command again to link them up.

Now all there's left to be done is to use the `calculator` package implementations inside our `console-full` package. As I previously said in one of my tutorials, since the `calculator` package is a library package, the only folder that's accessible to another package is the `lib` folder. That's why all our implementations stay inside there. Therefore, we'll create four identical functions just for demonstration purposes that will call the `add`, `multiply`, `subtract`, and `divide` methods from inside the `calculator` package.

As you can see, since every file was properly exported from inside the `calculator.dart` library file, all we need to import at the top is that specific file, and Dart will automatically link everything together. Finally, I'll make sure to appropriately print them into our `main` function to observe if our simple calculator works as it should.

As you can see, all it has to do is to add, subtract, divide, and multiply 25 with 4. If we type in `dart run` command inside the terminal, you'll see that indeed our `calculator` package is working perfectly.

One key feature I want you to observe is that since our `calculator` package is dependent on via its path, if we modify a function inside of it, we don't need to run any `dart pub` command to notify our `console-full` package that there's been a change in the code of the package it depends on. The changes are applied automatically.

### Pub Commands

The only thing that's left to be done now inside this tutorial is perhaps to cover the rest of the `dart pub` commands we hadn't had a chance to take a look at.

- `dart pub cache`: If we type in `dart pub cache add` and the name of the package, `pub` will make sure to download it into the cache location we've previously talked about. Take note—it won't also add it to the `pubspec.yaml` file.
- `dart pub deps`: This command will take the package and build a dependencies tree containing both immediate dependencies and transitive dependencies.
- `dart pub global`: This works without a package directory, and that's because this command will be able to set up the executable files mentioned inside the `pubspec.yaml` of a remote package right as standalone terminal commands. For example, if we browse into the `very_good_cli` package, you will see that inside its `pubspec.yaml` file, they set the `executable` field to be the `very_good` command with the same file name. And sure enough, we can see the `very_good.dart` file inside the `bin` folder. Now if we type in `dart pub global activate very_good_cli`, Dart will go and retrieve the package and set the `very_good` command in the environment path so that we can call the utility directly from inside the terminal.
- `dart pub login` and `dart pub logout`: These commands are self-explanatory.
- `dart pub outdated`: This command will scan your package dependencies and show you if there's anything that can be upgraded. You can observe that the `analyzer` package has a new version available. However, due to some transitive dependencies that use the previous version before this, it can't be updated since it could break some implementations.

Finally, it is time to end this tutorial. I hope you finally understood what Dart packages and dependencies really are and how to use and manage them with the `pub` package manager.

In the next tutorial, we'll take a look over the interesting topic of Effective Dart, in which I'll tell you some of the rules for a consistent, robust, and maintainable code.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Effective Dart and Lint Rules

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In the previous tutorial, we finally finished talking about Dart packages. As we're approaching the tutorials in which we'll start coding in Dart, in today's video I'm going to introduce you to some tips and tricks on how you can structure your code—mainly on how to write fast, maintainable, and easy-to-understand Dart code. So without further ado, let's get right into it.

Now let me ask you a quick question: has there been a moment in your programmer's life in which you looked over an old project and understood almost nothing from the code you wrote a couple of months ago? If so, this happened probably because you're writing unorganized, inconsistent, and overly complex code. This is true not only with Dart but with any other programming language out there.

From my experience, there are three rules you should follow in order to start improving the way you write code:

1. **Be organized and consistent with your code.**
2. **Write minimalist and simple-to-understand code.**
3. **Always test every piece of code you write.**

### Rule 1: Be Organized and Consistent

The first rule refers to the fact that before starting a new project—whether you're working on a team or alone—you should set your own code objectives, like:

- How you'll format the code
- How you're going to name functions and variables
- When you're going to refactor the code
- How you're going to structure your files and directories inside the root of your project

This might seem like an obvious step, but believe me, it's overlooked many times. Just grab a piece of paper and make a simple plan on how you're going to write your code. It's going to save you tons of time when developing a huge project in the long run.

### Rule 2: Write Minimalist and Simple Code

The second rule, even though it seems self-explanatory, is probably the hardest to achieve and follow during the development phase. What I want to highlight here is that after you write a piece of code—perhaps a new feature or a new function—you should glass over it and check if you can make it more simple and minimalist.

By minimalist, I don't mean writing the entire implementation into a single line of code. By minimalist, I mean thinking smart on how you can optimize the code to become simpler to understand and perhaps more performance efficient. So the main idea would be to double-check the code you write before moving on to the next step.

As I said, this is probably the hardest thing to do since sometimes you'll just spend your entire day coding a feature and you'll definitely overlook checking the code again if it works in order to optimize it. This rule also covers the fact that you shouldn't rush the development process. I mean, I know there are deadlines to follow, but I really believe the key to success is being optimized. I prefer writing three features of stable, organized, and minimalist code in three weeks rather than writing them in one week in a haywire manner, then spending the time to understand what you coded.

### Rule 3: Test Your Code

And speaking of coding, testing the code you write denotes the third and last rule I follow for a fast, stable, consistent, and robust code flow. I can definitely understand developers not wanting to test the code they write for a small app that can be manually tested each time they run it. However, for bigger projects, you can't really do that.

The idea here is that for each and every piece of code or feature you write, there should be a test in which you verify that it performs as expected. This way, in the future, writing more and more code won't slow you down by having to manually re-test all previous functionalities, since they'll be already covered up by your tests. You'll see what I mean when we'll start writing Dart code in a couple of tutorials from now on, since everything we code will be tested accordingly.

### Effective Dart

So basically, in order to stick to the rules I mentioned before, Dart offers a list of guides that are linked to specific lint rules. You can actually go ahead and enter [dart.dev](https://dart.dev), browse to the "Effective Dart" topic, and you'll see all of the rules split between four categories:

- Style
- Documentation
- Usage
- Design

So you might see there are a lot—and by a lot, I mean a lot of lint rules. Obviously I won't cover them since it would literally take me hours to make this tutorial. Instead, I invite you to take a more thorough look over all of them on the Dart.dev website. This is more of a holy bible of Dart—you should really get to read it before starting developing apps.

### The `analysis_options.yaml` File

As you already know from my previous tutorials, in the Dart ecosystem, the Dart analysis server uses the `analyzer` package to perform static analysis. The file managing all of these for your package is the `analysis_options.yaml` file, which should be placed at the root of the package, exactly in the same directory as the `pubspec.yaml` file.

Now you might wonder: what happens if you don't include an `analysis_options.yaml` file inside your package? Will the project use no analyzer? Well, no. If no file is found, the analyzer defaults to standard checks only.

So if we take a look at a sample `analysis_options.yaml` file, you'll see that similarly to the `pubspec.yaml` file, it comes with some fields worth discussing:

#### The `include` Field

The `include` file provides the option to integrate the content of perhaps another file from another package to the current `analysis_options.yaml` file. You might remember from a previous tutorial we had this set to the `analysis_options` file from inside the `pedantic` package, meaning that all the lint rules from inside `pedantic` were included in our `analysis_options.yaml` file.

#### The `analyzer` Field

The `analyzer` file provides a respectable amount of customization to our static analyzer. For example, we can:

- Enable stricter type checks
- Exclude files inside of which we don't want the analyzer to do its job
- Ignore specific rules while also changing the severity of them
- Enable some experimental features

#### The `linter` Field

Inside the `linter` field, you can provide a list containing some of the lint rules I showed you earlier. However, as you saw, this part was already included with the `pedantic` package we added at the top of our `analysis_options.yaml` file.

And with that said, it's time to end another tutorial of this amazing series. I hope you understood how the static Dart analyzer works and how it interacts with the `analysis_options.yaml` file in order to make sure our coding plan persists during the entire development phase of our app.

The next tutorial will be really, really important, since we'll get our head into the huge topic of Dart sound null safety—one of the most important additions to the Dart language you really need to understand and practice.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Sound Null Safety

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In this tutorial, we're going to learn and understand one of the most important new concepts of the Dart language, and that is sound null safety. Buckle up and grab some popcorn, as this is going to be a long but really, really important tutorial. So without further ado, let's get right into it.

OK, so in order to understand null safety, we first need to understand what was wrong with the Dart language in the first place prior to the addition of this new feature.

### The Problem Before Null Safety

Let's say you've developed a car rental application inside of which each user must input a favorite car they'll be gifted to drive one day of the year. However, John doesn't really have a favorite car—he'd love to drive any possible car he has a chance to. At runtime, the app needs to call the `rentCar` method on each user's favorite car. Then, when Dart tries to rent John's favorite car, the entire program crashes because John's favorite car is `null`.

During the development phase, a crash may not seem like such a big deal for you since you can fix it right away, right? But what if this crash happens during the production phase? Since Dart is the underlying language of Flutter, if this error happens inside your Flutter app, the entire application will crash. An Android or iOS application used by millions of users will start crashing constantly. Fixing an application on both platforms would have to undergo serious time-consuming steps like:

- Debugging it
- Finding where the error comes from
- Fixing it
- Building the app again
- Uploading a fix for it
- Waiting for the store to approve it

And not only that, but don't forget that in the meantime, users will still experience app crashes and they'll start to rate your app with dozens of one-star reviews. Therefore, your entire developer reputation on these stores will drastically drop—and that's because of one little variable holding `null` where it wasn't supposed to.

You might say that the above behavior is completely unsafe and that these kind of errors should actually be signaled by our trusty static analyzer and not at runtime. This is exactly why the sound null safety feature was introduced in Dart.

### What Is Null Safety?

Null safety means that the language is now configured in a way aiding towards not having `null` values where you don't expect them. Even more than that: if you're developing a null-safe Dart app and you won't use any explicitly unsafe features, it will never throw a null reference error at runtime—and that's a fact.

As we previously saw in the first tutorial when we talked about Dart's sound type system, in the context of null safety, soundness means that if an expression has a static type that does not permit `null`, then no possible execution of that expression can ever evaluate to `null`. In short: if the type system determines that something isn't `null`, then that thing can never be `null`. End of the story.

This brings not only fewer bugs, but smaller binaries and faster execution times. Imagine that the compiler won't have to take into consideration the `null` case of a variable or field anymore, since in a non-nullable type there is no such thing as a `null` value.

### Features of Null Safety

So let's start having a list of the amazing features coming with Dart null safety. We'll keep coming back to this list during this tutorial in order to keep track of changes:

1. When you opt into null safety, types in your code are **non-nullable by default**, meaning that variables can't contain `null` unless you say they can.
2. With null safety, your runtime null errors turn into **analysis-time errors**—and this is actually a huge plus, since the faster you observe the problem, the faster you'll be able to solve it. And you can't actually observe an issue faster than the moment you're coding it.
3. Null safety's goal is not to eliminate `null` from the equation. There's absolutely nothing wrong with `null`. `null` will still exist in any of the Dart programs you'll build from now on, because it can greatly highlight perhaps the absence of a value. You must remember here that the issue is not `null` itself, but rather having `null` where you don't expect it. Therefore, in null safety, the goal is to have control into where, how, and when `null` can flow through your program.

We'll talk about the flow later on, but first and foremost, let's take a look at the differences in Dart's type system before and after null safety.

### Type System Changes

Null safety begins in the static type system because everything else rests upon that. Now I know I haven't properly introduced you into the syntax of Dart language yet with all of its bells and whistles, but what you need to know since it's an object-oriented programming language is that everything in Dart is mainly an object. These objects are instances of different classes. Dart has a whole universe of types, and these types are also classes from which objects can be instantiated from.

Before null safety, the top class in the hierarchy was named `Object`, and from this we can see other subclasses (or should I say subtypes) like `Iterable` and `num`. What's worth mentioning is that `null`, the way we know it, is an instance of the `Null` class, which before null safety sits right at the bottom of this tree.

What we can deduce from this is that every object above could actually hold a `null` value, and thus we find ourselves in the initial error-prone scenario. Imagine that each type here, since it is actually a class, has its own specific methods you can call on their objects. Take the `num` class for example: it can call the `plus` method to add two `num` objects all together. Since `num` can also hold a `null` value, one of the `num` objects can also hold `null`. But the thing is that the `plus` operation is still legal from the compiler's perspective. At runtime though, the program will throw a `NoSuchMethodException` since the `null` object doesn't really know the `plus` method it was called with, ending up in a crash.

Null safety eliminates this problem by changing the type hierarchy. The `Null` type still exists, but it's no longer a subtype of all types. Instead, the type hierarchy looks exactly like the one on the screen right now. Since `null` is no longer a subtype, no type except the special `Null` class permits the value of `null`.

What we can deduce from this is something really, really important: **all types in null-safe Dart are non-nullable by default**. For example:

- If you have a variable of type `num`, it will always contain a `num` value.
- If you have a list of integers, it will always contain integer values.
- If you have a variable of type `String`, then that variable will only contain a `String` value—nothing more, nothing less.

You might imagine this change actually fixed all possible errors caused by `null`. What a more efficient way of getting rid of the errors caused by `null` rather than isolating `null` from the equation, right? Indeed, but as I said before, the goal here was not to remove `null`. Remember, `null` has its usefulness. So Dart needed to come up with an idea on how to integrate it with the new changes.

### Nullable Types

Take the following function for example. A two-seater car can be driven, well obviously, at least by a driver, which can also take a passenger abroad for a cruise. This passenger is an optional field. Therefore, if there aren't any passengers willing to go on a ride, the parameter can be left `null`. In a null safety environment, however, we need to mark the passenger field as being a nullable type, and we can do that by placing the question mark at the end of the underlying base type.

What you need to know is that under the hood, `String?` is actually a shorthand for a special `String` or `Null` type.

### More Features of Null Safety

Now getting back to the list of changes null safety comes with, we need to add two more fields to it:

1. As we saw a couple of moments ago, in a null safety environment, **types are non-nullable by default** and made nullable by adding the question mark.
2. **Implicit downcasts got removed**. Implicit downcasts were this feature in which Dart could downcast an object from a higher level in the tree to a lower level automatically when needed. For example, if you pass a value of type `Object` to a function expecting a `String`, before null safety, to maintain soundness, the compiler silently inserted an `as String` cast on the argument. Now, since that object could be nullable, the cast to a `String` could fail in case it holds `null`, and throw an exception at runtime. This is why implicit downcasts were completely removed. Currently, in order to downcast an object, the only way to do it is explicitly by using the `as` keyword.

### The Type Universe

So right now, in the null-safe Dart environment, we can see the universe of types as being split into two halves:

- The **non-nullable types**, which are those types that let you access all of the interesting methods but can never ever contain `null`.
- The **nullable types**, those permit `null` but you can't really do much with them.

This puts to light another important thing to be noted about nullable types. Besides the ability to annotate that they can also be of `null` type instead of their base type, they are pretty much useless. Please don't make the mistake of thinking of nullable types as being non-nullable plus the extra feature of accepting `null` values. The properties of non-nullable types can't be accessed inside the nullable types. Take type-specific methods for example: inside of the `double` type, you can call the `plus` operator between two `double`s. However, in the `double?` type, you won't be able to do that because it's not safe—what if it holds `null`, for example? Dart won't allow this to happen anymore.

Think of the functions accessible inside a nullable type as being an intersection of those accessible inside the base type and the ones accessible inside the `Null` type. You'll see that the only ones resulting from that are the common boring `toString`, `==`, `hashCode` ones.

You might say that it seems like nullable types are basically useless—they have no important methods and you can't get away from them. So why do we still use them then? Well, there are a bunch of Dart features aiding towards moving values from the nullable half to the non-nullable side so that we can entirely benefit from the null safety environment. But we'll get to those later on this tutorial.

### Type Hierarchy Summary

For now, let's focus on summing up this section regarding null safety types. In the null safety environment, this is the current top-bottom tree structure. As you can see, compared to the pre-null safety environment, the `Null` class is not at the bottom part of the tree anymore, and `Object` is also not the one at the top. Therefore:

- If you want to indicate that you allow a value of any type, use `Object?` instead of `Object`.
- If you need a bottom type, you should use the `Never` type instead of `Null`.

However, you might realize the new bottom type `Never` can hold no real values. I mean, what kind of value is at the same time a `double`, an `int`, and a `null`? So what does it mean for an expression to have a `Never` type? It means that expressions can never successfully finish evaluating. The purpose is to throw an exception, abort, or otherwise ensure that the surrounding code expecting the result of the expression never runs. Take this sample of code for example and you'll understand the purpose of `Never`.

### More Changes: Function Returns and Variable Initialization

After we've discussed this, it is time to add the main ideas to the list of changes introduced with null safety again, and move on to how Dart manages to maintain the soundness while coping with all the significant type changes.

So the purpose of null safety was to guarantee that we can never get a null reference error at runtime unless we ask for it. As we previously saw, the main changes facilitating this behavior were:

- Getting rid of implicit downcasts
- Removing `null` from the bottom of the type tree

However, this is not enough. The main remaining places where we can get `null` to sneak in are:

1. When a variable comes to life
2. When you get out of a function or method

So let's take a look at some examples on how Dart managed to take care of both issues.

#### Function Returns

Take this function for example. In Dart, every function or method except `void` must return something. And if you don't use `return`, then it defaults to returning `null`. This is what happens in this case, and obviously this is not safe in the context of null safety. Having this said, under null safety, you'll get right away a compile error if a function with a non-nullable return type doesn't return a value.

What you need to know and understand is that the analyzer is pretty smart and it will know the flow path throughout the function and check if every possible path ends up returning the proper value. As you can see in this function, there are a bunch of paths the execution flow can go through. However, the analyzer is smart enough to see that each of these `if` and `else` branches return a value corresponding to the return type of the function. What about the `throw ArgumentError` right here? Well, we previously saw that this is actually equivalent to returning a `Never` type, and as you might remember from the type tree, `Never` is compatible with the `String` type, so everything is alright.

This analyzer ability of scanning the flow of an application is called **flow analysis** and will cover it up a couple of minutes later.

#### Variable Initialization

Now there's only one thing to be taken care of in order to maintain the soundness characteristic of a null safety environment, and that is to talk about how to initialize variables in Dart.

As with many other programming languages, top-level variables and static fields can be accessed and assigned from anywhere in the program. Before null safety, each and every variable which wasn't initialized would have been by default initialized with `null`. In null safety on the other hand, doing so with a variable of a non-nullable type isn't possible, since obviously they can't hold `null`. Now it wouldn't be a problem if the compiler could analyze the entire program and make sure the variable is assigned to the right type before it gets used. But assigning this type of job to an analyzer wouldn't be ideal at all, because it would take a ton of time to perform such operation—you can imagine that by yourself.

Therefore, as a result:

- **Top-level variables and static fields** must have an initializer that produces a value of the right type right where they're assigned.
- And note that these rules only apply to non-nullable variables. You can always make the type nullable (for example, `int?`) and then get the default initialization to `null` just as before.

Another rule related to this value assignment problem is related to **class instance fields**. Similarly to what we've previously discussed, non-nullable fields must have a value before you reach the constructor body.

**Optional parameters** must also have a default value, since if you don't pass one, then Dart fills it with the default value, and we all know that the default value is `null`. So consider making the parameter nullable, or make sure you always specify a valid non-null default value.

However, one thing to be taken in mind is that **local variables** are a little bit more flexible. A non-nullable local variable doesn't need to be initialized as long as it is assigned before it's used. Compared to the top-level/static variables, having the analyzer to check if a local variable from inside a function has been initialized to the right type before it's used is a much easier and efficient job to do. Therefore, the analyzer is perfectly capable of doing it.

### Flow Analysis and Promotion

So let's get back to our list of changes and write down the important stuff we learned here. You might observe that all of these changes kind of make the Dart language feel more strict, more rigid—it's not that permissive anymore, right? Null safety was introduced to make the developing process safer, not harder or more rigid. This is why Dart developers needed to think of some solution that could make all these restrictive rules become more permissive, so that the ordinary developer won't notice such a big difference in coding before and after the null safety implementation.

And the first thing they've done to improve the experience was to enhance the analyzer's ability to scan the running flow of an application in many, many several ways. This, ladies and gentlemen, is Dart's new **control flow analysis**. There are many things to be discussed in here, but I'll try and keep it as straight to the point as possible. The following part is related to how the Dart analyzer got smarter, and will be followed also to some of the scenarios in which it can't really tell if the code is safe or not, so we'll need to give him a hand.

#### Type Promotions

Take this piece of code for example. What do you say—will this fail in a null safety environment? Notice that the `Object` class does not have an `isEmpty` method inside of it. Then you might say it will fail throwing a `NoSuchMethodError`. However, the thing is that this code is perfectly valid, and let me tell you why.

The analyzer is smart enough to take into consideration the `return`, `break`, `throw`, or any other ways that could terminate a function call. Therefore, it will notice that if the `if` statement will exit the function (because the `object` parameter is not a `List`), then the second statement will be executed only if the parameter is of type `List`. So Dart promotes the `object` parameter to the type `List`. This line of code is actually equivalent behind the scenes to writing `(object as List).isEmpty`.

An important fact to be taken care of is that flow-based type promotions does not apply to fields from inside classes, and that's because the static analysis cannot prove that the field's value doesn't change between the point in which you check for `null` and the point in which you use it. In this example, your best bet would be to let the analyzer know that the `temperature` field is indeed never `null` by using the null assertion operator just like this. We'll talk about this operator more in depth in a couple of minutes.

Now, in pre-null-safe Dart, declaring a `final` variable and not initializing it would have ended up in an error, since that's the purpose of that variable—to be immutable from start to finish, right? However, with the new smarter flow analysis under null safety, the analysis can tell that a variable is definitely initialized exactly once on every control flow path and that it's not modified nowhere after it got initialized. This assures the constraints of a `final` variable are still maintained.

We've previously discussed this a couple of minutes ago, and that is how we can switch a variable from a nullable one to a non-nullable one. Remember that nullable types are mainly useless since they cannot access any of the non-nullable correspondent type methods or properties. Therefore, there must be a way to promote the nullable type to its corresponding non-nullable one. The new smarter flow analysis does that by using simple null checks.

Take this sample of code for example. If we check this nullable type if it's not `null`, then it's kind of logical that the variable is clearly not `null`. Therefore, Dart will automatically promote it to its corresponding non-nullable base type, thus being able to access any of its methods and fields without any problems. Behind the scenes, what Dart is doing on this line of code is calling `arguments as List<String>`.join.

### The Null Assertion Operator

All good until now, but what happens with the other side of the story when the analysis isn't smart enough to detect if some variable is safe or not? Take this sample code for example. If you go line by line, you'll notice that there's no way the `error` field can be known when it calls the `toUpperCase` function. That is because that line is called when `code` variable is different than 200. In our case, it's 404, and our `error` field was set to "Not Found" in that case, right there. The analyzer doesn't know how to link the `code` with the `error` variable.

What we know for sure is that the `error` field is not `null` when it reaches that section of our code. So what happens now? How can we tell the analyzer, "Mate, I know what I'm doing. I know for sure this variable is not `null` when calling this method, so please let me call it"? Well, for this case, the **null assertion operator** was introduced, and you can use it by prefixing the call with the exclamation mark just like this. This action is called casting away nullability and is equivalent to writing `(error as String).toUpperCase()`.

Of course, like any cast, using the exclamation mark comes with a possibility of failure at runtime and it may throw an exception. So make sure you're 100% sure when you use the null assertion operator.

### The `late` Modifier

Another example when the analyzer cannot prove the safety of code is, as we previously saw, around top-level variables and fields. Take this example as a reference. We've previously learned that this code will end up with an error, since by default in a null safety environment, Dart tells us that a top-level variable must be set to a safe value right before the body constructor is called.

We as humans know for sure that the `speed` field, even though it is presumably initialized as `null` when instantiating the class, will change accordingly to correct values after calling the `accelerate` and `brake` methods, and that the `steer` method won't call the `speed` field on `null`. Therefore, there's nothing unsafe with this code. However, it is not allowed by the analyzer as we previously saw.

What we could do is make the field nullable, and whenever we call the `steer` method, we shall use the null assertion operator to denote that indeed it's never `null` when we reach that line of code. This works fine, but the main thing here is that in our context, the `speed` value isn't really meant to be ever `null`. I mean, have you ever seen a car running at a speed of `null` value? No, it always has some kind of a speed—whether it's 0, 5, 10, 15, 100 miles per hour—it's never `null`.

Therefore, Dart has to have a way to let us tell the analyzer, "Well mate, I will initialize this variable for sure later on and there will be nothing unsafe doing so." To handle the common pattern of state with delayed initialization, Dart has a new modifier called `late`, and you can simply use it just like this. In this case, since the field is not definitely initialized, every time the field is read, a runtime check is inserted to make sure it has been assigned a value. If it hasn't, an exception is thrown. So again, this can become quite dangerous if you aren't 100% sure the field will get initialized before it's used.

The `late` modifier comes packed with even more features worth taking a look at right now. Compared to the previous case, you can use `late` on a field that also has an initializer. Surprising, you might say. When you do this, the initializer becomes lazy. Instead of running it as soon as the instance is created, it is run lazily the first time the field is accessed. This might actually come in handy when the initialization of an expression is costly. You can combine `late` with `final`. Unlike normal `final` fields, you don't have to initialize the field in its declaration or in the constructor initialization list. As we previously saw, you can assign it later at runtime. But since it's still a `final` field, you can only assign it once.

### The `required` Keyword

Now moving on: we previously established that in a null safety universe, the type checker requires all optional parameters to either have a nullable type or a default value. What we'll learn mostly in depth in future tutorials is that Dart accepts four types of function parameters:

- Positional mandatory
- Positional optional
- Named mandatory
- Named optional

What if you want to have a named parameter with a non-nullable type and no default value? You want a parameter that is named but not optional. You can do that by placing the `required` keyword before the parameter.

And there are certainly more important changes coming up with null safety, but I prefer to integrate them as we start taking a tour on the Dart language.

### Summary

Therefore, as we're most arriving at the end of this tutorial, let's sum up everything and complete the list of changes we noticed down the road:

1. Types are non-nullable by default.
2. Runtime null errors become analysis-time errors.
3. You can declare nullable types with `?`.
4. Implicit downcasts are removed.
5. Function return types must be handled properly.
6. Variables must be initialized appropriately.
7. Flow analysis and type promotion.
8. The null assertion operator (`!`).
9. The `late` modifier.
10. The `required` keyword.

What I wanted to do now is to glance over this list and if something is unclear, make sure to go back and re-watch the corresponding in-depth explanation on that specific topic.

And with that said, it's time to end this amazingly long tutorial, hoping that you understood this huge topic of null safety in Dart. I'm sure this can be really hard to grasp at first, and one thing I can advise you to do is to watch it at least twice. Power up the DartPad editor and try each of the rules by yourself—it would definitely be more efficient as a learning curve.

It is finally time to enter the universe of the Dart language. From the next tutorial, we'll start a language tour of Dart, talking about all of its coding particularities like variables, functions, classes, objects, keywords, and so on and so forth.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, take care. Wicked is out. Bye bye.

---

## Dart Variables: var, dynamic, final, const

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In this tutorial, we're going to start a long tour of the Dart language with all of its quirks and features. We'll begin by having a quick recap of everything we learned so far, then we'll move over to checking out everything about Dart variables and the difference between `var`, `dynamic`, `final`, and `const` keywords. So without further ado, let's get right into it.

### Quick Recap

As I said, before diving into the tour of the Dart language, we must do a quick recap of everything we learned so far in order to refresh our mind for the huge chapter that's going to come up next. One thing to be noted is that this language tour will have its base on a null safety Dart environment. Everything you're about to hear and see is based upon that.

So over the last nine tutorials, we learned that:

- Dart is an object-oriented programming language, meaning that mostly everything in Dart is a class, and objects are instances of these classes. Numbers, functions, and even `null` are objects.
- As an example, take a look and observe that each of these types are actually classes behind the scenes. No matter what it is—`int`, `String`, `List`, `Object`, `Null`—everything has its origins and implementations in a class.
- As any other programming language, Dart comes with variables, and everything you can place inside a variable is an object, which is actually an instance of a class.
- As an example, if we take a look at this line of code, you must know that `5` is actually an object instantiated from the `int` class. It's pretty much like writing `int a = int(5)`.
- Dart is a strongly typed language, meaning that everything has a type. However, explicitly annotating it is optional because Dart can infer the type by using the `var` keyword at compile time and by using the `dynamic` keyword at runtime.
- As an example, if we write `var a = 5`, then variable `a` is going to be of type `int`, and we know that immediately after the assignment. However, if we type in `dynamic b = 5`, then variable `b` is going to be of type `dynamic`, and only at runtime the type of `b` will be set to `int`. As a result of this, `dynamic` can be used to postpone type checking until runtime. Therefore, it is really helpful to use it when you want to explicitly say that any type is allowed for a variable. We'll talk about the differences between `dynamic` and `var` later on this tutorial.
- Dart is a sound type system, meaning that it can never evaluate into an unknown state. Under the hood, everything is clearly defined before the execution process.
- Since we're in a null safety environment, variables can't contain `null` unless you specifically say they can. A variable can be nullable by placing a question mark symbol at the end of its type, just like this.
- If you strongly believe that an expression will never evaluate to `null` but the Dart analyzer does not agree with you, you can add the exclamation mark symbol to tell him that it won't be `null` and throw an exception if it is. As an example, a variable of type `String?` might be a `String` or it might be `null`. However, if you want to assign it to a non-nullable `String`, you must postpend it with the exclamation mark, just like this.
- Dart is an ecosystem based on packages. Every Dart project is actually a package. Nevertheless, every package can depend on any other packages, and you can decide whether other packages can depend on yours or not.
- Packages use libraries in order to share their code one with another. The code outside the `lib` folder of a package is not accessible to anyone.

And this is pretty much what you should remember that is necessary to know before diving ourselves into the complete tour of the Dart language. Either way, you can go and rewatch specific tutorials if you forgot something about the things I covered inside of them.

### Dart Keywords

Now think of the road ahead as being a long train journey. We're in the Flutterly train, and the first stop we're going to take on this tour of Dart language is at the **keyword station**.

Now I'm not going to spend a lot of time talking about all these keywords. You'll even get to know some of them in great detail during this tutorial and the rest of them during the next tutorials. However, at the same time, you need to know some minor but really important key facts about them.

Ideally, on a daily basis, you should avoid using these words as identifiers. Yet you can notice that some of these keywords are marked with a superscript. If really necessary, you can use those as identifiers. A variable identifier is actually the name you give to that variable.

- Words with the superscript 1 are called **contextual keywords**, meaning that they have meaning only in specific places from inside the code. Take the `on` keyword for example. It is normally used inside a `throw`-`catch` statement specifying on which type of exception you should do something in response to. However, the `on` keyword can be used as an identifier to a variable, signaling that a car is perhaps turned on.
- Words with a superscript 2 are **valid identifiers in most places**, but they can't be used as class type names or import prefixes. For your quick knowledge, import prefixes can be seen in this example: we can import something and annotate it into a small prefix so that we can later access it by using that specific prefix.
- Words with a superscript 3 are really limited reserved words, mostly related to the asynchronous huge advanced topic we'll cover up later on this course. The thing is that you can't use `await` or `yield` as an identifier in any function body marked with `async`, `async*`, or `sync*`, since they have a ton of meaning in this case.
- All other words in this list are reserved words, meaning they can't be used as identifiers under any circumstances.

### Types of Variables

Having this said, it's finally time to talk about Dart variables. In Dart, you can mainly find four types of variables:

1. **Top-level variables**
2. **Static variables**
3. **Instance variables**
4. **Local variables**

And they're all split apart like this depending on where you declare them in your program.

So first and foremost, in Dart you can declare a variable that is not linked to any class or object and that can be accessed from anywhere else in your program. This is called a **top-level variable**. You might also know it from other programming languages as being a global variable.

On the other hand, since everything in Dart is mainly an object, you'll find yourself most of the time working with variables that are tied to objects and classes. These are **static** and **instance variables**, and you'll often find instance variables being referred to as **fields** or **properties** of a class.

You'll also find **local variables**, which are variables that have a local scope, meaning that they can only live and be accessed perhaps in a local context of a method or function.

### Variable Declaration

Having all of this in mind, in Dart a standard variable declaration looks like this:

```dart
String car = "BMW";
```

However, it can easily become as complicated as:

```dart
static late final int temperature = checkTemperature();
```

But we'll get to that later on. So let's talk about the components of the standard one first:

- `car` is the variable name, that is also known as the **identifier**.
- `"BMW"` is known as being the **value** of the variable, and at the same time it must be an object instance of the same type as the variable's type. In our case, `"BMW"` is a `String` object instance that was assigned to the `car` variable of type `String`.
- The equal sign `=` is an operator denoting the **assignment** process.
- `String` is also called the **type** of the variable, and it can be non-nullable just as it is right now, or nullable if we postfix it with a question mark.

What you need to know is that variables in Dart store references to an object. Therefore, the above `car` variable is just a reference to a `String` object with a value of `"BMW"` that is located on Dart's internal memory.

The assignment operation of a variable to an object denoted by the equal operator is optional. However, Dart does not allow a variable to hold absolutely no value. If no assignment operation was done, then Dart will assign a **default value** to that variable. The default value Dart will assign a variable to is `null`. This will work fine with a nullable variable since it can be assigned to `null` by default. However, you know that a non-nullable variable cannot hold `null`. Therefore, a really important rule you need to keep in mind is that non-nullable variables must be initialized before you access or use them. Notice that I said **before you access them** and not exactly right at declaration.

### Declaration Rules by Variable Type

In order to study this subtle difference more in depth, let's take a look at the rules on how you should declare a variable, whether it's a top-level, static, instance, or local one.

#### Top-Level Variables

**Nullable**:

- Can be left unassigned at declaration and will be assigned a value of `null` if so.
- Or you can assign them at declaration with a value of the right base type or with a value of `null`.
- You can even assign them later on, and it doesn't matter if you do it before or after using the variable. However, take in mind this can result in null exception errors.

**Non-nullable**:

- Must be assigned at declaration with a value of the same type, as they cannot hold a default `null` value. If you want to assign it at declaration, Dart will show an error preventing you to compile the program.
- However, another approach here is that you can assign a value to the variable later on, only if you're 100% sure it is going to be assigned before it will be accessed. You can do that by using the `late` modifier.

What this `late` modifier essentially does is permit the variable to hold no value until it gets initialized. If you fail to initialize a `late` variable and you try to use it, then a runtime error will occur.

#### Static Variables

If you don't know what a static variable is, it is well a variable that can be accessed without having to instantiate an object from the class it was placed into. So you can simply call them like this.

As a consequence, you can't initialize a static variable in a constructor of a class. So the question remains whether you need to assign it at declaration or perhaps later on by using `late`.

**Nullable**:

- Can be left unassigned at declaration and will be assigned a value of `null` if so.
- Or you can assign them at declaration with a value of the right base type or with a value of `null`.
- You can even assign them later on, and it doesn't matter if you do it before or after using the variable. However, take in mind this can result in null exception errors.

**Non-nullable**:

- Must be assigned at declaration with a value of the same type, as they cannot hold a default `null` value. If you want to assign it at declaration, Dart will show an error preventing you to compile the program.
- You can initialize the static variable later on, but necessarily before it is used, by using as before the `late` modifier.

#### Instance Variables

Instance variables, compared to static variables, exist only within an instance of a class. So we must also take into consideration the constructor of the class in our initialization workflow.

**Nullable**:

- Can be left unassigned at declaration and they will be assigned a value of `null`.
- Or you can assign them at declaration with a value of the right base type or with a value of `null`.
- Or you can assign them in the constructor—whether it's formally as an argument to the constructor, into the initialization list, or even right inside the constructor body.
- You can even assign them after the constructor, and it doesn't matter if you do it before or after using the variable. However, take in mind this can result, as before, in null exception errors.

**Non-nullable**:

- Can be assigned at declaration with a value of the same type, as they cannot hold a default `null` value. However, it is not required to assign them here.
- You can assign them in the constructor—whether it's formally as an argument to the constructor or into the initialization list. However, you can't initialize it into the constructor body, so you need to make sure you initialize it before it reaches the constructor body.
- On the other hand, you can also initialize the instance variable later on, even inside the constructor body, but necessarily before it is used, by using as always the `late` modifier.

#### Local Variables

Local variables are variables having a local scope. You can, for example, declare a local variable into a function, and it will only be available inside the scope of that function. This makes it much more easier for the Dart analyzer to scan if it will be assigned before use.

**Nullable**:

- Can be left unassigned at declaration and will be assigned a value of `null`.
- Or you can assign them at declaration with a value of the right base type or with a value of `null`.
- You can even assign them later on, and it doesn't matter if you do it before or after using the variable. However, take in mind this can, as before, result in null exception errors.

**Non-nullable**:

- Can be assigned at declaration with a value of the same type, as they cannot hold a default `null` value. However, it is not obligatory to assign them here.
- If you won't assign them at declaration, it is required to assign them before you use them inside the scope they were declared in. Not doing so will result in an error, and Dart won't let you even compile the program.
- As you can see in this scenario, since Dart can 100% take care of the state of the local variable, you don't really need the `late` modifier for the expected behavior.

### Summary Table

In order to visualize all of these scenarios even better, I have created a table on how to correctly declare your variables. You can pause the video and see if it makes sense for you.

For example:

- You can see that nullable fields are optional all the way because they can contain the default `null` value issued by Dart. However, `null` can cause null exceptions, therefore it's like playing with fire with them.
- In the case of non-nullable fields, let's take the top-level ones as an example. At declaration: if you don't plan on using the `late` modifier, it's required to initialize it with a correct value. If you want, Dart will show you an error. If you use the `late` modifier, then it's optional to initialize it where it was declared, but as you can see it's required to initialize it before using it.
- For instance fields: if you don't plan on using the `late` modifier, it's optional to initialize them at declaration, but it is required to do so before the constructor body. Not doing so will result in an error. If you use the `late` modifier, then you can initialize it whenever you want, but it is obligatory to do it before you'll access or use that variable.

Hope it makes a little bit of sense. It is not required to learn all of these—the Dart analyzer will help you and tell what's wrong if you're trying to break any of these rules—but it's better to have a general idea on how you can declare a variable in different scenarios.

### The `late` Modifier for Lazy Initialization

We currently saw the `late` modifier in action when we wanted to assign the value of a variable later on after the declaration. However, you can also use the `late` modifier onto a variable and assign it a value right where you declare it. In this case, the `late` modifier serves another purpose: **lazily initializing** a variable.

For example, when you mark a variable as `late` but also initialize it at its declaration, then the initializer runs right after the first time the variable is accessed and used, and not when it's been declared. This lazy initialization can be handy when the variable might not be needed and initializing it takes a lot of time and performance.

For example, let's say we have a class with a static `int` variable retrieving a time-consuming calculation of the temperature from a weather sensor. We're using this class, instantiating it with our fields, but we don't actually want to create this variable every time, since it's not performance efficient. We can fix this by marking it `late`.

### The Showdown: `var` vs `dynamic` vs `final` vs `const`

Moving on, as I said before, in Dart type annotations are optional because types can be inferred at compile time by using the `var` keyword or at runtime by using the `dynamic` keyword. So let's see the difference between them more in depth.

#### `var` vs `dynamic`

It's time for a showcase between `var` and `dynamic`. Therefore, first and foremost, let's create three `var` fields and assign them to an integer, a string, and a list of integers. As you can see, if we hover over the variables, we already have the compile-time types right after we typed in the declaration. Let's go ahead and print the runtime type of each variable to double-check that they won't change at runtime. If we run this file now, you'll see that the runtime type is the same as the compile-time type.

So what we can observe from this is that `var vi = 5` is absolutely equal to writing `int vi = 5`. So are the other ones.

In comparison with `var`, `dynamic` is more like a standalone type telling the Dart analyzer that the actual type will be set at runtime and not before compile time as we're used to with `var`. Creating and declaring the same three fields, this time marking them as `dynamic`, we can see that if we hover them, their actual type is `dynamic`. It's more like saying these variables can be of any type right now. However, the actual real type will be assigned to them at runtime.

So let's go ahead and print their runtime type. If we run the program again, you can notice that the runtime type is the same as with `var`. And a quick note on `dynamic`: even though this `dynamic` field is a list of integers, if we try and access an instance method from inside the `List` class, let's say the `add` method, the Dart static analyzer won't give you an autocomplete option for it, since as far as he's concerned, he doesn't know yet the type of the variable. It will only be found at runtime.

So why would we want to use `dynamic` instead of `var`? Well, let's see what happens when we try to set the `var vi` variable to a `double` value. As you can see, Dart will pop up an error telling us that we can't assign a variable of type `int` to a `double` value. Therefore, what we can deduce from this is that if we set a `var` variable to a value, then the type of that variable can't be modified anymore after it has been set.

On the other hand, if you tried the same scenario with `dynamic` type, you can notice that it actually works, and at runtime the first type is of type `int`. Then after it got assigned to a `double` value, the type will change right away to `double`. And this is thanks to the runtime being able to switch types in real time.

But now you might wonder: what is going to happen if we declare a `var x` variable and we won't assign it to anything? What will be the type of `x`? As you can see, the compile type of the variable is actually set to `dynamic` by default in this case. So this line is actually similar to saying `dynamic x`. Therefore, an unassigned `var` variable has the same benefits of being a `dynamic` variable. As a result, since it's basically a `dynamic` variable, we can set it to multiple types of values—values that are going to denote its type at runtime.

The real question now is: what happens if we just leave the `var x` unassigned and run the program just as it is? We know that an unassigned `var x` is the same as writing an unassigned `dynamic x` variable. So at runtime, if there's been nothing assigned to it, what's the type of variable `x`? Well, the type will be of the default type, and that type in Dart is, as expected, the `Null` type. But wait, that means `dynamic` type is actually nullable, right? And yeah, that's completely true. Even though it doesn't have a question mark appended at the end, `dynamic` type is a nullable type, so it's valid to be of type `null`.

So `dynamic` is really useful when, for example, you have a list of different kinds of values like integers, strings, and doubles. All you have to do is to set it as being a list of `dynamic` type, so that for each of the values, the type is set accordingly.

That was the showdown between `dynamic` and `var`. But let's extend this battle by adding another two competitors: `final` and `const`. The battle now resumes between `dynamic` vs `var` vs `final` vs `const`.

What I can tell you at first is that the order in which I told you these keywords is actually the order from the least restrictive to the most restrictive kind of variables you can declare in Dart. `dynamic` being the least restrictive and `const` being the most restrictive.

- **`dynamic`**: Can change the type of the variable, and the variable can be reassigned later on inside the code with any other value, whether it's of the same type or not.
- **`var`**: Can't change the type of the variable (unless it's not assigned to anything when declared, which actually makes it `dynamic`), but the variable can be reassigned later on inside the code with a value compatible with its declared type.
- **`final`**: Similarly to `var`, can't change the type of the variable. However, the variable can't be reassigned to another value later on.
- **`const`**: Can't change the type of the variable, and the variable can't be reassigned to another value either.

So then, what's the difference between `final` and `const` you might ask? This is a really important question, so please pay a little bit more attention to it.

#### `final` vs `const`

First of all, let me get one thing straight: `const` can not only be used for variables, but also for values as well as constructors that will create a constant value or object. And speaking about constant values, you've been using them without knowing all of this tutorial. What do you think happens when you type in `int a = 5`? Well, variable `a` isn't a constant variable, but it is assigned to a constant integer value. It's like writing `int a = const int(5)`. You notice that even though `5` is a constant value, variable `a` is not, so I can reassign it to another integer later on. Currently, variable `a` is neither `final` nor `const`, even though it's been assigned to a constant value.

However, constant variables are a little bit different. What I can do is I can make the variable a constant, so that not only the value will be constant, but the entire line of code will practically become a constant. I can now no longer modify the value of `a`, since the entire variable is literally glued to its constant value. A rule to be taken in mind is that denoting a variable to be constant makes the value of it to be constant too. However, the other way around is not true: assigning a constant value to a variable doesn't make the variable become constant.

On the other hand, compared to constant values, there is no such thing as `final` values. `final` variables, similarly to constant variables, can't be reassigned—they only get assigned once. However, the slight difference is that `final` variables don't make the value they're assigned to as being constant by default, just like a `const` variable will do.

For example, if you have a `final` list containing `[1, 2, 3]`, you can actually modify that list by adding or removing other elements from it later on in the code, and that's because it's not constant by default. However, since it's still a `final` variable, you can't assign the list to another list, for example.

The thing is that you can actually make the list value as being constant just by adding the `const` keyword as we previously saw. This way, the `final` list equals `const [1, 2, 3]` is actually equally the same as writing `const list = [1, 2, 3]`. If you think a little bit, Dart even warns us that we should use `const` instead of `final` for this.

If we compare the hash codes of these two lists, we can actually see they are the same, since they point to the same compile-time constant list.

So from this we can conclude that:

- `final` was created to mark variables non-reassignable while still being able to hold non-constant values and modify their content later on.
- `const` variables must be assigned to constant values, which are absolutely immutable by default, and if they won't, they'll automatically convert them to constant.

This also applies to an object if it is declared `final`. As long as its fields are not `final` or `const` themselves, they can be reassigned.

However, let's see another important fact. Concentrate on this `final` list variable here. Note that if we try to add a value to the list variable, the static analyzer doesn't say anything, even though we can clearly see it is assigned to a `const` value. Is it possible to mutate a const value? No, it isn't. But the thing is that Dart only knows that the `final` list variable has been assigned to a constant value only at runtime. So only if we run the program, we'll see that it ends up throwing a runtime error.

So here's another important difference between `final` and `const` variables:

- `final` variables will have a value known at runtime.
- `const` variables must have a value known at compile time.

You can't assign a `const` variable to a function calculating a sum of two numbers, since the result of that function will only be retrieved at runtime. Instead, you should use a `final` variable to store that.

Another thing to be noted is that if you want to have a `const` instance variable inside a class, you have to declare it as `static const` rather than just `const`, so that it can be accessed at compile time without having to instantiate the class at runtime. Therefore, `const` can be used only for top-level, static, or local variables. Instance variables are not supported.

#### Performance Benefits

A huge advantage of using both `final` and `const` for classes is coming in terms of performance. Let's say we have this class `A` containing a list of integer values field, which is going to be instantiated into the constructor of the class. If we create two classes with the exact same list and print their hash codes, we'll notice that even though it seems like they both reference the same object from memory, that's not true, and two different objects are created and referenced.

However, we previously said that the `const` keyword can be used as a constructor to generate constant values. In our case, a `const` object, right? So what happens if we tell Dart to create two constant instances of the `A` class? Well, it obviously won't let us before the constructor of the `A` class is not marked `const`. And if we make that `const`, you'll see another error pops out, and that is related to our list field not being `final`.

So why does our list need to be `final`? Well, previously we learned that every `const` variable will make its value constant, right? Well, think that the constant variable is actually our class right now. We're actually trying to implement a constant constructor for our class variable, right? Then that means all of its fields also need to be somehow constant. And since class fields cannot be constant unless marked `static`, the only choice we have left is to mark them `final` and let them hold constant values.

If we check the hash code of our variables now, you'll see they match—both referencing the same constant object in memory, which obviously can bring huge performance increases in the long run.

I hope you really understood the difference between `var`, `dynamic`, `final`, and `const`. So if we go back into the keywords table, we can mark the ones we discussed today, and surprisingly we can notice we actually covered some important ground right from the start.

It is finally time to end this long tutorial on Dart variables. I hope you really understood them in depth. In the next tutorial, we'll move over to the next station on this Dart language tour, and that is the Dart built-in types station.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Dart Built-in Types

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In this tutorial, we're going to hop on that Flutterly train and arrive at the next important station of our Dart language tour, and that is Dart's built-in types. So without further ado, let's get right into it.

The last tutorial we saw a bunch of examples on how to declare Dart variables, right? We understood that we can declare a variable like:

```dart
String s = "hello";
int a = 5;
List<int> l = [1, 2, 3];
```

And we also learned that the value a variable is assigned to is actually an object—an instance of a class denoting the type of the variable. But this way of creating an object is pretty unusual, right? I mean, we're used to creating an instance of a class by writing something like this, or perhaps something like this, right? So why does Dart allow us to instantiate basic objects like integers and strings by using a faster approach?

Well, because Dart is thinking of optimizing stuff as much as possible, both in terms of performance and ease of writing code. That's why it added the special support for these types, so that you can easily create objects by using **literals**. For example:

- `"hello"` is a `String` literal from which Dart knows how to create a `String` object.
- `5` is an `int` literal from which an `int` object can be created.

And having in mind what we discussed in the previous tutorial, we know that these literals are actually constant values. So perhaps if you're typing in 20 integer variables having all the same value of `5`, there won't be 20 integer objects created on the memory, but rather only one constant integer with all variables pointing or holding a reference to it. I think you got the idea on how Dart optimizes this kind of stuff.

### What Are Built-in Types?

Next up, it's time to see all the built-in types the Dart language has special support for. But one may ask: what exactly are built-in types? Are there any other kinds of types we should expect? Let's answer these questions one at a time.

Built-in types are well the default types you'll find inside Dart SDK's `core` folder. As you can see, if I hold `Ctrl` and click on the `int` type, it will get me right into the location where the `int` class was implemented, and we can observe that this file is located inside the `core` folder, which is also located inside the `lib` folder. As a result, we can clearly state that these are actually the core libraries of Dart. Inside of these libraries, you'll find most of the built-in types we'll discuss today, and they are called built-ins because they come by default pre-baked in every Dart package. You don't have to import any core libraries in order to declare an integer, right?

Are there any other kinds of types? Definitely. By using specific libraries like `math` or `collection`, you have access to more advanced types like `Point`, `Rectangle`, `HashMap`, and `Queue`. In this tutorial, however, we'll only focus on built-in types.

So here's a list of the entire built-in types you can find inside Dart:

- `num`, `int`, `double`
- `String`
- `bool`
- `List`
- `Set`
- `Map`
- `Runes`
- `Symbol`
- `Object`
- `Null`
- `Never`
- `dynamic`
- `void`
- `Future`
- `Stream`
- `Iterable`

We briefly discussed the majority of them in this tutorial over the last tutorials. We've actually talked about some of these built-in types: `Null`, `Object`, `Never`, and `dynamic` are not strange to us anymore. And you probably know that the `void` type indicates that a value is never used. However, types like `Future`, `Stream`, and `Iterable` will have their dedicated tutorials later on this course.

Having that said, let's go ahead and dive into the numbers type.

### Numbers: `num`, `int`, `double`

Now a really important aspect to be noted is that the class hierarchy containing the number class looks like this: the number class is minimally named `num`. As you can see, both `int` and `double` are subclasses of the `num` class, meaning that both `int` and `double` are subtypes of the `num` type.

This from an object-oriented aspect means a couple of things:

1. `int` and `double` are in fact numbers, meaning that the methods from inside the `num` class are completely accessible to both `int` and `double` types.
2. `int` and `double` are special enough to re-implement some of `num`'s existing methods by perhaps bringing some abstraction and extra functionalities to the base `num` class.
3. The `num` class (or should I say type) can host both `int` and `double` values. It's like a hybrid between these two, and the operators and methods from inside of it will work at the same time on both `int` and `double` types.

Having these in mind, let's move over to some practical examples. Note that by following the Effective Dart rules, local variables should be declared by using the `var` keyword. However, I deactivated this rule inside my `analysis_options.yaml` file so that you'll be able to see the types I'm declaring more clearly.

Now basically we all know what integers are—they hold numbers without a decimal point, right? We can declare an integer `a` by assigning it an integer literal. On the other hand, if a number includes a decimal, then it is a `double`. Nothing new until now.

So as expected, we can add, we can multiply, we can subtract our integer with another integer, and our double with another double. However, if we try and add our integer with a double, we can observe it's actually possible to do it. Why is it possible? Because at the end of the day, they're both numbers, and the arithmetic operators are defined inside the base `num` class.

But then you might ask: why is there a separate `int` and `double` types if `num` can handle all the operations with ease? Well, the reality is a little bit different. If I declare a `num` variable and assign it to an integer value, everything is correct until now, right? Well, can you tell me whether it's odd or even? Yes, you can. But can Dart tell me whether it's odd or even? No, because that would mean the `num` class would need to have the two methods called `isOdd` and `isEven` right inside of it. And what would prevent `num` not to implement that? Well, `num` class accepts both integers and double values. Now can you tell me whether a double is odd or even? No, because this question is only available for integers. So you see, this is why we also need to have two separate types for `int` and `double`.

So to sum up:

- You can declare a variable of type `num` whenever you want to use the functionalities that can be applied on both `int` and `double` values.
- Not to mention that obviously, if you declare a variable of type `num`, then that variable can switch between `int` and `double` values during the entire execution of your program, whereas when you declare it as an `int`, well it won't be able to hold `double` values for the rest of its time.

#### Important Number Methods

To shift the discussion a little bit, there are some important functions you need to extract from these classes that are really useful. You'll find yourself having to know these methods quite often during your development phase.

- **`parse`**: If you have a `String` and you want to quickly turn it into a `num`, `int`, or `double`, you can use the `parse` method just like this.
- **`toString`**: Vice versa, if you'd like to convert a number (`int` or `double`) into a `String`, you can use the `toString` method.
- **`clamp`**: Another interesting method that works on `num`s (and that means on both `int` and `double` variables) is the `clamp` method. `clamp` will be called on a value and it will project that between a lower and an upper value. This is useful when you have multiple incoming values that need to be set between two specific numbers.
- **`ceil`, `floor`, `round`**: Other useful methods are the `ceil`, `floor`, and `round` trio. All of them work on `num` variables. However, they're only useful on `double` values, and you'll realize that after we see what they're all about:
  - The `ceil` method returns the nearest integer that's not smaller than your current value.
  - The `floor` method returns the nearest integer that's not bigger than your current value.
  - The `round` method simply returns the nearest integer without any other restriction.
  As you can see, all of them return integer values. So if you were to find the nearest integer that's not smaller than your value for an integer value instead of a double, well logically the result will be the same integer value—and so is the result for the `floor` and `round` methods as well. So that's why they're only useful on `double` values.

#### Division Operators

Also, you need to take in mind that the default division operator `/` returns a `double` value. Therefore, if we divide `3` by `2`, we'll get exactly `1.5` and not `1` as you might be used to. If you'd want to receive only the truncated value of the result (which in our case is `1`), you need to use the truncating division operator `~/`.

Note that with the default division operator, since it returns a `double`, if you divide by zero, you can escape from retrieving a division by zero exception, since `double` types accept `Infinity` and `NaN` values, and that's what the result of that division will be. However, if you use the truncating division operator and divide by `0`, an exception will be thrown, since the `int` type does not support neither `Infinity` or `NaN` values.

Another quick thing to be noted is that all `num`, `int`, and `double` literals are constant values. We also need to talk a little bit about operators in these number sections, especially about the `++`, `--`, `+=`, `-=` operators, but I'll make sure to cover them in a separate video dedicated to all operators.

So I think this showed you pretty much all you needed to know about numbers in Dart. Therefore, let's move over to discussing the `String` type.

### Strings

Now strings, similar to numbers, are some of the most frequently used types in Dart language and especially in the Flutter framework. Everywhere you look, there will be a `String` displaying a text, and most of the time you'll find the string literals interpolating different expression values.

Strings at their core are a list of code units or characters. This `"hello"` string is actually a list of five elements (or should I say characters), and you can access its content individually by using the list access operator just like this.

One way to create a `String` object is by using **single quotes**. Another way you can do it is by using **double quotes**. Double quotes are especially useful when you'd have a string containing single quotes that need to be contained in the actual string, just like this. However, you can escape the string delimiter even in a single quote scenario by preceding with a backslash the quote you want to include in the string, just like in this example.

#### String Interpolation

Now we previously talked about interpolation in Dart. You can interpolate identifiers and expressions within the string content. In case of a single identifier, you can interpolate it by preceding it with a dollar sign (`$`). What the dollar sign actually does is call the `toString` method and concatenate the response within the existing string.

However, a really nice feature is that you can also interpolate expression values, and you can do that by wrapping up the expression with curly braces (`${}`), just like this. What actually happens under the hood is Dart evaluating the entire expression at first, retrieving its value, then calling the `toString` method on the value and concatenating the response within the existing string—all of these just by using this simple syntax.

#### String Concatenation

We should also talk about string concatenation now and how you can display a string on multiple lines. You can concatenate two strings really, really easy by using string literals one after another, or if you want to use identifiers, by using the `+` operator, just like this.

But what if you want to display this piece of string on another line? How do you signal this to Dart? Well, you can do it in two ways:

1. The first option would be to use the backslash and the newline character (`\n`). This way, whatever is after the delimiter will be set on a new line.
2. The second option would be to create a **multi-line string**. This can be done by using a triple quote with either single or double quotation marks, so that Dart will literally take into consideration all break lines in between by default and display the string appropriately.

However, one may ask: what if I literally want to display the backslash-n combination in a string? Is it possible? And yes, it is. You can always create an absolute pure string that will display everything inside of it by prefixing it with `r`, just like I showed you in the example on the screen right now.

One more thing to be noted about strings is that you can also express Unicode codes by using the `\u` delimiter. However, we'll talk more about this a little bit later in this tutorial when we'll get to the `Runes` type.

And in order to end this topic related to the `String` built-in type, you have to know that literal strings are constant values, of course, as long as any interpolated expression will end up evaluating in a constant value.

I think this sums up pretty much all you need to know about strings for now. Of course, we'll talk about all of its particularities like methods and regular expressions more in depth in future tutorials, but for now the foundation is what you should be focused on.

### Booleans

Moving on to the next built-in type: the `bool` type is definitely the easiest to understand, but at the same time it plays a really important role in Dart, and you'll find yourself using it many, many times. This is because only two predefined objects can be of type `bool`, and those are, as you guessed it, the boolean literals `true` and `false`. They can be used to denote truth and both are constant values.

However, you'll often find methods and expressions that evaluate to a boolean value, which is either `false` or `true`. To deviate from the subject a little bit for understanding purposes, the `if` statement itself actually works by accepting only expressions that will end up evaluating into boolean values. Therefore:

- It is completely legal to say `if (b)` when `b` is a boolean variable, since `b` can evaluate only in either `true` or `false`. This is actually equal to writing `if (b == true)`.
- It is legal to say `if (3 > 2)`, since this operator-defined expression returns a boolean value. This is equal to writing `if (3 > 2 == true)`.

However, you can't for example write `if (a)` when `a` is an integer just to check if `a` is not zero, or you can't write `if (name)` when `name` is a string just to check if the string is not empty. You can't even check if `if (passenger)` when `passenger` is a nullable type just to check if the passenger is not `null`. `if` statements only work with expressions that can certainly evaluate into a boolean.

So for the integer, you could write `if (a != 0)`. For the string, you could write `if (name.isNotEmpty)`. And for the null, you can simply write `if (passenger != null)`, because all of these evaluate into boolean values—they're either `true` or `false`.

I hope this pretty much sums up everything you need to know about boolean types for now. We'll get to them back into discussion once more when we'll tackle the Dart operator subject later on this course.

### Lists

It's time to move on to one of the most crucial types in Dart: `List`s. Lists are perhaps the most common collection in every programming language, and in Dart they denote an ordered group of objects.

If we go ahead and check the `List` class, you can observe it extends some kind of an `Iterable` class, which surprisingly or not, it's also a type. Now `Iterable` is definitely something that we'll discuss later on, since it's related to synchronous and asynchronous generators. But what you need to know for now about an `Iterable` object is that it is mainly a collection of elements that can be well iterated (traversed). A list can be iterated, so that's why it extends `Iterable`.

Dart lists use **zero-based indexing**, meaning that `0` is the index of the first value and `list.length - 1` is the index of the last value.

So at first, being an ordered group of objects, this shows us that a list is a **generic type**, meaning it can contain objects of multiple types. Well, yeah, if we go ahead and check out its class implementation, we can see from this universal type between angle brackets that it works with different types.

Therefore, for example, we have previously seen that we could create a list of integers holding integer values, or that we could create a list of booleans holding `true` or `false` values. And since all of these types are actually classes that can be actually instantiated into objects, we can have a list of our class `A` specifically containing objects instantiated from that class. The possibilities are endless.

But the real question now is: can a list contain objects of different types? For example, can we have a list containing an integer and a double? Well, the answer is yes. We can do that in two ways:

- By using object-oriented programming concepts
- Or as we learned in the previous tutorial, by using the `dynamic` keyword, which is going to set all types accordingly at runtime.

We have actually seen the first approach already in today's tutorial. We learned that both `int` and `double` are subtypes of the base type called `num`. Therefore, a type that can both represent these objects inside the list is `num`. So we could set the type of the list as being a `num`.

But what if we want a string literal too and a boolean literal? Well, in this case, we need to somehow find the type that is further at the top of the type tree and that can represent each and every one of them. We learned from the tutorial on null safety that the non-nullable top type is `Object`. So we could set the type of the list as being an `Object` if it contains non-nullable values. But what if we want a list to hold a `null` object also? Well, in that case, we also learned that if we want the mother of every type in Dart including `null`, we should use the nullable `Object?` type, because this type can literally represent any other type in Dart.

Now since our list holds a variety of different objects, it's absolutely our duty to make sure we properly cast them back to their right type in order to access their appropriate methods. You can see we can cast to a real type by using the `as` keyword.

What we also need to know is that we need to take double caution steps due to null safety:

- A list can be non-nullable and contain non-nullable objects inside of it.
- A list can be non-nullable but can contain nullable objects inside of it.
- A list can be nullable and contain non-nullable type objects inside of it.
- A list can be nullable but can also contain nullable type objects inside of it.

#### Creating Lists

And now while we're here, why don't we have a look at the basic ways on how to create a `List` object and assign it to a value in Dart, because there are some important key factors you need to take into consideration.

You can't create a `List` object anymore by using the default `List` constructor. This constructor was used to generate a list of a set length value by assigning all values inside of it with `null`, and you might realize that in null safety this would have been a huge threat. Therefore, the default `List` constructor is completely deprecated and shouldn't be used.

As an alternative:

- You can use the trusty list literals containing anything or even an empty list.
- Or you can use other specific constructors like `List.filled`, `List.empty`, `List.from`, or `List.generate`.

Note that some of these methods have a boolean `growable` field. A growable list means that the list length can grow after declaration, so it's up to you if you want that or not. The list literals are growable by default.

Lists are such a huge topic to cover, and I won't be able to do this in detail in today's video since it will literally take me ages. However, here's some of the most important features arising from lists and collections in general.

#### Spread Operator

Dart uses what's called a **spread operator** denoted by three consecutive dots (`...`), and the **null-aware spread operator** denoted by the same three consecutive dots followed by a question mark (`...?`), to provide a really efficient way to insert multiple values into a collection.

But wait, Wicked, you barely introduced us to the single dot, and then you're telling us about three consecutive dots. What about two consecutive dots? Is that even a thing in Dart? And yes, fortunately it is. And since you asked for it, let me give you a quick overview of all the dots. I know it's not really related to Dart built-in types, but they are really useful to know when talking about lists, collections, and objects in general.

#### The Dot Operators

We'll start with the **dot operator** (`.`) and the **null-aware dot operator** (`?.`). You can use this dot operator on an object to access class fields and methods. You must already know this from other programming languages—it's pretty basic stuff. The null-aware dot operator precedes the dot with a question mark and makes sure to always access the fields or methods only when the caller is not `null`. It's like writing a condition: if something is not `null`, then call the function on that. You should however not mix this up with the exclamation mark followed by a dot (`!.`). The latter forces Dart to call the method no matter what, and it is used when the analyzer is in doubt that the value you're calling it on may be `null`, but you're 100% sure it isn't.

Let's continue with the **cascade operator** (`..`) and the **null-aware cascade operator** (`?..`). This operator, as its name implies, is used to call multiple methods or fields on an object just like a cascade, one after another. What do I mean by that? Let's say we have a list `list = [1, 0, 2]`. For example, we want to sort this list, to reverse it, to add the content of another list to it, then to sort it again, then perhaps I want to add one to each of the elements, sort them again, and then print the list.

If you have to do this normally, you'd simply call all these methods one after another, line after line, right? Well, you can do this in a much simpler way by using the cascade operator and place all methods one after the other, just like this.

However, note one really, really important difference. In the first example, our list at the end contained the correct 1 to 6 values. In the cascade alternative, however, we ended up with values from 0 to 5. Can you look at both approaches and notice where the error is? If you set at the `map` function, you were definitely right. You see, the `sort` and `addAll` methods are functions returning `void`. This means in this case that they're mutating the object they're calling the methods with directly on the go—our list is getting changed on the fly. However, the `map` method generates an iterable from our list by applying the changes to each element. So we actually need to assign the new value to our list, just as we did in the normal example. Not only that, but we also need to convert it to a list by using the `toList` method, since as we said, by default the `map` returns an `Iterable` object.

So in our case, when using the cascade operator, we're just creating the list but we ain't assigning it to anything, therefore losing it. The thing is that whenever you see methods that will return something that needs to be reassigned to your object, you need to use the default `.` operator and use the already existing assignment process to do the job. But as we can see, the analyzer screams that we can't call the `map` method on `void`, and that's completely true because we don't want to call it on the `addAll` method, but rather on the entire generated list until now. And how can we do that? Well, we must surround the current generated list with parentheses and call the `map` method on the parenthesis instead.

What we're essentially doing here is creating a temporary list, then calling the `map` on that list generating an iterable, then we can call the `toList` method to switch back to it as being a list again, and then after all we're finally assigning the temporary list to our variable. If we print the list, we'll see that the lists are indeed identical now. And voila—I hope you understood in big words how you can use the cascade operator efficiently.

I guess the null-aware cascade operator's job is self-explanatory by now.

#### Spread Operator (Continued)

Finally, we need to talk about the **spread operator** (`...`) and also the **null-aware spread operator** (`...?`). Notice that the null-aware spread operator, compared to the previous two, had its question mark placed at the end—only God and Dart devs know why that is. I guess it just looks better compared to the previous two.

So for example, if we have three lists and you want to quickly insert all values from the first two of them to the last one, you can use the spread operator just like this. This is equivalent to writing `list3.addAll(list2); list3.addAll(list1);`.

And speaking on the null-aware spread operator, as we saw before, it happens that the list you want to insert can be `null`. Well, in that case, we need to make sure it won't get inserted into our list, so we postfix the spread operator with a question mark.

#### Collection If and For

Finally, we're moving on to another great feature Dart offers for lists: **collection if** and **collection for**, which you can use to build the content from inside of them using conditionals and repetition.

Let's say we have a list containing the menu of a website. We want the "Offers" tab to show up only when the `salesActive` boolean is `true`. So we can easily do this by using the collection `if` syntax. And perhaps if you have more than one tab to add in the menu, you can use the collection `for` syntax similarly, just like this. As you can see, we can actually link them together and create some really interesting logic right inside the constructor of a list. How amazing is that?

And so that I won't forget: compared to numbers, strings, and booleans, list literals are not constant by default. However, you can make them compile-time constants by preceding them with the `const` keyword, as we have learned in the previous tutorial.

The `List` type has many handy methods for manipulating and creating lists. However, as I said, these will be covered up in detail later on this course. For now, I think you get the idea on how lists work.

### Sets

It's time to move on to another collection type: `Set`s. Sets are actually pretty similar to lists to some extent. However, they come with two major differences:

- While lists, as we saw, were ordered and could contain multiple identical values inside, sets are **unordered collections of unique items**.

So if we create an empty list and add four values inside of it, as you can see, even though two of them were the same, they've been added without hesitation. What's worth noting is the order is actually the same as we coded them. If we tried the same sequence for an empty set, you can see you will end up with only three values since two of them were identical. And what's also worth mentioning is that the order on how we added them still persisted. That's indeed the case in this scenario, but I can guarantee the order won't always be the same with other types of sets, because we simply don't have any access operator like we had in the case of lists.

#### Creating Sets

Now a really important thing to be noted is what are the basic ways on how you can create a `Set`. Well, similarly to the basic ways on how you can create a list, a set is also a generic type, so the way we create it will be pretty similar. However, there are some subtle differences you need to take in mind:

1. Compared to lists, you can create a set by using the default `Set` constructor, since this actually creates just an empty set with no values in it.
2. You can create it by explicitly mentioning its type and its generic type with or without an empty set literal.
3. You can create it by using `var` to infer the type, but you must assign it to a non-empty set literal.
4. Last but not least, you can create it by using `var` to infer the type with an empty set literal, but with its specific type annotating it.

So then you might wonder: why can't we declare it by typing `var set = {}`? In the case of `var set = {1, 2, 3}`, we could do that. Why isn't it possible here? Let's find out why. What happens when we type in `var set = {}`? Well, we can notice that the set identifier was set to a type of `Map` instead of a type of `Set`. Why does this happen? In Dart, the syntax for map literals is quite identical to the one for set literals. The thing is that map literals came first (were developed first), therefore the curly braces alone default to the `Map` type. So in order to set the type to a `Set`, we need to help the analyzer by giving him some hints that we want a set instead of a map, and we saw those scenes in the examples before.

Apart from that, a set is pretty much identical to a list. I mean, you can still add elements to the set by using the `add` method, or multiple elements from another iterable sequences by using the `addAll` function. Sets also support spread operators and collection `if` and `for` just like lists do. And similar to lists, in order to create a set that's a compile-time constant, we use `const` before the set literal.

But then one may ask: are sets all that useful compared to lists? Well, they really are, because you can intersect them with other sets, join them with other sets, calculate the union between two sets, etc. You know, this kind of mathematical operations you learned on sets can be really useful for specific tasks.

### Maps

And having all of this said, it's time to move on to the `Map` type. Since we previously brought it into discussion, even though they have the same literal syntax as sets, maps don't really look anything like sets. In Dart, a `Map` is an object that associates keys and values. Both keys and values can be any type of object. Therefore, maps, compared to lists and sets, don't have only one type between angle brackets, but rather two: one for the type of the key and one for the type of the value. Each key must be unique and occurs only once, but you can use the same value multiple times.

If you're familiar with JSON, well this is exactly what a map is in Dart.

#### Creating Maps

There are several ways on how you can create a `Map` object and assign it to a map variable:

1. Compared to a set, you can actually declare a map by directly writing `var map = {}`, since as we've discussed, this is the default literal for maps.
2. You can do it by assigning a variable to a map literal and then by manually inputting its keys and values. Know that you can assign a key to a value by using the colon operator (`:`).
3. You can do it by using the default `Map` constructor, since compared to the default `List` constructor, all it does is create an empty map. Then you can easily assign specific keys to their values.

Now having this said, we have a couple more things to discuss. Since this is a key-value collection, what is it going to happen if you want to access a key that isn't in a map? Well, that will return `null`. Therefore, in order to avoid any null exceptions that may arise when calling something on a `null` value, the map index operator is nullable. It's required that you use the exclamation mark to denote that you're 100% sure the value you're retrieving is safe to call other fields or methods.

Another thing you need to know is that, similar to lists and sets, you can also add entries to a map even after you declare it by using the `addEntry` method, just like I'm showing you on the screen right now.

Maps also support spread operators and collection `if` and `for` just like lists and sets do. You might not realize it now, but I can tell you from experience, you're going to use maps a lot during your development workflow, since they're basically the go-to option on how to store perhaps a retrieved JSON from an API.

And having this said, I think this sums up everything you need to know about maps, at least for now.

### Runes

It's finally time to move on to a not-so-well-known Dart built-in type. Have you ever heard about the `Runes` type? If not, stay tuned because we're going to cover it right now. Basically, `Runes` are a collection formed out of all Unicode decimal code points of a string. A code point is an integer value that uniquely identifies a given Unicode character from inside a string.

What I haven't told you when we talked about strings was that a Dart string is a sequence of UTF-16 code units. A code unit is the unit of storage of an encoded code point. UTF-16 means that the code point of a Unicode character has been encoded to a 16-bit code unit. Then the code point is a hexadecimal number. What this basically means is that in Dart, every string is split between characters, and each of these characters has a hexadecimal code point behind the scenes. In Dart, a string is no more than a list of these hexadecimal code points.

So if we create a variable and link it to a `Runes` object with a `"hello"` string, if we print it, we'll actually see the UTF-16 code points of that string, however converted into a decimal code point. In order to see its hexadecimal values, we can call this method and set the 16-bit as a base, then pad it to the left so that it will always be 4 characters long. And in order to call it on all elements from inside the `Runes` list, we can use the `map` method. If we print this, you can see these are the unicodes for each of our characters inside our string.

What's even more amazing is that Dart offers a way on how to interpolate these unicodes inside a string by using the `\u` delimiter with the help of curly braces. So instead of writing `"hello"`, we can actually write this sequence of Unicode codes, and if we print this string, we can actually see it prints the exact same string as before.

Well, after having this said, you might say that you won't be ever using this, and yeah, you might be 100% right about that. However, it's a really nice thing that you know and understand how strings work in Dart, and how you can manually input any hexadecimal Unicode code point you'll find on the internet—and that's including emojis—directly into your string. So have fun experimenting and testing what you can create with Dart.

It is finally time to end this long tutorial on Dart built-in types. I hope you have at least a strong foundation on how to start using all of them. In the next tutorial, we'll move over to the next station on this Dart language tour, and that is the Dart function station, in which we'll learn everything about functions, parameters, and return types.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Dart Functions

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. In this tutorial, we're going to hop on the Flutterly train and move over to the next important station of our Dart language tour, and that is Dart functions. So without further ado, let's get right into it.

Now over the last tutorials, we learned that everything in Dart is more or less an object instantiated from its own class. That is because Dart refers to itself as being a true object-oriented programming language. And since today we'll be talking about Dart functions, you need to know that Dart functions are actually, as expected, objects—objects having a type, a class from which they're getting instantiated. This type is called `Function` and can be found in the core libraries of Dart.

We may conclude from this that the `Function` type, similarly to `int`, `double`, `String`, and `List`, is still a built-in type. Since functions are also objects, this means a couple of amazing things:

1. You can assign a function to a variable.
2. You can pass a function as an argument to other functions.
3. You can return a function from another function.

### Assigning Functions to Variables

Let's start with the first one. I'll assume everyone already knows what a function is. For demonstration purposes, we can create a sample one right here with a single argument `a` returning an `int` type with the value of `a`. As I said, let's assign it to a variable.

Now I want you to pay a little bit more attention to what I'm going to show you. You might be tempted to assign this to the variable—this actually means that the returning value of the function will be assigned to the variable. In our case, the value of our `a` argument. We don't want that. We actually want the function object we created to be assigned to the variable. So we'll only have to use the name of the function here, but fixing the name of the function with parentheses will actually call the function. Now the variable `functionObject` holds a reference to our first function object.

It's also important to know what the type of this variable is. What do you think? What you'll see is pretty interesting. As the type of this variable is not only the `Function` type, but rather the types of the entire header of our function—containing the return type, the function type, and the parameters type. For now it's quite complex, but you'll get used to it during this tutorial.

### Passing Functions as Arguments

So we established that we can assign them to variables. And since you can do that, you can also pass a function as an argument to other functions, just like with any other variable. For example, if we create another function called `second`, we want this `f` argument to have the type of our created function, so we'll just have to write that inside. What we want to do is to actually call the function we passed as a variable and print its output.

So how can we do that? Well, we can call the function a variable is pointing towards by writing `variable.call()`, or even simpler, just by using the default call parentheses on the variable. Don't forget to also set the `a` parameter of our argument function. Actually, we can also send this as an argument to this function and use it directly just like this. Now if we run the `second` function, we'll notice that our program prints the value we call the function with, and that is just as expected.

### Returning Functions

And thirdly, as with any other type, we can also return a function from another function. But more about this later on this tutorial.

### Return Types: `void` and Arrow Syntax

Now if we take a look at this function we wrote, you notice that it returns a type of `void`. What you need to understand is that all Dart functions return a value. As in our case, if no return value is specified, then by default the statement `return null;` is implicitly appended at the end of the function body. This can be dangerous from a null safety perspective, right? Yes, but that's why we're returning a type of `void`. The `void` type actually means that the value the function is returning won't be ever used. Therefore, if we use the dot operator on the result of this function, we'll see that the Dart analyzer doesn't have any suggestions for us, since we can't call anything on a value of type `void`.

And now if we take a look at the first function we wrote, we will be able to see that it just contains one return expression, and that is `return a;`. Dart comes with a very handy shorthand syntax for this case. So whenever you have something like this returning a single expression, you can use the **arrow syntax** instead, just like this. The `return a;` syntax from our example just turned into this arrow syntax.

One thing to be noted is that only an **expression** can be set between the arrow and the semicolon. An expression, just as we learned in the previous tutorial, is something that evaluates into another thing. So you can't have an `if` statement here, for example. But you can use a conditional expression like this:

```dart
int isOdd(int a) => a.isOdd ? 1 : 0;
```

And don't worry if you don't understand this syntax—we'll talk more about it in the operators tutorial coming up next in this entire course. This basically means: if `a` is odd, then `1`, else `0`. So you see, in both cases this expression evaluates into something.

### Anonymous Functions (Lambdas/Closures)

Now before we get into discussing all kinds of parameters a function could take, let's switch this discussion into another really, really important topic, and that is **anonymous functions**. You see, until now we're used to creating named functions, since well, most of the functions you'll ever play with will be indeed named. However, when passing a function as an argument to another function, do you really need to create a separate function, set it a name, and then send the name as the parameter? No. For these specific cases, anonymous functions were created. You'll often hear about them as being lambdas or closures.

Anonymous functions are functions that don't require a name. All they need is the parameters list and the code block denoting the body of the function.

So let's take the `List.map` function as an example, because `List.map` takes in a function as its parameter. We'll create a list of strings, and what we want to do is to uppercase every item of this list by using the `map` function. So if we write `list.map`, you'll see that by default Dart already created the sample closure for us. The `map` function will apply a closure for each element of type `String` set as a parameter, and as we can see, this closure will return a value of `T`, which in our case will be the uppercased string.

So let's say we don't want to use anonymous functions. How can we do it instead? Well, we'd have to create a function. Let's name it `applyUppercaseChanges`. This function will take a `String` value as a parameter and return the uppercase string just like this. And now since we have a name for this function, we can actually pass it as an argument to the `map` function above. If we print the list, we'll see everything works pretty much fine.

However, for little tasks like this, it's not necessary to create a separate function. We could use an anonymous function just like this instead. So our closure will have to take in a `String` value, and we need to mark it as a parameter. The `String` type is optional—you don't have to set it, but for learning purposes I leave it on for the moment, so that you'll understand that this is actually the parameters list of the anonymous function.

Now all we need to code is the function body, so we can open up the curly brackets and return the uppercase parameter we retrieved from the parameters list by calling `s.toUpperCase()`. And voila, you have written yourself an anonymous function. Since we have a single return expression inside the function body, we can write it with a shorthand arrow syntax just like this. Therefore, you can notice by yourself how big of a difference anonymous functions bring in terms of making the code more readable and easier to understand.

What I can recommend to you is to focus on these anonymous functions as much as possible, because you'll need to deal with them many, many times, especially when developing Flutter apps and working with the widget tree. Anonymous functions and parameters are some of the most crucial things to be understood. Without them, you're simply going to get stuck at some point and your learning curve will stagnate.

This is actually the reason why some people don't seem to understand in Flutter that `this.context` is not the same as `context` right here, even though they have the same names. And you'll know that it's true if you understood anonymous functions. This is just a random name—the name of the parameter for the closure could be of any random name, and it can only be used inside the body of this closure. As we previously saw with our example, it has absolutely nothing in common with the above parameter. However, those that haven't paid much attention to this topic will have a hard time understanding Flutter and will face build context related issues later on.

### Function Parameters

Having that said, let's move over to the other really important sub-topic that you need to understand about functions, and that is **parameters**. In Dart, you'll find four types of parameters:

1. **Required positional**
2. **Optional positional**
3. **Required named**
4. **Optional named**

I'll make sure to discuss each and every type of function parameters.

#### Required Positional Parameters

Let's begin with the first one. Required positional parameters are just the standard parameters you might be used to from other programming languages. They are simply enumerated between the header's round brackets. They are called positional because the order in which you write them matters. When you call this function somewhere in your code, you need to really make sure you pass the right values to the specific parameters.

This is why I don't kind of like these parameters. They seem really old-school from back when I was practicing the C language. I absolutely hate having a huge list of parameters and perhaps having to go back to where I implemented the function to see the order in which I wrote them, just to make sure I set the variables the correct way. It's really frustrating. They are called required positional parameters because all of these must be set when the function gets called; otherwise you'll get an analyzer error.

#### Optional Positional Parameters

Optional positional parameters are kind of the same thing, since they're also positional parameters, so the order matters. But this time they're optional, so you don't have to set their values when calling the function, or you could just set some of them and leave the rest unset. You can define optional positional parameters by declaring them between square brackets (`[]`), just like here.

However, a really important thing to be noted here regarding null safety is that when executing this function, these parameters need to have a default value, right? And if none is provided, then Dart will assign them a value of `null`. This is absolutely not safe from a null safety perspective, since this might be non-nullable as in our case. So the thing is that every time you use optional positional parameters and they're not nullable, you need to assign them with a default value, just like this. Or you could just make them nullable so that Dart can assign them to `null` by default.

#### Required Named Parameters

Moving on to one of my favorite type of parameters: **required and optional named parameters** are literally the best thing that could ever happen to function parameters. This actually solves the issue I was talking about earlier regarding positional parameters. Well, in the case of named parameters, when calling the function, you'll be able to see which parameter you're setting to what value. The order in which you'll declare them or set them doesn't even matter, since all you have to do is to assign the parameter to the right value—plain and simple. How amazing is that?

Named parameters are such a blessing to be honest, and are actually the huge foundation of Flutter widgets, since all these fields you're seeing here in Flutter are just named parameters from inside the constructor function of their specific classes.

So as you saw, you can declare named parameters by surrounding them with curly brackets (`{}`), and you can assign them in the function call by using the colon operator (`:`). However, you might notice we have this `required` keyword here and here. You need to know that named parameters are optional by default, so you can only set the ones you want. You can make them to be required by using the `required` keyword. So a lesson to be learned from this is that you can have required and optional named parameters between these curly brackets, and the same null safety rules applies to the optional named parameters too—they need to have a default value if they're not nullable.

In perspective, you can't have required positional parameters between square brackets, as required positional parameters are set outside of them. Therefore, having this said, you need to learn the following parameter rule in Dart:

**A function can have any number of required positional parameters declared first, and these can be followed either by any number of named parameters between curly brackets (whether they're optional or required), or by any number of optional positional parameters, but certainly not both at the same time.**

What I can recommend is: stick to the named parameters all the way, whether required or optional, because they're really easy to understand and use, and can highly increase the efficiency in the development workflow.

### Lexical Scope and Closures

Now that we discussed all types of parameters in detail, it's time to focus on the **lexical scope**. As we've previously talked before, in Dart the scope of a variable is actually determined by the curly brackets of a function. We can obviously have multiple nested functions like `void a()`, `void b()`, and `void c()` inside the `main` function.

- If we declare a top-level variable, then that variable is available inside any of these methods, since it doesn't have a bound scope.
- If we declare a variable `a` var inside the `a` function, then that variable is only available inside the function scope denoted by the curly brackets. Therefore, you won't for example be able to access it in the `main` function above.
- If we declare a variable `b` var inside the `b` function, then that variable is only available inside the scope of function `b`. It won't be available in function `a`, but the `a` variable is still accessible inside the function `b`, since `a`'s lexical scope incorporates `b`'s lexical scope.

I hope you get the idea here—it's pretty easy to understand, right?

Now I introduce this lexical scope so that I can tell you that a local variable declared in a scope will only exist within that scope. Therefore, after the function has been perhaps called, the local variable is literally gone.

Oh, and I forgot to tell you when we were talking about function parameters: a function parameter is just a local variable inside the scope of that function that will get initialized with the function call. That's all. They're not available outside the scope of that function.

But what do you think is going to happen in this case when a function's result depends on a variable from another function? We learned that any function is an object, so it makes sense that we can have a function returning another function, right? So let's look at the following example.

We have a function called `makeCar` that will return another function. Right inside the scope of our `makeCar` function, we actually have two variables: the `make` parameter and the `engine` local variable. As you can see, since the closure below is in the same scope as `makeCar`, it has access to both the `make` and `engine` variables, as well as its own parameter called `model`.

Therefore, as we've discussed, you may think that if we call this `makeCar` function and assign it to a variable, then after it finishes executing, the local variables inside of it—namely the `make` and the `engine`—will be completely gone. But Dart knows that this variable holds a reference to the closure containing all the previous variables, so even though that function exited its execution process, they still exist. You'll notice that by calling the `car` variable, that will make the closure to be called with the `"M5"` model parameter. As you can see, the program successfully printed every parameter without a miss.

So what you need to understand about a **lexical closure** is that it is a function object that has access to variables from its lexical scope even when it's used outside of its original scope, just as we previously saw.

### Callable Classes

And having this said, it's time to move on to what I wanted to show you last before we end up with this tutorial. If you ever created a class that you wanted to be called like a function, all you have to do is to implement the `call` method inside that class, just like this. Whenever you'll create an instance of that class and assign it to a variable, now you can literally call that class as a function by using the default parentheses, and voila—you now have a callable class.

Or even more interesting than that, you can double-call the `A` class: the first call will be for the constructor and will create the `A` object, and the second one will be for the `call` method. How cool is that? I bet you haven't seen this syntax before.

Having that said, it is finally time to end this tutorial on Dart functions. I hope you understood them in great detail. In the next tutorial, we'll move over to the next station on this Dart language tour in which we'll discuss all Dart operators.

As always, if you liked this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Dart Operators

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. I hope you're doing really well. In this tutorial, we're going to hop on the Flutterly train and move over to the next important station of our Dart language tour, and that is Dart operators. So without further ado, let's get right into it.

Having in mind that in the previous tutorials we learned everything about Dart variables, types, and functions, now it's finally time to glass over Dart operators. What you actually need to understand at first is that the majority of the operators that we're going to discuss today are no more than functions.

It may seem a little bit strange at first, but take a look at the `num` class for example. You can clearly see that `+`, `-`, `/`, and `*` operators are basically special functions having their names set to the specific operator sign. The `+` operator for example takes two operands: the one calling it and the one that wants to be added to the caller, denoted by the `other` parameter here.

One thing to be extracted from here is that for operators that take two operands, the leftmost operand determines which method is used. For example, if we have an integer variable `a` and a double variable `b`, if we call the `+` operator by writing `a + b`, then the `+` function that is going to be called is the one from inside the `int` class, since that's the leftmost operand. In our case though, both types extend `num`, so it doesn't really matter since the `num` class implements the `+` operator, because calling `a + b` or `b + a` will eventually call the same method from inside the `num` class.

However, if you have something like these two classes both having their own specific `+` operator, you can see that if I call `a + b`, the program uses the `+` operator from class `A`, and if I call `b + a`, it uses the one from the `B` class, highlighting what I said earlier. Think of these operators as being written like this: `a.+(b)` and `b.+(a)`, since that's what is actually happening in the background—both objects are accessing their own `+` method via the dot operator.

### Operator Precedence

So having this in mind, let's glance over all the operators that we're going to discuss today. These are actually all the operators Dart supports, and if you pause the video, you'll notice that most of them have been already used and covered in previous tutorials. Each of these operators can be split between multiple categories so that will facilitate the learning process. We can see arithmetic operators, relational operators, equality operators, and so on and so forth.

Nevertheless, in order to make this tutorial not boring at all, for each category of operators I'll only discuss the important things you need to know, because well, I guess you already know how to use the `+` operator to add two integers, right?

Before we get started, there's still one more thing to be mentioned about the order in which the operators are displayed here. Each operator has higher precedence than the operators in the rows that follow it. So for example, if we have this quite unreadable but correct line of code, we can deduce the order in which each operation is executed by looking at the table. We can see that first and foremost, Dart is going to use the unary postfix list access operator to retrieve the value from the list at the specific index. Then it will calculate all multiplicative arithmetic operations, then additive ones, then it will take a look at the relations and equality operators, then it will calculate the expressions by using the logical operators, and then only at the end, when the entire expression is calculated, the resulting value is assigned to the variable.

By surrounding specific expressions with parentheses, you can tell Dart to evaluate those first. Now you heard me a lot of times talking about expressions, but what are expressions? Well, when we use operators, we actually create expressions. Adding two values by using the `+` operator creates an expression. Comparing the equality of two variables by using the `==` operator creates also an expression. Even assigning a variable to another variable creates an expression. Everywhere you'll see operators, you'll also see expressions.

### Arithmetic Operators

Finally, after having this set, let's get to the first type of operators you'll find inside Dart: **arithmetic operators**. I'm displaying each and every one of them on the screen right now, and from what I can deduce, you should be already familiar with each and every one of these since we used them a lot in the previous tutorials.

In this section, I want to discuss the division and modulus operators first. So when dividing two numbers that are not divisible, you have two choices:

- You either retrieve the `double` value resulting from the division by using this divide operator `/`.
- Or what you could do is retrieve the integer part plus the remainder part of this division by using the `~/` operator and the `%` operator denoting the modulo operation.

In this case, `7 ~/ 2` equals an integer of `3` and a remainder of `1`, since `3 * 2 + 1 = 7`.

#### Increment and Decrement Operators

Another important fact to be discussed about arithmetic operators is that Dart supports both **prefix** and **postfix** increment and decrement operators. Take a look at the following example. If we have an integer value `a = 5` and we sequentially call `a++`, then print the value of `a`, then call `++a` and print again the value of `a`, we shall see that `a` got incremented twice—once to `6` and once to `7`. So if we assign these values to two variables `a1` and `a2` and print them again, we shall see the same result, right? Well, as you can observe, it's not like that. It seems like it didn't increment for the first time, but it did for the second time. Pretty strange, right?

What `a++` actually does is that it first assigns the value to the variable, then only after that it increments it. Whereas `++a` increments the `a` value at first and only then it assigns it to the variable. This is really important to be taking in mind, and this is what actually happened in our case: Dart assigned the `a1` variable to the current value of `a`, which was `5`, then it incremented the value of `a` to `6`—a step which we cannot see in the code, unfortunately. Then when we called `++a`, Dart incremented the current value at first (which is `6`) and took the result of `7` and assigned it to the variable.

The same thing applies with the `--` operator as well, and I think this is pretty much everything you need to know about these arithmetic operators.

### Equality and Relational Operators

It's time to move on to the next category: **equality and relational operators**. Here's the list of all operators in this category—these are for the equality (`==`, `!=`) and these are relational (`>`, `<`, `>=`, `<=`). I'm sure all of you know what greater and less than means when comparing two integers for example, so I'm not going to get deeply into that.

What I want to discuss however is how Dart calculates the equality of two objects by default. In Dart, two objects are equal if and only if they point to the same object in memory. So if we have two integers both holding the same value of `2`, they are equal because, as we have previously learned, `2` is a constant value object. Therefore, it doesn't matter how many times we'll instantiate it, it will always be the same constant instance.

However, if we instantiate two lists holding the same values, we learned that these are not constant lists unless we prefix them with the `const` keyword. So comparing `list1` with `list2` will end up in a `false` value.

One function that checks whether two references are pointing to the same object is `identical()`. And by default in Dart, the `==` operator is performing the same as this `identical` function. So then why are two methods doing the same thing in Dart? Well, because compared to the `identical` method, which will always check whether two references are pointing to the same object, the `==` operator can be overridden in specific cases.

For example, if we have a class `A` holding two values of integers, if we create two instances of `A` with the same values inside and check whether they're equal, you'll see that both `identical` and `==` operator return `false`, because indeed they're holding references to two completely different objects in memory. But in this case, we may want the `==` operator to return `true` if two instances have the same integer values inside.

By using the VS Code Dart Data Class Generator plugin, we can override the `==` operator really, really easy by hitting `Ctrl+.` and choosing "Generate equality" without any hassle. The plugin automatically generated the overridden `==` operator. When overriding this operator, we also need to override the `hashCode` getter, and you can see that the plugin takes care of that too, like storing the hashcodes of all fields all together. The generated code is even optimized, since there's no need to check whether the values inside are equal if it detects they point to the same object in memory by default.

Now if we check if these two objects are equal and identical again, we can see that thanks to the overridden `==` operator, they are equal—since what Dart does now is compare the values from inside of it—but they're definitely not identical because they're not pointing to the same object in memory.

We can optimize this code even more by turning this class into a constant one with a constant constructor. Now if we run the program again, we'll see that those objects are equal and identical at the same time.

And a quick tip I can give you when you want to implement this equality in a more neat way is that you can use the `equatable` package as a dependency to your package. So get the `equatable` package, then all you need to do is to extend your class with it, import the package at the top, and then as you can see, overwrite the `props` list. The `props` list represent the fields from inside your class that you want to be compared inside the `==` operator function. So we'll pass both variables, since we want two objects to be equal only if they have the same values set to `a` and `b`. If we run the program again, we actually received the same result as before, but this time the code looks more structured and much easier to read and understand.

Having this said, I hope you understood how Dart compares objects by default and how you can override the equality operator in order to compare your objects field by field.

### Type Test Operators

It's now time to move to the next category: the **type test operators**. This is a really important one, so make sure you pay as much attention as possible. There are three operators in this section, and all are equally as important. So let's cover each one of them right away.

- **`as`**: The `as` keyword is used most of the time to cast a type to another type. However, it has another functionality serving as the keyword preceding library prefixes. So when you want to have an alias for an imported library, you can write `import 'math.dart' as math;` and access the library by using that specific alias.

Now let's talk a little bit about the typecast functionality. You might remember when I told you that you can have a list of multiple objects of any type, right? Well, what if you want to access the specific methods from inside each of these individual type objects? What does Dart currently know is that each of the objects inside a list are of a nullable type `Object`. So we need to specifically cast each object we need to the right type. We can do that by using the `as` operator, just like you can see on the screen right now.

But there's one potential issue with that, because you should use the `as` typecast only when you are 100% sure that the object you're casting to is indeed of a correct subtype. If the object can't be cast to that type, you'll end up with a typecast exception. So if you're not 100% sure that an object is of the type you want to cast to, Dart comes with another two important operators.

- **`is`** and **`is!`**: The `is` operator returns `true` only if the object is of the specified type. For example, instead of typecasting each of the values to their type, we could iterate through the list by using `forEach`, and for each element we can check if it's of type `int`, `double`, `String`, and so on and so forth, by using the `is` operator. Note that Dart is smart enough to automatically convert the element to the right type inside the scope of the `if` statement, so that you will be able to access the specific methods directly. And I think you can imagine by yourself that the `is!` operator does the complete opposite, meaning it evaluates to `true` only if the object doesn't have the specified type.

### Assignment Operators

It's finally time to move on to another category: the **assignment operators**. Now I'm sure a lot of you already know what the `=` operator does, so I'm not going to bother you with that. However, I can bet a lot of you didn't know that you have a shorthand syntax for whenever you want to assign a value to a variable only if the variable hasn't been assigned yet (i.e., it's `null`). You can do that by prefixing the equal operator with two question marks (`??=`), just like this. This is quite useful when you have an object that you don't want to instantiate multiple times.

Now we have previously seen in the arithmetic operator section that you can increment a value quickly by writing `a++` or `++a`. Those are great when you want to quickly increment by 1. But what if you want to increment by 3 and you don't want to use the long syntax like `a = a + 3`? If that's the case, you can use compound assignment operators, one of them being `+=` to do it. So you can write `a += 3`, and pay attention because this is equal to writing `a = a + 3` or `++a + ++a + ++a` and not `a++ + a++ + a++`—remember the latter assigns the value before incrementing it.

There are a bunch of compound assignment operators like `-=`, `/=`, `%=`, `*=`, and you can even use the bitwise and shift operators with those. But we'll talk about them a little bit later on.

### Logical Operators

Now let's talk a little bit about **logical operators**. These are some operators you'll find yourself using most of the time, especially when you want to combine multiple boolean expressions one after another. So yeah, one thing to be noted here is that they only work on expressions that evaluate into boolean values. The exclamation mark before an expression inverts it—i.e., changes `false` to `true` and `true` to `false`. You can see that the logical OR and AND operators have double vertical slashes (`||`) and double ampersands (`&&`). Note that in Dart, there are also operators having only one vertical slash (`|`) and one ampersand (`&`)—those are bit operators.

### Bitwise Operators

So let's talk about them up next. Say for example we have an integer `a` initialized with `6`. This in binary code is written like `0110`, because 2 to the power of 1 is 2 plus 2 to the power of 2 is 4—2 + 4 = 6, which is our value. And let's say we have another value `b` which is equal to `5`. This is equal to `0101` in binary code, having the same calculations in mind.

- If we apply the AND operator (`&`) between them, then the result will be `0100`, which is equal to `4`.
- If we apply the OR operator (`|`) between them, then the result will be `0111`, which is equal to `7`.
- If we apply the XOR operator (`^`) between them, the result will be `0011`, which is equal to `3`.
- We can also apply the left shift operator (`<<`) on `a`, then the result will be `1100`, which is equal to `12`.
- And if we apply the right shift operator (`>>`) on our `a` value, then the result will be `0011`, which is `3`.
- We can also find the unary bitwise complement of a number by prefixing it with a tilde (`~`).

Bit operators can be really useful in some situations when you want to calculate values really fast. However, I find myself using the solutions to these situations from Stack Overflow.

### Conditional Expressions

Now it's time to move on to **conditional expressions**, because these are one of the most important time-saving techniques you'll ever use inside Dart and Flutter during your development workflow. That is because instead of writing a function like this with an `if-else` statement, you can have something like this. So everywhere you want to use an `if-else` simple statement like this, you can use this conditional expression: if this condition is true, then it will evaluate the first expression, and if it's false, it will evaluate the second expression after the colon operator.

What's even cooler is that if you want to write something like this, you have a much cleaner way to write it, and that is this: in this case, if `expression1` evaluation is not `null`, it returns its evaluation; otherwise, it evaluates and returns the value of `expression2`. I mean, from this entire function we initially wrote, we arrived at this shorthand really cool alternative.

There are a couple of more operators to cover, but I'm sure you already know them by now since I explained them bit by bit during the built-in type tutorial. So make sure to revisit it by clicking the card in the top right corner of the screen.

Having that said, it is finally time to end this tutorial on Dart operators. I hope you understood them in great detail. In the next tutorial, we'll move over to the next station on this Dart language tour in which we'll discuss all the control flow statements in Dart.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Control Flow Statements

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. I hope you're having a great day. In this tutorial, we're going to hop on the Flutterly train and move over to the next important station of our Dart language tour, and that is Dart control flow statements. So without further ado, let's get right into it.

Now in order to talk about control flow statements, we first need to see what I mean by saying "the flow of an application." So we learned from previous tutorials that whenever you run a Dart application, it will start its execution process inside the `main` function. Therefore, the flow starts right in here and it will advance line by line to the next step. The best way to visualize this flow is to add a breakpoint right at the start of the `main` file and run the application in debug mode by hitting the `F5` keyboard shortcut. You will be able to follow the flow of an application by simply watching this arrow right here. You can advance to the next step by clicking these buttons or by hitting `F10`, `F11`, or `F12`.

- The **Step In** (`F11`) shortcut will get you to absolutely each line of the execution flow, including functions and nested functions—literally every line of code.
- If you'd like to skip the path inside functions, you can use the **Step Over** (`F10`) shortcut to progress.
- And if you are already inside a function call and you want to exit, you can press the **Step Out** (`F12`) shortcut.

So you saw the execution flow of our current basic application. But the thing is that this tutorial is named control flow statements, right? Therefore, there must be some statements that can modify—that can control—the way the flow goes from one line to another. For example, if we use an `if` statement, then depending on the value of the boolean expression inside of it, one of the paths here will remain unexplored into the execution flow, right? Or if we use a `for` loop, then the code inside the statement will be repeated in the flow of the application, so that instead of writing five `print` statements one after another, we can write only one and tell the flow to repeat it.

Having this in mind, here are the statements that you can use in order to control the flow of a Dart application:

- `if` and `else`
- `for` loops
- `while` and `do-while` loops
- `break` and `continue`
- `switch` and `case`
- `assert`
- `try`, `catch`, and `finally` (exceptions)

Bear in mind that `try`, `catch`, and `throw` statements, since they can raise exceptions and thus stop the flow of a program, are also control flow statements, and we'll also discuss them inside this tutorial.

### If and Else

First and foremost, let's talk a little bit about the `if` and `else` statements. Now I know many of you already know mostly everything about `if-else` statements and their syntax. However, I need to remind you four important things about them:

1. Probably one of the most time-saving quick tips I could give you is that instead of manually writing the `if` and `else` statement just like this, you can use the already existing Dart snippets. As you can see, if we type in `if`, you have two snippets emerging as autocomplete options: the first one will generate the simple `if` statement, and the second one will generate the `if` plus `else` statements.
2. Having what I said in mind, you can deduce that the `else` statement is optional. So you don't need to write an `if-else` combined statement—you can only write an `if` and do something only if the expression inside of it is `true`.
3. I need to remind you from the tutorial on Dart built-in types that the expression inside of an `if` or `else` statement must always evaluate into a boolean value. They can either be `true` or `false`—nothing else is accepted as a condition inside of these statements.
4. Last but not least, as we have already seen in the previous tutorial, the usual `if-else` statement can be written as a conditional expression. This time, take in mind that the `else` statement is also obligatory. So you can turn a long statement like this into something pretty neat just like this.

And I think this is pretty much everything you need to know about `if` and `else` statements in Dart.

### For Loops

It's time to move over to what's probably the most popular statement you'll use when deciding to iterate or to loop through something in Dart, and that is the `for` loop. So in order to iterate through something, let's create a list of integers containing values from 1 to 5. Just as before, Dart comes with some really handy `for` loop snippets, so that instead of wasting a lot of time manually writing their syntaxes, you can simply use the default `for` snippet or the `for-in` one.

Now the difference between these two approaches is that:

- In the default one, you can also access the value of the index inside the iteration.
- In the case of the `for-in` approach, the item variable is actually being assigned to each value of the collection from inside the iteration.

Having this in mind, we can deduce that:

- The default `for` loop approach is more robust and can be used with iterations inside of which you care about the iterating index, and you can even change the iteration index to increment in a different manner.
- If you just want to directly iterate through an iterable collection from start to finish and you don't care about the current iteration counter, you'd be better off using the `for-in` form of iteration.

And speaking about iterables, you know from the tutorial on Dart functions that every iterable class benefits from a quick `forEach` method that can iterate to every item inside a collection really fast, while it can take an anonymous function as a parameter in order to have access to each item. If you just want to print the values, you can directly send the `print` function as a parameter by using its name. If this seems strange to you, make sure you revisit my tutorial on Dart functions, as it's really important to understand these concepts.

### While and Do-While Loops

Alongside `for` loops, Dart also supports `while` and `do-while` loops, and it also comes packed with their useful snippets. Basically, the only difference between them is that:

- The `while` loop evaluates the condition at first to check if it can still proceed looping.
- The `do-while` loop on the other hand evaluates the condition after each loop to see if the next loop can still be executed. So the `do-while` will obligatory do a loop at first, no matter the condition, before it does the first condition check.

From my experience, I have rarely used the `do-while` syntax. It's always a matter of condition tweaking to convert from a `do-while` to the simple `while` loop, so it's not worth the hassle to use both of them, at least in my perspective. Know that due to their syntax, `while` and `do-while` can create infinite loops if the condition never changes to something that evaluates into `false`. So take that in mind.

### Break and Continue

And since we're talking about this, you may ask yourselves: are there any ways on how we can directly interrupt the execution of a loop while being inside that loop? Let's take our previous `for` loop example. I want to exit the loop whenever I'll find a value of `3` inside the list. So what I could do is use an `if` statement, and if I find a value of `3`, I could set the iterator value so that for the next iteration it will exit the loop.

While this is completely fine, you have to agree with me it looks absolutely terrible. There is a much cleaner way on how you can interrupt the execution of a loop, and that is by using the `break` statement. Wherever you want to cut the loop execution, just drop in a `break` statement just like this. And now as you can see, it works the same as before, but not only that—it also looks seamless.

`break` statements can be used inside any `for`, `while`, and `do-while` loops in order to prematurely stop them from running.

Having talked about this, you may ask: "Well, if we can use `break` to completely stop the loop, is there any softer way on how we can skip only one iteration and move to the next one inside a loop?" For example, is there any way on how we can skip printing the value of `1` from our list `for` loop? Yes, it is. We can write `if (item == 1) continue;`. The `continue` statement will end up the current iteration and move to the next one inside the loop.

Of course, you could have written `if (item != 1) print(item);` which would seem a more logical thing to do, but for learning purposes I showed you how you can do this by using the `continue` control flow statement.

There is even a much cleaner way to do it by using some list collection functions like `where` and `forEach` to filter the items we want to print, then print them as we have previously seen. Now you must agree with me this looks better than using any `for` iterations, and this is the beauty of Dart—everything can be written in such a minimalist manner.

### Switch and Case

Now having all this said, it's time to move over to a really, really interesting and important control flow statement: the `switch` and `case` statement. At first, you should know that the `switch` and `case` statement was designed to be kinda limited from a coding perspective. And as much as you think this is a bad idea, limiting stuff to work only on certain specific cases brings more stability into the game. Again, there is an implicit Dart snippet for it, so make sure you use it every time you'd want to create a `switch` statement.

So you should think of a `switch` and `case` statement as being more like a stripped-down version of an `if-else` statement. Say we have a `switch` written like this—this, as hard as it may seem to believe, is equivalent to writing this `if-else` statement. However, that's pretty much everything you can do with a `switch` and `case`: use it as an `if-else` statement comparing a default single input value to a set of multiple other values.

The limitations continue even further, since `switch` statements in Dart can compare only integers, strings, or compile-time constants using the `==` operator. As we learned in the previous tutorial, in Dart the only variables that are equal by default are those pointing to the same reference object in the memory, and variables pointing to the same objects in memory must always contain compile-time constant objects. Remember, integer and string objects hold constant values, so it's absolutely facile for the `switch` statement to compare their values by using the `==` operator, since this operator will actually call the `identical` method on the values, making sure they point to the same constant object in memory.

Another condition is that the class from inside the object you want to compare must not override the `==` operator, so that Dart makes sure you won't be able to alter the comparing process. The difference between `identical` and `==` operator was covered in the previous tutorial, so I invite you to watch that—it will definitely make more sense now.

#### Enums

Even though `switch` statements only work with integer, string, and compile-time constants, 99% of the time you'll find them being used with another type we haven't discussed yet, because I wanted to wait in order to introduce it in this specific context. I'm talking about **enumerated types** or **enums** as everyone calls them.

There's not much to say about enums—they look like this. You can declare them by using the `enum` keyword. What an `enum` basically is is a special class used to represent a fixed number of constant values. So for example, in my case I have a `WeatherConditions` enum containing all types of constant conditions the weather can have, like `sunny`, `cloudy`, `foggy`, `rainy`, etc. They're not going to change most of the time.

We'll use enums containing constant values just like these, and why do we do this? Well, because when comparing two objects, especially of type `String`, it's so easy to mistype a letter of one of the strings and your program will go haywire really fast. So to prevent this from happening, we use enums to encapsulate the specific value into a class and access it directly like it was a static field, just like this.

Now all we need is to create a variable holding one of these class values. Note that the `enum` class cannot be instantiated—it only exists through all of its possible values inside of it. Coming back to our `switch` and `case` statement, you can see it became really, really neat and organized. It isn't prone to string errors anymore.

#### Case Clauses

So let's talk a little bit more about these cases—these are called **case clauses**, and they can be either non-empty as we have them here, or empty as we'll see in the following minutes. But first let's focus on these non-empty fields. As you can see, by default non-empty case clauses require a `break`, `continue`, `throw`, or `return` statement at the end. Since whenever Dart finds two equal values, it's time for it to exit the `switch` statement. It can either do it by exiting it directly by a `break`, `throw`, or `return` statement, or by passing this job to another case clause by using the `continue` statement and a label, just like this.

Using a `continue` statement may be used when you want to do something in response to two values. For example, in our case, in case it's drizzling outside, I would like to print both that it's drizzling and raining by using the `continue` statement just like this.

On the other hand, in case of empty cases, you don't need any of these `break`, `return`, `throw`, or `continue` statements. But take in mind that if you have something like this, it will act just like before as a form of fall-through. This time, for both when it's drizzling or raining, it will only print that it's raining, since it will fall from the condition that it's drizzling to the condition that it's raining, and it will exit the condition there from the `break` statement.

Also, you can notice that there is a `default` case at the end, denoting the flow our app will take if there have not been found any cases for this input right here. However, in the case of an enum, you don't have to mention it since you can't have any other values as an input here, and at the same time Dart will show you a warning if you want to write cases for all of your enums fields.

And I think this was pretty much everything you need to know and learn about `switch` and `case` statements and enums.

### Assert

Time to move onto the `assert` statement. The `assert` statement is one of the easiest statements to understand. It is used to disrupt the normal flow of a running app if the boolean condition inside of it is `false`. So for example, you might want to stop the program if this list is empty when it reaches the `assert` statement. So what you want for the app to keep running past this point is to have this list variable not containing an empty list. Therefore, we'll write `assert(list.isNotEmpty);`, and we can also pass a second argument containing the message that will be displayed if the condition will be `false`.

Now a really important characteristic of an `assert` statement is that they are only present in the code when running it in debug mode. When running it into production mode without debugging, all `assert`s inside your code will be removed and the program will run completely fine even though the condition will be evaluated to `false`. Therefore, `assert`s are mainly a tool that can aid the development workflow a little bit more by double-checking some important conditions.

### Exceptions: Try, Catch, Finally

And having this said, we have only one more topic to cover before we end up this tutorial, and that is **exceptions**, especially the `throw`, `catch`, and `finally` control flow statements. Exceptions—such a beautiful and dangerous topic to be discussed. So you must be pretty much aware that there are some places in your Dart code when something unexpected can happen, something that can cause your app to terminate. If something bad happens, an exception is thrown.

Now the dangerous thing about exceptions is that when they get thrown, if they aren't caught somewhere along the free falling, then the program gets terminated—in short, it crashes. And if your app crashes, users will be mad. And if users are mad, they'll give you bad ratings. And the chain of horrendous things will continue. The road starting from when an exception is thrown to when your reputation as an app developer begins to drop is really short. So you'd better catch those exceptions until it's too late.

Think of an exception inside an app like throwing a ball from the 20th floor of a building. When the ball touches the ground, the game will be over, and this literally happens in a matter of milliseconds inside the program. So what you should do is to have some `catch` statements along the way that can literally be more like some nets catching the ball from falling at a lower level. When an exception is caught, the program won't crash anymore, and you even have some ability to fix the problem by using the `finally` statement. `finally` is more like an ultimate step on how you can fix your unexpected error.

So let's see everything we learned into practice in the following minutes. Say for example we have a variable called `zero` that must not contain anything apart from the value of `0`. When it's going to have a value bigger than `0`, we'll throw an exception. When it's going to have a value less than `0`, we'll throw another exception.

Now in Dart, as expected, exceptions are objects—objects instantiated from the `Exception` class, which is actually a built-in type. Similar to `Exception`, Dart also has an `Error` type, which pretty much acts the same as exceptions. A production-quality code will always throw types or classes that implement either this `Error` or these `Exception` classes. As you can see inside the `Error` class for example, Dart devs have already created some errors that will be thrown in some dangerous situations, similar to how they implemented their own specific exceptions and errors.

This is how we can actually implement our own. So all we need to do is to create two exceptions. I will call them `PositiveValueException` and `NegativeValueException`. Both classes will implement the `Exception` class. And don't worry if you don't know what the `implements` keyword does for now—we'll learn everything about classes in the following two tutorials.

As you can see, every exception must have a message, so we're going to set a `final` field like that and set it into the constructor of both classes. Now we have a utility from inside the `math` library that can generate two numbers between a range of numbers. In our case, this line of code will generate an integer number between `-1` and `1`, so a random value between `-1`, `0`, and `1`.

We want to detect if our variable got an unexpected value, so we're going to surround our next code in a `try-catch` block. As you can see, by using the already baked-in Dart snippet, inside of this we'll test the possible problems that may arise, and those are whether our `zero` variable is less or greater than zero. In either of these cases, we'll throw the corresponding exception.

So this is the moment where the ball starts dropping from the 20th floor, so we need to catch it before it's too late. We can do that in two ways:

- We either use the `on` keyword followed by the exact specific type of exception, and if it matches, it will catch it and enter its scope, just like we did with the `NegativeValueException`.
- However, know that in this case, if you don't treat any possible exceptions that may arise, they won't match any of your options here and it will eventually end up not caught and crashing the program. And this is why it's recommended that we use the `catch` statement that will literally catch all types of thrown exceptions. Inside the `catch` scope, you can check whether the type of the `code` expression is of one of our expression types, and if it is, proceed like we did above by printing a specific message.

And as a final step, after we catch the exception, we can use the `finally` statement to set the `zero` variable to hold the correct `0` value. If we run the program right now, we'll see which ones of the expressions will get thrown and caught, and how the flow of the application will progress during all these steps.

One thing left to be mentioned is that after catching an exception, you can also rethrow it in order to be caught later on with another `catch` statement. This is like playing with fire and rethrowing the ball after you caught it on a lower level, so that another person with a net will catch it from a more inferior level.

I hope you understood how exceptions work inside Dart and how the `try`, `catch`, and `finally` statements can control the execution flow of an app.

Having that said, it is finally time to end this tutorial on Dart control flow statements. I hope you understood them in great detail. In the next tutorial, as I previously said, we'll move over to the next station of this Dart language tour in which we'll start discussing everything we need to know about classes in Dart.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Dart Classes (Part 1)

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. I hope you're having a great day. In this tutorial, we're going to hop on the Flutterly train and move over to what's probably one of the most important stations of our Dart language tour, and that is Dart classes. The entire amount of concepts that need to be presented inside this topic is huge, therefore I had to find myself splitting this tutorial into two major parts. Don't worry—at the end of both of these parts, you'll feel absolutely confident in your acquired skills and knowledge regarding Dart classes. So without further ado, let's get right into it.

Now we have already played a little bit with classes and objects in previous tutorials. We definitely learned that Dart is a true object-oriented programming language, meaning that everything in Dart is mainly an object—an object that's been instantiated from a class. Therefore, classes are definitely something you really, really need to understand before proceeding to other topics. The truth is that in order to understand everything about Dart classes, we need much more than scratching the surface of their concepts.

Having this in mind, let's get to work by switching our view to the VS Code editor. So here's the most straightforward and basic class you could ever create in Dart:

```dart
class A {}
```

It's an absolutely empty class—nothing's inside of it, right? Well, not really. You'd be surprised at how many things hide underneath this simple innocent class. As you can see, if we go ahead and instantiate an object from it and assign it to a variable, it works perfectly fine. Knowing that in order to be instantiated, every class needs to have a constructor method, this means that this empty class, even though it has no visible constructor inside of it, has indeed a default simple constructor that permits its instantiation.

Another thing to be known about this default constructor is that it's not constant, meaning that if we create another object of the same type and compare them by using the `identical` method, you'll see that our program prints `false`, since both `a1` and `a2` variables hold references to different objects in memory.

### The Object Class

As you might remember from previous tutorials, we learned that every class except `Null` is a subclass of the `Object` class. Every class you create inside Dart will actually invisibly extend the base `Object` class. This means you don't have to explicitly write `class A extends Object`—it extends it by default.

Having this in mind, our `A` class will be able to access the fields and methods present inside the `Object` class, and it can even override some of the methods as we'll see up next. This is thanks to the basic OOP concept of inheritance—I hope you're pretty familiarized with it.

As you can see inside the `Object` class, there is this `hashCode` field, and since our class invisibly extends the `Object` class, we can actually check what's the value of the `hashCode` for our object. Same thing applies to the `runtimeType` field. So having this observed, those fields are not actually located inside our class, but since our class invisibly extends the `Object` class, they can be accessed from there.

Every object also comes with a `toString` method, which is actually called whenever you want to perhaps print it or interpolate it inside a string. By default, this method is located, as we can see, inside the `Object` class, and it's set to return a string saying that it's an instance of a specific type.

And what did we learn in the dedicated tutorial about functions? That those methods can be overridden in any subclass. As a result, we can override the `toString` method to return a string like `"This is A"`, and you can notice that by default it also calls the `toString` method from the base `Object` class by using the `super` keyword. The `super` keyword represents the base class from which another class is extending. We can leave it or delete it if we don't want to use the `Object` class implementation of `toString`.

Now as a result of overriding this method, when calling `a.toString()`, this is the method that's going to be accessed and not the one from inside the `Object` class. Same thing applies to the `noSuchMethod` too. And also, as we saw in the previous tutorials, the `==` operator can be overridden since it's already declared inside the `Object` class, but can be specifically programmed to do whatever we want.

Inheritance via the `extends` keyword in Dart is a really important and advanced topic to be discussed. We're not going to cover it today, and we'll talk about it in detail in the second tutorial on Dart classes where it's going to make the most sense.

### Instance Variables (Fields)

Now let's actually move on to discussing the main components that you'll find inside a Dart class: **instance variables** and **methods**. For ease of understanding, we'll frequently refer to instance variables as **fields**. So everywhere you'll hear the word `field`, you should know that I'm actually referring to instance variables.

What I'm going to write now are all kinds of ways on how you can declare an instance variable inside your class. Note that it's definitely recommended to explicitly specify the types of your fields inside a class, so don't use `var` keyword here to infer the type. I highly recommend you to rewatch the null safety and Dart variables videos in order to understand this tutorial, as I won't explain over and over again the same implementation rules.

What I did is I created 12 integer fields. Some of them are more special than others. Basically, this shows every way on how you can declare an instance variable inside Dart. Note that I have not integrated class constructors into the equation yet, as I want to discuss all the scenarios with and without them.

So what we're interested in right now is how we can access and initialize those fields without a constructor, and there are two rules you should understand regarding this:

1. Any fields you create inside a class will have a default getter method automatically generated for them. This means you can access their values wherever you want by using the dot operator. The "wherever you want" part of the sentence narrows down to the current file/library. If the name of the variable is prefixed by an underscore (`_`), this denotes that the variable is private and can only be accessed from inside the file/library in which it was declared. One example for this would be the `_private` variable I declared at first. As you can see, if I create another file and try to access it in there, it won't work. But inside the file where it was created, it definitely does work perfectly fine.

2. Only non-final fields and late final fields without initializers also generate a default setter method. In short, normal final fields cannot be set outside the class—they can only be set inside constructors, and we'll talk about constructors a little bit later on.

Let's start with the first rule and see it in action. We'll go ahead and access all of these fields by using the dot operator and print their values. Note that if we run the program, we'll right away receive a runtime error. This is because we marked the `d` field as `late` and we haven't initialized it to a value before accessing it in the `print` statement. If you don't understand why this is happening, make sure you check out my in-depth tutorial on Dart null safety.

The `e` field also needs to be initialized before use because it's also set to be `late` and initialized when declared. However, the difference between `e` and `d` is that `e` is also marked as `final`, meaning that it can only be set once during all of its lifetime. Setting it multiple times will also result in a runtime error. Having this in mind, this means that the `f` instance variable is already set and we won't be able to set it again later on.

Other fields that need to be set before use are the static `h` and `j` fields. Being `static` means that this field exists without an instance of `A`. So in order to access any of these static fields, we can do it without creating an instance of `A`, just like this.

A quick tip I can give you in order to understand these variables faster is to start and read their modifiers from left to right:

- Take the `a` variable for example: we know that it's of a nullable integer type, that means it can be retrieved and assigned as many times as possible, and can be left unassigned since it will be by default assigned to `null` when the object is instantiated.
- On the other hand, if we take a look at the `j` field: we see at first that it's a `static` field, then that means it can be accessed without any instantiation of the class. Then we see it's `late`—we won't have to set it where we declared it, but we must set it before we access it later on in the code. Then we also know it's `final`—this actually narrows the amount of time we can set it; being `final` means we can only set it once. Then we see it's non-nullable, so Dart can't assign it a default `null` value and cannot ever hold `null`. Therefore, again, we'll need to set it by ourselves somehow.
- Last but not least, if we take a look at the `f` variable: we can see it's `late`, so we will make sure to set it before using it later on. Then we see it's `final`, so we can only set it once. Then we can see it's of a non-nullable integer type, so we have to set it to a value by ourselves since Dart can't assign it to `null` by default. And we can also see that we have actually assigned it to a value at declaration even though it's marked `late`. This means, as we've seen in previous tutorials, that the field is lazily initialized, meaning that it will only get created when accessed for the first time.

Moving on to the second rule regarding setters, we can be sure that the `_private`, `a`, `b`, `d`, `g`, `h`, and `i` fields can be assigned or set multiple times around the code because they're not `final`. Late `final` variables not being initialized when declared can only be set once. Simple `final` variables can only be initialized at declaration or, as we're about to see up next, inside the constructor.

I'd probably say 95% of the time, the only kind of fields you'll ever use inside the class are standard `final` ones and a little bit of `late final` ones. As you might know from an OOP perspective, it's not really recommended to modify the fields of a class outside the class. So ideally, what you want to have is as many `final` fields as possible that are assigned only once inside the constructor, as we're about to see up next.

So we finish talking about the Dart instance variables for now. Now it's time to move over to the other component you'll find a lot of time inside Dart classes, and these are **methods**.

### Constructors

Methods are actually functions defined inside a class, and one of the most important methods you should know is the **constructor** of a class. As you have previously seen, any class you create in Dart comes with a default constructor—a function with no arguments, no body, and the same name as the class. In our example, it's just something plain like this. This is the invisible part we couldn't see, and now it's explicitly coded right here.

What we can deduce from this is that a constructor is a method that is called whenever the class is instantiated into an object. You see these parentheses here—remember they were used so that you can call a function. This time, we use them to call the constructor function from inside the class.

Now we can substitute the default constructor, which besides creating the object instance doesn't really help us that much at the moment, with another constructor that's going to bring more value to us. There are several ways on how you can create a constructor. The fastest way would be by using the Dart Data Class Generator extension, but in order to deeply understand the concept of a constructor, this time we're only gonna create it manually.

So as we said, a constructor is more like a special function. As a result, a constructor benefits from all the goodies Dart functions come with, plus some extra features we're going to see up next. In order to create a constructor for a class, first and foremost you need to create a function header having the same name as the class, perhaps just exactly like the default constructor.

What's pretty neat about this constructor in the first place is that it doesn't have any function body. This is because constructors don't necessarily have to have any functional body—they can easily exist in this header form just like in here. However, this doesn't mean you can't create a constructor body just like this. As you can see, when adding a body, you don't have to use the semicolon anymore, since Dart treats it like an ordinary function in this case.

Another important key difference between a constructor and a function is that constructors don't have return types. They are simply instantiating an object of the same type as the class name—it's that simple.

#### Constructor Initialization

Now constructors were created so that the fields inside a class could be rapidly initialized inside of it in a more organized fashion. Note one important key aspect of this behavior: when instantiating an object from a class, you need to know that first and foremost the fields will be initialized with the values provided at declaration, and only then the constructor of the class will be called. This is important to know because you can actually set the fields you want to initialize inside the constructor with the already existing values that were assigned to the other fields before the constructor was called. For example, inside the constructor body, you could assign the `d` field to the value of `c`, since that's been initialized before the constructor got called.

Now that we understand that, let's get to all the paths we could take in order to initialize all instance variables of a class inside its constructor. Note that static variables cannot be set inside a constructor of a class, since they exist without the class being instantiated—they are class-wide accessible.

Since this constructor is a function, we can actually denote function parameters inside of it. So for example, we would have a couple of parameters and we would need to assign our fields to these parameters inside the function body, right now. Since the constructor parameters are named roughly the same as our fields, in order to help Dart differentiate between which ones are what, we're using the `this` keyword. The `this` keyword is mainly just like saying "this class," so `this.a` is equal to saying the `a` field from inside this class.

Note that Dart is smart enough to know that we're talking about the field `a` if, for example, we would have had an `x` parameter in the constructor that would get assigned to `a`. So the `this` keyword is only used where there is ambiguity in terms of a name conflict. Apart from this, you should definitely omit that `this` keyword.

Also note that we need to unassign our normal `final` variables since we're not initializing them at declaration anymore, right? But rather inside the constructor of our class. Now we have a problem with our `c` field. Note that this is a standard non-late `final` field—nothing fancy. Unfortunately, what we know from the tutorial on null safety is that non-nullable non-late `final` fields must be assigned before the constructor's body, so we cannot initialize it here.

And now you might ask yourself: "Well, if you can't initialize it at declaration and you can't initialize it in the constructor body, where can you initialize it?" At the end, as I said, the constructor of a class is a special kind of function with special features. One of them is called the **initializer list**. The initializer list is located right after the parameters, before the constructor body, and can be accessed by using the colon operator (`:`), just like this. These assignments are actually executed before the body of the constructor is called. Therefore, it's safe to set our `c` field here by assigning it to the `c` parameter.

Now if we go ahead and take a look at where we're instantiating our `alpha` object, the constructor expects the parameters we declared inside the constructor's header. If we type them and run the program, as you can see, there will be no errors.

What's interesting about this initializer is that absolutely every field can be initialized here based on the parameters declared into the header of the constructor. You can initialize all your parameters here and get rid of your constructor body completely. Note that in this case, you won't be able to set other fields to the already initialized fields' value. The only way you could do that is inside the constructor body. So we can run the program again and, as you can see, we receive no errors.

We can actually see all of the values from inside the class much faster than printing each and every one of them. We can overwrite the `toString` method as we have previously seen and print all of the class fields inside of it. If we run the program again, we can notice that our values got successfully initialized just as we wanted inside the constructor.

#### Constructor Syntactic Sugar

So we have currently seen how we can initialize our fields inside the constructor body and inside the initializer list, right? It's great that you actually know all of these because right now I'm able to tell you that there is an absolutely much simpler way on how you can do it without any parameters, constructor body, or initializer list.

You see, Dart comes with a really nice syntactic sugar when it comes to the fields you need to set inside the constructor of a class. Instead of having to manually enumerate some parameters, then having to assign the fields to those parameters and making sure not to have naming ambiguity and to treat the `final` fields right, you could just simply do the following:

Inside the parameters list of our constructor, we can enumerate all of our fields we want to initialize by using the `this` keyword just like this: `this.a`, `this.b`, `this.c`, and so on and so forth. This way, we're actually sending the fields directly as parameters to the constructor, so that when we'll create a new instance of the class, the values are going to be automatically assigned to the fields.

Just take a look at how simple it is right now to initialize everything. Note that by doing this, we're also able to initialize other fields inside the initializer list based on those we already set up inside the parameters list, and for certain fields that are not simply `final`, we can do the same inside the constructor body, just as we saw before.

What's even more amazing is that since this constructor is at its core a function, these positional required parameters here can be switched to named parameters by surrounding them, as we learned, with curly brackets. Note that at this moment, all named parameters are optional by default, so we need to make sure we set the ones that are `final` and can't hold the default value of `null` to be required by annotating them with the `required` keyword.

One limitation for private fields prefixed by an underscore is that they cannot be placed inside a named parameters list, so we'll have to set them as normal positional ones before the named parameters list. Now if we switch our view to where we're calling the constructor, we can see that we're able to set the fields of our class much more efficiently just like this. This just looks like you're setting them out inside the constructor, making the code way more readable and easier to understand.

Most of the time in Dart and Flutter, you won't have all of these kinds of fields inside a class, but rather a bunch of different `final` fields—fields that you're going to initialize in the constructor just as I showed you before. Of course, there will be some exceptions in which you'll probably use some of the other tricks I showed you today, but most of the time I have found myself working with plain simple `final` fields, some of them `late`, some of them not `late`, and implementing the code based on those rules I explained earlier.

#### Named Constructors

It's finally time to move on to another important topic related to constructors. Well, until now we are aware that we have a default constructor offered by Dart when we create a new class, and that we can actually replace this constructor with one of our own in which we can initialize all fields we declared inside the class.

What you need to know is that you can have an unlimited number of constructors for your class. But wait, you said that a constructor's name must have the same name as the class—how can we have multiple constructors then? Well, Dart has this feature called **named constructors**, in which by using a dot operator, you can set up a constructor named as you'd like.

For example, let's say we have this basic class right now containing two `final` fields `x` and `y`. We have our own standard constructor in which we are initializing the fields to specific values. But say we want a constructor that can directly initialize them to zero. All you have to do is to get the name of our class and postfix it with a dot plus the name of your specialized constructor. I'll call it `zero`, since this is all it does. This constructor now has the same properties as the one above, but what we want to do as we said is to initialize our `x` and `y` values with `0` by default, so we're totally free to use the initializer list for this purpose just as we previously saw.

If we try to instantiate an `Alpha` object this time, we can do it by calling our newly created constructor by typing in `Alpha.zero()`. That's all it takes, and if we run the program, you'll see that it works indeed as expected.

What I can tell you from experience is that you'll mostly find specialized named constructors when trying to parse JSON data into one of your classes. Say for example we have a JSON which, as we learned in the Dart built-in types tutorial, can be actually represented into a `Map`. So then we can create a named constructor for our class named `fromJson` and pass our JSON `Map` as an input parameter. Then, having this JSON, we can use it in our initializer list to assign our fields just like this. Now all we need to do is to create another object of type `A` this time by using the `A.fromJson` named constructor. We'll pass a random JSON as a parameter, and as you can see, if we run the program, it works just as it should be. Of course, I should be treating some exceptions that may occur if there's no `x` or `y` inside the map, but this tutorial is getting really long, so I'll leave them like this.

#### Redirecting Constructors

Having named constructors sorted out, another important feature of Dart class constructors is that they can redirect their calls to other constructors from inside the class. For example, say we want a functionality so that we can have zero-x and zero-y objects, meaning that we can only set the `y` or `x` values respectively, since the `x` and `y`'s will be by default zero. As a result, we can create two named constructors: one called `zeroX` and one called `zeroY`.

- The `zeroX` will take only a `y` parameter and we'll call the original constructor by setting only the `y` value, since `x` will have a default value of `0`.
- The `zeroY` on the other hand will do the opposite—it will only take an `x` parameter and call the original constructor by setting only the `x` value, since `y` will be by default set to zero.

As you can probably tell, those redirecting constructors can be achieved by using the colon operator. If we go ahead and create two objects with both of these constructors, we can see that they both work indeed as expected.

#### Constant Constructors

Now looking back over previous tutorials, when we discuss the difference between `const` and `final`, I sort of introduce you to how you can create a compile-time constant object by converting its constructor into a `const` one. Say we have this specific scenario—a Cartesian coordinate system on which we want to represent a couple of points. So each point will have an `x` value corresponding to the x-axis and a `y` value corresponding to the y-axis.

Now you might imagine that whenever we'll instantiate points like this, if we have 10 points having the same `x` and `y` values, we don't want 10 different objects—that won't be efficient at all. We want 10 variables linked to a unique object in memory. In order to achieve that, we need to mark the constructor of our class as being `const`. Note that `const` constructors will only work with `final` fields, so that's why we try to use as many `final` fields as possible in order to optimize our code as much as possible.

Now as you can see, if we create two points having the same `x` and `y` coordinates and call the `identical` method on them, we'll see that it returns `true`, meaning that the variables point to the same constant point in memory.

One more tweak we could add is to create an `origin` point inside our class. Since this is still a constant point, we'll have to declare it `const`. But remember that the only fields that can be constant in a class are static fields, so we'll also have to declare it `static`.

I want you to note one really important fact though: if you're not going to mention the `const` keyword when you're trying to create a new object by preceding the constructor, or here instead of `var`, then the object that's going to be created will not be constant. You really need to pay attention to this so that you won't waste so much time trying to optimize the code for nothing just because of a small mistake.

As with another example, let's say we have a list of points. Depending on your scenario, if you have multiple `const` constructors on the right side of the assignment like in our case, it's more optimal to only write it once in the left part. This will make sure you will still create constant objects even though their constructor is not preceded by `const`.

#### Factory Constructors

Having this said, it's time to move over to another really important topic related to Dart class constructors, and that is **factory constructors**. Until now, all of our constructors returned an instance of the class we declared them in, right? I mean, this is the sole purpose of a constructor—to construct, right? Indeed it is. But what if we want to have more fine control over how it can construct these instances?

Let's say for example that we want a constructor that will generate a random point instance based on whether a `isPositive` field is `true` or `false`. If it's `true`, then it will generate a point having both `x` and `y` values positive and identical; if not, well, the opposite. So if we try to do this with a normal constructor—let's go ahead and create a new named constructor and name it `random`—after writing all the logic, you'll end up noticing that you can't return anything inside a normal constructor.

So what can we do in this case? We'll just have to convert our constructor into a **factory constructor** by preceding its name with a `factory` keyword. So as you can see, the `factory` keyword relaxes the rules of the normal constructor by letting us have access to the `return` statement. However, note that a factory constructor doesn't have access to the `this` keyword, so you cannot initialize fields inside of it.

Note that thanks to this approach, we can now return things that aren't directly related to the creation of this class instance. So we don't always have to write `return Point(...)` here—we can have a `return origin`, which we know is a field containing an instance of a `Point`, or we can return another constructor that we know is going to end up in constructing a `Point` instance. This is the kind of freedom factory constructors give us.

Note that at the end, the evaluation of a factory constructor must always end up in returning an instance of the same class it was declared in, or perhaps one of its extending classes. So you can't have for example a `return "string";` here since `String` isn't actually the `Point` class and `String` doesn't extend the `Point` class.

#### Singleton Pattern

Factory constructors can also be a fantastic way to implement the **singleton pattern** for a class, denoting that there should be only one instance of a specific class created in the entire program. So let's go ahead and see how we can implement that by using factory constructors.

We'll go ahead and create a class, then the default constructor of a class needs to be a factory one. Inside of this constructor, we would only need to return the only one unique instance that can exist. This is going to be a private `final` `static` field, since it will be only assigned once. This instance field is going to be assigned to a private constructor setup for our class. So whenever we'll create two singleton classes by using the factory constructor, Dart will only return the unique instance of them, and we can check that by using the `identical` operator.

Now you might be wondering: what's the difference between this and only writing a constant constructor for this class? Well, it's simple. As I told you before, creating an object just like this, even though the constructor is named `const`, won't create two identical constant objects by default—you need to prefix it with the `const` keyword. Whereas with the singleton, it will create only one object and all variables will reference it if needed.

Having all of these said, there is a little bit more to talk about how constructors behave in the context of class inheritance when one class extends another, but this advanced topic will be covered in the second part of this tutorial about classes.

### Instance Methods

Now that we discussed the most important method you need to learn and understand, let's move over constructors and talk about the rest of the methods you'll be able to code inside a Dart class. We'll start with **instance methods**. I'm sure you already know what instance methods are—they are literally normal functions serving specific purposes in a class. There's not a lot to talk about them since I pretty much covered everything you need to know in the dedicated tutorial on Dart functions. So if you want to refresh your memory, go ahead and rewatch that tutorial once more.

Other methods that we have discussed in the past are **operators**. Operators are actually instance methods with special names. So instead of writing the sum of two points like `p1.add(p2)`, we can create this `+` operator and print `p1 + p2` directly, just like we were adding two integers. The same applies to the `-` operator and with the other operators you can override or create inside any of our classes.

### Getters and Setters

Moving on, let's talk a little bit about **getters and setters**, which surprisingly are also methods that can be found inside a Dart class. Note that we discussed them at the beginning of this tutorial. What you need to understand is that whenever you access a field from a class, you're actually calling a getter function on that field.

You might be used from other programming languages to create a setter and a getter for each instance variable you declare. In Dart, each field inside the class has an implicit getter—just like every class has its implicit constructor—it's invisible but it exists. We have also discussed that in some of the scenarios you can also set a variable outside the class. This was achieved by having a default implicit setter method.

So for our `x` and `y` fields, for example, have two getters looking exactly like this, but they're, as I said, invisible. What we can do is that we can create additional getters and setters that can use the already existing fields to calculate different values, just like this.

Say for example we have a `Car` class containing an `age` field. We can use a setter on the `manufacturer` here so that when we'll set the `year` of the car to something, we can actually also set the `age` by subtracting the `year` from the current year.

There are some moments when some getters and setters might bring more value to the code, so you should definitely spend a little bit more time practicing with them.

### Static Methods

And moving on, as expected, since you can declare static fields, you can also find **static methods** inside any Dart class. Similar to static fields, static methods exist without needing to instantiate any objects from that class. As a result of that, static methods can interact with the static fields inside your class, and they won't have access to the `this` keyword.

Therefore, instead of calculating the distance between two points as we did before by using a classic instance method, we can use a static method and place both points as parameters, then follow the same algorithm as before. As you can see, if we go right ahead and test the functionality of this static method, it's amazing that we have two methods performing the same algorithm, thus giving the user more flexibility to achieve what they want.

And I think this is pretty much all I wanted you to learn from this tutorial on Dart classes.

In the next tutorial, we'll move over to the next part on this topic in which we'll discuss more advanced concepts related to Dart classes. So I'm looking forward to seeing each and every one of you up next.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Dart Classes (Part 2): Inheritance, Abstraction, Mixins, Extensions

Hey, what is going on everyone? I'm Wicked, welcome back to my Dart from Novice to Expert complete course. I hope you're having a great day. In this tutorial, we're going to hop on the Flutterly train and proceed to the next station on our mission to learn Dart classes. Now right from the beginning, I feel like I need to tell you that this is probably the most important topic to be understood from this entire tutorial series. So I advise you to pay as much attention as possible, because there are no shortcuts to this tutorial. So without further ado, let's get right into it.

Now in the first tutorial on Dart classes, we basically learned all the concepts that can be found inside a single class. We discussed instance variables, all kinds of constructors, instance methods, getters and setters, and so on and so forth. Today, on the other hand, we're going to discuss concepts emerging from two or even more classes, because you see, most of the time in any application that you'll develop, you'll find yourself building many relations between your classes.

### Inheritance

The first concept that we're going to discuss today is the popular concept of **inheritance** in an object-oriented programming language. And since Dart denotes itself as being a true object-oriented programming language, you already learned that everything inside Dart is an object. This means actually two things:

1. Everything you create is going to be an object instantiated from a class.
2. Every class you create is going to inherit from the topmost class in the Dart class hierarchy, which is the `Object` class.

So from an inheritance perspective, this means that in Dart, every class you'll create will by default extend the `Object` top class, even though you don't have to write `class Animal extends Object`—by default Dart sets it like this.

In OOP, inheritance implies sharing of behavior from one class to another. This means that if a `Bird` class extends our `Animal` class, then all fields and methods inside the `Animal` class will be by default available inside the `Bird` class—they will be inherited.

So let's dive deeper into this topic. We can give every animal a name, right? So we can call them by name. Therefore, when creating an `Animal` object instance, we'll need to initialize this `name` field inside its constructor. So let's go ahead and create a constructor for this. Apart from this, I want to implement a method inside the `Animal` class called `whatAmI`, a method that will print in this case "I'm an animal."

Now if we switch our view to our `Bird` class that extends the `Animal` class—by the way, `extends` can be easily interpreted as "inherits"—we'll notice that due to the principle of inheritance, all classes that extend another class will inherit, will be able to access the fields and methods from inside the base class, and that is including the constructors of the base class.

Since our `Bird` class extends the `Animal` class, when creating a new `Bird` instance, Dart will also need to create an `Animal` instance, and it doesn't know which name to provide to it. Therefore, we need to manually create a constructor for the `Bird` class as well that will automatically call the `Animal` class constructor and send a name value to it, as we can see on the screen right away.

We must take our time and talk about the `super` keyword here. The `super` word comes from superclass, or the base class, or the class sitting above the one in which you're accessing it in the class hierarchy. As this is a keyword suggesting the current class, `super` is a keyword suggesting the class right above it in the inheritance tree. Remember, there's always a superclass above, whether it's a specific class denoted by you or the default `Object` class.

Therefore, in this context, `super` just denoted the `Animal` class, and by calling it using the two round brackets, it will just access and call the constructor that will initialize the `Animal` object with the name you provide inside the `Bird` constructor. Note that if we had a named constructor called `fromJson` in the `Animal` class, we would have been able to access it in the `Bird` class by simply writing `super.fromJson`. Therefore, don't be afraid of playing with this `super` keyword, as it is really simple and straightforward to understand.

Now that we understand this, we can extend the inheritance even more. So let's go right ahead and create a `Duck` instance that extends the `Bird` class, since well, a duck is a bird, and a bird is an animal at the end of the day, right? Now when we'll create a `Duck` object, the `Bird` class will also be instantiated and the `Animal` class as well. As you can see, thanks to the concept of inheritance, our `Duck` can access the `name` field from inside the `Animal` class with ease.

#### Overriding Methods

Ideally, when you create a new class extending another one, you should somehow bring new functionality abroad, and currently in our case there isn't any. If we type in `duck.whatAmI`, Dart will print that "I am an animal," whereas that's 100% true. We may want to override the default method from inside the `Animal` class to print "I am a duck." We can do that easily by annotating the method with the `@override` keyword and writing our special implementation in there.

This is actually the concept of **polymorphism**, where you take a method with the same name from inside the base class and override it in your own class to perform specific behavior. Now if we call the `whatAmI` method from inside the `Duck` class, we can see that Dart prints the "I am a duck" statement instead of the animal one.

At the same time, we can add fields and methods that are specifically available for the `Duck` class only. For example, not every animal can swim, but a duck can, so we can place a `swim` method in here.

#### Single Inheritance

Note that compared to other languages you might be used to, a Dart class can only extend one single class. So you can't have a class `Duck` extending both `Bird` and `Swimmer` classes—that's not permitted in Dart. But wait, Wicked, you said that Dart by default extends the `Object` class—then how can we extend another class if it can only extend only one? Well, pretty damn good question. In this case, the default `Object` class is replaced by the one you want to extend it with, and that class eventually won't extend another one, therefore ending up extending the default `Object` class. This is how the class hierarchy works in Dart.

You might say that the restriction of Dart only allowing single inheritance is a huge limitation, but later on in this tutorial you'll see that it's probably the best thing that could ever happen—so stay tuned.

#### The `covariant` Keyword

Another particularity you can find when extending Dart classes is this: say we have a `chase` method inside the `Animal` class, because well, any animal can chase another animal—someone must be the prey and someone needs to be the predator. Say we have two subclasses from this `Animal` class: one is `Mouse` and one is `Cat`. Well, we all know that a cat cannot chase any animal. What if we have an `Elephant` extending the `Animal` class? A cat can't chase an elephant—well, at least if it cares for its life. We know that cats chase mice.

But as you can see, we can't override this parameter here with the subtype of `Mouse`, since that would mean tightening the type from an `Animal` to a `Mouse`. As we know, all mice are animals, so that would work to convert, but not all animals are mice. So in our case, we need to let Dart know that this is safe to do it and that this is what we actually want to do it. We can bypass the static check in this case by using the `covariant` keyword before the variable, just like this. So every time you want to tighten a type from a superclass to a subclass, you can use the `covariant` keyword to achieve it.

#### Inheritance Summary

To sum up, here's everything you should have in mind from this inheritance subtopic:

- The inheritance concept from OOP is tackled in Dart by using the `extends` keyword.
- `class Duck extends Bird` means that `Duck` is the derived class (or subclass) and `Bird` is the base class (also known as superclass).
- `extends` is used for sharing behavior between the superclass and the subclass. This means that fields and methods available inside the superclass are also available inside the subclass—or the subclass inherits the behavior of the superclass.
- A superclass can be accessed by using the `super` keyword.
- All Dart classes extend only one class, and by default that class is the `Object` class.
- The concept of polymorphism is achieved by overriding the methods from inside the superclass inside the subclass.
- Overloading the methods can be done by using optional parameters as we've seen many times now. Therefore, we can use the same method but with different numbers of parameters.
- Every time you want to tighten a type from a superclass to a subclass, you can use the `covariant` keyword to achieve it.

So there you go. Having all of this in mind, it's time to move over to another really important OOP concept you need to understand, and that is the concept of **abstraction**.

### Abstraction (Interfaces)

Abstraction concept can be achieved by learning three major particularities of it:

1. Abstract classes
2. Abstract methods
3. Interfaces

You will see up next how all of these sub-concepts exist in complete harmony inside the Dart language. I don't know if you've worked with interfaces before, but in short, a usual interface is a class that contains a list of fields and method headers. This is more like a contract you declare inside a class, so that every other derived class that implements your interface will have to implement all of your fields and methods from inside the interface.

For example, let's say we have a `UserRepositoryInterface` class in which we want to declare all operations that can be done to the users of an application. So we'll have a `create`, `read`, `update`, and `delete` header methods, plus a `users` list field as an example. Note that only the header of the methods is written in here—no implementations. As I said, an interface is just like a contract you'll promise yourself to implement within another class which is going to implement it.

Also, a method without a function body just like the ones we have in here is called an **abstract method**, and in order to declare them inside a class, that specific class has to be an abstract class. See, everything starts to make sense.

In Dart, there is no such thing as an explicit interface denoted by an `interface` keyword, for example. So in order to declare an interface, we need to create an abstract class just like we previously saw. Now in order to implement this `UserRepositoryInterface`, we can create a new class called `UserRepository` and with the help of the `implements` keyword, we can write `class UserRepository implements UserRepositoryInterface`.

Compared to the `extends` keyword that was used to share the behavior of the base class to the derived class, the `implements` keyword is used to force the behavior of the interface to the derived class that implements it. In other words, a class that implements an interface must absolutely implement every field and method declared inside the interface. In our case, we will need to implement the `create`, `read`, `update`, and `delete` methods, plus initialize the `users` list.

Now if we create a new `UserRepository` object, we can notice that every method from inside of it works perfectly. Note that the interface cannot be instantiated, since we cannot instantiate abstract classes. So again, interfaces just serve as an overview—a contract of all the methods and fields we'll have to implement in our derived class.

#### Implicit Interfaces

Another difference between `implements` and `extends` is that in Dart, as we learned, we can extend only one class, but we can implement as many interfaces as we want, as long as all fields and methods inside of them are properly implemented inside the derived class. So for example, if we'd have three classes `A`, `B`, and `C`, all of them containing a method, and if we'd have a fourth class `D` implementing all `A`, `B`, and `C` interfaces, we'll still have to override every method from inside the `A`, `B`, and `C` classes, whether they're already implemented or not.

What I want you to observe, if you haven't already, is that none of these classes or methods inside of them are abstract, yet we can implement them without any issues. How is that possible? Well, as I said, in order to explicitly declare an interface, you must create an abstract class with fields and methods inside of it. But what about **implicit interfaces**? Are there implicit interfaces in Dart? And the truth is yes, there are. Each class by default defines its own interface formed out of its public fields and methods. In other words, every class inside Dart acts as an interface. So you can implement any class you create inside Dart.

Note that classes can both extend one class and implement multiple other ones at the same time. So here, for example, `Mouse` extends `Animal` and implements `UserInterface`. I know it's just a stupid example, but I showed it to you just for demonstration purposes.

Also, a little bit out of topic: remember I told you that abstract methods can only be declared inside abstract classes, right? Well, this is not 100% true. You can also declare a method header without a body (thus an abstract method) inside a normal class by using the `external` keyword. This keyword denotes that the implementation of this method will be coded in another class—by using `implements` just as we saw from interfaces above, or by using `extends` as we did in the case of inheritance. Both ways we're overriding the method from the base class in a derived class.

#### Abstraction Summary

So to sum up, here's everything you should have in mind from this abstraction concept:

- The abstraction concept from OOP is tackled in Dart by using the `implements` keyword.
- `class A implements B` generally means that `B` is an interface—an abstract class containing abstract fields and methods that need to be implemented inside class `A` one by one.
- However, every class in Dart builds its own interface, so you can implement them easily as long as you're overriding all the fields and methods from inside the base class that you're implementing.
- Also, in Dart, you can extend only one class, whereas you can implement as many interfaces as you want. But bear in mind you'll have to override each and every field and method from inside all the interfaces.

### The Deadly Diamond of Death

So having all of these in mind, it's finally time to discuss our first perplexity we observed at the beginning of this tutorial when we were talking about inheritance and how Dart only supports single inheritance, and why is that. You might ask—well, if you didn't already know, in the early days of OOP, inheritance and polymorphism came packed with a really popular problem called the **deadly diamond of death**.

Let me explain it to you. Say for example you had a class `Performer` declaring a function called `perform`. Then we had a `Guitarist` class that extends `Performer` and overrides the `perform` class with its own implementation. Then we had a `Drummer` that also extends `Performer` and overrides the `perform` class as well. Now the big problem arises with multiple inheritance when we have a `Musician` that can logically be both a guitarist and a drummer. This musician wants to perform, but the problem now from an OOP perspective would be: does he want to perform as a guitarist by using the guitarist's `perform` method, or as a drummer by using the drummer's `perform` method? Well, this is a deadlock—the program doesn't know which method to use, and this is why multiple inheritance could potentially be a bad idea in programming languages allowing it.

However, Dart is none of these languages, and the developers thought about this. Therefore, they will only allow a class to extend only one class, and that's it—no ambiguity. This way, we can be sure that the musician will perform either as a guitarist or as a drummer.

But isn't this limiting for a bit? I mean, a musician can play both the guitar or the drums—obviously not at the same time, but you get the idea. So how can we actually implement this in Dart? The answer to this question is by using **mixins**.

### Mixins

But what exactly are mixins? Well, basically, a **mixin** is just an ordinary class with no constructor. A class that can be mixed in is a class that contains fields and methods that can be used by other classes. Let's find out how we can declare a mixing, because you can choose between three options:

1. You can create a simple class with no constructors. Note that as we learned in the previous tutorial, a class with no declared constructors comes with a default no-argument constructor and can be actually instantiated. However, you shouldn't instantiate it since that's an empty pattern of a mixing—we'll talk about this in a couple of moments. Also, a second note to this approach is that functions can't be abstract in a simple class, thus they need to have at least an empty function body.
2. You could create an abstract class that obviously can't be instantiated and can contain abstract methods or normal methods. This can also be used as a mixing.
3. Or the easiest way to declare a mixing, if you don't want to use it as a regular class, is by simply declaring it with the `mixin` keyword, just like this.

This is probably the most straightforward and easiest way to do it. Note that as you can see, a mixing is basically like an abstract class—they can't be instantiated and they can contain abstract and simple methods at the same time. The only difference compared to abstract classes is that mixins cannot be extended, since well, their purpose is to be mixed in with other classes by using the `with` keyword.

So basically, the entire purpose of a mixing is to contain specific methods that can be used or re-implemented by other classes. In order to understand it properly, let's come back to our musician example. So what are the features that we want a musician to have? Well, to be able to play the guitar and drums. So we need to have a `Guitarist` mixing and a `Drummer` mixing.

- In the `Guitarist` mixing, we can create a method called `playGuitar` that prints "Playing the guitar," and keep the same method called `perform` that actually calls the `playGuitar` method. I'm setting them up like this so that you'll be able to see the power of mixins in depth.
- I'll do the same thing with the `Drummer` mixing: I'll write a `playDrums` method that's going to print "Playing the drums," and this method is also going to be called by the `perform` method just like above.

Now we might ditch the `Performer` class, but we'll keep it for demonstration purposes so that we'll see this time that a musician can extend the `Performer` class but can also mix in the content from inside the `Guitarist` and `Drummer` mixins by using the `with` keyword. We can use as many mixins as we want here, just like the `implements` keyword. But compared to implementing an interface, here you don't have to override all methods and fields you declare inside the mixing.

So as you can see, if we create a `Musician` object, we can successfully call both `playGuitar` and `playDrums` methods, since well, a musician can both be a guitarist and a drummer, as we've mentioned before.

Until now, this mixing concept seems just like multiple inheritance with some minor limitations, right? But then the same important question arises: which of these `perform` methods will the musician call when writing `musician.perform()`? How does this mixing affect the class hierarchy? Let's run the program and answer both of these questions.

As you can see, the compiler is able to detect which `perform` method should it use from both `Drummer` and `Guitarist`, and that is the `Guitarist` one, since it's printing "Playing the guitar." But why the `Guitarist` and not the `Drummer` one? Well, to answer this, we need to understand how the hierarchy class looks like right now.

So we know that the `Musician` extends the `Performer` class, so the `Performer` is the class sitting above the `Musician` class, right? But our syntax reads `Musician extends Performer with Drummer and Guitarist`. Therefore, this should be read as `Musician extends Performer`—`Performer` that is mixed in with the `Drummer` and `Guitarist` classes. The `Performer` is actually mixed in, and not our `Musician` class. Therefore, between the `Performer` and the `Musician` class sits the `Performer` with `Drummer` mixing and the `Performer` with the `Drummer` and `Guitarist` mixins, and all of them in this exact order.

And as you're able to tell, the order in which you're writing the mixins after the `with` keyword really matters. If we would have switched them to say `with Guitarist and Drummer`, know that if we run the program, it will print "Playing drums" instead, since the class hierarchy changed and now the closest class above the `Musician` class is the `Performer` with the `Guitarist` and `Drummer` mixins, and not the `Performer` with the `Drummer` and `Guitarist` mixins.

Note that we definitely can't say that mixins are inherited overall. The only inherited classes here are the `Musician` and the `Performer` class—`Musician extends Performer`. But the key difference is that the `Performer` class can be mixed in with other classes in between, as we can see.

A quick tip I could give you in order to quickly design your class hierarchy in mind would be to start building it from the class right next to your class. So if your class `extends` something, then mixes in others, start building the hierarchy from the top to bottom by reading the classes from left to right:

1. First start with the class it `extends`.
2. Then follow with the ones that mix it in with the class it extends, one at a time.
3. Then finally place your class at the bottom.

And remember that if your class does not `extend` any class, it will still by default `extend` the top `Object` class. So instead of the `Performer` here, you'd have the `Object` class mixed in.

#### The `on` Keyword

Another cool characteristic of mixins is that you can specifically specify which classes can actually be mixed in with them by using the `on` keyword. If we write `mixin Guitarist on Performer`, then the `Musician` class must extend the `Performer` class in order to use the `Guitarist` mixing. This is because well, the `Performer` superclass was mixed in with the `Guitarist`, and inside the mixing we can depend on a method from inside the `Performer` class. Therefore, we want to make sure we can access it in the `Musician` class by extending the `Performer` class.

Now having this said, what do you think this program will print right now? So we have a class `Musician` extending the `Performer` with two mixins: the `Guitarist` and the `Drummer`. What do you think is going to happen if we type in `musician.test()` right here? As you can see, if we hold `Ctrl` and click on this `perform` method, it actually leads us to the one implemented inside the `Performer` class. That's why we even used the `on Performer` keyword, right? To access it. So it makes sense that the program will print "Performing," right? Well, let's run the program and observe that our intuition and even the compiler got tricked for a moment.

Let's rewind everything back and describe what happened. So the `Musician` class `extends Performer`, `Performer` that has two mixins attached to it. As a result, every method you see in the above classes are available as a whole inside the `Musician` class. This is why we can even call the `test` method on the `Musician` object in the first place. This method calls the `perform` method—the `perform` method that we think is from inside the `Performer` class. But remember, from the `Musician` class perspective, all functions in here are put in a place all together. So when finding out that it needs to run a `perform` method, it starts to search for the first `perform` method it can find in the hierarchy tree. And as we discussed previously, the first class above our `Musician` class is the `Performer` class mixed in with the `Guitarist` and `Drummer`. Hence, the `Drummer` is the first place it will check for the `perform` method, and guess what—the `Drummer` has a `perform` method inside of it. Therefore, this will be the one that will get called.

I hope this makes a little bit of sense. If you'd like to call the `perform` method from inside the `Performer` class, what would you do? Well, you'd simply write `super.perform()` so that it executes the `perform` method above. Know that if we switch the order again here above, the `Performer` with `Guitarist` mixing will still be the `Performer` with `Drummer`, so it will still print "Playing drums." And if this `Performer` with `Drummer` didn't have any `perform` method inside, then it will go one step above, also executing the `perform` method from inside the `Performer` class. I hope this makes the most sense.

#### Mixins Summary

So to sum up, here's everything you should have in mind from the mixins concept:

- Similarly to `extends`, mixins are used to share behaviors between classes.
- But a class can depend on unlimited mixins, whereas it can extend only one other class.
- The order in which you're writing the mixins for a class methods will have an input on how the class hierarchy is built.
- Last but not least, mixins cannot be instantiated and cannot have a constructor.
- A class that mixes in other mixins can use the methods from inside them and can even override them.

### Extension Methods

Now that we pretty much covered the `extends`, `implements`, and `with` keywords denoting some of the most important concepts of OOP in Dart, it's time to move over to what's probably one of the coolest features of Dart language: **extension methods**.

I want to ask you a quick question: have you ever been in a position in which you wanted to add one more functionality to an already created Dart class in order to integrate the code better, but then you try to extend that Dart class and the compiler said "No, no, you can't extend this class—this class cannot be extended"? So say for example you wanted to extend the `int` class in order to implement a getter method called `luckyInteger`. You can't really do it, since the `int` class cannot be extended.

And since we're here, if you want to prevent a class from being extended, you can create a private constructor inside of it. You can still extend it in this file just like you can access any other private fields, but outside of it you can't. And this is also happening with the `int` class.

So what can you do in this situation? We want to have a syntax like `int.luckyInteger` and that will return my lucky number. Well, in this case, we should use **extension methods**. Extension methods are just a simple way to add functionality to existing libraries and classes. In our case, all we have to do is to create something like this:

```dart
extension IntegerExtension on int {
  int get luckyInteger => 7;
}
```

Plus the name of it doesn't really matter—we'll call it `IntegerExtension`—followed by the `on` keyword plus the class that we want to extend, in our case the `int` class. And inside the curly brackets, we can create a getter called `luckyInteger` returning a lucky number.

Now the coolest thing ever: whenever we have an object instantiated from the `int` class (which is any number), we can call the `luckyInteger` getter and retrieve the value just like this. Or for example, we can create a function inside the extension called `add15` that will take the current integer object (we'll call the function with) and add `15` to it, then return its final value.

Basically, you can create extension methods on any classes and code additional functionalities just as you saw—how cool and amazing is that?

Having that said, it's finally time to end this two-part tutorial on Dart classes. I hope I really cleared all your doubts regarding Dart classes. In the next tutorial, we'll move over to the next station on this Dart language tour in which we'll start discussing everything we need to know about generic types in Dart—another important topic worth understanding.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Generics

I can guarantee that you have already seen at least some type declarations containing these angle brackets notations right next to their names. Take the `List` or `Map` types for example—these angle brackets actually mark a class or a method as being generic. What's the purpose of using generics and how can we use them to better enhance the quality of our code? Well, these are some of the questions we'll cover up today when talking about generics. So without further ado, let's go ahead and roll the intro.

Hey, what is going on everyone? I'm Wicked, welcome back to my channel and to the amazing Dart from Novice to Expert complete course. I hope you're having a beautiful day. Here it is almost 39 degrees Celsius—the air conditioning system struggles to maintain a livable temperature inside—but hey, we've gathered here today to discuss another important and pretty abstract topic of Dart: generics.

First and foremost, I want to give a huge shout out to each and every one of you supporting me and this YouTube channel. From now on, you can easily support my work through my brand new dedicated page directly at coffee.com/letsgetwicked. No matter if you just bought me a one-time coffee or any of the awesome monthly official memberships, you deserve to have your name on this shout out page, and obviously every membership comes packed with many perks and unique features. You can find all of them by checking out my brand new coffee page. Enough with this, let's get back to our tutorial.

Now from what I remember, I think we first encountered this concept of generic types when we learned about all Dart built-in types a couple of tutorials back, especially when we got into discussing Dart lists, sets, and why not maps. So in order to understand generics in detail, let's go ahead and open up the Dart declaration of a `List` for example.

Here, if we collapse all methods and classes and extend only the `List` class, we can easily observe that this is an abstract class—an interface containing all method headers you can find inside any `List` object you create. Now imagine that most of these methods can be applied to work with different kinds of types like integers, strings, nums—they are more or less universal. I mean, the first element of a list will always be something generic—it can be an integer or a string or a num.

So if Dart didn't offer generics, not only would we have to create a setter and a getter and a first method for each and every type we have, but we'd also have to create a separate `List` interface for each and every type. I wanted to imagine how horrifying it would have been to re-implement each and every 58 methods from inside the `List` interface for each and every type you'd have, because well, lists by nature are built to hold any kind of values and objects.

Thankfully we have generics, and we can set the first element of a list to a generic type named `E` as we can observe right here. This way, we can reuse this method hundreds of times no matter what the type it will hold—it will be universal. This generic type `E` can be anything—any class, any type you could think of. But one thing to be noted though is that this `E` type is actually the same generic type mentioned in the class header.

We learned in previous tutorials and I mentioned it a lot of times that Dart is a type-safe language, meaning that you cannot assign for example a `String` type object to an `int` type instance. Lists are no exceptions to this rule. The `List` class is defined in such a way so that the type safety characteristic of Dart language remains intact, meaning that a list can only hold objects or values of the same type of the generic type `E` in our case, mentioned here between angle brackets.

### Generic Naming Conventions

What I want you to also realize before we get into practicing with those generic types is that they follow a really important convention from Effective Dart, and that is how you should actually name them. Everywhere in the Dart API and most of the time in different Dart/Flutter packages, you'll find various generic types. What's interesting is that they are named by using a single capital letter most of the time.

- For example, we saw in the case of lists that they use the `E` type to represent the type of elements a list object can have. Therefore, `E` stands for **Element Type** in any collection you'd find—lists, sets, hash sets, and so on and so forth.
- If we switch our view to the `Map` implementation, we shall see that due to its nature, a map is a collection containing key-value pairs, right? So it makes sense that any of the keys and values can be of any possible type. Therefore, we have two generic types: `K` stands for **Key Type** and `V` stands for **Value Type**. It's that simple.
- Sometimes you'll also find generic types named using the `T` letter, which stands for **Type**, or perhaps `R`, which is less common and stands for the **Return Type** of a function or a class method.

However, you must understand that sometimes none of these single letters will help you or any other developer looking over your code what the meaning of a generic type is in your implementations. In this case, you're actually free to use any name you'd like for a generic type, as long as it provides further explanations to someone that might be reading your code.

### Practical Example: Tuple

Also, just a quick reminder: if you find this tutorial really useful and you appreciate the way I teach these concepts, hit that like and subscribe button and consider hitting the notification bell so that you'll know when I post a new video. Having that said, let's get back to our tutorial.

So let's say we want to create a structure that contains exactly three values inside. Most of the time we call this a **tuple**. Having this said, we can start coding a new class called `Tuple`, and as we said, inside of it we'll have three values: `a`, `b`, and `c`. However, the thing is that from a formal perspective, we won't want to access the fields by writing `tuple.a`, `tuple.b`, or `tuple.c`, because this brings some ambiguity into the game. What is `a`? Is it the first field? Is it the second one? Nobody knows. What everyone knows though is that inside a tuple there are three elements: the first one, the second one, and the third one. Therefore, it makes sense to be able to access them by writing `tuple.first`, `tuple.second`, and `tuple.third`.

What we can do is rename these fields to `first`, `second`, and `third`. Or, as we're about to do, make these fields private so that they can't be accessed outside this library, and create three getter methods named `first`, `second`, and `third` that will actually return the private `_a`, `_b`, and `_c` values. This way, it looks a little bit more neat and structured.

Now we have this basic constructor, which we can transform into a constant one, and I would also like a named constructor called `fromList` that will receive a list as a parameter and will return a tuple with the first three elements of the list. If the length of the list is less than 3, then we'll populate the tuple with `null`s. This is why our `_a`, `_b`, and `_c` private fields are of a nullable integer type right now.

As I said multiple times, there's nothing wrong with `null`, and null safety never wanted to prevent `null` from ever appearing in the code. `null` is useful to symbolize the lack of a value. We learned from previous tutorials that inside a named constructor, we can assign our private `_a`, `_b`, and `_c` fields inside the initializer list. So how can we check if an index of a list exists? Well, there is a trick: we can convert our list to a map which will transform all list indexes into map keys and all list values into, well, the map values. We can then check if `list.asMap().containsKey(0)` to see if our list contains an index `0` with a non-nullable value, because this is how we created our list in the first place.

And we can observe that we need an `if` statement for this. However, we learned about the conditional expression in one of the previous tutorials, stating that we can use the question mark symbol to decide what's going to happen if the map contains the key or not. And this is exactly what we're going to do: if it contains the key, then we'll assign the value present at that index in our list; otherwise, we'll assign it to `null`.

Now you might have a question in your mind: wouldn't here be better if we'd assign it to `0` instead of `null`? This way we could also avoid the nullable integer type of the fields. While this is correct and it could be an alternative, later on we'd want to modify this class to accept any type to be of a generic `E` type, so zero wouldn't be an universal option for this behavior. I hope you understand this.

You have to agree with me that the syntax looks absolutely beautiful right now—clean and crisp. What we also want to do right now is to override the `+` and `-` operators so that we'll be able to add or subtract two tuples all together, returning another tuple with the sum or difference of all elements one by one. Here, we must make sure we use the exclamation mark to let the analyzer know that we are one hundred percent sure that none of these values will be `null`. So as expected, we shouldn't call this method on tuples that are not 100% populated with integer values in our case.

Now we can create different `Tuple` objects and will try to cover every case. I'll create a constant one with the default constructor. Then I'll create two others: one created from a list with three elements and one created from a list with only one element. I'll also create a `sum` tuple containing the sum of the first two tuples. If we go ahead and print the `first`, `second`, and `third` fields from each of our tuples, we can notice that everything went just as we have actually planned. This is great news.

### Making Tuple Generic

Now as you might have already observed, this tuple is kind of an abstract structure, meaning that well, the three elements inside of it can be of any type. In our case, currently we are limiting the functionality of our tuple to work just with integer values. But what if we want a tuple containing three string elements, or the top three Formula One drivers? This can't be achieved right now, because the only values we accept inside the sample are integer values.

Well, in this case, we'd want to make this class kind of universal—more generic. We shall say a class that can accept any type of elements inside of it. In order to do that, we need to make it accept generic types. And since this tuple is more or less a collection of three values, we can name the generic type `E` from the type of elements inside of it.

And now the refactoring process goes like this: we should search for every type we declared in here that can be of a generic type and replace it. We'll start with the fields, which obviously can be of a generic `E` type. The list parameter from the named constructor can also be of a generic `E` type, since we want to be able to create a tuple out of any kind of list.

But now comes a really important question: we want these `+` and `-` operators to only work if we have two tuples containing elements of a `num` type, since well, only numbers can be added or subtracted. So how are we going to achieve this? Well, first of all, we must declare that we will return a `Tuple<num>` and that the tuple sent as a parameter to the `+` operator should be also a `Tuple<num>`.

Let's create two `t1` and `t2` tuples having this said. If we do `t1 + t2` right now, we are sure that the return value of this operation will be a `Tuple<num>` and that `t2` is surely a `Tuple<num>`. The problem now is how we're going to check if the `t1` is a `Tuple<num>`, since we can't really control it to make the static analyzer show an error if we call the `+` operator on a `t1` that's not a `Tuple<num>`.

Well, a solution I found to this problem is that we can use the `is` operator to check whether the object calling the `+` method (which by the way is represented by the `this` keyword) is indeed of type `Tuple<num>` or not. So we'll check if `this is Tuple<num>`, then return the tuple by adding or subtracting the values appropriately. If it's not, well, we could throw an exception. But in this case, I'm going to keep it as simple as possible and return a `(0, 0, 0)` defaults tuple.

Now if we go ahead and run the program, we can see that everything works as expected. We can even create separate tuples of different objects and test their functionality, because well, now our `Tuple` class is a generic class and it can accept elements of any type. Hooray!

And one more thing to be taken in mind is that even though you don't have to mention these types all of the time as they can be easily inferred by Dart, I highly recommend you to always mention them. It will make your life easier and win you huge amounts of lost hours trying to debug why something related to them isn't properly working.

### Restricting Generic Types

One thing I forgot to mention about this generic type in a class is that we can restrict it to only accept a couple of types rather than every possible type by using the popular `extends` keyword. So in our case, if for example we'd want this `Tuple` class to permit elements of types `num` and those below in the class hierarchy, we can definitely write `T extends num`. As we learned from previous tutorials, inside the class hierarchy only `int` and `double` extend `num`. Therefore, when instantiating a `Tuple` object, we can only mention numbers inside of it—whether they're of integer, double, or `num` type. But we can't for example use an `Object` or a `String`, as these are not direct children of the `num` class in the class hierarchy.

### Data Structures with Generics: Stack Example

Now what piece of advice I can give you in order to practice generic types is to look into all the data structures you can find online and try to implement them inside Dart. All data structures are usually generic, meaning that they need to work with all kinds of types. For example, you can go ahead and implement a stack, a queue, a tree—they will really get your knowledge and brain memory to work in order to understand generics in depth.

So as another example, let's go ahead and implement a stack together. A stack is a LIFO data structure, meaning that the last element that's in will be the first one to be popped out. Let's go ahead and code the `Stack` class directly with the generic type—we'll name it `T` from the types of elements it accepts.

Inside the class, we'll have a final list field of type `T` initialized with an empty list. We'll use it as our stack. This field will be private, as the stack must not be accessed anywhere outside this class. Then we'll have a method called `canPop` that will return a boolean value returning whether we can pop an element or not. We will do this by using the `isNotEmpty` property of a list, so if the list is not empty, then we have at least one element that can be of course popped.

And since we're talking about popping, let's create a `pop` method that will return the popped item of type `T` from the stack. In order to do this, we'll have to store it in a local variable at first, pop it by using the `removeLast` method, and then return it out of the function. We can also code the `push` method, which is going to be a `void` method that will receive a required parameter of type `T` and we'll add it to the stack by using the `add` method. It's that simple.

Now we can create two getters: the `peek` of the stack, which will return the last element of the stack, and the `length` of it. And I think this is pretty much it.

Now thanks to our `Stack` class being a generic one, inside our `main` function we can instantiate stack objects that accept all kinds of types and classes. As you can notice, the stack functionality lives up to our expectations. And I have just realized that our `canPop` method can be easily converted into a getter, so that we won't need to actually call a function when we need to check whether a stack can pop an item or not. Now I believe everything looks perfect.

So having this said, I think this pretty much concludes all I wanted to talk about generics in conjunction with Dart classes.

### Generic Methods

Now the best thing about generic types is that they can also be used inside functions or inside the methods of a class. So again, in order to understand how we can create a generic method, we need to know what benefits it should bring to the table. Generally, as with generic classes, generic methods make everything more abstract, more universal, more widely compatible, I shall say.

Therefore, in order to be able to create them, we shall find an example for a function that can be used to process or manipulate many types of data. Let's proceed with a simple example. Let's say we have a collection like a list of any type, and you want to retrieve the element at index `i` and then return it out of the function. If there's no element at that specific index, it will return `null`, just as we saw.

Let's actually create this method as a static method inside a `Utils` class—this is just for demonstration purposes. So in order to understand how generic methods are different from normal methods, let's just create the functionality of a normal method first. So we're going to create a method called `getItem` that will take two arguments: a list of integers and an index, and that will return a value located at that index if it exists, or `null` if it doesn't. Therefore, the return type will be of a nullable integer.

This is pretty standard and should be pretty familiar for you on how you can implement it. We have actually discussed today on how we can do it by using `asMap` and `containsKey` methods. If we go right ahead and test it, we can see that it works in both cases. But what happens when you provide a string list to this method? Even though all the method does is to return the element at a specific index, it won't work, since the method was designed to accept a list parameter containing only integers. Dart is a type-safe language, therefore it won't permit sending another type to the parameter.

So right now, we either create a new method with the same functionality with the only difference being the change parameter to a list of strings, or we can add some abstraction to this method and make it generic. Of course, code repetition is really bad and should be avoided, since I really think it looks really unprofessional and hard to read. So the only solution to this problem is to make the method a generic one.

To do that, we may want to set a generic `T` type to the list, right? Indeed, but then Dart warns us that there is no type name `T` it can use for this parameter. This is because we also need to annotate this method as being a generic one by using angle brackets and the name of the generic types inside of it. Now you can use this `T` type as a return type, as parameters type, and also add local variables inside this method.

All we need to do now is to change the return type to a nullable `T` type and test our newly revamped method. As you can see, it works perfectly no matter what list you'll provide as a parameter to the function. And this is where the beauty of generic methods really stand out.

### Generic Types vs `dynamic`

Before we sum up this tutorial, I wanted to pay attention to this neat difference between generic types and the `dynamic` keyword. You know, we previously discussed how we can tell the analyzer to let us set any type of a variable by using the `dynamic` keyword, right? So then you might ask: what is the difference between writing `dynamic` here instead of writing a generic `T` type?

Well, deactivating the analyzer and passing the job to the runtime checker means that the code isn't that safe anymore, right? Any type can slip out here, and you'll only see if something breaks only at runtime, because there are no checkups at compile time. Whereas with the generic types, everything is statically type-safe, and any error or warning can be detected before compile time.

### When to Use Generics

So you see, the question of when you should use generic types I must admit is kind of tricky to answer at first. But from my experience, I can give you a piece of advice on when and why you should consider using them:

1. **When creating collections or data structures**: You might want to use generic types when you want to create a special collection or data structure of your own, just like I did with a tuple and stack today. Chances are that the collection you want to create will contain various types of elements, and that's why generic types are a good idea to implement. Why you should use them in this case? Well, because otherwise you'd need to create a separate class for each and every type you'd want your collection to accept, and that would be absolutely terrible, right?

2. **When code is repetitive**: You might want to use generic types when you feel like some portions of your code are kind of repetitive. When you have a large portion of code sequences that you use multiple times, you should abstract it out in a function. And if you plan on using that function with multiple types of data, then instead of implementing it multiple times for different types, you should take a look into how you can convert it to a generic function to make the most out of it.

3. **Working with async code**: Last but not least, most of the time you'll find yourself working with generics without even noticing it, like we previously did when we learned the `List`, `Set`, and `Map` types. In the tutorials following up next, we'll start working with asynchronous code features and streams types that are really, really important to be understood, and frankly they rely pretty heavily on generic types.

For now, it is finally time to end this tutorial on generics inside the Dart language. I hope I helped you understand and practice the most important concepts of generics. We'll find ourselves having to use them a lot in the following tutorials, so no worries if you didn't understand everything as for today—you'll definitely understand them even more along the road.

In the next tutorial, we'll dive into everything you need to know about Dart libraries, as I feel I kind of skipped how private fields and methods from inside classes work, what are the boundaries and features of a Dart library, and why do we use them in the first place.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Libraries in Dart

Libraries in Dart denote a really important and structural part of every package/project you'll develop. So it's crucial to understand exactly what these libraries are, how they work, and where they actually live inside our packages. Furthermore, we'll learn everything we need to know about Dart private fields and how they work in conjunction with libraries, as well as covering some of the popular library-related keywords like `part`, `part of`, and `export`. So without further explanations, let's go ahead and roll the intro.

Hey, what is going on everyone? I'm Wicked, welcome back to my channel and to the amazing Dart from Novice to Expert complete course. I hope you're having a fantastic day wherever you are around the world. We've gathered here today to discuss another important and structural topic of Dart: libraries. But first and foremost, as I promised, I want to give a huge shout out to each and every one of you supporting me and this YouTube channel. You can easily contribute to my work through my dedicated page at coffee.com/letsgetwicked, either by offering me a one-time coffee or by subscribing to any of the awesome monthly official memberships full of perks. Having this in mind, let's get back to our tutorial.

You might be surprised, but what I'm going to tell you up next is that the reality is that every file having a `.dart` extension in any of your Dart/Flutter projects will by default represent a library. Every Dart file you create is by default a new library. Libraries containing the implementations from inside a package must be created in a dedicated folder called the `lib` folder. However, this doesn't mean that the other Dart files from other folders are not libraries—they are libraries at their core, but cannot be accessed by other packages, since the only libraries that can be accessed are the ones listed and declared inside the `lib` folder.

If you don't quite understand what I'm saying, make sure you re-watch my tutorial on everything about Dart packages—it will really clear up all your doubts. Long story short: every library that you want to be available to other packages (it doesn't matter if they're local or uploaded to Pub.dev) needs to be placed inside the `lib` folder of your package, because this is the only path available when accessing a package by using the `package:` directive at the top of a file.

Note that if we try to import our own package, there's nothing here because we currently have no `lib` folder or it's empty. But if we create a `lib` folder and a `sample_library.dart` inside of it, as you can see, now we can import that file by using the `package:` directive at the top, since that's the only library placed inside the `lib` folder. If we move it to the `bin` folder for example, it will no longer be accessible for other packages.

### Every File is a Library

Now coming back to what I said regarding every file being a library, let's create a file called `first_library.dart` inside the `lib` folder. How can we know that our `first_library.dart` file is actually a library? Why isn't it specified anywhere in the code? Well, because the library is created by default without us having to mention the `library` keyword nor the library name. When the library directive isn't specified, a unique tag is generated for each library based on its path and file name. This is what happened with our `first_library.dart` file as well.

However, in some specific cases regarding the documentation generation of a library, it's required to mention the `library` keyword right here. We're going to leave it written so that you'll understand the main concepts more easily.

### Library-Private Fields

Now we have encountered private fields and methods in previous tutorials, right? Matter of fact, let's go ahead and create a class in our `first_library` containing two private and two public fields and methods. Note that as we know, private fields and methods are prefixed by an underscore (`_`).

If we go ahead into our `main` file and instantiate an object from this class, first and foremost we observe that in order to access the class, we need to import the library where it's declared, because as I told you, the Dart libraries file is also a standalone library, and the way a library can access the content of another one is by importing it. Therefore, we're going to import it by using the `package:` directive just as we previously saw.

If we try to access any of the private fields or methods, you can observe that we cannot do it. However, if we do the same inside the library itself—instantiate an object from the `A` class here—you will notice that even though it's still outside the class, all private fields and methods can still be accessed. Why is this happening you might ask?

Well, Dart compared to other programming languages you might be used to does not offer class-private fields, but rather **library-private fields**. This means that the fields you're declaring as being private are not class-private, but library-private, meaning that they can be accessed in the entire library they were declared in, rather than only inside the class.

This rule is actually founded on common sense in Dart: every feature or special functionality should be placed in separate libraries. One feature/functionality is given by one library. Take the `integer.dart` library for example, containing all the functionality of the `int` type. Inside that library, you should be able to access and modify every field or method you want from any class you declare, whether it's public or private, because that library is like a friendly place where everyone trusts anyone because everyone is related to that specific feature and functionality.

Coming back to our initial example, we have this library inside this file. Based on what we discussed, our private fields and methods can be accessed by any function or other classes inside this library. However, if we go ahead and create a separate file called `second_library.dart`, as I have previously told you, this actually creates a new library, and we can use the `library` keyword to call it the same as the file: `second_library`.

If we try to instantiate a new object from our `A` class declared inside our `first_library`, well, as we previously saw, it won't work because `second_library` is a different library and we first need to import it. Secondly, only the public members from inside the `A` class are available to the `second_library`. This is because only the public fields and methods from inside a class are shared between libraries.

Now one thing to be noted outside classes: top-level variables and functions can also be private and public. So only the ones not starting with an underscore (aka the public ones) are also shared between libraries.

### Part and Part Of

OK, now that we sorted this out, we need to focus on what I said at the beginning of this tutorial. I mentioned that every Dart file is actually a library. This fact may then end up imposing two legitimate questions in your mind:

1. Can one library be formed out of more than one file?
2. Can one library contain other libraries inside of it?

Let's tackle both of these questions one at a time.

#### One Library with Multiple Files

Regarding the first question: yes, a library can be formed out of one or more files. Note that in this case, the files from inside the library won't be different libraries anymore, but will rather represent the same library—they will be part of the same library.

Right now we have two libraries set up in our package: the `first_library` and the `second_library`. Let's say we want the content of the `second_library` to be part of the `first_library`, just like a component of the `first_library`. So at the end, we'll only have one library: the `first_library`. How can we do this? Well, we can do it by using the `part` and `part of` keywords. Don't worry—they are absolutely easy to understand and work with.

Inside the library we want to keep (aka the `first_library`), we will write `part 'path/to/second_library.dart';`. Now you might notice Dart warns that there is no `part of` directive in the library we're trying to add. That is because every file that you want to be part of your library (except the primary one denoting the library) needs to have a `part of` directive mentioning the library in which it is a part of.

So our `second_library` file, because it's no longer a library and actually an extension of our `first_library`, needs to have a `part of` directive mentioning that it's part of the `first_library`. We can actually rename this file to something like `first_library_extension_1.dart`, and as I mentioned, we can have as many files as we want inside a library. So we can create another two files called `first_library_extension_2.dart` and `first_library_extension_3.dart`. All we have to do now is to write them one by one as being a `part` directive inside the primary file, and also specify for each other that they're `part of` the `first_library`.

Now there are a couple of things to be noted right away from this approach of having multiple files representing one single library:

1. Inside these extension files, the only directive at the top must be the `part of` directive. If you want for example to import the `math` library, you can't do it inside these extensions since they're part of the main `first_library`. So you need to import them inside that specific primary file, and from there, since that's the root of the library, it will be available to all the files from inside the library.
2. All these files from inside the library can access both public and private members from the entire library, since well, they're now part of the same library, and we know that inside the same library everyone can access everything with no restrictions or whatsoever.
3. The third note is more like a negative consequence of this `part of` approach: whenever you want to import say for example a single class from one of the files inside the library, the entire library will be imported, and that library will contain each and every other extension file. So it's like importing each and every file from inside that library all just to implement a simple class from inside one of these files. You can realize by yourself that it's not that optimal to do so, especially if the other files contain massive implementations.

However, if you want all of your files to be able to access private fields and methods from every other file inside the library (aka the files are really dependable on one another), this is a drawback you will be willing to accept.

To understand this in an easier manner, it's better to think of a Dart library as being a library full of books—the books representing the files from inside a Dart library. You need to think by yourself if it's worth using the `part of` directive in your specific case. I'm sure a lot of you saw a collection of books from an author stating a really immense narrative story from Part 1 to say Part 5, right? Well, if you want to read this series, you can't really go right ahead and read Part 4 and expect to understand the story, right? You need to read the first part, then the second one, then the third one, because chances are that the books are really dependent on one another—they may contain strong references to the previous ones in the series. The same applies to the files inside a library.

This actually translates to the fact that it's worth importing all other files from inside the library if they are indeed dependent on the other parts of that library. However, most of the time when going into a library, you want to read a single book out of all those shelves, because it will probably be 100% different from what you've previously read. In this case, the files (aka the books) from inside the library are not dependent on one another, and it makes sense to be able to categorize them as being small libraries inside a bigger library containing them, right?

In this case, each of the independent books will represent the small libraries, and the entire library holding them can be the big library. Having this said, it's really up to you on how you design your libraries, because as with real life, inside a library there can be book series that need to be read one after another in order to be understood, as well as other books covering completely different topics—books that don't have any reference to others and can live independent by their own.

#### One Library Containing Other Libraries

How are we going to tackle the second case, where the files inside a library are independent of one another? This is actually an answer to the second question we asked ourselves earlier: can one library contain other libraries inside of it? And the answer is yes—a library can contain one or more libraries inside of it.

For example, we might have a top library containing other small libraries—in our case, the `first`, `second`, and `third` libraries. These libraries are standalone; they don't depend on private fields and methods from other libraries. So in order for the top library to be able to access and auto-import all of the small libraries when we import it somewhere else, we must use the `export` keyword and export every small library, just as you can see on the screen right now.

Now as a result, in this case we may have two scenarios rising up when we'd want to access a class or a method from inside this big library:

- We may want to import the entire top library file, which will subsequently import all of the other small libraries—of course, if you want to access multiple implementations from all of them.
- Or we may want to import just a small library containing a specific implementation that we need.

Again, I want you to know that compared to the `part of` approach, the `first.dart`, `second.dart`, and `third.dart` files are actually standalone libraries and not extensions of the primary library. So it makes sense to be able to import them separately, and it also makes sense for them not to be able to access private fields and methods from other libraries.

Having this said, I need to tell you one important fact: you are free to use both of these approaches, and you can even link them together. For example, you might have a big library containing other small standalone libraries inside, and those small libraries can have other files being `part` of them just like we saw, or they can even have other smaller libraries inside of them. Therefore, you have full control over how you'll be structuring your libraries in your code, packages, or projects.

### The `src` Folder

Another thing to be taking in mind is that sometimes you would want some of the implementation libraries to remain private or internal to your package, meaning that they should only be imported and used by the package itself. Those libraries will end up inside a subdirectory of the `lib` folder called `src`, which stands for source. You are free to import libraries that live in the `src` folder from within other Dart code in the same package—like other libraries, scripts in the `bin` folder, and tests—but you should never import them from other packages. The files inside the `src` folder are definitely not part of the package's public API; they might change in ways that could break your code, so you need to take that in mind.

### Library Import Rules

Now before we end this tutorial, I want to talk a little bit about some of the rules you should definitely follow when you want to work with libraries.

Firstly, as I previously stated, you should declare and implement your libraries inside the `lib` folder of your package. This goes like this: a package contains some implementations that form out that package, right? Take the entire Dart SDK package—it should contain implementations adding up and forming out the entire SDK for the Dart programming language. As you can see inside the `lib` folder, it contains a ton of libraries: from the `core` library containing all smaller libraries representing the built-in types, to the `collection` library representing the other advanced built-in types. They are all located inside the `lib` folder because this is the only folder that's accessible to other packages that may use it, and imagine that every package you'll create will use these libraries.

However, there are moments when you'd be outside the `lib` folder and you'd want to access some of the libraries from inside of it. For example, you might want to create an object inside the `main` function located in a file inside the `bin` folder, or you might want to write a test into the `test` folder for a library that you just wrote. In order to do that, you'll have to import the library by using only the `package:` directive.

So you shouldn't ever try to navigate outside the `bin` or `test` folder, then enter the `lib` folder, and then go ahead and find the library you'd want to import. Always use the `package:` directive when you want to access something from inside the `lib` folder outside the `lib` folder—that's a rule and you should follow it.

But what is it going to happen the other way around? If you are inside the `lib` folder and you want to access something from outside the `lib` folder, the only time you'd want to do that is when you'd want to communicate with the libraries of another package, and you should do that by using the `package:` directive again. Apart from this, you shouldn't really import anything from outside the `lib` folder, simply because anyone that will want to use your package won't have access to anything but the `lib` folder of your package, and if you're using something from outside of it, then their package won't really work.

So an important rule that's even stated in Effective Dart: **Don't allow an import path to reach into or out of `lib` by using relative paths. The only way to do it is by using a package directive.** So you shouldn't ever have any `lib` folder into your paths in your package, and you shouldn't use the two dots (`..`) to escape the `lib` folder.

Now apart from this rule, you're free to use relative paths as much as you want. For example, if you want to communicate between some of your libraries, you can import them out directly by using relative paths, because you're still in the `lib` folder—you're not accessing anything outside of it. The same applies to the other folders you'll create inside your Dart package; as long as you don't reach in and out of the `lib` folder, you're free to use relative paths.

### Conclusion

The conclusion to this tutorial is really simple:

1. Every library containing feature implementations for your package should be placed inside the `lib` folder of your package. This is the only folder that's publicly accessible to other packages.
2. A file represents a library. Exceptions to this rule are when:
   - a) You want to have multiple files being part of a single library, in which you'll use the `part` and `part of` directives.
   - b) You want to have multiple libraries inside a bigger library, in which you'll use the `export` directive.
3. You should never reach out or in the `lib` folder with relative imports—always use `package:` directive imports depending on your scenario.

And I think it is finally time to end this tutorial on libraries inside the Dart language. I hope I helped you understand and practice the most important concepts of libraries, as well as how they work in conjunction with private members.

In the next tutorial, we'll dive into everything you need to know about Dart tests, as I feel I have postponed this topic a lot in this course. Testing is a really important part of the development workflow and you need to understand and practice it a lot before you get used to its concepts.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Testing

Hey, what is going on everyone? I'm Wicked, welcome back to another awesome tutorial. Today we'll learn the difference between all types of tests, as well as discussing why it is super important to test each and every line of code you write. Is it worth spending the extra time to write tests for our code? We'll find the answer to all of those questions soon. So without further ado, let's dive ourselves into the tutorial.

Now you need to realize that tests are not exactly something that you learn and understand the first day you get to see them. They might seem simple at first, but I can assure you that alone they are as detailed and complex as all of the chapters of Dart language we discussed up until now—if not even more abstract. In this tutorial, we'll only scratch the surface of tests, observing their massive importance, because this is essentially what you'll need to know at first.

### A Practical Example

For now, let's start our long journey by looking at a package I specially created for this tutorial. Let me start by introducing you to the general idea behind this package. So inside the `lib` folder, we have a library called `geometry`, a library that will contain multiple implementations of different geometric shapes. For now, it only contains a `Triangle` shape, but in the future you might imagine it may come packed with a `Square` shape, a `Circle` shape, `Rectangle` shape, etc.

As you know from the previous tutorial, these implementations represent separate libraries and they are placed inside the `src` folder. They are also exported by the barrel `geometry.dart` file representing the main library. Now you might remember from college or high school that there are multiple ways we could describe a triangle. Of course, we could do it by specifying its three coordinates, but we can also describe it by specifying the length of its sides, or by measuring the length of the base and the perpendicular height to it. There are many more ways we can describe it, but I've chosen those three for this tutorial.

All fields are nullable, since all fields are optional. A triangle that is only described by its lengths can have the rest of the fields set by default to `null`, or they can be all populated as extra fields. Now due to all of these options we have into creating a triangle, I decided to code three named constructors—one for every case. Each triangle also has a `triangleType` field that will be set accordingly when created.

Note that not every input you'll give will necessarily represent a triangle. For example, when the lengths are given, in order for them to denote a triangle, the triangle inequality states that the sum of the lengths of any two sides of a triangle must be greater than or equal to the length of the third side. This condition is verified right here. Obviously, lengths need to be positive numbers by default, so I also had to incorporate these conditions. Therefore, if a user inputs lengths of value `2`, `4`, and `1`, the triangle isn't valid, since `2 + 1` is not greater than `4`. So there are conditions for every type of triangle we can create. Therefore, it makes sense to have a fourth `TriangleType` called `invalid` that will be assigned automatically to the triangle of which some of these validation criteria are not met. Now we're sure that no matter what the input of the user will be, our triangles will be either valid or invalid.

So we'll proceed from here. Right now it was the moment that I went ahead and started implementing the functionality of a triangle. I mean, yeah sure, we managed to translate a triangle from paper into Dart, but what for if we cannot calculate its area, for example? Now again, related to how we instantiated our triangle, there are multiple possible ways on how we can calculate its area:

- If the lengths are given, then it's this formula.
- If the points are given, then it's this sum divided by 2.
- If the base and height are given, well, we can calculate it directly by using this formula.

But what is it going to happen if the triangle is invalid and we try to calculate its area? Well, we could return `null` or zero, but that would not be professional. Instead, we should throw an exception. And in order to throw a custom exception, we need to create one. So I went ahead and created a new folder called `exceptions` and named it `InvalidTriangleException`. That's all. Now whenever we call the `area` on a triangle type that's invalid, we'll throw this exception.

### Manual Testing vs Automated Tests

So now that we finished implementing this program, what's next? Well, we need to see by ourselves that it works as expected, right? Indeed, we'll go right ahead into the `main` file, instantiate some triangles, calculate their areas, then verify it with a calculator or another tool and see if they match, right? That's reasonable if you're only going to do this once. But let's analyze what is going to happen if you'll have to do this multiple times, and why would you want to do it multiple times?

Well, there can be multiple reasons for that:

- You're working on a team—perhaps someone else modifies the code a little bit, perhaps to implement a new feature, pushes the changes to Git, and creates a pull request. Then the next day you'll have to take a look over the entire code again just like you'd implement it the second time, or you'd create again some new examples, verify if the real areas match the one resulting from a program, and then perhaps accept the pull request to integrate the changes into the package.
- Or you could be working on your own on another implementation that may interfere with the existing code. When you'll test the new implementation, you'll also have to retest the first one, hoping that nothing went wrong.

You might see where I'm heading with this. This thinking is absolutely flawed and you should get rid of it as soon as possible. Believe me, it's not rocket science. Imagine you had to write this program for a contest, you upload it to Git, and now the jury will clone all repositories to see how each of you did perform. Do you think that they will have to open your project, go into your `main` file, search for it, paste their own set of inputs by hand, import all the libraries, then run the program in order to compare the outcomes to the real result? Of course not. Instead, they'll have a set of predefined tests that they will loop to all submissions, run them all with those tests, compare the results, and rate the contestants accordingly. This will allow them to rate 100 contestants in a matter of seconds. Now think of how much it would have taken to do that manually, as I previously explained.

This is exactly the difference between manually testing your implementations again and again every time you come up with a new feature, instead of writing tests that will glue and backup all your existing implementations all together, so that you'll only have to write tests for the new implementations.

Let me put this into perspective for you. Here is a representation of the number of features you might want to implement in your app. There are two paths you can take from now on—paths that will seriously dictate your development workflow in the future. So let's design them one next to each other:

- You'll implement the first feature, and you have to see if it works as expected. Student A will open the `main` file, create some examples, run the program, and see the results. Student B on the other hand will create automated tests—think of all the possible cases where the program might fail, test them accordingly, so that in the end the implemented feature is 100% accurate and fully working.

Now for the first feature, you might think that Student A might complete the verifications faster, and that might be true in some cases. But let's think the other way around: the code he wrote inside the `main` file is more or less now useless. I mean, it kind of provides some assurance to the student that he did good, but from the app's perspective it's completely useless—it doesn't bring any value to the game. And for me, what doesn't bring any value should be immediately omitted. It's like during an exam you're writing all your thoughts and examples on the paper hoping that you'll make your teacher give you more points for that—it doesn't really work like that. What the teacher cares about is that the result is equal to what was expected, nothing more, nothing less. Your package should only contain stuff aiding towards the functionality of your app, and not some random side notes.

Student B on the other hand, even though he might have spent more time writing all tests, doesn't have any extra unnecessary code in his project. Plus, he knows 100% that all his tests are correct and back up the entire functionality of the feature he just created. To me, this is priceless. It doesn't matter how many extra minutes I spend on writing tests if those tests are automated and can guarantee that absolutely each and every line of code I wrote acts and behaves as expected—then I'll definitely go on with the Student B approach.

And take in mind, we're only at the first implemented feature. What is it going to happen when we'll implement the second one, you might ask? Well, if the features are independent, then probably the exact thing that happened previously. However, when developing an app, there is a high probability that when you develop the second feature, some parts will interact with the first one, will depend on the first one, and perhaps will influence the first one. Well, Student A will have to go back into the `main` file, undergo the same procedures as he did with the first feature, write some other tests for the second feature, as well as checking again if the first feature still works as it should. Student B on the other hand doesn't care about the first feature anymore, since it's 100% backed up by tests, so he only focuses on feature two and perhaps on all the interactions that may have with the first one.

At the end, Student A will have even more wasteful code, and Student B will be more and more sure on himself that he's on the right track, speeding up to the 10th feature. I can guarantee you that if you'll interview both students right now, Student A will have a confidence level of around 20 to 30% regarding his app, since his way of verifying the functionality of all features will definitely decrease over time. The unnecessary code he wrote in the `main` file—let's be honest—won't look anything close to structured; it is going to become harder and harder to read and understand what's happening, not only inside the `main` file but inside the entire app.

On the other hand, Student B will have a confidence level of around 90%—a value that is not only backed by the code coverage achieved by writing tests, but also by the cleanliness, the stable structure, the level of organization tests offer in his application.

Having this said, it's up to you which student would like to be. I've been Student A for a long time, because this is what they're teaching us in school unfortunately. However, noticing the advantages tests bring to the table, I need to admit I definitely changed my mind and perspective, and I advise you to do the same. Yes, tests might be harder to grasp at first, but so is everything else in life. You'll eventually get used to it and laugh at the moments where you were testing the functionality of an app inside the `main` file.

### Unit Tests in Practice

And speaking about how hard it can get to create things in life, this video is also an example of that. So if you find this tutorial useful and you appreciate the way I teach these concepts, please make sure to share the video, hit that like and subscribe button, and consider hitting the notification bell so that you'll know when I post a new video. Also, make sure to follow me on Twitter at @letsgetwicked—this is where I'm at most of the time.

Now having this said, let's take a look at our package right now and delete this atrocity from inside our `main` file. Matter of fact, we can actually close the `main` file, because we're not going to touch it anymore ever again.

In Dart, ideally in order to have 100% code coverage—that is to have a test for every line of code you write—you'll have to well, clone your entire `lib` folder structure containing all implementations right inside the `test` folder, and then prepend the names of all your files with an `_test.dart`. Every file you develop should have a test file in which you'll write the test sheet making sure the implementation works just as it should be.

So in my case, you can see I have a `triangle_test.dart` file in which I wrote all the tests I had in mind. The file is already getting pretty big, but so is the confidence level, highlighting that we have a stable and correct implementation of our `Triangle` class.

Now what you need to know is that the tests you're seeing right here are all **unit tests**. Unit tests represent the easiest and most straightforward type of tests. They focus on verifying the smallest piece of testable software, such as a function, method, or class. As you might imagine, more than half of your tests will be unit tests, since well, there will be a ton of functions, classes, methods, and variables that you'll create, and all of those need to be properly tested.

In my case, I need to test whether the triangle types were assigned properly depending on the variety of inputs users can provide to the program. As you can see, the entire test file is just a huge `main` function, ironically, in which you can declare multiple variables, set them up specifically to all possible use cases and scenarios, then enumerate all in separate tests.

The main idea here is to think of every possible outcome of every variable, class, or method you implemented. For example, my `Triangle` class could hold a triangle that is valid or invalid, and this is influenced by the inputs users can provide to my app. In order to write tests, the general idea you should follow is: you should think of absolutely every possible scenario that will work, that won't work, and that may also crash your app.

Therefore, I thought of the majority of those different valid and invalid cases, created a triangle for each and every case, and tested if the expected triangle type matches the right logical one. This was achieved by using the `expect` function, as you can see right here. The `expect` function takes two required positional arguments: the `actual` and the `matcher`, which kinda makes sense, right? The `actual` is your implementation that you want to test, whereas the `matcher` is the true result it needs to match.

Note that each test has also a long description—a long title that it's 100% recommended to be as descriptive as possible, so that if a test fails in the future, you'll know exactly what needs to be checked out. You might have also noticed that the tests are surrounded in different `group`s. These do not play an important role in the standalone functionality of tests, but they make sure the tests look more organized, especially in the testing tab of VS Code.

For example, in this section, I am testing if the triangle area is calculated correctly based on the triangle types. And then I've split all of the upcoming tests into:

- Those triangles that are valid, in which I calculated the exact area with a calculator and checked if it matches the actual result returned by my `area` getter.
- And those triangles that are of course invalid, in which I test if indeed the getter throws an instance of `InvalidTriangleException`.

All of these tests can be run from terminal by typing in the `dart test` command, or by going into the testing tab and proceed from there by clicking this button. Either way, we have all tests ending up in green color, and that's perfect—that's the best thing you can see: all tests have passed.

### Other Types of Tests

Now apart from these tests, there are other types of tests like **component** or **widget tests**—tests that basically verify that a component which actually consists of multiple classes behaves as expected. A component test often requires the use of mock objects that can mimic user actions, events, perform layout actions, and instantiate child components. For example, in Flutter, mocking means that we don't actually have to press a button to verify that it does what it should—we can mock the action and let Flutter think that we actually press that button.

Other types of tests we'll see in the future are **integration** and **end-to-end tests**. As their name implies, these verify the behavior of an entire app or a large chunk of an app. An integration test generally runs on a simulated or real device, or on a browser in case of web, and consists of two pieces: the app itself and the test app that puts the app through its paces. An integration test often measures performance, so the test app generally runs on a different device or OS than the app being tested.

### Adding New Features with Confidence

Now before I end this tutorial, I want to give you a little insight of the coding process and how I will proceed writing some other implementation for my `Triangle` class, as well as how easy and straightforward it will be to test out the functionality.

So let's go right ahead and create a `perimeter` functionality. Whenever we call a `perimeter` getter, the perimeter of a triangle will be calculated and then returned by the getter. Note that we can only calculate the perimeter in two cases:

- When you have either the length of the sides.
- Or when you have the coordinate points. In the second case, we can actually calculate the distance between the points (thus the lengths) by using this formula.

So let's create another helper method called `distanceBetweenPoints` and return the value denoted by this formula. Now whenever we create a triangle from points, we can also initialize the `_a`, `_b`, and `_c` side lengths by using the method we just created. The `perimeter` getter is even simpler to implement compared to the `area` one. All we have to do is to return the `_a + _b + _c` parameter on the first two cases. If triangle is invalid, we'll throw an `InvalidTriangleException` as well. However, if only the base and height is given for a triangle, we can't really calculate the perimeter out of that. So we'll have to create a new exception called `UnsolvablePerimeterException` which will throw in this specific case.

Now after we finished implementing the `perimeter` functionality, let's go inside the `test` section and, as you'll be able to see up next, not only we have already previous tests that make us more confident, but we can also use some of their structure as it's pretty similar in order to implement the rest of the test and use cases for the `perimeter` functionality. So you see, even though you spend some extra time writing tests now, you can even share some of their structure to create other tests, and believe me, the process will become faster and faster day by day, line by line.

And I think it is finally time to end this tutorial on tests inside the Dart language. I hope you finally found the motivation to switch from writing unorganized code to writing concise and truthful tests—tests that will boost your confidence and development workflow in the long run. Don't believe me? At least give it a try by yourself once—you'll be really surprised by the outcome.

For the next tutorial, we'll switch our view to yet other really advanced topics in Dart: synchronous and asynchronous workflows. We'll start with the synchronous one. It is going to be a really, really important topic to be understood, so make sure you have your mind ready to grasp all the important concepts I'll teach you up next.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Synchronous and Asynchronous Workflows (Part 1: Isolates)

What is going on everyone? I'm Wicked, welcome back to my channel. Today, for the first time, we'll dive into what's probably the most important and advanced chapter of this "Dart from Novice to Expert" tutorial series: synchronous and asynchronous Dart workflows. This chapter has a really high difficulty level. As a result, in order to make the learning curve easier, I have split this chapter into three major parts. Today we'll tackle the first part, in which I'll talk extensively about:

- The difference between synchronous and asynchronous workflows
- What are the particularities of a Dart isolate in which we can find these workflows
- A bunch of really interesting examples that will challenge you while also making you understand all unique aspects of how each and every sequence of Dart code runs behind the scenes

So without further introduction, let's get right into this tutorial.

### The Factory Analogy

OK, first and foremost, in order to grasp all concepts in the most straightforward manner, let's move the tutorial inside a simple factory. I want you to pay attention to every detail I'll be mentioning about this factory and the people working inside of it.

On the left side of the factory, there is this motorized roller platform delivering boxes. On the opposite side, there is a shelf, and on top of it, there is also a screen showing which boxes are going to come soon down the line. Today at the end of the roller, there is a guy called John. John is the factory's math guru—he's able to calculate every possible expression as fast as a computer. He's a genius, and God knows only how he ended up working in this factory. The salary might have been really attractive, I guess.

John started his shift a couple of minutes ago and is still waiting for the first couple of boxes to show up. He has the ability to stop the roller whenever a box comes by using the buttons next to his post. Inside each of these boxes, there is an expression that needs to be calculated. John's job is to take each box out of the roller one at a time, open it, retrieve the expression, calculate it, write the result on the box with a marker, then place it on the shelves next to him. At the end, the paper having the expression will be tossed away into a trash container which is also conveniently located next to John. Sometimes, nobody knows exactly when, another guy called Michael comes and empties the trash or any other residues left around after John's intense brain process.

OK, now that we got this in mind, let's simulate a couple of minutes of John's job. Out of nowhere, 5 boxes come down the roller. John stops the roller, retrieves the first one, opens it, calculates the expression, writes down the answer on the box, places it on the shelves next to him, and throws the paper with the expression in the trash can. He turns the roller back on. The second box comes in line—takes it, turns the machine back off again, calculates the expression, places the box on the shelves, and throws the residue in the trash can right after it. Then again, the platform moves, delivering the next box. The same thing happens with the third box too—it gets calculated and placed on the shelves.

Following the same order of events, I want you to notice one really important aspect right now: all of these boxes are processed **synchronously**, meaning that in order for John to move to the next box in line, the expression for the current box needs to be calculated. This is a synchronous workflow in which you can't move to the next step without solving out the current one.

For the fourth box, however, John witnesses something he never experienced before. He stops the roller, opens the box, and inside of it there was nothing but a message from his boss. The message was saying that one of the guys in charge of creating the expression went to the nearest coffee shop for five minutes, therefore this box ended up empty. He promises though that after five minutes in the future, the guy will deliver the expression directly, since he will have it written on the road back to the factory. John already has an empty box, so it makes sense to receive just the content for the box in the future.

Now if John would be a robot being able to only process things synchronously, then the entire queue of incoming boxes would have remained blocked and unprocessed until that guy came out with the expression, so that John could calculate it and move on to the next box. However, John is smart and he decides to handle this event **asynchronously**. John will take his boss's words for granted—more like as a promise that sometime after 5 minutes (we don't know exactly when) the expression will come down the line, so he could calculate it and assign it to the box. He believed that there is no need to hold the entire production line just to wait for an answer that may come after 5 minutes or more than that. Since this operation allows processing of other boxes while waiting for the expression of another one, we call this an **asynchronous operation**.

As a result, John takes the box as it is and puts it unmarked on the shelf next to the other ones. Know that if somebody comes to the shelf and asks what's the answer of this box, John will tell him that it's just a box with no number yet, but it will have a result coming out soon. Having this said, John moves on to the next box waiting in the queue and processes it—calculates the expression, then marks it with the proper answer. After this is done, John gets in an idling position since there are no new boxes coming out on the screen.

While he's waiting, Michael may come and clean the trash can filled with calculated expressions, as they're not needed anymore. One thing to be noted is that Michael can happen to come at any time, even when John is working, in order to clean up things. He isn't always waiting for John to finish all the boxes. What if John had 1000 boxes to process? Then the trash can would have been filled to the top in a matter of seconds—that's why Michael will come by regularly to check the situation.

Finally, after he's been waiting for more than 5 minutes, the envelope containing the expression for the unmarked box arrives down the roller. John takes it, calculates the answer, and goes right ahead and assigns it to the unmarked box. Now all boxes are marked and there are no other boxes coming down the line, so he feels free to shut down the factory and call it a day.

John wants to highlight after this hard day of work that if you find this tutorial really useful and you appreciate the way I teach these concepts, please make sure to share the video, hit that like and subscribe button, and consider hitting the notification bell so that you'll know when I post a new video. Also, make sure to follow me on Twitter at @letsgetwicked—this is where I'm at most of the time. Having this said, let's get back to our tutorial.

### The Factory as an Isolate

Now you might be wondering: "Well, OK, so what's the point of this, Wicked?" You will be absolutely surprised, but what I'm going to tell you now is that the reality is that this factory is the exact representation of an **isolate** in Dart. An isolate is the place where all of the code you write inside a Dart program runs. You don't believe me? Say we have this exact Dart program now, I want you to carefully look at it line by line and tell me if you observe a pattern.

Of course, this code is the exact representation of all boxes John processed that day. You can see that the first three lines of code correspond to the first three boxes he was able to calculate and write the result of their expression right on them. Then, as a surprise, the fourth line of code got processed—represented by the fourth box with a feature that's delayed, in which his boss promised that the expression would eventually come after 5 minutes. John moves asynchronously to the 5th box, solves it as before, then gets into an idle state waiting for the previous promised expression to arrive. Finally, after 5 minutes (well, in our case for demonstration purposes, 5 seconds), the expression arrives, John calculates and assigns it to the unmarked box, then calls it a day, therefore killing the running cycle of our program.

Now if we run this exact same problem, you'll observe from the terminal that exactly the same things happen just as we described them. So having this in mind, let's compare a real isolate with this factory example and associate each of these components to their technical definitions.

### Technical Definitions

When we run a Dart or a Flutter program, the execution starts exactly from the file containing the `main` function. From there, Dart spawns an **isolate**—an isolate having the same name as the `main` function. An isolate is a component specialized in running the code. This isolate is basically the factory we've been talking about.

Now one really important particularity of the Dart language is that it is a **single-threaded** programming language. This means that all operations you will code inside any of your programs will be executed on a single thread of execution—one at a time, one after another. This is exactly why we have only one roller in the factory. The roller represents the single-threading characteristic. Multiple threads would have meant multiple rollers, but for Dart it is not the case, as everything works single-threaded.

This single thread of execution is technically called the **mutator thread**. Pay attention: I'm talking about the motorized roller and not the boxes that come down the line on it. The only one motorized roller represents a single thread. Now you might be wondering what those boxes coming down the line represent. Well, in our case, in the simple Dart app we run, they represent lines of code that will get processed one by one. But in a Flutter app for example, they might also represent other commands like rendering some components of the user interface or retrieving screen tabs. Generally speaking, these boxes represent **events** issued by the app running in the isolate. The entire line of boxes building up on the roller represent the **event queue**.

Note one really interesting fact though: when scanning for events, Dart always does it synchronously. For example, you don't see Dart going from line 1 to line 3 to line 4, then coming back to line 2 when executing the code, thus issuing the boxes out of order. Instead, it will go line by line from line 1 to line 100 consecutively, one at a time. The key difference here is that the events will always be issued synchronously, but they can be processed both synchronously and asynchronously.

And the guy in charge of processing the events is John—John is the **event loop**. He represents the brains of the operation—his brain is the event handler deciding what to do with the box that just arrived. When he sees that a couple of events will arrive, he'll process them one at a time in the order in which they arrive. If one of the events specifies that it will deliver its content in the future, then John will still process the box, place it on the shelf, then move on to the next box event. This results in Dart's asynchrony support.

So as you can see, asynchronous operations in Dart aren't done on a separate thread as you might think, but rather on the same thread. The only difference asynchronous operations make compared to the synchronous operations is that even though you don't have a response for an event yet, you can get to process other events until that response finally comes in. In a synchronous workflow, that wouldn't be possible.

I hope you get the idea. We use asynchronous workflows if we know for example that a task may take an undetermined amount of time to complete, and we won't want to freeze the entire app until we get an answer from it. For example:

- A network request from an API may take an undetermined amount of time.
- Storing a file on the internal storage on a device may take also an undetermined amount of time—maybe one phone has faster UFS storage than other.

Essentially, everything that may take an undetermined amount of time to be calculated should be tackled in an asynchronous manner.

### The Memory Shelf

So OK, John processes the incoming events, but what does this shelf represent where he seems to place all results? Well, this shelf represents the isolate's **internal memory**. So whenever you write something like `var a = add(3, 5)`, John will create a new integer object with a value of `8` on this memory shelf, and then he will assign the `a` variable to it through a pointer—the variable just points and accesses that value in the memory; it is not included in the object by itself.

You might imagine that not all processed events may end up in storing stuff on the memory. Take a tap of a screen for example: if a user taps on an area with no functionality, then John will handle the tap but do nothing in exchange.

The screen above the shelf represents the Dart code the isolate runs, because at the end of the day, this is where it's stored and this is where the events come from.

### Helper Threads

Now there is only one character left that's worth discussing. We've encountered him occasionally in the factory—Michael used to come from time to time to empty the box of residues left after the intense calculations John was doing for every box. Michael is called a **helper thread**—a thread which is specialized in his case in **garbage collection**.

But wait, Wicked, you said that Dart is single-threaded? Well, Dart is single-threaded when it comes to event processing—all instructions and events come and are processed on a single thread. But operations related to the isolate's well-being are handled by other internal threads found inside an isolate.

Now I hope you finally understood how an isolate works, especially after assimilating it to a normal factory.

### Isolates and Parallelism

You might have a couple of questions right now. At least I would have some. When we run an application, is it really just a single isolate spawned to manage all code? And the answer to this question is yes: when running Dart code, only one isolate is spawned to take care of it—one isolate with a single thread of execution. OK then, but isn't that limiting? What is going to happen if John (the event loop) has to calculate a really huge amount of information—perhaps a sum from one to this number I cannot even read? We know how much it's going to take, and it is going to take a lot of time, but the event loop has to process it. There is no way to bypass it since it's synchronous. Then all of the events waiting in the queue will have to wait a lot of time for the event loop to handle the calculation.

Of course, this is a limitation of Dart for being a single-threaded programming language. But is there a solution on how we can improve this? Yes, it is—it's called **parallelism**: running the code in parallel. Even though Dart starts running the code in one single isolate called `main`, we as developers can write code to spawn another isolate in which we can send this huge calculation event to be processed. In this way, while isolate number 2 will be busy calculating that huge sum, isolate number 1 will still be able to process the rest of the events coming down the line. So yeah, Dart can run code in parallel by creating multiple isolates.

But unfortunately, at this time, creating multiple isolates comes at a cost, as they are really expensive resource-wise. It's also pretty hard to communicate with each other—each isolate comes with its own memory, and sending messages between one another can be done only via control and send ports, so it's not really ideal. However, for now it's the only solution for our problem. Imagine that currently, spawning around 150 isolates takes around 850 megabytes of RAM, and that's because each one of them has its own dedicated memory. 1000 isolates can take up to 4.5 gigabytes of RAM, which is a lot especially for a mobile device.

### Isolate Groups

However, thanks to the amazing Dart team, they announced that soon (perhaps in Dart version 2.15), a new version of isolates will be released. They will be called **isolate groups**. An isolate group can contain multiple isolates, but this time those isolates won't have their own dedicated memory, but will rather share the same global amount of memory inside the group between each other. I can't tell you how excited I am, and you should be too for this change. Imagine that not only the amount of consumed RAM will be exponentially lower, but the communication between isolates will be more facile since they now will access the same memory. Developers will be able to spawn multiple isolates for parallel intensive work to ease the usage on the main isolate. Many, many advantages are going to come with this new change, believe me.

Dart developers benchmarked this new change: if previous standalone isolates took approximately 4.5 gigabytes of RAM for 1000 isolates, well, these isolate groups are able to spawn 10,000 isolates for just under 350 megabytes of RAM. Now if this doesn't seem efficient to you, I don't know what else is.

### Event Queue vs Microtask Queue

Now before I end this long tutorial, first and foremost I want you to take a closer look at what I told you about the event queue and the event loop from inside an isolate. You need to know that besides this event queue that may form out here, there's also another queue called the **microtask queue**. It's not another roller—it's just a way of saying that some elements have higher priority of being processed than others. Don't worry, it's really nothing all that different or special. Microtask queues are designed so that if you have for example three features and you want some of them to be calculated earlier, you need to declare them as microtasks and they'll be calculated before the other features.

I know it may sound a little bit strange at first, and that's why I want you to try and guess the output of the separate programs I'm showing on the screen right now. After you've done reasoning, we'll simulate them together—it will make the most sense this way, believe me.

Go ahead and pause the video and give it a try on how all these events are accounted for and processed by our friend John.

### Simulation Example 1

So if you're done, let's simulate them together one at a time. We'll start with the first one. Here's a minimalist representation of the main isolate that will run this program. We have the microtask queue, the event queue, and the event loop that will handle both of these queues. I'll name each event after the letter that's going to be printed so that we can track them more easily.

First event coming is event A, which is being taken care of synchronously by the event loop, so it prints out `A` and gets rid of it from the queue. The next event coming is this big future—it is a future, so it's being taken care of asynchronously as its content is going to be processed later on, so we'll put it somewhere later in the queue. Then event G will arrive that will be processed synchronously by the event loop and printed out. So until now, we have `A` and `G` printed on the screen.

Sometimes in the future, the content of this previous future will arrive in the event queue one by one. The first event is event B, which is processed synchronously, then printed. Then we have another future coming down the event queue, so because it's a future, we'll process it asynchronously because we are sure that the `print('c')` callback will arrive later on again in the event queue. Therefore, we'll place it again somewhere at the back of the event queue.

Now here's something interesting: the next event is `Future.microtask`. This means that it's a microtask event that will come in the future with a callback that's going to print the letter `D`. So we will assign it to the microtask queue. Next up, another future that will come in the future as an event with a callback printing `E`, so we'll place it into the event queue, but a little bit later on than the other one printing `C`.

Finally, we have another remaining event called `F` that we need to process, and the event loop will print it on the screen as it's ready immediately in a synchronous manner.

Now if there wasn't a microtask here, the order in which each future would have arrived to the event loop right now would have been `C`, `D`, and `E`, right? Indeed, but `D` is a microtask, and whenever we have a bunch of futures coming down the event pipe, the ones that are on the microtask queue have higher priority, so they're going to be processed first.

Having this set, the event loop takes the `D` event, processes it, and prints it. Then it processes the last two events in order: event `C` which prints `C`, and event `A` which prints `A` again.

### Simulation Example 2

For the second case, if there was no microtask, the entire microtask queue would have remained empty along the run of the program. Either way, microtasks are not something that you'll use very often—the majority of time, events will come down the event queue just as I showed you today.

Oh, and also don't worry if you don't really understand what a `Future` is and how to work with them—we'll learn every aspect of them in depth in the next two parts of this mini series.

Having this said, I think it is finally time to end the part 1 of this huge Dart sync and async workflows chapter. I hope you finally understand what an isolate is, how Dart handles asynchrony on a single thread, and what's the difference between synchronous and asynchronous operations.

In the next part, I'm going to dive into every characteristic of synchronous workflows, discussing and displaying everything you need to know about synchronously playing with one or more values.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Synchronous Workflows: Generators and Iterables

Hey, what is going on everyone? I'm Wicked, welcome back to my channel. In the previous part, I showed you a comprehensive explanation on how isolates work inside Dart, while also tackling some of the fundamental differences between synchronous and asynchronous events. Today it's time to get into more details about the synchronous part of the equation. Therefore, make sure you stick to this video, as some of the facts I'm going to talk about will most likely surprise you. So without further introduction, let's get right into this tutorial.

OK, so let's start by defining what a synchronous operation is. A synchronous operation is more like a task—a task that you definitely need to solve before moving on to the next one. Take a car wash for example: there are a lot of synchronous operations you can observe right there. First and foremost, the guy pre-washes the car, then covers it in active foam, the resulting dirt and debris washes away with a pressure washer, then wax will be applied on the car, the entire car will then be rinsed one more time before going into the drying section. All of these tasks from the timeline need to be taken care of synchronously. You can't do both pre-washing and covering the car in foam, since well, the foam will be constantly washed away by the jet stream. You need to tackle every task one at a time and move on to the next one, but only after you finish the current one, thus resulting in a synchronous workflow.

### Synchronous vs Asynchronous Operations

Dart uses synchronous operations a large majority of time. We saw in the previous tutorial how Dart reads a program synchronously—one line after another, issuing the corresponding events. In any Dart package we will code, you'll notice that the tendency is to have a problem that needs to be solved, therefore you'll split it into multiple smaller problems like these little containers. So now, in order to solve the entire problem, you'll need to solve those little problems one by one. Of course, there is a defined order in which you should tackle them, highlighted by the order in which you're calling the functions into the code. These problems will most of the time return something as a result of their work; otherwise, they're not really that useful if they're not aiding towards solving the bigger problem, right?

In a synchronous operation, a task or function is used to return a value—a type, a class. It may calculate an integer, a string, or perhaps it may return a `Student` class. We're talking of returning a **single value** in this case. But what if we want the result of a synchronous operation to consist of 0, 1, or multiple values? Can the event loop process a synchronous task and then return multiple values out of it? You might be tempted to say: "Well, it can return a list of those objects—what's the big deal about it?" Well, it's not always that simple. The truth is it will return an **iterable** collection of those values, types, or classes.

### Iterables vs Lists

So what's exactly the difference between a `List` and an `Iterable` you might ask? Well, an `Iterable` is a much more abstract collection. It is **lazily constructed**, meaning that it will only generate its items whenever you access one of them. An `Iterable` collection is being traversed with the help of an **iterator**, which is just a helper containing the current element it's at and also a function that will let it advance to the next element. Therefore, an iterable doesn't need to have a specified length—it's infinite, as in order to access an element, all of the elements are always regenerated with an iterator until it finds the one you're looking for.

A `List` on the other hand is a special non-lazy type of iterable. It is constructed directly the moment you call or declare it. It always has a defined size; it doesn't need to have an iterator since all values have their own index and you can access them directly by using the list access operator.

This is why when looping through an iterable, you can't use an ordinary `for` statement, as you cannot access the elements of it directly. You'll have to use the `for-in` statement or `iterable.forEach` method to achieve that.

One important thing to be noted though is that since this `Iterable` is such an abstract type, it can be used to incorporate any number of generated results, and you might imagine this is exactly what we need for generating multiple values synchronously. We don't need the restrictions of a list—we just need something that's more unconstrained.

This is why:

- If you want to synchronously calculate a single element, you'll have a type here.
- If you want to calculate multiple elements, you'll have to return an `Iterable` collection of those types.

As a quick preview, maybe you can make an easier analogy: in an asynchronous workflow, returning a single value results in a `Future<T>`, and returning multiple values results in a `Stream<T>`. These are their correspondences when talking asynchrony—we'll get to those in part 3 of this chapter. But for now, let's focus on our synchronous characteristics.

### Synchronous Generators

Let's start easy with something you definitely have seen before. We have a simple function returning the sum of two elements `a` and `b`. This is actually the case that corresponds to synchronously generating a single value out of this function. This kind of function will always return a value, right? Well, but what if we want to have a function that can generate none, one, or multiple values? Well, in this case, we can really make use of the `Iterable` class.

What we're going to do here is specify: "Dart, I don't want to have all values in a collection returned as a whole. I want to generate them one by one synchronously when they're needed." Say for example we have a function called `show` that will take an `n` parameter and generate all elements from 1 to n. This is all we want. Well, in this case, we need to mark this function as being a **synchronous generator** by using the `sync*` keyword.

In a synchronous generator, you can't simply use `return`, as that would literally return a single unit type whether it's an integer or a list of integers. Every time `return` terminates the function and returns only one value. Instead, you'll have to use `yield` so that you can generate values out of the function.

Imagine a synchronous generator function having in mind what we saw in the previous tutorial: Dart processes the lines of code in its internal synchronous generator function and then yields the events one at a time. It does that synchronously, so it yields an event only after the current line of code has been traversed. Then it moves on to the second one, checks it, then yields another event, and so on and so forth.

You might imagine why you can even generate no elements from a synchronous generator function—the `if` statement might never be called; it is a possibility. A normal function on the other hand will always have to return a value no matter what.

### Lazy Evaluation

But now I am sure you still have a couple of questions regarding why we should use a generator function instead of a normal function returning a list of elements. This is exactly why we're going to create a normal function having the same functionality as the generator function. We'll call it `showNormal` as it's a normal function, compared to the `showGenerated` one we created earlier which is a generator function.

Notice I have placed some `print` statements that will help us better debug and understand what's happening with our program. Now let's say we call the `showNormal` function with a number of 10 and assign it to a variable. What do you think is going to happen if I run this program right now? Well, it will print that it started the job, print the `i` values one by one from inside the loop, and that it ended the job.

Now what do you think will happen if we call the `showGenerated` function again with the same number of 10? The same thing, right? Well, surprise—nothing happened. Why? Because as I told you, an iterable is a **lazy collection**, meaning that it will only be generated when a potential element from inside of it gets accessed inside the code.

So let's see what happens if we access something like the last element of the generated collection. Now as you can notice, the generator function will run and start generating the elements up until the last one, then return it. If we try the same thing in the case of the list, you might say that it prints mostly the same exact thing. Although it looks the same, it's not the same behavior underneath. You'll understand the major difference up next.

What do you think is going to happen if we print the first element of the list now? Well, it will print the first element right after it printed the last one, and that's because the collection is already there—every item inside of it has its own predefined space and can be accessed directly. In the case of generators and iterables, this is not the same.

When calling both `last` and `first` elements of an iterable collection generated by our function, notice one really important key difference: it runs the generator once in order to access the last element, but it is incredibly clever that for the first element, the generator only has to run for one single position, instead of generating the entire iterable again then accessing the first element.

So having this in mind, we can observe two major differences between lists and iterables:

1. **Lazy loading**: Iterables are lazy-loaded, meaning that the generator function will run only when a potential generated element from inside of it is accessed.
2. **Efficient generation**: Each run will generate just the right amount of elements it needs. We saw that we don't need the entire amount of generated items to access the first one.

Either way, if you want to store all elements generated by a synchronous generator function into a list, you can do it easily by calling the `toList` method. But this is what I wanted to highlight: you should always use iterables when working with synchronous generator functions, as they're smart and efficient.

And not only here—notice that iterables are all over the place. For example, if you have a list and you want to retrieve its even elements, the result of this is going to be a lazy iterable that will generate its values only when a potential item from inside of it is accessed. You can even create an instance of an iterable directly by using the `generate` constructor. For example, again, this is set to generate three integer values from one to three. It won't generate them right away, but only when they're accessed. And if for example we want to access the element at position 1 or 2, the generator will run only until the 1 or 2 value is accessed—it will continue with generating the value 3 since it's not needed in the program.

### Laziness vs Asynchrony

Also, I hope you realize that everything I said happens **synchronously**. Every item is generated one after another, and no other task can run in between this process. Please do not confuse laziness with asynchrony:

- **Asynchrony** means: "Hey, I know I have to generate these values. I will generate them in the background—you can do other things in between."
- **Laziness** means: "Hey, I know what I have to generate. I'll just generate them synchronously in this case when you need a specific value from them."

### Yield Star

One quick tip I want to give you before we end this tutorial is that inside a generator function, you can call another generated function by using the `yield*` keyword. For example, along with those numbers here, we'd also want to generate their negative siblings that are being calculated in a separate generator. Well, all you have to do is to use the `yield*` keyword in order to call that generator function inside our initial generator function. And voila—now if you need the last element, both generators will run.

And having this said, I think it's finally time to end part 2 of this Dart sync and async chapter. I hope you understood how to create, use, and consume a generator function, and especially the difference between iterables and lists.

In the next part, I'm going to dive into every characteristic of asynchronous workflows, discussing and displaying everything you need to know about asynchronously playing with one or more values. We're gonna talk about `Future`s and `Stream`s, so prepare yourself, as it is going to be a really important lesson to be understood.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.

---

## Asynchronous Workflows: Futures and Streams

Hey, what is going on everyone? I'm Wicked, welcome back to my channel. In the first part of this chapter, I showed you a comprehensive explanation on how isolates work inside Dart, tackling some of the fundamental differences between synchronous and asynchronous events. In the second part, we also got our heads into how we can work with single or multiple synchronously generated values. Today, it's finally time to check the third and last part covering up the asynchronous particularities of this chapter. Please pay as much attention as possible to this tutorial, as you'll learn about two of the most important concepts of Dart language: `Future`s and `Stream`s. So without further introduction, let's get right into this tutorial.

In the previous part, I started a tutorial by mentioning that a synchronous operation is more like a task that needs to be taken care of before proceeding to the next one, right? Well, can you guess what an asynchronous operation is? Not surprising at all—an asynchronous operation is still a task. But the major fundamental difference compared to a synchronous task is that we're not restricted to wait for the task to finish until we can get to the next one. In an asynchronous environment, we can process multiple tasks while the current one is still being taken care of.

Now the best analogy I could make for this tutorial regarding these asynchronous operations is that we as humans can use some of our tools to work asynchronously in a really efficient manner. Say for example you want to watch a documentary on TV, iron some of your shirts, and wash some other clothes. It would be literally three times more efficient if you do all of these tasks simultaneously instead of doing them one at a time. Therefore, you can set the washing machine to wash your clothes while you iron your shirts in front of the TV, watching the documentary.

In the previous tutorial, we saw this really important table: in an asynchronous workflow, a single value that we know is going to be calculated and retrieved later on has a type of `Future`. On the other hand, 0 or multiple values that we know they're going to be calculated and retrieved later on have a type of `Stream`. You might imagine that streams, compared to iterables, can emit all values asynchronously while other tasks are being taken care of in the background. While iterables only emit the values synchronously one after another, while no other task can be executed in the background—thus highlighting the fundamental difference between synchronous and asynchronous workflows.

We're going to tackle `Future`s and `Stream`s in great detail in the following minutes. So let's start with `Future`s first.

### Futures

So when thinking of a `Future`, you must think of it as an asynchronous event. We talked about those in the first part of this chapter. Back then, we observed that a `Future`, compared to a synchronous well-defined type, brings some uncertainty into the game. It's just like the future versus the present in the real world we're living in—we don't know what the future will reserve for us. Therefore, the asynchronous event denoted by a `Future` can be represented as a box. This box can be under four states during its lifetime:

1. **Unprocessed** – meaning that it's still waiting in the event/microtask queue to be processed by the event loop.
2. **Uncompleted** – a state where it's been processed by the event loop but has not yet retrieved the promised calculated value.
3. **Completed with an answer** – in which the promised value arrived with an expected type.
4. **Completed with an error** – in which the promised value didn't arrive and instead it threw an error.

A synchronous event on the other hand can be represented as a box with only three of these states: unprocessed, completed with a value, or completed with an error. The "uncompleted" state is not possible to be achieved in a synchronous event, since synchronous events have to be completed before moving on to the next one in line. I hope this really makes sense for you right now.

So in order to understand all of these particularities, let's go ahead and power up VS Code and see how we can play with those `Future`s. The best way to start this approach would be to take a look at some of the most popular constructors of a `Future` and perhaps see how all of those execute and set their events on either the event or the microtask queue.

#### Future Constructors

**Default `Future` constructor**:
This is probably everyone's choice when creating a `Future`. If we go ahead and check out the implementation, we can notice it accepts a function as a parameter, and this function can have a return type of either `Future` or a normal type. Most of the `Future`s will accept both of these types as the computation parameter. This is why we have two examples for each of these constructors. Also, we can actually see that Dart creates a new `Future` out of this and uses `Timer.run` to run the `complete` method with the computation function we provided. In this scenario, Dart has actually put the workers to work in order to complete that box we just talked about earlier.

**`Future.delayed` constructor**:
As you can see, it is really similar to the default `Future` constructor. The only difference being that the future computation will be executed after the amount of time you provide as a `Duration` parameter. In our case, I set it to 1 second, so only after one second the computation will run and the `Future` will try to complete. Note one important deduction from this: a future that is delayed with `Duration.zero` is equal to the default `Future` constructor, as it won't wait for a specific period of time until it's executed.

Normal futures like the ones we discussed until now are being set as events on the **event queue** inside the isolate, and not on the microtask queue.

**`Future.value` constructor**:
This is a really special constructor as it won't take a function as a parameter, but rather, as its name implies, a normal value or a future value. `Future.value` is used whenever you want to complete a `Future` with a value immediately. In this case, it's like printing the value directly, but in an asynchronous manner. In this specific case, the event is actually placed on the **microtask queue** since it has priority of being printed immediately. This is obviously achieved whenever the value passed as a parameter is completed, like in our first case. However, it can also take in a `Future` as a parameter. In this case, our line of code is actually equivalent to writing this default `Future` with the closure returning `6`. Believe it or not, Dart will interpret this line of code as being this default `Future` constructor, since the `Future.value` constructor can't complete with a value immediately.

**`Future.sync` constructor**:
`Future.sync` is really, really similar to `Future.value` in a sense that instead of taking a value as a parameter, it takes a closure (a function). As you can see from the implementation, if the closure evaluates into a value that's not a `Future`, it simply calls the `Future.value` constructor with the return value of that closure. Otherwise, if it is a `Future`, it simply returns that future.

So to sum up:

- Our `Future.sync` constructor here is equal to `Future.value(7)`. This is what Dart is going to process at the end of the day.
- Our second `Future.sync` constructor is simply equal to a normal `Future` constructor, since it cannot calculate it right away.

Again, the only difference is that `Future.sync` takes a closure while `Future.value` takes a value as a computation parameter.

**`Future.microtask` constructor**:
`Future.microtask` constructor on the other hand is a little bit more different than the previous two. If we browse its implementation, we can see that it uses the `scheduleMicrotask` function. This function will actually place the event denoted by the calculations inside of it right on the **microtask queue**. So compared to the previous `value` and `sync` constructors that resulted in a default `Future` constructor if the computation parameter was a `Future` (thus on the event queue), this being a microtask will result in a `Future` but that future will be placed on the microtask queue instead of the event queue. The rest is pretty much the same at the end.

#### Chaining Futures

For spicing things up a little bit more, I have added another set of default `Future` constructors. Note that each of these `Future`s will eventually complete in either a value or a `Future`, therefore print a number from 1 to 12. This number representing the order in which these lines of code were called in the first place. We know that when running a program, the isolate will synchronously read the code in the `main` file line after line, so it will go like 1, 2, 3, 4, up to 12. This way, for learning purposes, we want to know the order in which Dart will print the result of this program.

What you might also have noticed is this `then` function that we call after we create the `Future`. This actually helps Dart know what to do with the `Future` or the box when it completes. Therefore, inside this function, you can have a closure you can use to do something with the response you receive later on. We're actually telling Dart to register a callback to what's going to happen when the value will be received. In our case, I set up the `print` closure so that it will actually print the received value.

Basically, if we had not placed this `then` function there, all of the incoming values would have been lost, because there's nothing that can listen to when they're coming. It's like a bus arriving at a station—if nobody is waiting for it in that station, it just leaves and is gone forever.

As I said before, futures may not always result in proper values, but can also end up in throwing errors. As a result, we also have an `onError` method we can chain next to `then` in which we can decide what to do if we got an error as a response to a `Future`. We also have a `whenComplete` function we can chain. This is called whenever the `Future` returns a value or an error, no matter what—it's more like the `finally` statement in a `try-catch` block.

Having this in mind, what do you think the output of this program will be if we run it right now? If you watch the first and second part of this chapter, you should be prepared to simulate it. I'll give you 10 minutes to think about it—you can pause the video and try it by yourself. However, note that as I said at the beginning of this chapter, these may seem like simple stuff, but you'll actually see from the example above how difficult these simple lines of code can get to interpret.

### Simulation of Futures

Let's go ahead and run the program by typing in the famous `dart run` command and check the output. Now if you got the same output as the one showing up on the screen, congratulations—you absolutely master futures, you're an absolute genius. But if you were like me a couple of days ago, you wouldn't be able to get this result not once in a million times.

Now in order to understand where you are wrong, I want you to pay attention to the real simulation process as it is very detailed and a little bit mathematical I would say. So in order to start the simulation, what I would recommend you to do as a primary step is to construct the event and microtask queues, as well as the output for the program. I will also add another auxiliary queue that will represent the order in which Dart reads the lines of code one by one. Notice we also have two synchronous calls: one marking the start of `main` and one marking the end of it. The lines of code are read by the isolate from right to left, just like the event loop does.

OK, so the first line of code is the synchronous `print` call. This is processed directly by the event loop, and as a result, `"start"` is printed into the output zone. The next line of code brings us to the first async event denoted by a `Future` which is going to complete with a closure evaluating in `1`. As a result, the event loop knows that sometimes in the future, the answer to this `Future` will arrive. Therefore, we will place `1` (which is the result) on the event queue.

Then we move to the next line of code denoted by this `Future` which is going to complete in a closure evaluating into another `Future`. Dart interprets this and knows that sometimes in the future (a little bit later than the previous event), the response to this `Future` will arrive. The result of this `Future` being another `Future`, we'll mark it as `F(2)` for ease of understanding. Again, note that the order in which the events will be processed later on is from right to left, as the event loop is somewhere in the right part of these queues, processing events one by one.

Moving on to the next line of code, we can observe we're investigating what's going to happen if we have this `Future.delayed` constructor. Well, in this case, we can see that the `Future` will be created after one second. So we know that in both of these lines of code, the response will come a little bit later on into the event queue. The rest of the lines aren't delayed, so most probably these two events will always sit at the end of the event queue, just because the rest of the futures will be processed much faster compared to this one second. So let's go ahead and set them at the end of the event queue just like we did with the previous `Future`s, but this time we need to remember that these will happen long, long after the previous two ones, so I'll space them out a little bit.

Next up, we have this line highlighted by the `Future.value` constructor. As I mentioned earlier, since this value is a standalone value and not a `Future`, it means that the `Future.value` can complete directly right away. As a result, the event won't be placed into the event queue, but rather into the **microtask queue**, so that it has higher priority. As a result of this, we'll place `5` onto the microtask queue.

The next `Future.value` constructor has a value of `Future` sent as a parameter, and according to what we discussed earlier, we know that the event loop will treat this as being a normal `Future` with a closure ending up in returning `6`. As a result, `6` will be added to the event queue. But bear in mind, it won't be added at the end of the queue since those two events are delayed by one second—it will be assigned just before them.

The exact same thing happens to both `Future.sync` constructors:

- The first one being a closure ending up in returning `7` can complete the `Future` right away, so it will be placed on the microtask queue.
- The second one being a closure ending up in returning another `Future` cannot complete our `Future` right away, so Dart will process it as being a standalone `Future` and will place the `8`th event on the event queue again before the last two delayed events occur.

Now moving on to the microtask part of our program, this is where things get really interesting and unique. Bear in mind, in this case both of these resulting events will be placed on the microtask queues no matter what. As a result, first and foremost `9` will be placed onto our microtask queue, followed by `F10`. Again, pay attention—even though this is a normal `Future`, it's constructed with a `Future.microtask` constructor that will schedule it on the microtask queue no matter what.

Moving on to the last two normal `Future`s, those will be placed again into the event queue, but before the last two delayed ones. So we'll have an `11` and an `F12` right now.

The event loop scans the first line of code, sees that it's synchronous, and prints it directly as an output. At this moment, all lines of code were read, the microtask and event queues were established, and currently our console should only print `"start"` and `"end"`.

Now the event loop will start processing the next batch of events. But as we know from the first part of this chapter, the events on the microtask queue have priority. Therefore, it will process those first. So it will process `5`, print `5`; process `7`, print `7`; process `9`, print `9`. Then it will get to this `Future` that will have to process. As surprising as it may sound, the result of this `Future` which is `10` won't be placed onto the microtask queue, but rather on the event queue, because it's a normal `Future`. It will also be placed before these two delayed events. As you can believe, all the operations we've processed until now happen in milliseconds. As a result, we'll put it just right here.

Now since the microtask queue is empty, the event loop can move on to processing events from the event queue. It will process `1`, print `1`. Then receive this `Future`, process it, and place `2` again before the 2 delayed events at the end of the event queue. Then it will process `6`, print `6`; process `8`, print `8`; process `11`, print `11`. Then it processes `Future` of `12`—just like with the previous ones, `12` is set at the end of the event queue right before the two delayed events.

Now the event loop will process `10`, print `10`; process `2`, print `2`; process `12`, print `12`; and process `3`, print `3`. Finally, at the end, it will encounter the `Future` of `4`, process it, and place `4` at the end of the event queue being the last event. Then the event loop will process this last event and print `4`. Both of the queues are now empty and the isolate terminates the program. And this is the final output of this program. It seemed easy at first, but as you saw, there were some pretty tricky events you had to consider.

### Another Simulation Example

Now to clear things out even more, I have another example for you. Can you guess what the output of this program will be? I'll leave you again a couple of minutes to try and experiment. So go ahead and pause the video and simulate it by yourself.

This time we'll speed up things a little bit. I'll create both of the queues plus the output right away and will process the events line by line. The first line is a synchronous `print` statement, so the event loop will process it right away and print `1`. Then the next line will schedule a microtask with a closure returning `2`. As a result, we'll place `2` onto the microtask queue.

Then we have a `Future.delayed` constructor which after a delay of one second will create a default `Future` with a closure returning `3`. As a result, we'll place `3` into the event loop, but again, take in mind this is going to be delayed quite a while.

Then we move over to a really interesting `Future`. So we have this `Future` chaining multiple `then`s. What you need to know about this is that as we talked, the first `then` will be executed whenever `4` will arrive in the event queue. So for the moment, we'll only place `4` into the event queue, but before `3` which is delayed. We shall keep in mind that this `4` is linked to the other `then` events.

So we'll move to the next line, which is again going to place `9` on the microtask queue. Then we'll have again a nested `Future`—this time when `10` will arrive down the event loop, we'll know we need to process these events too.

Moving on to the next line, as before, the event loop will scan it and place `13` into the event loop, but before the delayed event. Then we have another microtask which will place `14` into the microtask queue. And finally, the event loop receives a synchronous call which is going to print `15` directly into the console.

So for the moment, only `1` and `15` will be printed into the console. We have elements in both of the queues, but since microtasks have priority, we'll process those first. So the event loop will process `2`, print `2`; process `9`, print `9`; process `14`, print `14`. And the microtask queue is emptied.

Now on to the event queue: it will process `4`, print `4`. But remember, `4` was chained with multiple `then` callbacks after it. What you need to know about these callbacks is that they will be executed immediately—in this case, they won't be enqueued into any of these queues. As a result, it will move to the first `then`, print `5`, then execute the entire callback inside the next `then` function. In this callback, we'll print `6` and place a new microtask `7` on the microtask queue. We have one more `then` callback to execute, which is going to print `8`.

Now if we analyze the queues, we can see that the microtask is not empty anymore. As a consequence, the event loop will have to take the next microtask events and process them until the queue becomes empty again. So it will process `7` and print `7`.

Now moving on to the next event, we'll take `10`, print `10`. And since this is linked to this `then` callback, it will make sure to execute it before moving on to the next event. As a result, we'll process this first callback which is going to return a `Future`. As a result of this, we'll need to place `F11` onto the event queue before the delayed event, of course. The trick here is that we're able to process the next callback only after the event loop processes the `11` event, because that is the moment `F11` will be completed with a value of `11`.

As a consequence, the event loop will move on to processing the next event from the event loop, which is `13`, and printed. Then it will receive `F11`, then place `11` into the event queue before the delayed event. When the event loop receives event `11`, it prints it. But remember, it was linked to a `then` callback a couple of moments ago—that `then` callback would get executed right now, resulting in printing `12`.

The next and last event is being processed, ending the workflow by printing `3` and terminating the isolate process. This is the output we should receive, and as you can see, it checks with the one resulting from running the Dart program inside VS Code.

I want you to observe that not everything related to asynchronous programming is easy. Whoever said that futures are really easy to understand and practice is lying. It will definitely take some time to get used to how everything goes where, but at least for now you have a strong foundation you can rely on.

### Await Keyword

So right now, let's head back to our first example. We understood the concept of a `Future`, which is more like an empty box waiting to be filled with the result of that computation, right? But at the moment, if you pay closer attention to our program, apart from printing the result when it comes down one of the queues, we're doing nothing more than that with the result we've been waiting for so long.

Let's say we have a variable `a`—we want the result of this `Future` to be assigned to this variable `a`. Suppose this calculation here is really important and it's done asynchronously in the background. The intuition will tell us: well, we can assign the value into the `then` callback here, right? So that whenever the callback is executed, we'll just write `a = value`. This is 100% correct in this case. After the `Future` is completed with value `1`, `a` will be assigned to `1`.

But obviously, if you created this variable, then that means you're going to use it somewhere else, right? Let's say all we want to do is print it a line below so that we can check if our callback works as it should. What do you think this statement is going to print? It should print `1`, right? Well, surprise—if we go ahead and run the program, Dart throws us an exception telling us that local variable `a` has not been initialized yet. Why is that? Didn't we initialize it when we completed this `Future` here? Yes, the variable got initialized when the `Future` completed—that's 100% true. But the variable we don't know from this equation is: **when** is this `Future` going to complete? The truth is that nobody knows when a `Future` will complete, because this is the whole idea behind a `Future`: it will eventually complete, but sometimes in the future—nobody knows when, not even the event loop.

A couple of minutes ago, yeah, we were able to estimate a little bit the order in which the futures were going to complete. But what we didn't know is **when** they were going to complete. As a result, what we're actually doing wrong in this program is expecting the `Future` to finish some time before we call the `print(a)` statement, right? But what's actually happening in the background is: start processing the `Future`, then registering a callback to execute whenever the `Future` completes, even though it doesn't know when the `Future` will complete. As a result, it will move on to the next event—this is the principle of asynchrony. Therefore, it will process the next event which is synchronous, but it notices that the value we're trying to print hasn't been yet initialized, since the `Future` hasn't been yet completed.

This is probably one of the most important async concepts to be understood. Then you might say: "Well, there must be a way to wait for the `Future` to complete before we assign the `a` variable to the value, right?" Yes, you might have heard of the `await` keyword. This is absolutely its only purpose: to wait for a `Future` to complete. So let's go ahead to see how we can achieve what we want with the `await` keyword.

Well, first of all, we can get rid of this `then` callback for now. We have this standalone `Future` right now. After removing the `then` function, nobody is listening to it anymore—it may complete, it may throw an error, nobody cares. But we want the value it completes with to be assigned to our variable. Well, in this case, all you have to do is to assign it directly just like this. But you see, this is a `Future` that's going to complete with an integer, and this is a standalone normal integer. Therefore, we need to wait for this `Future` to complete in order to assign it to our `a` variable.

As you can see, Dart isn't happy about this. In order to use `await`, we need to mark the function we're calling it as being asynchronous, and we can do that by writing `async` right before the body. Now an `async` method will always return a `Future`, since well, similarly to how we're waiting for a `Future` to finish before assigning its value to a variable, others may also want to access the return value of our function. So we'll need to let them know that the content inside of it will come in the future.

Now if we go ahead and run the program, Dart will process this `Future`, wait for it to finish, assign it to the `a` variable, and then move on to the next event in which it will print its value. But then you might say: "Doesn't this defeat the entire purpose of asynchronous workflows—waiting for an event to finish before we can get to the next one?" Yes, this is correct. Using `await` will pause the entire thread until this `Future` is completed. The idea here is that the computation function running in the background runs asynchronously—we literally saw this a couple of minutes ago. However, if you want to know when exactly the `Future` will complete, you will have to use `await`, and this will indeed make the workflow a little bit more synchronous. This is why if you really depend on the result of a really high computational async process, you may want to spawn another isolate and make that one process it while you're managing other events.

Now what about the `then` callbacks? Does this mean they're useless in this scenario? No, they're definitely not. They can be used as an alternative way of coding futures. We can actually use it to assign the `a` variable to the value with a `then` callback. But still, if you want to know exactly when that `Future` is going to be completed, you'll have to `await` for it.

So yeah, overall, I hope you understood how asynchronously returning a single value works with `Future`s. But now it's time to get into something even more complicated—actually, if you entirely understood the `Future`s part, `Stream`s will look much more straightforward and easier to grasp.

### Streams

So compared to `Future`s returning one single value in the future, `Stream`s, similarly to iterables, can return zero, one, or multiple values. The difference between `Stream`s and `Iterable`s though is that `Stream`s values are not returned synchronously right away one by one, but rather asynchronously in the future.

In order to understand this easier, let me show you one of the simplest streams you can implement. We're going to use the `periodic` named constructor to achieve this. Basically, without looking into the documentation, what this line of code actually does is emitting values from 0 to infinite with a delay of 1 second between them. If we run the program right now, we can see that nothing gets printed. This is because just like in the case of a `Future`, the values coming down the stream need to be listened to. If `Future`s had the `then` callback, well, `Stream`s have a similar function called `listen`.

As a result, we can call `listen` on our newly created stream so that whenever a new value will be emitted down the stream, this `listen` function will be called and the closure inside will be executed, therefore printing the value. If we run the program again right now, we can see the stream in action—just notice how each value comes down the stream one after another. This is the concept of a stream.

Now in order to see that this is actually happening asynchronously in the background, why don't we create another stream in the case of which we'll emit negative values from 0 to -infinite every 2 seconds. Now you can clearly see, if we run this program, that for each two positive values, we get a third negative value. This is because the first stream is emitting values each second and the second one is doing it every two seconds, while they're both running asynchronously in the background.

And observing what we previously discussed about `Future`s, we know that `Future`s complete with a value in the future, right? As a result, we can actually construct a `Stream` from a bunch of `Future`s using the `fromFutures` constructor. Note the asynchrony support again: since if we set these two `Future`s as a parameter to the constructor, they will be printed again in the right order, since the `Future.value` will complete first, therefore it will be added to the stream earlier than the normal `Future`. I want you to observe how everything starts to make sense right now.

#### Stream Components

Generally speaking, when we talk about a stream, we should think of it really as a stream of water. You can think of the values emitted down the stream as being some ships containing those values. Of course, those ships are added to the stream by some authority—they can't simply appear out of nowhere. And they obviously need to have a destination dock where someone expects them (aka listens to the values coming down the stream).

- The authority adding them to the stream is the **stream controller**.
- The dock expecting every boat to arrive is a **stream subscription**.

Know that by default, only a single stream subscription can listen to a stream. The stream needs to be a broadcast stream so that multiple subscriptions can listen to it.

Having all these components in mind, you need to know that you can use them to create a stream of your own. For example, the first object we need to create is the `StreamController` instance. As I said, this is the authority that's able to add ships down the stream. By creating a `StreamController`, we're actually linking it to a stream, because a `StreamController` will always come packed with a stream. As you can see, we can actually access it by typing in `streamController.stream`. This is a getter returning the created stream.

So currently, we have initialized the stream and the stream controller. But how is this controller going to add ships with data down the stream? Well, for this we need to use the `add` method from inside the `StreamController` class. We want to achieve the same behavior we had with the `Stream.periodic` constructor. As a result, we'll create a `Timer` object with the help of `periodic` constructor. This timer will execute this callback for every second for an undetermined amount of time in our case.

So before the timer runs, we can create an integer value and assign it to `0`. Then for every tick of this timer, we can add the current value to the stream by using the `streamController.add` method, and then increment the value. Remember from long ago: if we had `++value` instead, then the value would have been incremented before being added to the stream.

So we implemented the stream controller, the stream, and programmed how the controller adds new values down the line. But now we need to set up the dock listening to the stream. As a result, we'll just type `streamController.stream.listen`, and for each of the received values, we'll print them just as before. Now if we run the program, we can observe we have the same functionality just as with the `Stream.periodic` constructor, but at least now you know the functional components of a stream.

#### Stream Subscriptions

Note that this `listen` function returns a `StreamSubscription` just as we discussed, so we can actually assign it to a variable. But now Dart shows us this warning mentioning that we haven't written a line of code that's going to close this subscription when they won't need to listen anymore to the stream. This is a vital concept to be understood: when you create a `StreamSubscription` object, it won't stop listening to the stream until you'll manually `cancel` it. Ideally, you'd want to cancel it after you're not interested in the values of the stream anymore, or whenever the stream won't simply emit any more values.

So for example, in our case if our value ends up being `5`, then we'll cancel the timer as well as the stream. As you can see from the code right now, as a result, the stream won't emit any new values anymore, but the stream subscription object will still be listening to the stream, which can lead to memory leaks. So if the value becomes `5`, then we'll also cancel the stream subscription. Now the warning is gone and everything works just as it should be.

#### Broadcast Streams

What I want you to also understand is that by default, only a single stream subscription can listen to our stream. If we try to create another one listening to it and run the program, Dart will throw a `BadStateException` mentioning that this stream has been already listened to. In order to have multiple stream subscriptions listening to the same stream, the stream needs to be a **broadcast stream**. As a result, we must create a `StreamController` with the help of the `broadcast` constructor. Now if we go ahead and run the program, we can see that both of these stream subscriptions listen to the same stream, therefore printing each value twice.

So I hope you kind of understood the main components of a stream. But now the same question arises just as in the case of `Future`s: do we know exactly the moment when a value will come down the stream? Maybe we'll need, for example, to retrieve the biggest value emitted by the stream. How are we going to do that? Obviously, we'll need to `await` for the values of the stream in order to calculate which one is the largest, as we don't really know when each of the values will arrive to the stream subscription.

We will comment the stream subscription implementation for the moment. So we know that in order to wait for a single `Future` to complete, we use the `await` keyword. But remember, a stream will return multiple values. As a result, we will need to use an `await for` structure. So for each value we're waiting for, we can calculate the maximum value directly. And when the stream will get closed, then the `await for` will also exit and Dart will print the max value on the screen.

We can also achieve this again by using the `forEach` method directly, so that for each value we retrieve, we calculate the new maximum. But don't forget to `await` for it to loop through all stream values.

You see, streams are really similar to `Future`s in many ways, as instead of returning a single value in the future, streams may return 0, 1, or even multiple values in an asynchronous manner. Streams are a huge topic to discuss and it would take me ages to do so. I'm trying to show you the major concepts so that you'll start a journey of understanding them with a solid foundation.

#### Asynchronous Generators

You need to know that we're not done talking about the methods on how you can create a stream of data yet. I want you to remember from my previous tutorial how we were able to create an `Iterable` by using a synchronous generator function. Well, in the same manner, we can create a `Stream` of multiple values by using an **asynchronous generator function**, as we're going to see up next.

So creating an asynchronous generator function is absolutely similar to creating a synchronous one, just as we saw in the previous tutorial. This time though, the return type won't be an `Iterable`, but rather a `Stream`, and the keyword won't be `sync*` but rather `async*`. Let's say for example we want this async generator function to generate values from 0 to 4 onto the stream. To achieve this, we'll have to use a standard `for` loop from 0 to 5, and then use the same `yield` keyword to add the values down the stream. This is just like we were calling the `StreamController.add` method before.

Obviously, since this generator returns a `Stream`, we can call the `listen` method on it and print each of the elements we will retrieve. If we want them to be a little bit delayed, we can actually `await` a `Future.delayed` with a duration of one second inside the `async*` generator. It's that easy.

Oh, and also similarly to how a synchronous generator could yield another generator with the `yield*` keyword, the same happens in the case of an asynchronous generator. We could for example `yield*` another stream within our main stream just like this, and everything will work just as expected.

I want you to understand and see by yourself how abstract and interesting streams can get. They can be really useful in multiple scenarios and they represent the foundation of reactive programming—a design paradigm that relies on asynchronously programming logic to handle real-time updates to otherwise static content. We'll use streams all the time in future Flutter tutorials.

If you want to learn more about the power of streams, I would highly suggest you to go right ahead and check out the RxDart package—a package that will provide so much more functionality to the already impressive Dart streams API, and perhaps let you understand more concepts about what can be done with streams.

Having this said, I think it's finally time to end this Dart sync and async chapter. I hope you understood everything in great detail, at least the foundation you need to perfect your skills in becoming a Dart and Flutter expert.

We have finally arrived at the end of this amazing Dart from Novice to Expert tutorial series. With everything we learned in this course, I will create a small and interesting command-line application that will help you understand and practice every concept in detail. However, this tutorial video as well as other future updates on Dart will only be available to those of you buying the full Dart course I'll launch in the following week on Udemy, so stay tuned for that.

I want to thank everyone for watching this amazingly long series of learning Dart from a novice to definitely an expert level, and I hope you really enjoyed every single tutorial I've made. Thank you.

As always, if you like this tutorial, don't forget to smash that like button, subscribe to my channel, and share the video with all of your friends and colleagues in pursuit of top-tier development. Until next time, as always, take care. Wicked is out. Bye bye.
