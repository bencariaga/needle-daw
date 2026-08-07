# By freeCodeCamp.org (2023 Version)

Welcome to this comprehensive Go programming course for beginners. Throughout this course, you'll learn key concepts and techniques to write performant, idiomatic Go code. You will be guided by the expertise of Lane Wagner and Alan Lers, who combined have over 18 years of coding experience. Alongside mastering topics such as variables, functions, loops, and more, you'll also have the opportunity to apply your newfound skills in seven real‑world projects, ranging from building an RSS aggregator to implementing authentication with API keys. So get ready to unlock the incredible potential of Go.

Go has been exploding in popularity recently. It feels like all the most modern tech companies are using Go to build scalable backend infrastructure. It actually makes a lot of sense: Go is fast, lightweight, has an amazing developer experience, and is actually super easy to learn. Stick around, and in just a few minutes I'll explain the rest of the reasons why Go could be a game changer for your coding career.

At this point I'll just introduce myself really quickly. I'm Lane, the founder of boot.dev, and I've been writing Go for a little over 7 years, and I've been building software for about 10. I've actually spent over 2 years designing this Go course, and I've taught thousands of students with this material. The feedback from all of my students over the last couple years has actually been incorporated in the course, so everything is very battle‑tested and up‑to‑date. I was actually just making some updates yesterday.

How does this course actually work? Well, we're going to start by doing over 100 hands‑on coding lessons and exercises. When we're done with all of that, you'll actually have a really strong grasp on the fundamentals. At that point we'll go build a production‑ready back‑end server in Go from scratch. Now, I'm begging you: please do not binge‑watch this video. Tutorial hell is a very real place, and it's a place that you will go if you don't write your own code. Get your hands on the keyboard and write some code with me. In fact, you should actually be coding ahead of me and only using my solutions when you get stuck.

So head over to boot.dev and create a free account – that's where all of the code samples for this course are hosted. Alternatively, I have linked a GitHub repo in the description below; all of the raw code for the samples in this course are hosted there. It won't be quite as streamlined an option, but it is an option.

You should also know that this course is just one part of the full back‑end developer career path over on boot.dev, so if you're interested in going from zero to hired as a backend developer, you should definitely check that out too. As long as we're talking about external resources, know that if you get stuck during this course you have some options for help: first, you've got the boot.dev Discord; second, you've got the freeCodeCamp Discord; and third, you've got the freeCodeCamp Forum. I will link all of those down in the description below.

Okay, one last thing before we jump into the course: if you want to connect with me personally or you want access to my other Go and backend content, then you can follow me on Twitter @wagslane, or you can subscribe to my YouTube channel at boot.dev. I'll link both of those down in the description below.

With all of that out of the way, let's talk about Go. Everyone always wants to talk about how fast the Go programming language is. Let's talk about it and let's compare Go to some of the other more popular programming languages. In terms of execution speed, Go is much faster than JavaScript, Python, Ruby, and PHP – pretty much any interpreted language. A language that's not compiled is going to be slower than Go because Go is a compiled language. Don't worry too much if you're not familiar with the terms "compiled" and "interpreted" – we'll talk about those in just a minute. For now, just understand that Go is much faster than these languages when it comes to executing programs. If we're doing computationally heavy work, Go is going to be much more performant than some of these other languages.

Now here on the other side, I've listed some compiled languages. When it comes to compilation speed, Go is actually much faster than these compiled languages when it comes to compiling the code. Again, we'll talk about compiling in a minute, but for now just understand that you have to compile your code before you can run it when you're working with a compiled language. By having a fast compilation speed like Go has, it actually increases developer productivity quite a bit – we can iterate more quickly on our code, we can deploy it more quickly, it's not as expensive to run tests to compile the program and deploy it to production. So this is actually a huge benefit that Go has.

I do want to point out that Go does not necessarily run faster – it does not necessarily have a faster execution speed than all of these languages – but it does beat them handily when it comes to compiling. Not to beat a dead horse, but I want to talk a little bit more about execution speed. We talked about how Go is generally faster than the interpreted languages (Python, JavaScript, Ruby, PHP, and so on). It gets a little interesting when we compare Go to kind of the natively compiled languages – the languages that compile directly to machine code that runs on your CPU – versus the compiled languages that run on top of a virtual machine. The two big ones that run on a virtual machine are Java and C#. Some of the compiled or natively compiled languages that you'll be familiar with might be Rust, C, C++. Even though Go is a natively compiled language (a language that compiles directly to machine code like Rust, C, and C++), its execution speed is actually more similar to Java and C# when it comes to its runtime speed – how many computations it can do per second. We'll talk more about this later, but the primary reason for that is the Go runtime. There's basically a chunk of code that's included in every Go program that manages memory, and that tends to slow down the execution speed a little bit. That said, it is worth pointing out that a Go program tends to use much less memory than Java and C# because there isn't a need for an entire virtual machine.

Here we are – the first coding challenge. Let me break down what we are supposed to do and then I'll kind of explain what this code over on the right actually does. Our assignment is to log the string "starting Textio server" to the console instead of "hello world". Throughout this course we'll be building out little pieces of the Textio product – which, if you're familiar with Twilio, it'll kind of be like a Twilio clone. It's a kind of backend server that sends SMS and email messages and works a lot with textual data.

Every file of Go code has a `package` declaration at the top. Here we have `package main` simply because this program builds into an executable Go program – we can run this code kind of standalone. The next line is importing the `fmt` package from the standard library. We are importing it because we're using it down here within the `main` function. The `main` function is the entry point to the program, so every Go program starts execution at the top of the `main` function, which is just a function named `main` that takes no inputs and doesn't return anything. On lines 6 and 7 we have some single‑line comments – these don't execute, they are not part of the program, they're just there for documentation, and single‑line comments start with that double slash. Finally, on line 8 we have the one thing that this program actually does, which is print the string "hello world" to the console. Let me go ahead and run that – see down here it printed to the console using the standard library's `fmt` package and the `Println` function that is exposed from that package to do so. The assignment here is pretty simple – we're just supposed to swap out that hello world message for "starting Textio server". I'm going to run that and make sure it looks like what I would expect – we're good to go.

Next, let's fix a quick bug – I love quick wins. We're not going to talk about all of this syntax in this program; what we're interested in is just fixing the math bug on line 17. The assignment description says Textio users are reporting that we're billing them for wildly inaccurate amounts. They're supposed to be billed 2 cents for each text message they send, but something else is happening. The total cost here is being set to the `costPerMessage` plus the `numberOfMessages` – that doesn't make a lot of sense to me. Pause the video and see if you can figure this one out on your own. To me it looks like the `costPerMessage` should be multiplied by the `numberOfMessages`. Let me run it like this – Dora spent $4.02 on text messages today – four messages – that doesn't make sense, right? For four messages she should not be billed $4.02 if each message only costs 2 cents. So I'm going to change that to multiply – I would expect 8 cents. Yep, Dora spent 8 cents on text messages today. Cool, I'm going to go ahead and submit that.

This is one of my favorite XKCD comics – you can pause and read it really quick if you'd like. Slow and resource‑expensive compilation times are a really terrible thing to work with. I've worked on systems in Java and C++ that took over an hour to compile the code. That means that if we find a bug and we want to deploy it to production, even if we get the bug fixed within five minutes, it's still going to take an hour just to build the new production version so that we can deploy it on our servers. I've personally never worked on a Go program that's taken more than just a couple of seconds to build and compile.

So the first question is: Go code generally runs ______ than interpreted languages and compiles ______ than other compiled languages like C and Rust. The answer is going to be faster and faster – it runs faster than most interpreted languages and it compiles faster than most compiled languages.

The question on this one is: does Go generally execute faster than Rust? The answer is going to be no.

So I've thrown around this word "compilation" or "compiled" a few times, but we haven't really talked about what it means. When we write code, we write it in a human‑readable format – typically in a file, in the case of Go a `.go` file, maybe `main.go` – and this file contains human‑readable text, Go code that we as developers work on. The thing is, your computer's hardware doesn't know what any of that human‑readable text means. Your computer's CPU only understands binary – which is ones and zeros, which at the end of the day is just numbers – but it's just numbers and simple operations like add and subtract. So we need some process that we can use to convert human‑readable code to machine code that can be executed by the computer's hardware – and that's all that compilation is. Compilation is just the process of taking some human‑readable code (Go code in our instance) and converting it to binary or machine code that our computer can actually understand.

What does this process actually look like? Normally you'd start by writing your Go program – say `main.go` – and you'd run it through the Go compiler on your command line by typing `go build`. That would produce a new file, which is the executable program. Let's say we're doing a hello world program, it might be `hello_world.exe` (an executable program on your computer). You could run that executable directly on your operating system without ever having to use the Go toolchain again. The great thing is you can take this `hello_world.exe` program and give it to someone else and they can run it on their computer without ever having to install the Go toolchain or even know that you used Go to build the program in the first place. This is different from languages like Python, where if you want to run someone's Python code you have to use the Python interpreter every single time, and you run the source code directly on your machine.

It's also worth pointing out that part of the reason that compiling is so much faster at runtime is that we do all of this compiling work upfront, so when we go to run the executable we don't have to do any conversions from human‑readable text to binary machine code. That's different from how interpreted languages work – with an interpreted language, as we run the program, the interpreter is reading the human code and at runtime converting it to machine code that the CPU can operate on.

You might be wondering: where is the compiling happening here on boot.dev? Well, we actually do the compiling and the running at the same time for you. When you click the "Run" button, we're actually taking your code, shipping it off to our servers, compiling it, running it, and giving you the result. Don't worry – when we get down the road to the actual project, you'll be building and running your own Go code on your own machine.

We can see the difference between a compiler error and a runtime error even here on boot.dev. For example, in this code the assignment says to pass this exercise, fix the compiler error in the code. I'm just going to run it as‑is and you'll see we get this nasty error – it says `main.go` line 6: syntax error. This is actually a compile‑time error – we weren't even able to compile this code; it didn't fail at runtime, it failed at compile time (the distinction will become clearer later). Anyway, we can fix it by adding that closing parenthesis that was missing, and now it compiles and runs just fine.

To review: Go code like this little program that prints hello world is not understood directly by the hardware on your computer – your computer's processor (CPU) understands machine code. So we need to take our human‑readable Go code, run it through the Go compiler, to produce the machine code that we can run directly on our CPU. The CPU is designed by the manufacturer to run a specific format of binary.

So the question for this exercise is: do computer processors understand English instructions like "open the browser"? No – processors are not ChatGPT; they need machine code.

Now we touched on this very briefly before, but I want to talk about how you distribute a compiled program versus how you would distribute an interpreted program. Let's say that you'd written a script in Python – you've got this script `main.py` – raw Python code – and you want to give it to your friend so that they can run your script. With an interpreted language, all you would do is give your friend the `main.py` file, and on their computer they would run the command `python main.py` and they'd be able to run your code. There are a couple of downsides to this approach. The first problem is that your friend needs to have Python installed on their computer – so your friend being able to use your program is dependent on them already having Python installed, and it's even dependent on them knowing how to use it or knowing how to use a command line. Distributing programs of interpreted languages can be tricky because it's really only useful if you're distributing to other developers who know how to use these tools already. The other problem is the code itself – let's say you spent many weeks writing this Python script and it's super useful and you're trying to sell it to customers; if you just give them your Python code, they effectively own it, they can change it – even if you didn't intend for it to be open source, congratulations, it's now open source. The problem is you can't really allow someone to use your program without giving them all of the special sauce that makes it work.

Let's review how this works in a language like Go. In Go, we'd start the same way – we'd write some human‑readable Go code in a file called `main.go`, but instead of giving that file to our friend, we're going to compile it first. We'd use the Go toolchain – we'd write something like `go build` in our command line, and that would produce a new executable file (machine code). Let's just say the name of our program is `hello_world` – if we're on Windows it might be `hello_world.exe`. When you go online and you download a program to use – say it's a video game – it is probably a bundle of machine code, a built binary. In order to run your favorite video game (e.g. StarCraft II or World of Warcraft), you don't need to install the C++ compiler – you're just given the built final product, the final executable program. That's what we're doing in the Go programming language as well. So now we can give our friend this executable – they don't need to install Go and they do not need access to the original source code. Generally speaking, distributing programs that are natively compiled is much easier than distributing programs that have a runtime dependency like an interpreter.

So to answer the question for this exercise: do users of compiled programs need access to the source code? No, they don't. And a related question: which language is interpreted? We've got Go, C++, Python, and Rust – the answer is Python; the rest are all compiled.

Now the question is: why is it generally more simple to deploy a compiled server‑side program or backend application? The answers are: compiled code is more memory efficient; because Docker exists; there are no runtime language dependencies; or because compiled code is faster. Well, it's just the same as what we talked about earlier – when we deploy to a server on the cloud, we have to have all of the dependencies that our backend application needs in order to run installed on that server. If there are no runtime dependencies – if all we need is a compiled binary – then that's arguably the simplest way to do it. So the answer is it's more simple to deploy a compiled program to a backend server if there are no runtime language dependencies (things like the Python interpreter or the Node.js interpreter, for example).

Go is strongly typed and statically typed, and that's a really good thing. If you've been paying any attention at all to the JavaScript world, you'll notice that a lot of JavaScript developers are making the switch to TypeScript, and that's primarily to get access to static typing. A lot goes into typing and type systems, but one of the biggest benefits of a static type system like Go's is that when we declare a string – like say `username := "wagslane"` – we can't later accidentally change it to an integer (a number, like a `float64`). It's going to stay a string. The nice thing about a static type system like we have with Go (or that you have with TypeScript) is that we get feedback on our errors much more quickly – rather than finding out about a bug when our code is running in production, we find out about the bug when we compile our code.

Let's move on to the assignment. The assignment says we'll be using basic authentication for the Textio API. Basic authentication is just this format where you've got a username and a password in an HTTP header; it tells the server on each individual request who you are – it's kind of like logging in, or rather it's kind of like being logged in. The code on the right has a type error – change the type of `password` to a `string`. Cool, so I'm just going to run it to see the type error: "invalid operation: username + colon + password (mismatched types string and int)". This is a compile‑time error – we weren't even able to compile this code, let alone run it in production. We've been instructed to change the type of `password` to a `string` but use the same numeric value so that it can be concatenated with the `username` variable. Okay, so I'm just going to change this to a string by surrounding it in double quotes – that's how you do strings in Go (pretty similar to other languages) – and then I'm going to change that type to a `string` type and run it again: "authorization: Basic wagslane:1234" – that looks good to me.

When we're talking about the performance of a programming language or an application, we really care about how it performs across two different axes: one is speed – how fast it can do computations, which is measured in CPU cycles – and we also have memory consumption, which is just how bloated the program is, how much data it has to store in memory to be able to do those computations. Every program you write, no matter the language, is going to be using memory. Every time you create a new variable, it allocates space in memory where it can store that variable's data. Now in languages like Rust or C, memory management is effectively manual – that said, Rust does have some nice tooling that kind of takes care of it for you at compile time, so it's not quite as error‑prone as it would be in C or C++. But at the end of the day, your program is allocating memory – it's saying "this chunk of memory I'm going to use, I'm going to store some variable data here in this bit of RAM" – and then later your program says "I'm not using it anymore, so we can free it up for use by other programs".

Now let's jump over to Java. With Java it's a little bit different – Java is a garbage‑collected language. Garbage collection essentially means that memory management is automated, and in Java it's done by the Java Virtual Machine. So every time you run a Java program, you're actually creating an entire mini virtual machine (the JVM) that your Java bytecode runs within. You insert your code into the JVM and run it in there, and the JVM is what takes care of allocating and freeing all of the memory that you use. This creates overhead – basically, at the end of the day, Java programs use quite a bit more memory than Rust or C programs.

Go is in an interesting sort of in‑between world where Go is a garbage‑collected language like Java, so it has automated memory management, but it does not have a JVM. When you compile Go code, rather than having to run it within a JVM, just like with Rust and C you get one binary (one executable program). The difference is that Go includes a *runtime* within every single binary that's built using the Go programming language. We could think of it as something like this: it's kind of like a little side‑car that is compiled alongside your code. So your Go program basically has this little bit of extra code that's added to it, and that bit of code is what handles garbage collection and automated memory management. So it's a little more bloated than what you'd get with Rust and C – it is garbage‑collected – but it's not nearly as expensive in terms of memory overhead as a language like Java or C#.

Let's take a look at what actual numbers look like. I pulled this chart from Dexter Darwich's blog – and if you're following along on boot.dev you can click the link to check out the full blog and the description of this experiment. Basically he built a RESTful web server in three different programming languages – Java, Go, and Rust – and measured the memory consumption when the servers were just at rest (effectively doing nothing and waiting for requests to come in). Rust used less than half of the memory that Go was using, and Go used 100 times less memory (measured in megabytes) than the JVM was using to run the REST service. So to order the three languages in terms of memory efficiency: Java is the least efficient, Go is in the middle, and Rust would be the most memory‑efficient. It's also worth pointing out that as the load on the server increases, I would expect Go to have more similar performance to Java – in other words, we wouldn't see quite as large a discrepancy. Go would likely still be more memory‑efficient than Java, almost certainly, but it probably wouldn't be a 100× discrepancy – we're seeing this huge discrepancy mostly because this is an idle test of an idle program. So generally speaking, which language uses more memory? That's going to be Java. Another question on the same topic: what's one of the purposes of the Go runtime? To style Go code and make it easier to read – that doesn't make sense (that would be compile‑time tooling, not runtime tooling). To clean up unused memory – to cook fried chicken – or to compile Go code. So it's definitely going to be to clean up unused memory. And if you remember, the runtime is just that little bit of extra code that's included in every compiled Go program that, among other things, handles memory management.

We've already talked about how Go has strong and static types, but we haven't yet talked about what those types are. You're probably already familiar with `bool` values and `string` values, which are valid Go types and also exist in pretty much every other programming language. Numbers are where it first starts to get a little bit different – if Go is your first compiled programming language, generally speaking numbers fall into four different buckets: integers, unsigned integers (`uint`s), floats, and complex numbers. Integers are just whole numbers – they can be positive or negative (1, 2, 3, 4 – you get the idea). Unsigned integers are the same as integers but they're not signed, which basically means they don't have a negative component – you can only represent positive numbers in an unsigned integer. You're probably already familiar with the idea of floats – it's just fractional numbers (numbers that have a fractional component, things like 1.21 or 3.14). Complex numbers are a little funny – they're used to represent the concept of imaginary numbers. If you've gotten to imaginary numbers in your math studies – I've never actually used complex numbers in production; I'm sure there are plenty of use cases for them, but we're not going to go into detail on how they work here, you can certainly go read up on it if you'd like.

The only other thing worth mentioning is that size matters when it comes to types. A `uint8` and a `uint16` are two different types – they both represent unsigned integers, but a `uint16` has twice as much room for data within it: it has 16 bits of data whereas a `uint8` only has 8 bits. For example, the largest number that you can store in a `uint8` is 255 because that's the largest number you can represent with eight ones and zeros in binary. But with a `uint16`, the largest number you can store is about 65,535 – again, because that's the biggest number that can be represented by 16 binary digits. Just like "bigger number, better person" – bigger number in your types means you can represent more possible values within that type. So `float64` can represent more values than a `float32`. The only reason you wouldn't use a larger type is if you're trying to save on memory – if you're trying to write a program that is hyper‑performant, you'll want to use a smaller size if you know that an integer is only ever going to store three different values (say 1, 2, or 3) then you might consider using a `uint8`. The `byte` type is an interesting one and it's one that you'll use a lot, especially when you're marshalling a JSON object to be sent across a network connection or maybe you're reading to and from a file on disk. Under the hood, a `byte` is just an alias for the `uint8` type – which makes sense: a byte is just eight binary digits, eight bits, and that's all a `uint8` is. A `rune` is a Unicode code point, which generally speaking you can think of as one character in a string – and that's usually how it's used. Under the hood it's just an alias for the `int32` type.

Moving on to the assignment: it says initialize the given variables to `int`, `float64`, `bool`, and `string` respectively with their zero values. If we just use `var` + the name of the variable + the type, that should do it. So:

```go
var smsSendingLimit int
var costPerSMS float64
var hasPermission bool
var username string
```

All of these variables are now instantiated and should contain their zero values – e.g., 0, 0.0, `false`, and empty string. Let's run that – looks correct.

We've been declaring variables the hard way – now we're going to do it the easy way. There is an operator in Go, `:=`, the short assignment operator, that allows us to declare variables and have Go infer their type. So instead of typing `var empty string`, we can just say `empty := ""` and Go knows that this has to be a `string`, so it is a `string`. When we use this short assignment operator, we're not saying "this is a loose type that can change in the future" – it's still a static type. `empty` is a `string` just like it would be if we declared it the other way. In reality, in Go you will very rarely see variables declared like `var x int = 10`; you will almost always see them declared using the short assignment operator. For example, `numCars := 10` creates a new variable called `numCars` and sets it equal to 10, and its type will be inferred to be an `int` – and the `int` type alias is either `int32` or `int64` depending on your computer's architecture. If you want to specify a particular size of integer, then you would declare it using the longer syntax.

In this assignment we're just meant to declare a variable named `congrats` with the value "happy birthday" using a short variable declaration – as simple as `congrats := "happy birthday"`.

This next assignment says our current price to send a text message in Textio is 2 cents. However, it's likely in the future that the price will have to be a fraction of a penny or have a fractional part to the cost, so we should use a `float64` to store this value. Edit the `penniesPerText` declaration so that it's inferred by the compiler to be a `float64`. Here we're just setting it equal to 2 – if I run that, I get "type of penniesPerText is int". This `%T` in Go is a formatting verb that tells the formatting package from the standard library that I want to print the type of this variable rather than its value – that's why we're saying `int` there instead of `2`. To get a `float`, all we need to do is change it from 2 to 2.0.

Another handy syntactic quirk of Go is that we can declare multiple values on the same line. In this assignment it says declare a `float` called `averageOpenRate` and a `string` called `displayMessage` on the same line. `averageOpenRate` must be `.23` and `displayMessage` should be the string "is the average open rate of your message". Let's run that – "0.23 is the average open rate of your messages" – looks correct.

We've already briefly talked about the different type sizes in Go – `int`, `int8`, `int16`, `int32`, `int64`. It's important to understand that the `int` type just aliases `int32` or `int64` (same with `uint`) depending on your CPU's architecture. Most modern machines are 64‑bit. My recommendation is that unless you have an explicit reason to care about the size (unless you're trying to hyper‑optimize for performance), you should really just stick to these default types: `int`, `uint`, `float64` (and if you're working with imaginary numbers, `complex128`, but that's unlikely). So these three types are going to do the vast majority of the heavy lifting when it comes to working with numbers in Go.

We can also convert numbers between different number types. For example, we could take an integer `88` and convert it to a `float` like `float64(88)` – it becomes `88.0`. Converting the other way is trickier though – say we had `88.6`; if we were to convert it to an `int`, we would lose the `.6`, we would truncate it down to just `88`. This assignment says our Textio customers want to know how long they've had accounts with us. Follow the instructions in the comment: you will create a new variable called `accountAgeInt` that will be the truncated integer version of `accountAge`. So we'll do `accountAgeInt := int(accountAge)`. I would expect that to be 2 after casting it because it should truncate the .6. Let's run – "Your account has existed for 2 years" – looks good.

We already briefly touched on this, but it's worth mentioning again: I recommend that you stick to the default types. For example, we know there are different types of ints: `int`, `int8`, `int16`, `int32`, `int64`. I'd recommend sticking to `int` unless you have a very good reason to specify a smaller size like `int8` or `int32`. That's simply so you avoid cluttering your code with tons of type conversions that can sometimes even lead to bugs. Unless you need a smaller type for performance reasons, just use these default types.

The question for this assignment is: when should you elect to not use a default type? The answer: when performance and memory are a primary concern.

The next question: what does the size of a type indicate? A `float64` – what does 64 mean? Is it bits, bytes, or nibbles? The answer is bits. (Nibbles is a real thing – a byte is 8 bits, a nibble is actually 4 bits – fun trivia.)

Aside from variables, Go also supports constants, which are immutable values. In Go, just like in JavaScript or TypeScript, we use the `const` keyword. Constants do not support the short declaration syntax, so we have to write it all out. Getting to the assignment: use two separate constants. Something weird is happening in this code. What should be happening is that we create two separate constants: `premiumPlanName` and `basicPlanName`. Right now it looks like we're trying to overwrite one of them. On line 6 we've got `premiumPlanName` set to "Premium Plan", and then we have `premiumPlanName` again attempting to override the value and set it to a new string. If we try to run this we actually get a compile‑time error – we're not allowed to mutate constants in Go. So what we should be doing is creating a separate constant named `basicPlanName`. Let's run that – "plan: Premium Plan" "plan: Basic Plan" – looks good.

Constants in Go are not the same as constants in JavaScript/TypeScript. In JavaScript, the `const` keyword really just means you can't reassign to that variable, but you can compute the variable's value at runtime. In Go, every value stored in a constant must be known or computed at compile time before the program runs. So if we create a new constant `myInt := 15`, within the compiled Go binary the symbol `myInt` just refers to the static number 15. The cool thing is that we can actually compute constants – we can make constants that depend on other constants – but that computation will run when we compile our code, not when we run it. For example, I can create `const firstName = "Lane"`, `const lastName = "Wagner"`, and then create a new constant `fullName := firstName + " " + lastName`. That's convenient in case I ever want to change `firstName` – now I don't have to change it in two places; `fullName` will automatically update. But this is only valid because all of the inputs to this `fullName` constant (`firstName` and `lastName`) are known at compile time, so the compiler can still do the thing it wants to do – replace `fullName` with a static string ("Lane Wagner").

On to the assignment: keeping track of time in a message‑sending application like Textio is critical – imagine getting a doctor's appointment reminder an hour after your visit – not very helpful. Complete the code using a computed constant to print the number of seconds in an hour. We've got `const secondsInMinute = 60` and `const minutesInHour = 60` – how many seconds in an hour? We could hardcode 60*60, but we can compute it: `const secondsInHour = secondsInMinute * minutesInHour` – that looks correct.

I'm obviously a huge Go fan, but formatting strings in Go is honestly one of my least favourite features – I think it's one of its weaknesses at the moment; who knows, maybe it'll improve in the future. The way it's done: we essentially have two different functions provided by the standard library – `fmt.Printf` and `fmt.Sprintf`. `printf` prints a formatted string directly to standard out, and `Sprintf` returns the formatted string as a value. Basically, all string formatting in Go currently works the same way – we have these formatting verbs like `%v`, `%s`, `%d`, and they're replaced in the string template with actual values. For example, `fmt.Printf("I am %v years old", 10)` – the `%v` is replaced by 10 (the first parameter after the template). We could also replace with a string instead of an integer: `fmt.Printf("I am %v years old", "way too many")` – "I am way too many years old". `%v` is sort of the default formatter – it's usually what you want. If you don't want to print in the default standard way using `%v`, there are a few others: `%s` interpolates a string, `%d` interpolates an integer in decimal form (so 10 becomes the number 10 instead of binary), `%f` is for floats – you can specify the number of places after the decimal point. I do end up using `%f` fairly regularly when I'm working with floats.

On to the assignment: create a new variable called `msg` (on line 9) – a string that contains the following: "Hi `<name>`, your open rate is `<openRate>`%" where `name` is the given name and `openRate` is the open rate rounded to the nearest tenth's place. So the tenth's place is the number right after the decimal. We'll use `fmt.Sprintf` because we don't want this value going to standard out – we want it returned from the function so we can save it in the `msg` variable. Template: we'll use `%s` (or `%v`) for the name, and `%.1f` for the open rate (to print just the first number after the decimal point). Pass in `name` and `openRate`. Run that – "Hi Mr. Goodman, your open rate is 30.5%" – looks good.

Let's talk about conditionals in Go. A conditional is just where we are checking if a condition is true – if it is, we do one thing; if it's not, we may do another. For example, here's an `if` statement in Go:

```go
if height > 4 {
    fmt.Println("You are tall enough")
}
```

If you're familiar with other programming languages like JavaScript, this is a very similar syntax – the only difference is that we're not surrounding the `height > 4` section with parentheses. The bit between the `if` keyword and the curly brace is evaluated; if it evaluates to `true`, the code inside the curly braces is executed. We have comparison operators – they are basically identical to pretty much every other programming language. Additionally, we can do different things if the `if` statement does not evaluate to true – `else if` and `else` blocks are optional. For example:

```go
if height > 6 {
    fmt.Println("You are super tall")
} else if height > 4 {
    fmt.Println("You are tall enough")
} else {
    fmt.Println("You are not tall enough")
}
```

If the first condition is `false`, we drop to the `else if`; if that is `false`, the `else` executes.

Jump into the assignment: fix the bug on line 12. The `if` statement should print "message sent" if the message length is less than or equal to the max message length, or "message not sent" otherwise. Here we have `messageLength = 10`, `maxMessageLength = 20`. Running the current code gives "message not sent" – that's a problem. The bug: we need to flip the operator to `<=` so that `messageLength <= maxMessageLength` evaluates to `true` – and it does, because 10 is smaller. Run – "message sent" – works.

It's worth pointing out that in Go we also have an alternate way to write `if` statements – if the variable that we are comparing is only used in that `if` statement, this syntax can be helpful. The traditional way:

```go
length := getLength()

if length < 1 {
    fmt.Println("Email is invalid")
}
```

We can alternately do:

```go
if length := getLength(); length < 1 {
    fmt.Println("Email is invalid")
}
```

This saves a line and, more importantly, scopes `length` to just the `if` block – it's not accessible below. This is a clean code hack to ensure `length` is never reused when it wasn't intended.

So the question: why would you use the initial section of an `if` statement? To keep the code more concise and to limit the scope of that variable.

Like other programming languages, Go supports functions. Functions are a way to break up your code into individual units that are easier to reason about. A function takes in a specified number of inputs and returns a specified number of outputs. For example, this `subtract` function named `sub` takes two inputs `x` (integer) and `y` (integer) and returns a single integer – it performs `x - y` and returns the result. The part `func sub(x int, y int) int` is the function signature – a description of what the function does in terms of its inputs and outputs (types). Function signatures tell us how we can use the function – what we need to give it as input and what we get out. It omits the implementation details (the body).

On to the assignment: we often need to manipulate strings in our messaging app – we're working with SMS and email messages, so we do a lot of textual data manipulation. The `concat` function should take two strings as inputs and smash them together, returning a new string that is the concatenation of the inputs (e.g., "Hello" + "World" = "HelloWorld"). Fix the function signature to reflect its behaviour. Running it shows undefined `s1`, `s2`. The problem is that we're not telling Go what the types of the inputs should be. This plus operator when operating on strings just concatenates, so that should work. We update:

```go
func concat(s1 string, s2 string) string {
    return s1 + s2
}
```

Run – looks good.

One more point about function signatures in Go: the type comes after the name of the variable – `s1 string`, `s2 string` – that's just to make it a little easier to read. The authors of Go built on ideas from C, where it was the reverse (`string s1`, `string s2`), which reads a little clunky if you're used to plain English – it makes more sense for the type to come after what it describes.

Go provides another bit of syntactic sugar when it comes to function signatures: when multiple arguments are of the same type, the type only needs to be declared on the last one (assuming they're in order). For example, `func add(x, y int) int` is valid – `x` and `y` are both `int`s. This is just a convenient shorthand.

We've got two example snippets:

```go
func createUser(firstName string, lastName string, age int)
```

and

```go
func createUser(firstName, lastName string, age int)
```

Which is the most succinct? The one using the syntactic sugar – the second one.

We already talked about how we specify the type of a variable after the variable name – this is different from the C‑style way. The authors of Go felt that the C style didn't flow naturally from English – we say "x is an integer", not "integer is x". If you want to read up on that decision, follow this link (assuming you're following along on boot.dev). So the question: what are we talking about when we discuss this declaration syntax? The style of language used to create new variables, types, and functions. Related question: which language's declaration syntax reads like English from right to left – C or Go? The answer is Go.

Go supports functions as data – the idea that you can pass functions around your program to be called later (callbacks). In Go, the type of a function depends on its inputs and outputs. For example, `func(int, int) int` is a function that takes two integers and returns an integer – this is a different type from a function that takes three integers and returns an integer. If you're passing a function to another function, the caller needs to know how many parameters it can pass into that function, so every function signature is its own unique type.

This question is a bit of a doozy: what is this hairy beast?

```go
func f(f func(int, int) int, x int) int
```

Potential answers: a function named `f` that takes a function and an `int` as arguments and returns an `int` – that is the correct one. (It takes two parameters: a function that takes two `int`s and returns an `int`, and a second `int`, and returns an `int`.)

Let's talk about memory and how data is stored. Over here I'll keep track of memory; over here I'll write code. Let's say we write `x := 5` – we're creating a new variable `x` and giving it the value 5, and we place that value in memory (stored as binary data in RAM). The symbol `x` is essentially a pointer to that memory location. If we later do `x = 2`, we reassign `x` to 2 – the value at that memory location changes. Now let's create a new variable `y` and initialize it to the current value of `x` (which is 2). In this case we allocate a new section of memory for `y` and copy the value of `x` into it. So `y` has its own location – we created a copy. This is important because sometimes variables point to the same location (they can overwrite each other), and sometimes we have copies. For example, if we update `y` to 1, `x` remains 2 – they reference different memory locations.

Why does this matter? In Go, variables are passed by value, not by reference. Consider this code:

```go
x := 5
increment(x)
fmt.Println(x) // still 5
```

`increment` operates on a copy of `x` – it increments the copy to 6, but the original `x` remains 5. The correct way is to have `increment` return the new value and assign it back: `x = increment(x)`.

On to the assignment: it's critical in Textio that we keep track of how many SMS messages we have sent on behalf of our clients. Fix the bug to accurately track the number of SMS messages sent. Running the current state – it prints "sent 430 messages", but `incrementSends` is not updating `sendsSoFar` because it operates on a copy. We need to return the incremented value and reassign. So we modify `incrementSends` to return an `int`, and in `main` we do `sendsSoFar = incrementSends(sendsSoFar)`. Run – "You've sent 455 messages" – correct.

Functions in Go can have multiple return values. When they do, the syntax for specifying that is to wrap the return values in parentheses. When there's just a single return value, we do not wrap it in parentheses; when there are multiples, we do.

One thing I really like about Go is that it does not allow you to have unused variables. Because it doesn't allow unused variables and because it allows multiple return values, we need a way to ignore some of the return values. For example, a point on a graph can be described by its (x, y) coordinates, but maybe all we care about is the x coordinate. We can call `getPoint()` and ignore the y value using an underscore (`_`). The underscore is not just a conventional name – it's actually ignored by the compiler.

On to the assignment: in Textio we obviously have first names and last names for all users. When we welcome someone to Textio, we don't need their last name. Running the code gives a compiler error: "lastName declared and not used". We need to explicitly ignore `lastName` with an underscore. Run again – looks good.

In Go, we can name our return values. If we do, it actually alters the behaviour of the function just a little bit. For example:

```go
func getCoordinates() (x, y int) {
    x = 0
    y = 5
    return // naked return – returns x and y
}
```

By naming the return values, we've initialized `x` and `y` at the top of the function to their zero values. If we use a naked return (a `return` statement without explicit values), the current values of `x` and `y` are returned. This is equivalent to the more verbose:

```go
func getCoordinates() (int, int) {
    x := 0
    y := 5
    return x, y
}
```

Recommendations: use named returns when you want to document the purpose of each return value – it's a built‑in way of documenting. However, I'd advise against using naked returns in most cases because they harm readability. Explicit returns are clearer.

Assignment: fix the bug by using named return values in the function signature so the code compiles. The function `yearsUntilEvents` takes a user's age and returns the years until they're adult (18), can drink (21), and can rent a car (25). We use named returns:

```go
func yearsUntilEvents(age int) (yearsUntilAdult, yearsUntilDrinking, yearsUntilCarRental int) {
    // ...
    return // naked
}
```

Run – tests pass. But I'd recommend explicit returns:

```go
return yearsUntilAdult, yearsUntilDrinking, yearsUntilCarRental
```

That's how I'd write it.

Now we're going to break that advice just for practice. The assignment says fix the function to return the named values implicitly. There's a bug where we explicitly return zeros – that overrides the implicit return. Remove the explicit return and just use `return`. That should work. But again, I'd recommend explicit returns.

Quiz: when should naked returns be used? For small functions – if at all. When should named returns be used? When there are many values being returned, especially if they are of the same type, to document what each value represents.

Let's talk about early returns (guard clauses). An early return is exactly what it sounds like – returning early from a function. For example, a `divide` function returns early if the divisor is zero with an error, otherwise it does the division. Guard clauses provide a linear approach to logic trees – you avoid nested `if`/`else` chains. The modern style favours guard clauses for readability.

Quiz: which is true? Guard clauses provide a linear approach to logic trees. What is a guard clause? An early return from a function when a given condition is met.

Let's talk about structs. A struct is a collection of key‑value pairs – similar to Python dictionaries or JavaScript object literals. For example, we can define a `car` struct with `make`, `model`, `height`, `width` – each field has an associated type.

Assignment: complete the `messageToSend` struct definition – it needs two fields: `phoneNumber` (integer) and `message` (string). We add those, run – works.

Struct keys can hold any type, not just primitive types. We can nest structs within other structs. We instantiate a struct by using curly braces, and access fields with the dot operator. When you create an empty struct (like `myCar := car{}`), all fields are initialized to their zero values.

Assignment: Textio has a bug – we've been sending texts with missing information. Before sending, we should check that required fields have non‑zero values. The `messageToSend` struct has a `sender` and `recipient` (both of type `user`), and a `message`. Complete `canSendMessage` – it should return `true` only if the sender and recipient each contain a name and a number; if any zero values, return `false`. We implement with guard clauses:

```go
func canSendMessage(m messageToSend) bool {
    if m.sender.name == "" || m.sender.number == 0 || m.recipient.name == "" || m.recipient.number == 0 {
        return false
    }
    return true
}
```

Run – tests pass.

Now, anonymous structs – struct instances that don't have a name. You create one by immediately instantiating a struct without a named type. For example:

```go
myCar := struct{ make, model string }{
    make:  "Tesla",
    model: "Model 3",
}
```

The only reason to use an anonymous struct is if you have no reason to create more than one instance – it's only used once. More often you'll see nested anonymous structs within a named struct. Generally favour named structs for clarity.

Quiz: good reason to use an anonymous struct? It is only being used once. Advantage? Prevents you from reusing a struct definition you never intended to reuse.

Embedded structs – not the same as nested. An embedded struct pulls all the fields from one struct into another. For example:

```go
type Car struct {
    make, model string
}

type Truck struct {
    Car
    bedSize int
}
```

Now `Truck` has fields `make`, `model`, and `bedSize`. You access them directly: `truck.make`. This is syntactic sugar – not inheritance. When instantiating, you use a nested syntax: `truck := Truck{Car: Car{make: "Ford", model: "F150"}, bedSize: 6}`.

Assignment: at Textio, a `user` represents an account holder, and a `sender` is a user with a `rateLimit` field. Fix using an embedded struct. We embed `user` in `sender` – so `sender` has `name`, `number`, `rateLimit`. Run – works.

Methods on structs – functions that define behaviour on a type. For example:

```go
type Rectangle struct {
    width, height float64
}

func (r Rectangle) area() float64 {
    return r.width * r.height
}
```

This is syntactic sugar – you call `r.area()`.

Assignment: we need a method on `authenticationInfo` called `getBasicAuth()` that returns a formatted string "Authorization: Basic `<username>`:`<password>`". We implement:

```go
func (a authenticationInfo) getBasicAuth() string {
    return fmt.Sprintf("Authorization: Basic %s:%s", a.username, a.password)
}
```

Run – works.

Interfaces – a collection of method signatures. Any type that implements all the methods satisfies the interface. Interfaces are implemented implicitly – no explicit `implements` keyword.

Assignment: we have `birthdayMessage` and `sendingReport` structs that both have a `getMessage()` method. We need to define a `message` interface with that method, and then implement `sendMessage` to print the message. We do:

```go
type message interface {
    getMessage() string
}

func sendMessage(m message) {
    fmt.Println(m.getMessage())
}
```

Now we can pass both structs to `sendMessage` – works.

Interfaces are implemented implicitly – a type fulfills an interface if it has all the required methods, no explicit declaration needed. This decouples the definition of the interface from the type.

Quiz: how is an interface fulfilled? The type has all the required methods defined on it. Can a type fulfill multiple interfaces? Yes. Go uses no keyword for interface implementation. In the example, the `circle` type implements the `shape` interface. The empty interface (`interface{}`) is implemented by every type – but it's not often useful because you can't do anything with it.

Assignment: add the required methods – the `email` type implements both the `expense` and `printer` interfaces. We implement `cost()` and `print()` methods. Run – works.

We can name the arguments in interface method signatures for readability – it doesn't affect compilation but improves clarity.

Quiz: why name interface method parameters? For readability and clarity.

Type assertions – allow you to cast an interface back to its underlying type. For example:

```go
circle, ok := shape.(Circle)

if ok {
    // use circle
}
```

Assignment: implement `getExpenseReport` that takes an `expense` interface and returns the `to` address and cost if it's an email, phone number and cost if it's an SMS, else empty string and 0.0. We use type assertions. Run – works.

Type switches – a cleaner way to do multiple type assertions. Syntax:

```go
switch v := e.(type) {
case email:
    return v.toAddress, v.cost()
case sms:
    return v.phoneNumber, v.cost()
default:
    return "", 0.0
}
```

Assignment: rewrite using type switch. Run – works.

Clean interfaces: keep them small – ideally one or two methods. Interfaces should have as few methods as possible. Types can be aware of interfaces they satisfy, but interfaces should not be aware of the types that satisfy them. Interfaces are not classes – they don't have constructors, inheritance, or behaviour. They just define method signatures.

Quiz: interfaces allow you to define a method's behaviour once and use it for many types – false.

Error handling in Go is unique. Instead of try/catch, functions return a value and an error. Errors are just values (the `error` interface). You check if `err != nil`. This forces you to handle errors explicitly. Go's approach encourages you to be aware of every potential error.

We compare JavaScript and Go error handling. In JavaScript, you use try/catch – errors can be thrown and caught in a block, but it's easy to forget which functions can throw. In Go, the function signature makes it explicit that an error can be returned.

Assignment: implement `sendSmsToCouple` – send two messages, return total cost or error if any fail. We use guard clauses to abort on error. Run – works.

Building custom error types – implement the `error` interface by defining an `Error()` string method on a struct. This allows you to store structured data in errors.

Assignment: define a `divideError` struct that implements `error` – its `Error()` method returns a formatted string like "cannot divide `<dividend>` by zero". Run – works.

Quiz: underlying type of an error – an interface. Can a type be an error and also fulfill another interface? Yes.

The `errors` package provides `errors.New()` to create simple errors from a string.

Assignment: use `errors.New` to create an error when dividing by zero. Run – works.

Loops in Go – only the `for` loop (no while). Syntax: `for init; condition; post { }`. The parentheses are optional.

Assignment: calculate total cost of a batch of messages – each message costs 1.0 + a fee that grows incrementally. Use a for loop. We implement with `for i := 0; i < numMessages; i++`. Run – works.

The `for` loop sections are optional – you can omit the condition to create an infinite loop (`for { }`). Or you can omit the init and post to get a while‑like loop (`for condition { }`).

Assignment: implement `maxMessages` – given a cost threshold, calculate how many messages can be sent without exceeding it. Use an infinite loop with a break condition. We implement with `for { ... if totalCost > threshold { return i } }`. Run – works.

The `continue` keyword skips the rest of the current iteration and continues to the next. `break` exits the loop entirely.

Assignment: print primes up to `max`. We implement with a nested loop, using `continue` and `break` as guard clauses. Run – works.

Arrays – fixed size, e.g., `[3]int`. Slices – dynamic, built on arrays, using `[]int`. Slices are more common. You can create a slice with `make([]int, length, capacity)` or a literal. The `append` function adds elements; it may reallocate a new underlying array if capacity is exceeded. You should always assign the result of `append` back to the same slice.

Assignment: return an array of three strings for retry messages. We use an array literal. Run – works.

Slices are references to underlying arrays – passing a slice to a function can mutate the original array. Slices are passed by reference (they contain a pointer to the array). Multiple slices can point to the same array.

Assignment: given a plan, return all or a subset of messages. We use slicing to get the first two messages. Run – works.

Quiz: slices reference arrays. Can multiple slices point to the same array? True. A function with a slice can modify the underlying array – true.

Memory – arrays and slices are stored in contiguous memory. When a slice needs to grow beyond its capacity, a new underlying array is allocated and the data is copied. This has performance implications.

Assignment: preallocate a slice of costs with the same length as the messages slice, then fill it with costs. We use `make([]float64, len(messages))`. Run – works.

Length vs capacity – `len()` returns current length, `cap()` returns capacity. For a nil slice, both return 0 (safe).

Variadic functions – functions that take a variable number of arguments, using the `...` syntax. Inside the function, the arguments are treated as a slice. The caller can pass any number of arguments. You can also use the spread operator (`...`) to pass a slice as variadic arguments.

Assignment: implement a `sum` function that takes a variadic number of `float64`s and returns the sum. We use a for loop over the slice. Run – works.

The `append` function is variadic – you can append multiple elements at once. Always assign the result back to the same slice.

Assignment: implement `getCostByDay` – given a slice of costs with day indices, produce a slice where each index represents the total cost for that day. We use `append` to grow the slice as needed. Run – works.

Slices can hold other slices – creating a 2D matrix.

Assignment: implement `createMatrix` – given rows and columns, return a 2D slice of ints where each cell is `i * j`. We use nested loops and `append`. Run – works.

Common pitfall: when appending to slices, if you don't assign the result back to the same slice, you can accidentally modify other slices that share the same underlying array if capacity allows. Always assign the result of `append` back to the same slice.

Quiz: why avoid the bug? Always assign the result of `append` back into the same slice.

The `range` keyword provides an easy way to iterate over slices: `for index, value := range slice { }`. You can ignore the index with `_`.

Assignment: implement `indexOfFirstBadWord` – given a slice of words and a slice of bad words, return the index of the first bad word or -1. We use nested `range` loops. Run – works.

Maps – associative data structure: `map[keyType]valueType`. Created with `make(map[key]value)` or a literal. Access a value with `m[key]`. Check existence with `v, ok := m[key]`. Delete with `delete(m, key)`. Maps are not ordered. They are passed by reference – modifications inside a function affect the caller.

Assignment: implement `getUserMap` – given slices of names and phone numbers, return a map of name to `user` struct. We create the map, loop, and insert. Run – works.

Quiz: what makes a type usable as a map key? It must be comparable – so slices, maps, and functions are not comparable. Which is simpler – using a struct key or nesting maps? Using a struct key is simpler.

Assignment: implement a nested map – `map[rune]map[string]int` to count names by first letter and full name. We initialize inner maps as needed. Run – works.

First‑class and higher‑order functions – functions can be passed as values, stored in variables, and returned from functions. A higher‑order function takes a function as an argument or returns a function. This is useful for callbacks and middleware.

Assignment: fix the function signature of `getFormattedMessages` – the `formatter` parameter should be a function that takes a `string` and returns a `string`. We update the signature. Run – works.

Quiz: what is a higher‑order function? A function that takes another function as an argument or returns a function. What is a first‑class function? A function treated like any other variable.

Function currying – a function that returns a function, used to partially apply arguments. Useful for middleware.

Assignment: implement `getLogger` – it returns a function that logs a formatted message using a given formatter. We return a closure that prints the formatted string. Run – works.

The `defer` keyword – schedules a function call to run when the surrounding function exits. Often used for cleanup (e.g., closing files). `defer` ensures the call happens even if the function returns early.

Assignment: fix a bug in `logAndDelete` – the deletion should always happen, regardless of the path. We add `defer delete(users, name)` at the start of the function. Run – works.

Closures – functions that reference variables from outside their body. They capture a reference to the variable, so changes persist across calls.

Assignment: implement an `adder` function that returns a closure that keeps a running sum. We create a `sum` variable and return a function that adds to it. Run – works.

Quiz: can a closure mutate a variable outside its body? Yes. It has a mutable reference to the original.

Anonymous functions – functions without a name. Often used as one‑off closures or when passed as arguments.

Assignment: call `printCostReport` with an anonymous function that returns twice the length of the message. We implement the anonymous function inline. Run – works.

Pointers – a variable that stores a memory address. Use `&` to get the address of a variable, and `*` to dereference a pointer (get the value). Pointers allow you to mutate the original value inside a function. They are useful for performance (avoid copying large structs) and for mutability.

Assignment: fix `sendMessage` – it's printing memory addresses instead of values. We remove the `&` operators. Run – works.

Recap: `&` creates a pointer, `*` dereferences a pointer (also used in type declarations like `*int`).

Assignment: implement `removeProfanity` – it takes a pointer to a string and mutates it by replacing profane words with asterisks. We dereference, use `strings.ReplaceAll`, and assign back. Run – works.

Pointer quiz: what is the value of `&y`? It's the address of `y`. What is the value of `x`? If `y` is a pointer to `x`, and we do `*y = 100`, then `x` becomes 100.

Danger: dereferencing a nil pointer causes a panic. Always check if a pointer is nil before dereferencing.

Assignment: update `removeProfanity` to return early if `message` is nil to avoid panic. We add `if message == nil { return }`. Run – works.

Pointer receivers on methods – if you want a method to modify the struct, use a pointer receiver. Otherwise, the method operates on a copy. Example:

```go
func (c *car) setColor(color string) {
    c.color = color
}
```

If you use a value receiver, changes won't persist.

Assignment: fix `setMessage` – it should mutate the `email` struct. We change the receiver to a pointer. Run – works.

Now we move to local development – packages. Every file begins with a `package` declaration. `package main` builds an executable; other packages are libraries. The main package must have a `main` function as the entry point. Library packages export functions by capitalizing the first letter.

Assignment: fix a bug – the code had `package main` missing, so it didn't compile into an executable. Add `package main`. Run – works.

Library packages – by convention, the package name matches the last element of its import path. For example, `math/rand` has package `rand`. The import path can be a remote URL (e.g., `github.com/wagslane/rand`). Packages live at the directory level – all files in a directory belong to the same package.

Quiz: conventional package name for `github.com/wagslane/parser` is `parser`. Given an import path, which package names are valid? Any name is technically valid, but convention is to match the last segment.

Now we install Go locally – need editor (VS Code recommended), terminal (Unix‑like), and Go toolchain. Test with `go version`.

Quiz: output of `go version` – shows version and platform.

Modules – a collection of packages released together, with a `go.mod` file. The module path is the import prefix for all packages in the module. For example, `github.com/wagslane/go-rabbitmq` – the module path matches the remote URL. Sub‑packages are accessed by appending the subdirectory to the module path.

Quiz: what is a Go module? A collection of packages released together. Import path is module path + optional subdirectory.

Setting up local environment – no need to worry about `GOPATH` with modules. We create a new directory, initialize a module with `go mod init <path>`, create `main.go`, and run with `go run` or build with `go build`.

Quiz: why include remote URL in module paths? To simplify remote downloading. What is `hello-go` in our case? The repository name. What does the first line of `go.mod` contain? `module <path>`. Does `go run` build a production executable? No. Which can `go run` accept as arguments? File names and package names. What was created after `go build`? An executable named after the directory. What happens when you run `./hello-go`? It prints the output of the compiled binary. `go install` compiles and installs the binary globally.

Now we build a library package – create a directory, initialize module, create a `.go` file with `package mystrings`, and define a function with capital first letter (exported). Then in our main package, we import it using the module path. For local development, we use the `replace` directive in `go.mod` to point to the local directory. Run `go mod tidy` and `go mod vendor` to manage dependencies. Finally, we build and run.

Quiz: `go build` in a library package does not produce an executable – it compiles to the build cache. Why capitalize the function? To export it. Does a package need to have the same name as its folder? Convention, but not required.

Remote dependencies – we can fetch packages with `go get`. For example, `go get github.com/wagslane/go-tiny-date`. The import path is used for remote lookup. `go.mod` and `go.sum` track dependencies.

Quiz: how did the toolchain know where to download? The import path is used for remote lookups.

Clean packages – avoid exporting from `main` package. Export as little as possible from library packages – keep APIs stable. The exported API is the interface that users rely on; changes should be minimal.

Quiz: should you export code from main? No. When should you not export a function? When the user doesn't need to know about it. Should you often change a package's exported API? No, keep changes internal.

Concurrency – Go makes it easy with goroutines (`go func()`) and channels. Goroutines are lightweight threads. Channels are typed, thread‑safe queues for communication. Sends and receives block until both sides are ready. Buffered channels allow sending up to capacity without a receiver.

Assignment: fix a deadlock by spawning a goroutine to write to a channel. We use `go func() { ... }()` to run the sending loop concurrently with the receiver. Run – works.

Tokens – channels of `struct{}` are used as signals, as the value doesn't matter; only the event matters.

Assignment: implement `waitForDBs` – it blocks until `numDBs` tokens are received. We use a `for` loop to receive `numDBs` times. Run – works.

Closing channels – close with `close(ch)`. Receivers can check with `v, ok := <-ch`; `ok` is `false` when the channel is closed and empty. Sending on a closed channel panics.

Assignment: implement `countReports` – use an infinite loop to read from a channel until it's closed, summing the values. We use `for { num, ok := <-ch; if !ok { break } total += num }`. Run – works.

The `range` keyword also works on channels – it reads until the channel is closed.

Assignment: implement `concurrentFibonacci` – spawn a goroutine to generate Fibonacci numbers and send them on a channel, then use `range` to read and print them. Run – works.

Select statements – allow a goroutine to wait on multiple channel operations. The first ready case executes. If multiple are ready, one is chosen randomly. Default case makes it non‑blocking.

Assignment: implement `logMessages` – use an infinite `for` loop and a `select` to log messages from two channels. If either channel closes, return. We use `case email, ok := <-emails:` and check `ok`. Run – works.

Time functions – `time.Tick`, `time.After`, `time.Sleep`.

Assignment: implement `saveBackups` – use a `select` to read from `snapshotTicker` and `saveAfter` channels; default case sleeps. Run – works.

Channel axioms – sending on a nil channel blocks forever, receiving from nil blocks, sending on a closed channel panics, receiving from a closed channel returns zero value immediately.

Mutexes – `sync.Mutex` provides mutual exclusion. Use `Lock()` and `Unlock()` to protect shared resources. Maps are not safe for concurrent access – use mutexes. `sync.RWMutex` allows multiple readers but exclusive writers.

Assignment: fix an unsafe counter by adding `Lock()` and `Unlock()` around map access. We use `defer sc.mu.Unlock()` for safety. Run – works.

Quiz: what does mutex stand for? Mutual exclusion. How many goroutines can lock a mutex at once? One. Why use a mutex? To safely access a data structure concurrently. How many writers can access an RWMutex at once? One. How many readers? Infinite. Can readers and writers use RWMutex at the same time? No.

Generics – allow writing type‑safe code that works with multiple types. Generic functions have type parameters in brackets, e.g., `func splitAnySlice[T any](s []T) ([]T, []T)`. Generics reduce repetitive code and are used more in libraries than applications.

Assignment: implement a generic `getLast` that returns the last element of a slice, or the zero value if empty. We use a type parameter `T` and check length. Run – works.

Generics are useful for data structures like trees. Go is conservative about adding features – they added generics only after much deliberation. Generics are more heavily used in library packages.

Constraints – interfaces can be used as type constraints, e.g., `type Ordered interface { int | float64 | string }`. This allows using operators like `<` inside the generic function. Parametric constraints – using type parameters in interface definitions.

Assignment: implement a `biller` interface with generic `charge` method. We define `type biller[C customer] interface { charge(C) bill; name() string }`. Then implement `userBiller` and `orgBiller`. Run – works.

Naming generic types – can be anything, but `T` is convention.

Proverbs – don't communicate by sharing memory; share memory by communicating. Channels orchestrate; mutexes serialize. The empty interface says nothing. Gofmt style is no one's favourite, yet everyone's favourite. A little copying is better than a little dependency. Clear is better than clever. Errors are just values. Documentation is for users.

Now the RSS aggregator project – build a backend server that aggregates RSS feeds. Prerequisites: SQL, editor, terminal, Go, HTTP client.

We set up `main.go` with `package main` and `main` function. Initialize module with `go mod init`. Use `os.Getenv` to read environment variables, and `github.com/joho/godotenv` to load from `.env`. Install dependencies, create router using `chi`. Set up CORS. Add helper functions `respondWithJSON` and `respondWithError`. Create a health check endpoint. Install Postgres, create database. Use `sqlc` and `goose` for migrations and queries. Write schema migrations for users, feeds, feed_follows, posts. Write SQL queries and generate Go code.

Implement handlers for creating users, getting users with API key authentication via middleware. Add feeds endpoints – create feed, get feeds. Add feed follows – create, get, delete. Add scraper – concurrently fetch feeds and store posts. Add endpoint to get posts for a user's followed feeds.

We walk through the entire project, step by step, building and running. At the end, we have a working RSS aggregator server.

That's the course – thanks for watching. Check out boot.dev for more, and follow on Twitter and YouTube.
