# Cybersecurity and Debugging

## 7 Security Risks You Should Never Take as a Developer

If debugging is the process of removing software bugs, then programming must be the process of putting them in. In most cases, the bugs we introduce are harmless, but sometimes they can cause us to lose hundreds of millions of dollars in a few minutes, crash airplanes and spaceships, and kill people.

Today I want to tell you some stories about the most damaging hacks and bugs throughout history and explain seven software security concepts that every developer should know. If you're new here, like and subscribe and check out the full write-up on fireship.io.

### Zero-Day Vulnerabilities, Exploits, and Attacks

There are billions upon billions of lines of code in production today, around 50 million lines for Microsoft Windows and over 2 billion lines across all Google services. And within all this code, we have vulnerabilities that have either not yet been discovered or not yet been fixed. These are known as zero-day vulnerabilities because, as a developer, you have zero days to get it fixed when a hacker decides to attack this vulnerability. It's known as a zero-day exploit.

Remember that one time Equifax exposed the credit reports of 150 million people? That wasn't the result of a zero-day exploit; it was the result of a known bug in Apache Struts that had already been fixed weeks ago. Hackers, apparently from China, had been scanning the web for servers with this vulnerability. They hit the mother lode with Equifax and extracted sensitive information over the next 76 days. This breach has cost the company over a billion dollars and could have been prevented by installing a simple security patch.

Being hacked by a known vulnerability is not uncommon at all. In fact, you're likely shipping code with a lot of known vulnerabilities right now. If you're a JS developer, go into your project and hit `npm audit`. It will give you a breakdown of all the different ways you can be hacked via your open-source dependencies. Now, there's no reason to panic if you have hundreds of high-severity alerts. The best way to avoid being hacked is to simply update your packages.

But if you truly want to understand the flaws that are compromising these packages, you should enroll in the Enterprise Security course from Angular Academy. It's a 10-week long program that will teach you how to confidently build secure web applications. You'll find the link in the description, and you can use this code to take $50 off the enrollment price. Using components with known vulnerabilities is one of the most common ways that web applications get hacked, but it's also very preventable because, as you can see here, most of the issues have already been patched. And keep in mind, this issue isn't unique to JavaScript or NPM—all package managers that rely on open-source code face similar issues.

So trust nobody and keep your packages updated. But most of all, Sammy is my hero.

Wait a second, I didn't mean to say that last part. It was somehow injected into this video.

---

### Cross-Site Scripting (XSS)

Back in 2005, a guy named Sammy used an exploit known as cross-site scripting to update users' MySpace profiles with this text. Within a day, it had spread to over a million users. It was mostly harmless, but they did arrest Sammy, convicted him of a felony, and worst of all, took away his internet for a year.

A cross-site scripting exploit occurs when the attacker manages to run some JavaScript code on a different user's browser. There are a few different ways to achieve this, but the most common way is for the attacker to save the script in a web application's database. The malicious script will then be accessed by a different user, which will execute the JavaScript on the client-side device. At that point, the JavaScript code can submit forms and click on buttons on behalf of the logged-in user.

So how do you avoid cross-site scripting attacks as a developer? Well, the attacker first needs to save some malicious code on your server, so step one is to do some server-side validation of incoming data. If it's surrounded by script tags, you might not want to save it. But let's imagine you fail to sanitize the incoming data; the attacker still needs a way to run that script on the client-side device. So the attacker is counting on you to render out the raw HTML of the script. Fortunately, modern frontend frameworks make it really difficult to shoot yourself in the foot. In React, for example, if you want to write unsafe code, you have to use this `dangerouslySetInnerHTML` prop just to do so.

---

### Database Injections

So with cross-site scripting, we have malicious code running on the browser, but it's also possible to run bad code directly on a database. Let's go back to 2008 and look at a company named Heartland Payment Systems—a company with the highest standards and the most trusted transactions, and also a company that was the target of one of the most elaborate and interesting hacks of all time.

The attackers first gained access to the company's databases by using a technique known as SQL injection. Instead of sending the expected data to the database, they sent raw SQL statements, and because the data was not validated, the database would run this code as if it came from the developers. Now, this particular database contained the information that you would find on the back of a magnetic strip on a credit card, and they used this stolen data to create counterfeit credit cards that actually worked. It's estimated that over 100 million cards were compromised, and hacker Albert Gonzalez was sentenced to 20 years in prison.

Injection attacks similar to this affect many different types of databases. If you use an ORM, or Object-Relational Mapping tool, for your database, you should be safe from attacks like this. But of course, it's always a good idea to validate your input before it's sent to your database.

---

### API Key Leaks

Another very easy way to create a big problem as a developer is to expose or leak a sensitive API key. You can think of a private API key as a username and password all bundled up into a single string, and it allows your servers to securely communicate with paid services like AWS, Google Cloud, and so on.

A few years ago, I accidentally leaked my AWS API key, and it was almost really bad. I was using the Node SDK for a service that required the API key. I hard-coded the API key directly in the source code instead of setting it as an environment variable. I then proceeded to push the source code to a public GitHub repo. A few weeks went by, and then all of a sudden, I got a notification from AWS that I had maxed out my budget. When I logged into my AWS account, I had racked up charges around $5,000 for EC2 instances running all over the world. Luckily, Amazon was nice enough to refund those charges, but it definitely made me feel like an idiot.

Nowadays, automatic scanners can often detect if you have an exposed API key and email you a notification, but GitHub isn't the only place that you might leak an API key. When you include a private key in a client-side web or mobile app, a hacker might be able to find it directly in your source code. Now, if you do end up with an exposed API key, you can fix the problem by simply rolling it to a new value and, of course, removing it from any public repos or source code.

Many good APIs will help you minimize the damage by allowing you to assign privileges to a specific API key. This allows you to follow the principle of least privilege and only give API keys access to the resources that they actually need. That will mitigate the amount of damage that can be done if that key does end up being leaked.

---

### Principle of Least Privilege and Access Control

If we look at a major cloud provider like AWS, we'll see that they offer hundreds of different services, and they might be used by a company with thousands of employees working on different projects. Sharing a single API key that has access to everything would be a very bad idea. Instead, the major cloud providers have a system called IAM, which allows you to create groups or roles for your organization. Once you've created a role, you can attach a policy to that role to give it access to the specific services that it needs.

Implementing fine-grained access control over your data is more important than ever. In 2014, an employee of Morrison's supermarkets in the UK stole the private data of over 100,000 employees. This rogue employee did it by simply copying the data onto a USB stick. Now, this is obviously unethical and illegal on the employee's part, but the company itself faced a huge lawsuit, and the penalties for data breaches are becoming larger with laws like GDPR in the EU. So the bottom line here is to always follow the principle of least privilege when it comes to accessing your customer or employee data.

And speaking of data, you might come across something called the CIA triad. It's a model for data security that stands for Confidentiality, Integrity, and Availability. Generally speaking, you make data confidential by implementing user authentication so only authorized users can access the data. Integrity means the data can't be accidentally modified or deleted without the user's authorization. But I think the most interesting question is: how do you make your data highly available?

---

### Distributed Denial of Service (DDoS) Attacks

In 2018, GitHub survived the biggest DDoS attack, or Distributed Denial of Service attack, in history. It took GitHub down for less than 10 minutes, but that's still a pretty big deal considering how many people around the world depend on GitHub at any given moment.

A DDoS attack works by flooding a service with so much traffic that it just fails to scale and completely stops working. You can see in this chart how the inbound traffic suddenly spiked, but the servers treated these as legitimate requests and responded with a normal response. GitHub is big enough to handle attacks like this, but smaller sites might not be so lucky. In some cases, DDoS attacks have been used to shut down a service and then request a ransom from the owner.

So how do you protect yourself? Well, the simple answer is to be ready to scale, and that likely means using a big cloud provider. A service like Google Cloud Armor has the bandwidth to handle attacks like this, and it can also prevent many other attacks that we talked about earlier in the video.

---

But at the end of the day, nobody's application is 100% safe. There are likely hackers out there right now using zero-day exploits that we don't know about yet, and it's only a matter of time before the next major data breach is in the headlines. If this video helped you, please like and subscribe, and make sure to check out the Enterprise Security course if you really want to master these concepts. Thanks for watching, and I will talk to you soon.

---

## How to Never Write Coding Bugs? How to Remove Coding Bugs?

The key to becoming an efficient programmer is to never write any bugs. Unfortunately, that's virtually impossible. When your code doesn't work as expected, 99% of the time it's your own code to blame. You cannot blame anyone else. However, about 0.99% of the time, it's the fault of somebody else on your team, and you can get pissed off at them accordingly.

But the other 0.0099% of the time, it's a bug in some shady library you downloaded from NPM, which means you'll have to open up an issue on its GitHub repo, fix it yourself and open a pull request, or just build your own new library from scratch.

However, the other 0.000099% of the time, it's the programming language or compiler itself to blame, in which case you'll need to get in touch with some people much smarter than yourself who determine it's not a bug with the compiler, but it's an edge case that happens 0.00099% of the time and the actual hardware is to blame—like one transistor was placed just a few nanometers to the left, and that's why your website doesn't look quite right on a BlackBerry.

But the hardware people say it's not their fault; it's actually just an edge case that happens 0.00000001% of the time where your code is just not compatible with the laws of quantum superposition due to a defect in the simulation in which we live. In other words, it's God's will that thy code shall not work. Luckily, bugs like this are pretty rare, and in today's video, we'll look at seven universal debugging tips that every developer should be familiar with.

---

### Read the Documentations and Errors

The first tip is to read. That may seem stupidly obvious, but programmers want to get things done quickly and tend to be overconfident in their understanding of what the hell the computer is actually doing. What will often happen is you'll guess what a method or function is doing based on its name, but remember there are only two hard problems in computer science: naming things, and coming up with new, original jokes for YouTube tutorials.

Like, there might be a function called `getRandomNumber`. You automatically think it's always going to return a different number, but when you call it, it returns three every time. It's not a bug, because had you read the documentation, you'd know that three is a random number that was chosen by the developer in advance, who guaranteed that it was 100% random when he chose it with the roll of a die.

Reading documentation in advance is important, but developers also tend to skip right over error messages. When first learning to code, you get these big, cryptic error messages that seem totally overwhelming, so instead of reading it, you just try to change up your code until the message goes away. That might work sometimes, but you'd be much better off learning how to understand the error messages and go through a stack trace, because that will eliminate the guesswork.

Now, most of the time, even after you read the error, you'll still have no idea what it's talking about. Luckily, there's a very powerful tool that can help you translate it called Google. But when it comes to error messages, you don't want to just paste the entire error message with the full stack trace into Google. Googling as a software engineer is an art form. You'll want to first parse the error and remove anything that's unique to your actual project. Google is pretty good at ignoring things that are unnecessary, but the more you can do to point it in the right direction, the better. If the keywords in the error are pretty generic, you might also want to add the name of your language or framework to the beginning just to limit the number of results.

---

### Logging vs. Debuggers

I couldn't imagine living without Google and Stack Overflow, but at some point, you'll hit a wall and have to do some good old-fashioned, honest programming. The easiest way to approach debugging is with logging, where you simply print out different pieces of data from your application to manually verify that it's running as expected. It's not very sophisticated, but it works.

A JavaScript beginner might use `console.log` to print out every single variable, but your logger probably has more tricks up its sleeve. Like JavaScript has `console.count` to keep a running counter in your code, or `console.time` to measure time, and `console.table` to format things in a more user-friendly way. You can also log at different levels like info, warning, and error to organize the priority of this data, and use `console.dir` to display it as a hierarchy. The bottom line is that logging is a perfectly acceptable way to debug, and you should take some time to learn the full API of a logger in your language to maximize its efficacy.

The problem with logging, though, is that it gets harder and harder to do as your code grows larger and more complex. Luckily, modern IDEs and editors have tools that can help you observe and execute your code at scale. These tools are called debuggers, and there's one integrated directly into VS Code. It allows you to traverse through frames in the call stack, which means you can pinpoint the exact moment a bug occurs. It's possible to pause the execution of your code at any time using a `debugger;` statement, or better yet, you can use the IDE to set up breakpoints that don't require any modifications to the actual code. In addition, it eliminates the need to pollute your code with console logs everywhere, because instead you can just add log points by clicking next to the line of code that you want to log. So basically, a debugger is just a more sophisticated way to run and inspect your code.

---

### Reproductions and Heisenbugs

Eventually, you'll find a bug that you just cannot fix. When that happens, it can sometimes help to not focus on a solution, but figure out a way to reproduce the problem with a minimal amount of code—like start an entirely new project where the only goal is to make this problem happen, and bonus points if you can reproduce it somewhere like StackBlitz where anyone can run it instantly in a browser.

Creating a reproduction has several benefits:

* One, there's a good chance you'll solve the problem when going through it.
* Two, if you don't find the root problem, you now have an example that you can share with better programmers.

If you can't reliably reproduce a problem, it's nearly impossible for anyone else to help you out. Unfortunately, not every bug can be reproduced, which is called a Heisenbug. There's a great story about the *Crash Bandicoot* video game where the load/save feature would work perfectly almost every time, but every once in a while it would time out and wipe out the entire memory card. After six weeks of trying to debug this one issue, they were eventually able to reproduce it by wiggling the PS1 controller a certain way to corrupt the memory card. It was one of those rare cases where the hardware was at fault.

---

### Regressions, Testing, and Static Analysis

Another very common type of bug that is very frustrating is one that happens after your code was working perfectly before. This is called a regression, which means you wrote some new code that screwed something up. At a certain point, it becomes impossible for a human to verify that everything works properly after every code change, and that's where automated testing comes in, or Test-Driven Development.

I've made many videos in the past about testing, but the general idea is that you write code to make sure that your other code is working as expected. Most importantly, it gives you the confidence that you're not introducing new bugs when you make changes. But it can also help in the debugging process when you encounter a bug. Instead of trying to fix it right away, you can go straight to writing a test. This forces you to be explicit about what you're actually trying to make the code do, and in the process, you'll likely learn things about your code that you didn't understand previously. And finally, after you get the test to pass, you'll be protected from reintroducing the same bug.

Another way to catch bugs before they become a problem is to use a tool that performs some type of static analysis on your code. In the case of JavaScript, the most common way to do that is to use TypeScript, which adds an entire type system on top of the language. This makes it far more difficult to introduce stupid bugs, like using the wrong variable name somewhere or assigning the wrong data type, because the TypeScript compiler won't even let you run your code when you make mistakes like this. The drawback is that TypeScript can be a pretty big investment, and you may not want to add it to your codebase. In that case, consider adding ESLint by itself to your project. It also performs static analysis and attempts to improve your code quality, requiring very little effort on your part.

---

That gives us seven different ways to debug code, but I have one more bonus tip for you, which is to turn off your computer and take a break. If I had a dollar for every time I was fighting a bug, then went and took a break, and came back and immediately solved it, I would have a shitload of dollars. I like to go outside, get some exercise, and bask in the sun and enjoy a smooth and flavorful Marlboro cigarette. Marlboro may surprise you; it's the filter cigarette with the unfiltered taste.

On second thought, you may want to skip the cigarette unless your goal is to die a horrible, agonizing death. And if you go to hell, the only programming language they have down there is Java. Thanks for watching, and I will see you in the next one.

---

## Debugging in Web Development

The most frustrating part about coding hands-down is trying to find and fix bugs in your code. This is why learning how to debug properly is an incredibly important skill that most developers completely skip over. And it doesn't matter what skill level you're currently at, learning how to properly debug using advanced techniques is incredibly important. So in this crash course video, I'm going to teach you everything you need to know about debugging from the absolute basics all the way to the most advanced concepts you need to understand in order to make sure that you can minimize the amount of time you spend finding bugs, so you can spend more of your time writing code, which we all know is way more fun.

Welcome back to Web Dev Simplified. My name's Kyle, and my job is to simplify the web for you, so you can start building your dream project sooner. Now, since I'm going to be covering everything from beginner to advanced concepts in this video, I'm going to put timestamps in the description, so you can jump around to the exact skill level you're currently at. Now, if you're an absolute beginner when it comes to debugging, the first important thing to understand is how you can actually use the tools that are given to you to debug certain problems that come up in your code.

For example, in this code, I have some really simple stuff going on. I have a `function` called print name, takes in a first name and a last name, and it just combines together the first name and the last name. And down here, if I just pass in, for example, Kyle, and I pass in Cook, that should print out Kyle Cook. But when I save, you can see we're getting an error immediately. Uncaught reference error, fit name is not defined, and it gives me some other information after that. Now, we'll get to that in just a second. I want to finish understanding what the rest of the code does.

This next `function` is called print n times. All it does is you pass it in how many times you want to print something, and the thing that you want to print, and it should print that thing that many times. So, as you can see down here, I'm calling that, passing in n five and the value high, so it should print out high five separate times. And then finally, I just have a simple event listener on my document, so every time I click on it, it should print out clicked. Super straightforward. But for now, you can see we have this error. So, immediately when you get an error like this, the most important thing to look at is going to be this top line message right here, which tells you what the error is. In our case, it's an uncaught reference error, and here's a little bit more information on what that particular reference error is. And then the next most important thing to look at is going to be this section right here, which tells you exactly in your code where this happened. So, in our case, it's saying this happened in our script.js file on line two. So, if we go into this file and we go down to line two, you can see this is where the error is occurring.

Now, without any more information, it's kind of hard for us to tell what's going on. But if we look at this uncaught reference error, it says fit name is not defined. So, that means this fit name variable is not defined, but it's trying to be used. In this particular case, all I did is I misspelled first name as fit name. So, if I were to actually fix this by properly spelling first name, and I give it a save, you can see immediately that fixes that particular error that we had. So, I bring this back, the most important thing to look at anytime you get an error message is going to be where that error message occurred. So, this gives you the exact line number, and also looking at exactly what the error message tells you is happening. Also, if that isn't enough information, it'll also give you more information on exactly where it's called, if it's nested inside like seven different functions. So, if you call like print age, then call print name, and then call something else after that, it'll tell you the exact order of all these events in this section down here.

In our case, we're calling just one `function`, so that's why you can see it has one line here for our `function`, and then one line for our main script file, and that's all that's happening. As you can see, this is saying on line 17, which as you can see is essentially where we're calling that `function`. And if we had more nesting, we would have more entries inside of this telling us exactly the order of all that nesting. So, that gives you a high-level information of what to look for.

Now, let's go back and fix that error again, and we'll notice we have another bug, but this one doesn't actually show us an error. And these are by far the hardest to actually debug, because usually an error message is good at telling you what's wrong. But if you don't get an error message, it means something's wrong with your code, most likely because of how you wrote it. So, in our case here, Kyle Cook is printing out exactly like we expected it to. But right here, we're calling print n times, and it should print out the value high five separate times, but instead it's printing out five five separate times. So, clearly there's something going on inside of our code.

Now, in our particular case, it's really easy to read this `function` cuz it's only three lines, and figure out what the problem is. In our case, you can see here that I'm console logging n instead of console logging our value. If I were to swap this out with value, and I give it a save, you can now see it prints out high five times instead of n five times. So, this one was pretty easy to figure out just by looking at exactly what's going on. But a lot of times, your functions are going to be more complicated. Maybe you have a hundred lines of code you're trying to read through with a bunch of different `if` statements and variables being created, concatenated, changed, and so on. So, it's hard to keep track of exactly what the particular value of all your different variable is throughout the entire essentially `function` that's running.

So, instead what you can do is you can put in console log statements to try to figure out what's going on inside your code. So, for example, let's bring this back to the broken code that we had before. And what I could do is I could say, "You know what? For some reason it's printing out five. I wonder if my value is proper." So, I could say console.log, and I could say value, and I could print out my value. So, now hopefully, I can see if my value is being passed in properly. As you can see here, my value is high, so at least I know that is working. And this is going to be the most basic way of debugging a problem. We're going to get to more advanced versions later in the video. So, you can see, okay, my value is obviously correct. So, now I'm going to move on into my `function` to make sure that that is working properly. So, I can come inside of here to see, okay, is my value high here? As you can see, it's printing out high every single time, so my value is still high. And at that point, I'm most likely going to realize, oh, I just forgot to change n to value, so that's where my problem is. I'm going to change this to value, and boom, there's my problem. Nothing else to worry about, rather straightforward.

So, if you have a relatively simple bug or maybe a simpler `function` that you're having a hard time debugging just by reading it and looking at it, throwing in a couple console log statements or other type of console statements in there to try to figure out exactly what's going on with your different variables is really important. This is also great if you have a lot of `if` statements, for example, that are doing certain logic inside of them, it's really great to put a console log inside of these, because you can say, okay, did I hit this? A lot of times, I'll just put console log here. And if I see that in my log, okay, I know that my code has made it to this point. And then what I do is I take that console log, and I move it down a little bit further in my code, and I say, okay, am I getting to this point in my code? And I save, and I say, okay, it's printing out here, so I'm getting to this point. So, I'll maybe move it down a little further and be like, okay, I'm still getting to this point in my code. This is a great way to figure out how far your code is actually getting at a rather simple situation. I use this all the time when I'm doing really simple debugging.

So, using console log statements to figure out where your code is actually executing, as well as figuring out what the values of your variables are, is a great way to do really simple debugging. But obviously, if you get to more complicated problems, this console log system is not really the best option, because it really clutters up your console, and it can be difficult to actually debug more complicated problems. And that's where it comes in to start using an actual proper `debugger`. Now, this is something that's really cool. I'm going to show you exactly what this does. All you do is anywhere inside of your code, just type in the word `debugger`, just like that. You can see it turned blue, because this is a JavaScript keyword. And now when I save and rerun my code, immediately, I'll expand this so it's a little bit easier to see, you can see I get this huge section on the right-hand side here. If you're inside of Chrome for the dev tools, you can see it opens up this sources tab, and this sources tab shows you exactly all of your JavaScript code. So, this is all the JavaScript code that I've written over here on the left. You can see it's repeated on the right here. It's paused my code exactly on this `debugger` line, so I can see the value of every variable I have. For example, I can see the value of n. I can see the value of my value variable. I can hover over things inside of the code, and it tells me the exact value of those variables.

And the really nice thing is, you can see right here I have these buttons that allow me to actually do different things with my code. So, this very first button right here, all it does is just resume execution. It essentially unpauses my code, and it'll run all the way until I reach the next `debugger` statement, or until my program is done. So, if I click this, you can see nothing at all happens. My code just runs perfectly fine, and prints out everything just like it did before. Now, let's rerun our code by saving to get back to this point.

The next thing that I have is going to be called a step over. Then we have a step in, and we have a step out. These are kind of really important things to look at. So, by using step in, it essentially allows me to step into whatever thing I'm calling, which is going to be a `function` usually. So, if I click on step in, it's going to step into the thing that I'm doing. So, if I keep clicking step in, you can see it's constantly stepping into what I have. Right here, I'm not actually running any functions, so there's not really anything that's happening when I do step in. But if I were to move my `debugger` statement, let me just going to expand this so I can show you what I'm talking about. I'm going to move it right here before I call these functions.

Now, if I move over to here, and I just resume my script, you can see we're now stuck at this `debugger` statement. If I use this step over `function`, what it does is it steps over this `function`. It does not actually step into the `function`. Instead, the next time it pauses is going to be my next line of code. So, you can see it pauses right here for my next line of code. While if I click step into, that's going to go into the `function` and pause on the very first line. So, you can see I click step into, and now I'm on the very first line of that `function`, and it's going to be executing that code. Now, you can see I have quite a bit of stuff going on inside of here. I would have to click this step into `function` a lot of times to get all the way through this whole loop in this whole `function`. That's where the step out `function` comes in. If I click on this, it's just going to take me essentially to the very next line after that `function` is called. This is a really great way to be stepping into code, and as soon as you get to the point where you're like, okay, I don't care anymore about this `function`, click step out, and it's going to bring you to the very next line directly after that `function` is called.

Now, the final option that we have for these buttons is going to be this button just called step, and this works almost identical to the step into `function`, but it works slightly differently when you're dealing with asynchronous code. So, let's go ahead and actually change our code slightly to show you what I'm talking about. I'm just going to go in here, and I'm going to add a set timeout. There we go. This set timeout is going to last 1 second, and we'll just say console.log time. There we go. Super straightforward stuff that's going on here. I have my `debugger` directly above it. So, if I just resume and rerun my code, you can see I'm at that `debugger` right there. Now, if I use the step into `function`, my code is actually going to wait when I'm on the set timeout, it's going to wait a full second, and then it's going to put my `debugger` directly inside that set timeout, because it's now trying to step into that asynchronous set timeout code. So, if I use step into, it's going to wait, and then step into that set timeout `function`.

Now, if I resume and refresh my code back at that breakpoint, and I use the step `function` instead, that's going to go in the normal chronological order. So, my set timeout is not done yet. So, if I click this, you can see it's print name, click it again, and it's stepping into my print name `function`. Let's step out of that. Here, we're on print n times. We can step over, and so on. So, the only difference between these two is how it works with asynchronous code. If you use step, it's going to just execute in the normal execution order. While if you use step into your code, it's going to wait for that asynchronous code to finish before it jumps inside of it to look at that code. This is a fairly niche thing that you don't have to worry about too much, but it's nice to know the difference between the two.

Now, that's the basics of using this `debugger` command, but there's a lot of other stuff you can do with the Chrome `debugger`, and we're going to later show you how you can actually do this directly in VS Code, which is my preferred way to do more advanced debugging setups. But, as you can see here on this left-hand panel, besides all these buttons that I have at the top, this last button here just disables all the breakpoints that I have. We don't really have to worry about that too much.

But, as you can see here, I have this breakpoint section. So, for example, I can pause on any uncaught exception. This is a really powerful thing if you have certain errors in your code, but you're not really sure where they're happening. For example, if I were to spell first name incorrectly again, and I save my code, I'm going to get rid of this `debugger` statement and just refresh our code to exactly what we had before, give it a quick save, and you notice since I have pause on uncaught exception checked, that means anytime I have an error in my code that I don't explicitly handle, it's going to stop my code execution right where that error is, show me what the error is, show me the line where the error code, the exact place where the error occurred. This is a really easy way to track down specific error messages that you have, and you can see inside this section that has the scope, that tells me all the different variables that I have. You can see I have my first name, my last name, my entire global scope here, which doesn't really matter too much, as well as all the information on the actual error that is occurring. Tons of really useful information inside of there. So, I love having this checked pretty much anytime that I'm working inside of code where I have errors that are happening, and I'm not really sure where they're coming from.

Now, there's also an additional checkbox for pause on caught exceptions. This is essentially just means anytime you properly handle an error with like a `try`-`catch` statement or a `catch` for a promise, then it's going to also pause your execution in those scenarios. I recommend generally not turning this on because it's going to give you so many false positives of errors that are properly handled by things like library code you use, and so on, that it's just overwhelming with errors and stuff that's pausing that you don't actually care about, and doesn't usually help you with your debugging code. But, I do recommend keeping pause on uncaught exception on in many cases cuz it makes it easy to find where there's errors inside your code.

Now, if I just continue the execution of my code, make this a little bit larger so it's easier to see everything, you can see the next section is this call stack. Now, all the call stack is is just going to show you all the functions that are currently being called in the order that they are called in. So, in our particular code, let's modify it a little bit. So, we have a `function` called main, and inside that `function` that's called main, we're going to call print name, and maybe inside of here we're also going to call another `function`. So, we're going to say `function` test, just like that. And inside this `function`, we're going to call print n times. We're going to print out two times the text of bye. Sure. And inside of here, we'll call test as well. So, we have all these different functions in this particular order. So, I'm going to give that a quick save.

And what I want to do is I want to load up my `debugger` inside my print n times. So, I'm just going to come in here, `debugger`, just like that. Give it a quick save, and now we'll move over here. Now, in my particular code, I'm calling this `function` twice. I'm calling it once right here, and once inside test. So, it can be kind of hard to tell which particular scenario I've run into. Where have I actually called this code? That's where the call stack comes in. You can see here, it has print n times, and then if I click the next level, it is anonymous, and it actually shows me the exact line of code where this has been called. Now, the reason this is labeled as anonymous is just because it's something that's in the main portion of my file. As you can see on my actual code, it's just at the top level of my file, so it's essentially inside of an anonymous `function`. You'll also see this anytime you use functions that don't have names. So, most of the time you're going to see those with arrow functions.

Now, if we continue our execution to the next time that print n times is going to be called, you'll see that our script actually finished. That's cuz I should make sure that I call main, that way it actually works. So, now here we're on our first time we called it. If I click next, you can now see that it's throwing an error on first name. So, let me fix that first. There we go. So, now I can continue the execution. We're inside of the print name the first time. Now, we're inside print name the second time, or print n times, sorry. And you can see here, our call stack is much larger. We have our print n times `function`, we have our test `function`. So, if I bring this down a little bit and click, you can see we're inside that test `function` right here. If I click on main, you can see that this is where we called it inside of our main `function`. And if I click anonymous, you can see that that's where we called our main `function`.

So, being able to go through the call stack level by level is really great cuz not only can you tell where you've actually called this `function`, but also it'll tell you the exact scoping of all your different variables at each level of the call stack. So, inside my test `function`, this is all the different scope that I have. Inside main, you can see I have a separate level of scope. Inside my anonymous, another level of scope. And inside print n times, another level of scope. It tells me exactly what each of the different variables are inside of every single section, which is really nice.

Now, if we can continue on from here, the next thing I'm going to be talking about are breakpoints. As you can see, every single one of these categories is breakpoints. The most simple form of breakpoint actually falls under this breakpoints category, and that's because anywhere in your code, you can add a breakpoint. And to do that inside of the Chrome `debugger`, all you do is just click on the line number. What that's going to do is add a breakpoint. So, let's say I want to add a breakpoint right here on line number nine. You can see in this breakpoint section, it's telling me the exact script file where this is, what the line is, and what the code is. And now, I can even remove this `debugger` statement completely, give this a save, and I can move around exactly where my breakpoint's going to be. So, it's on that `for` statement, and you can see essentially, when I run my code, it's going to stop right where I specified this particular breakpoint. So, again, if I save my code, you can see it's stopping right there. So, this is a really easy way to actually be able to put a breakpoint directly in your code and stop where you want to without adding the `debugger` statement into your source code. This is really great if you have code you can't easily change. For example, you're on a production version of your site, and you want to test a particular problem, why it's happening, you want to debug it, adding in these different breakpoints is a really great way to do that. Another nice thing about breakpoints is you can really easily disable them, or you can completely remove them by clicking on the line number again.

Now, let's just let our code finish out, and we'll talk about this XHR/fetch breakpoints. Essentially, this works anytime that you have a fetch request inside your code that's fetching out to another URL. For example, anytime I have example.com inside of a URL, it's going to break inside of that fetch statement for me. This is a great way to be able to say, "Hey, you know what? I know I'm fetching a particular URL. I don't know where the code is for that fetch statement, but I want to add a breakpoint so that anytime I make a fetch statement to example.com, it's going to put a breakpoint directly inside that fetch statement." It's a really handy way to do that. For now, we're just going to remove that cuz we don't have any fetch statements.

Another thing you can see here, I'm going to skip a little bit down, is the event listener breakpoints. As you can see, I can go through and I can do any particular event that I want. I can actually make sure I do exactly what I want. For example, in my mouse, I can say anytime I have a click event listener, I want to actually pause inside that click event listener whenever I do the click. So, if I open up my Google Chrome, and I just click inside of here, immediately in my `debugger`, you can see it's gone inside of that document.addEventListener. This is my click event listener, and it's stopped on the very first line. And that's how these event listener breakpoints work. You can essentially say anytime a particular event occurs, I want to break inside the exact code that's listening for that event, which is a great way to be like, "You know what? I think something's happening on mouse click, but I don't know which particular event it is, or where the event is in my code." I can just come in here and say, "You know what? Every single click event in my code, it's going to throw a breakpoint directly into them for me automatically.

Now, we can close out of that, let our code continue on, and we can look at this DOM breakpoint section. This DOM breakpoints is actually something you set inside the elements tab here. So, for example, inside of my body, I could right-click this, and I can come to the section for adding a breakpoint where it says break on, and there's three options. There's going to be node removal, so essentially when this thing is removed, attribute modification. For example, if I change the class name, if I change other things like the title element, or I change the actual attribute for like a data set property. And then finally, we have subtree modification. That means we added children, modified the children, removed children, essentially changed anything inside the element. So, we can actually do a breakpoint on these different things, which is great to say, "You know what? I want to do something whenever this particular element is removed." And now, anywhere in my code, as soon as this element is removed, it's going to pause me on the exact line of code that removed that element. Or if I wanted to have a breakpoint that's happening anytime things are modified, it's going to pause directly anytime I try to modify this body.

So, we can actually see that really easily. I can come into my code, document.body.classList.add, and I'm just going to add the class of hi. Super straightforward and simple. And since we have inside of here that we're breaking on that attribute modification and the subtree modification, we actually can make this a little bit easier by just appending a child. So, we can just say, we'll just append the text hi to the very end here inside of your body. You can see that's being appended right there. And to make sure that we're able to link this up properly, let's just move that inside of our click event listener. So, instead of our click event listener, we're going to appending directly into our body element. So, now what we can do is we can open up our Chrome browser, and I can just click inside of here. You can see immediately my code has paused and gone to the exact line where I changed my body. And you can see paused on subtree modification for me appending something into that body element. This is a really cool thing that I absolutely love about debugging inside of Chrome or Firefox or any other `debugger` is it makes it really easy to check when things are changing inside of the DOM. So, let's just let that code finish out. As you can see here, all of our different DOM breakpoints are being listed.

The next thing we have is going to be global listeners. We don't really have to worry too much about what these global listeners are. But, these are essentially listeners that are set up on the window object or other global objects. I can actually see this a little bit more in action if I just come in here and I add an event listener on my window. So, we'll just add a resize event listener, for example. Doesn't even matter what the code inside of here does. But, now you can see we have that resize event listener, and I can click on it, and it brings me to the exact line where that is. So, it's an easy way to see things that are happening on the exact global scope.

Then finally, we have this CSP violation breakpoints. Now this one is a little bit interesting. It stands for content security policy and essentially if you have a content security policy set up for your site, this is going to be able to detect the errors that are being thrown and you can actually break on those particular errors inside your code to see exactly what lines they are. I don't have any content security policy set up for this. It's something that you're going to see a lot more in like larger sites and larger teams. So for the most part, you probably don't need to worry about this particular option, but the other options inside of here are all incredibly useful.

Now the final thing I want to talk about with this particular page of the Chrome `debugger` is the watch tab. So right next to scope, we have this watch tab and inside of here, I can click the plus button and just type in any variable name that I want. For example, I can type in first name just like that. And now what's going to happen, I'll just move my camera out of the way real quick. You can see that essentially it's going to give me the value of the first name variable anywhere inside of my code wherever I am. So if I put a `debugger` statement for example inside of here, there we go. Got a `debugger`. Come over here and I refresh my code. You can see, make sure I get rid of that pause on caught exception, that first name right here if I hover over this is set to Kyle because inside this code, first name is Kyle.

Now this watch section, I don't use super often, but it's really useful if you want to kind of track a variable through an entire set of code like maybe you have a really large `function` and you have one variable that's changing a lot. This is a great way to write out what that variable is. You don't have to just write out a single variable. For example, I can write out my own JavaScript expressions. For example, first name and last name combined together and you can see it's printing out Kyle Cook as the value for that particular code. So this is a really great way if you want to have more complicated things where you check the value of certain variables or check like certain `if` statement values, things like that are really good for this watch section, but I generally find myself I don't use it too much because I can just use this scoping section get all the exact same information.

Now I'm going to come back to this Chrome `debugger` in a little bit because I want to talk about some of the other tabs like the network tab which is incredibly useful, but I also want to show you how you can actually take all these powers that you have in the Chrome `debugger` and get them directly inside of Visual Studio Code. I'm going to completely exit out of that. We're going to open up full screen for Visual Studio Code and I want to show you how you can debug everything directly inside of here which is a much nicer debugging experience cuz you have your full code editor work with and all the code is showing up directly inside of here.

So the very first thing that we need to do is we need to go to this tab right here called run and debug. It should be the option essentially almost at the very bottom. So if we open up run and debug, you can see I have this run and debug command right here and I want to click on that. And for my particular use case, I'm using Chrome. So I'm going to click web app in Chrome cuz I'm creating a web application for Chrome. If you're doing Node.js, choose Node.js and so on. You can even create your own custom scripts, but in our case, this is going to do pretty much all the work for us.

Now the first thing you need to put inside of here is the URL for where your actual site is running. Now in my particular case, I'm using an extension called live server. This live server extension just essentially lets me host HTML files so I can open them up and actually view them and it works on port 5500. So here, I'm going to change localhost to localhost 5500 just like that. And now it's going to listen for that 5500 port. And then all you need to do once you have that done is just go to that tab. You can now see I have this play button right here. I'm going to click that play button. You can see on my screen it's actually opened up this Chrome window right here and you can see at the top I have this little bar that I can use to pause. I can step over, step into, step out of, all those same things that we're used to and I can even restart my program from the beginning and then I can end this if I want to.

Now this is really great cuz I can go into my script for example and I can add in a `debugger` statement. Oops, `debugger` just like that if I can spell properly. There we go. Give that a quick save and now immediately it has paused me on that line because my program automatically restarts when I save. That's part of live server and on the left-hand side, it's a little bit small font unfortunately. I'll zoom in a little bit so it might be slightly easier to see, but you can see here I have all of my scoping, all my different variables, my global scoping, everything that I could possibly want to see about everything. I have a watch section where I could for example watch particular variable names and I can even do expressions. For example, I can just copy this expression, paste it into here and now you can see I get the combination of first name and last name. I get the entire call stack showing up right here and I can jump to the exact lines where all of those different things are being called.

If I minimize these values down a little bit, you can see I have my oops, not my call stack, my loaded scripts. These are all the different scripts that are being currently loaded. You can see I have all my breakpoints with the exact same checkboxes and if I wanted to add a breakpoint, all you need to do is just click off to the side here. You can see this little red dot is going to appear off to the side. Just click on that and boom, now we have a breakpoint being added. And we even have our event listener breakpoints. This is all pretty much identical to what we had when we were working inside of Chrome. I'm going to move my camera back to the corner just to keep it out of the way so you don't have to actually see it.

And what we can do a little bit fancier here than some of the other stuff that we could do in Chrome is if I just let this continue all the way through is we can actually add in fancier debug breakpoints. For example, I can do a breakpoint like this and if I restart my program, boom, it's going to be right on that line. Pretty self-explanatory. But I can also put in slightly more customized breakpoints. For example, if I right click on this, you can see I add a normal breakpoint. I can add a conditional breakpoint, a log point which is essentially just log something out in my console and then I have a triggered breakpoint which does something based on when other breakpoints happen.

So for example, let me add in a conditional breakpoint and I can just say when I is equal to two. So now this breakpoint is only going to occur when I is equal to the value of two. And if I restart my program and I check the value of I at this breakpoint, you can see it is two. And then if I click to go to the next one, the next one, there is no next one because I'm only calling this `function` one particular time. And actually, I am calling this `function` twice. So you can see I'm calling print name with five, print name with two, but when I call it with two, I never actually reaches the value of two. It only reaches the value of zero and one and never gets to the value of two which is why this breakpoint is never hit a second time.

Now you will notice one downside that it appears at first is that I can't see what my console output is, but if I open up this section here that has your terminal, you can go to the debug console and boom, I get the exact same console output that I get inside of Chrome, but since I'm using my `debugger` in VS Code, I have that exact same information. I can jump to the line numbers of where all this stuff is occurring. So I get the exact same output that I would get inside of Chrome, but now I'm getting it directly inside of VS Code which is really great for debugging. Now I'm going to minimize that just so it's not taking up a bunch of screen space and I want to show you what that log point looks like.

If I just come in here, I can just say that I want to log the value of I for example and now it's going to log me the value of I every single time this runs. So if I do a refresh and I just expand past this, open up the debug console, you can see it's printing out I a bunch of times. Obviously, I want this to print out the value of I. So if I just put it in brackets like this, it'll actually use the variable itself. So now if I refresh this and I make sure that I move that `debugger` to the correct point. So I'm going to just remove this one. I'm going to put it on this line in particular. So I'm going to just remove the breakpoint that we have here, add in a log point, logging out the value of I inside of here. And now if I just let this continue all the way through, you can see it's printing out zero, one. Up here it's printing out all the way up to four. It's essentially just counting all the way up for me. I'm going to be honest, I don't use this particularly often just because I can throw in a console log statement relatively easily, but this is nice if you need to add in a particular thing inside your code to log something without muddying up with a bunch of console log statements.

So now I want to talk about this triggered breakpoint section. So again, I'm going to minimize this. So what I'm going to do real quick inside of my code to demo this is I'm going to add an `if` statement. `if` n is greater than three, then I just want to console log big. Doesn't really matter what I'm doing here. I'm going to add a breakpoint on that line. Now you'll notice this breakpoint's hollowed out. Essentially it's saying that this is unverified. My file has been modified. I need to restart my debugging session. So if I just save this and I make sure I restart, it'll make sure that that actual debug statement works properly.

Now here I'm going to add a triggered breakpoint. I'm going to say I want to wait for a particular breakpoint. I want to wait for the breakpoint on this particular line, script line eight. And I'm going to click okay. So now this line of code will wait for this particular breakpoint to be hit before it actually runs this breakpoint here. So if I restart, you can see this breakpoint has been hit which means I'm also hitting my breakpoint here. All of that is working perfectly fine. Now I'm going to remove both of these breakpoints just so I can get my code back to a state that I had before.

And now what I'm going to do is I'm going to change this to be greater than 30. This is never going to get hit. So I'm going to add this breakpoint in. I'm going to add a conditional or not conditional, I'm sorry. I'm going to add a wait for breakpoint here for that particular line. Click okay. And now if I restart my code, you'll notice that I'm never hitting this breakpoint and that's because I never have an n greater than 30 which means this breakpoint never actually executes. And since this breakpoint never executes, it never executes this breakpoint down here. Now this is a rather niche thing that you may want to use, but it's really nice where if you have an `if` statement, then you only want to check for certain things happening if that `if` statement evaluates to true or if certain code runs. This is a great way to make sure you stop your execution of your program only if certain prerequisites are met inside of your code.

This is essentially also how those triggered breakpoints work. If we were to edit this and do a hit count for example like only do this when I've hit this a certain amount of times. So like for example, two. I have to hit this breakpoint twice before it actually finishes or based on when a certain expression evaluates to true. We kind of already looked at that as well. So these are really great ways to only breakpoint on certain particular situations. Now pretty much the only thing that you may notice that is slightly different inside VS Code versus Chrome is I can't add a `debugger` statement on fetch statements, but that's actually something I can do. There's just no UI for it. So if I hit control shift P and I search for fetch, you can see I have edit, add and remove for a fetch breakpoint. If I click on that, I can type in a URL and any URL that I fetch that is contained inside of here. For example, if I did example.com and I hit `enter`, that's going to essentially set up a particular fetch breakpoint for anytime I fetch example.com. So you have all that functionality that's built into Chrome directly built into VS Code and this is my preferred way to debug especially on larger projects.

Now the final thing that I want to talk about is going to be a few more tabs inside of Chrome. So let's just open up that Chrome `debugger` that we had before. There we go. Got that open. I'm just going to remove all these different breakpoints. I don't actually need all these breakpoints so let's just make sure we get rid of all of these. There we go. Just so we don't have weird breakpoints showing up. So, and we're going to go to the network tab here.

This is probably the next most powerful tab after the console, the sources tab, and the elements tab because this allows you to see exactly what's being fetched every single time you actually fetch from your page. So, what we can do, I'm just going to put this off to one side, and on the other side I'm going to have my document. So, I'm going to bring up my network tab, make it as large as possible. And in my sources section, I'm just going to make sure I remove all breakpoints. I'm going to click this to remove all the breakpoints. This essentially just disables all my breakpoints.

So, now we're on the network tab, and you can see inside of here, when I refresh my page, it shows me everything that's fetched. So, I'm going to clear this, click refresh, and now you can see exactly every single thing on my page that is being fetched. This is really simple for me. I have an HTML page, I have a script page, and since I'm using live server, there's a web socket connection. So, when I save a file, it automatically refreshes. Also, you can see here I get this like waterfall that shows me exactly what's going on, how long every single request takes, and so on. I get all the different headers, response timings, previews, and so on, which is really important to debug exactly what's happening for certain things.

Now, it can be hard to narrow down exactly what you need because large sites are going to be downloading hundreds and hundreds of different files, which is why you can come in here and do only fetch request, for example, or only things that are documents. Maybe you only want to check things that are CSS, JS, fonts, images, so on, media, you know. You can click pretty much click around here to get exactly what you want to be narrowing down your search to. Also, if I just do a refresh again on this, you can search for certain things. So, if I go back to all and I search for script.js, you can see essentially it's giving me only the things that match that script.js. Now, unfortunately, this isn't being super accurate right now with the actual things that are being shown up inside of this when I like, for example, search for script.js. There was just a little bit of bugginess going on inside of here. I think it's because of how zoomed in I have my browser and other stuff that's going on, but normally these different elements for index.html and websocket, those actually wouldn't show up.

Now, another really great thing about this tab that I absolutely love, if we just bring it back to essentially normal, is we have the ability to disable and enable in caching. I recommend having disable cache always checked when you're doing this. That way you can really test everything at the most optimal state to make sure you don't have any caching problems giving you issues. It's going to make sure it always fetches everything for you. Also, you can throttle to make your page slower, for example, fast 3G. If I were to refresh, it's now going to take much longer to actually download all the different files that I need. My page is relatively small. I mean, it's almost completely empty, but still, if you had a larger page, you can see that this is going to drastically slow things down for those different testing purposes.

And the next tab I want to take a look at real paper quickly is the performance tab. I'm not going to go super in depth into everything inside of here, but essentially the main thing is you just want to click this record button right here. This is going to start profiling. Do whatever you want to do, click some buttons, whatever it is. I'm just going to do a full refresh my page. Doesn't really matter. And then you just click stop. And what's going to happen is it's going to break down exactly how long every single step of your entire process took for every single thing that happened. So, this is a great way for you to be like, "Okay, what are the different things that are slowing me down?" For example, scripting was by far the slowest thing in my application. Obviously, in my particular application, there's almost nothing going on, so that's why there's pretty much no values showing up inside of here. But if you had a more complicated application, you can look at, "Okay, how long is certain things like the DOM content loaded event happening? How long does it take for onload? How long does each frame take to load? Like, how long is every single function inside of my thing taking?" It gives you a bunch of different information. I get like a call tree and so on. It's really, really useful. For the most part though, I don't mess with this page too much unless I have particular performance issues and I'm having a hard time figuring out exactly where they are. This can give you some clues to look in the right places.

Now, the next few tabs I want to talk about is application tab. This one's really useful for figuring out what values you have in local storage, for example. Maybe things inside of session storage and inside of your cookies. It's a great way to kind of debug that information. Even indexDB, you can look at all that stuff. You can change things, delete things. For example, I could add a new value inside of here if I wanted to. It really doesn't matter. It's really great to be able to just kind of go in and figure out, "Okay, what's happening inside of all this information?"

The final thing I want to kind of talk about is this lighthouse tab. This is a really great tab for just being able to check different performance categories. So, I can like toggle on performance, best practice, SEO, whatever I want to toggle. Click analyze page load, and it's going to go through. It's going to load up my page in a bunch of different things, and it's going to tell me, "Hey, what were the slowest things to load? What are things that are within acceptable parameters? Where are some accessibility things that I could fix?" And so on. It's just going to give me a bunch of information on different things that I could fix inside of my site. Now, it takes a little while to run, and for my particular site, we're pretty much going to get no useful information just because my site is completely blank and has nothing on it. But if you have a larger site, it's going to really help you with seeing what the different problems inside of your site are. And this is a really great way. So, for example, if you have like a lot of images that are taking a long time to load, it's going to let you know about that and other things. For example, on my page, you can see this page doesn't have anything on it. It literally says right here, "There's nothing on your page." So, obviously, there's nothing to actually talk about. But if your page had more information, it would give you a score between 0 and 100 telling you how good you were at these things. And then it's going to give you a bunch of different warnings and errors down here for the exact things that you're missing inside of it that you can fix.

And that is literally everything you need to know about debugging. If you enjoyed this video, I highly recommend checking out my JavaScript Simplified Course because I take complicated JavaScript concepts like this and simplify them down into ways that are really easy to understand no matter what skill level you're at. So, if you want to really master JavaScript and be able to build projects on your own, I highly recommend checking out that course. I'll link it down in the description for you. With that said, thank you very much for watching and have a good day.

---

## 25 Crazy Software Bugs Explained

### Bug No. 1: It's Not a Bug, It's a Feature

"It's not a bug, it's a feature." Programmers often use that excuse to justify their garbage code, and sometimes it actually works. Like in the original Sid Meier's *Civilization* game, Gandhi's aggression level was set to an unsigned integer of 1, making him a super chill pacifist.

But when another civilization adopts democracy, it reduces aggression by 2. This is the equation, 1 minus 2 equals -1, but actually 255 due to an unsigned integer underflow. This maxed out Gandhi's aggression and turned him into a diabolical thermonuclear enthusiast. The *Civ* players loved this bug so much that it became an official feature—or an urban legend anyway.

But it's all fun and games until people start losing money and getting blown up in real life. Real men test in production. In today's video, we're going to take this carbon fiber submarine and travel down the software bug iceberg to look at 25 examples of bad code that changed the world, where the deeper we go, the more severe the consequences. If you survive until the end, you'll understand why `// TODO: fix it later` might be the last line of code you ever write.

---

### Bug No. 2: Z2K9

Our journey begins in the year 2008, a time when people still used devices like iPods to listen to music. Microsoft had its own crappy knockoff called Zune.

The device worked great until December 31st, New Year's Eve, when every Zune around the world froze and became a very stylish brick. The screen displayed a loading bar and would get stuck at 100%, and then just stay there. It could only be fixed manually by removing the battery.

This happened because it wasn't programmed to account for the extra day in a leap year. Upon reaching the 366th day of a leap year, the software attempted to reset, but a logic error in handling the day count meant the device could not exit the loop, causing it to freeze permanently. This code could be easily fixed by simply breaking out of the loop when the number of days reached 367.

---

### Bug No. 3: Pentium FDIV

But not all bugs are that easy to fix, like the infamous Pentium FDIV bug of 1994.

Occasionally, when a program did floating-point division on a Pentium chip, it would return an incorrect value. It only happened in about 1 in 9 billion division operations, but it was discovered by a professor at Lynchburg College while doing computational number theory. Originally, he thought it was his own bug, but after extensive testing, he reported it to Intel.

Intel tried to downplay it, but then IBM suspended Intel chips in their PCs, and it turned into a massive PR nightmare. The core issue was related to the SRT division algorithm, which is a way to speed up division by using lookup tables to estimate the next digit of a quotient. The lookup table contains 1,066 entries, but the problem in this bug is that five entries were missing, causing certain combinations of numbers to return incorrect results at the hardware level.

---

### Bug No. 4: FaceTime Eavesdropping

That's pretty bad, but this next bug was found inside an Apple in 2019.

You could use your iPhone to start a FaceTime call with someone, then while the call was ringing, swipe up to add another person, making it a group call. If you added your own phone number as an additional person, FaceTime would glitch out and think the group call was active, and now you could eavesdrop on the audio from the original recipient's phone. Then, if the person pressed the power button to dismiss the call, it would activate their camera.

What's even crazier is that this bug was discovered by a 14-year-old while trying to set up a group chat for playing *Fortnite*. Then he tells his mom, and his mom tries to report it to Apple. Apple thinks its code is perfect and just ignores him, but then about a week later, the bug starts to go viral on social media and everybody's doing it on live streams.

At this point, Apple disabled group FaceTime entirely and released a patch about a week later. They did make things right with the 14-year-old, though, and awarded him a bug bounty and some education funding. But the root of the problem appears to be the fact that they weren't checking the state of the call before activating the audio stream.

---

### Bug No. 5: Chase Free Money Glitch

Normally, software bugs cause people to lose money, but sometimes the opposite is true, like the 2024 Chase ATM glitch.

Most banking systems run on proprietary code that was written 50 years ago using ancient languages like COBOL. Usually, when you deposit a check, it needs a few days to clear before you can withdraw those funds from an ATM. But at JPMorgan Chase, some sort of glitch prevented that safeguard, and tons of viral videos hit TikTok of people withdrawing tens of thousands of dollars that they never had by simply depositing a fake check and withdrawing the money right away.

I'm no fan of the banking system, but unfortunately, this also constitutes check fraud. A few days later, these people had bank accounts deep in the red, and they are now being sued by the bank and may face criminal charges.

That brings us to the end of Tier 1, and things are going to get a lot crazier from here.

---

### Bug No. 6: Network Switch Cascade

But now it's time to dive below the surface into Tier 2, starting with the AT&T long-distance crash of 1990. Cell phones were hardly a thing back then, and if you wanted to communicate with someone outside of your village, you would have to pay for a long-distance network.

After a software update, a single faulty line of code caused a network switch to crash and automatically reboot. One failed switch is no big deal, but when it would reboot, it would cause neighboring switches to fail as well, resulting in a cascade of failures that took out the entire network.

The bug was a C program that included a `break` statement within an `if` clause within a `switch` clause. When a second message was received while the switch was still processing the first, the program dropped out of the `if` clause prematurely and overwrote crucial data, causing that switch to reset. This created a domino effect that blocked 50 million calls around the world.

---

### Bug No. 7: OBOGS Hypoxia

A dropped call is annoying, but the last place you want a bug is in an aircraft, especially when it's in the oxygen system of an F-35 fighter jet.

In 2012, pilots were experiencing hypoxia-like symptoms during flights, such as dizziness, disorientation, and overconfidence—just like a drunk driver. These jets have a complex oxygen generation system called OBOGS. Usually, it worked fine, but the underlying software wasn't robust enough to account for real-time variables like rapid altitude changes or variations in pilot breathing patterns.

When it comes to data, the old saying goes, "Garbage in, garbage out." And when that data controls how much oxygen you get while flying a $100 million lethal weapon, you better be damn sure you test your code for all possible variables. In this case, the code is top secret, but it's probably C++. Luckily, nobody got blown up, and it was later fixed with a software update.

---

### Bug No. 8: Heathrow Hell

Speaking of airplanes, though, back in 2008, the £4.3 billion Heathrow Terminal 5 opened, and it only took a few days for a software bug to result in over 500 canceled flights and 42,000 lost bags.

The new terminal had a complex automated baggage handling system with 30 miles of conveyor belts, RFIDs, and barcodes to manage up to 12,000 bags per hour. When they pushed to production, several different software systems failed to communicate: employees couldn't log in, and RFID tracking systems couldn't track bags, among many other issues. This led to an entire breakdown of the system, costing £16 million to fix, which is a prime example of when testing in production goes wrong.

---

### Bug No. 9: Vancouver Rounding Error

But well-tested code breaks too. In 1982, the Vancouver Stock Exchange began to slowly decrease in value due to a rounding error.

The error was so minor, though, that nobody even noticed. The value of the total index started at 1,000, but then over the course of two years dropped to 520, until one day somebody was like, "What the hell is going on here?" It was a software bug, but had the index increased in value, it would have been a feature.

What happened was the software was truncating each stock price change to two decimal places instead of rounding. One stock in an index of thousands only has a minor impact, but over time, it creates a cumulative rounding error. In this case, they had to completely recalculate the value of the index from scratch.

---

### Bug No. 10: Morris Worm

That brings us to November 1988, when Robert Morris accidentally created the Morris worm on a floppy disc.

Robert Morris was not an evil hacker, but a graduate student at Cornell who released a self-replicating computer program designed to gauge the size of the internet, which was tiny back then. But it rapidly spread across Unix-based systems and crashed thousands of computers in the process by overwhelming their resources. It took out 6,000 computers, which at that time was around 10% of the total internet.

The worm itself exploited weaknesses in things like the Sendmail protocol and a buffer overflow vulnerability in the Finger program, which provided information about users on the network. The program would then execute code remotely on these machines and send itself to other machines on the network.

His plan almost worked, but there was a bug in his code that would reinfect the same computer over and over again. Eventually, it took out MIT, UC Berkeley, and NASA, and resulted in Morris getting the first felony conviction under the Computer Fraud and Abuse Act.

---

### Bug No. 11: NASA Mars Orbiter

But now it's time to dive deeper into Tier 3, where things actually start to blow up, like NASA's Mars Climate Orbiter in 1999, which torched $125 million in taxpayer money when it burned up entering the atmosphere of Mars.

That happened because one software team used Imperial units (pound-force) while the other team used metric units (newton-seconds). That's kind of a big issue when it comes to space travel.

Especially when just a few years earlier, in 1996, bad software caused the Ariane 5 rocket to explode exactly 37 seconds after liftoff.

---

### Bug No. 12: Ariane 5 Rocket

A software bug in the inertial reference system led to a critical data conversion error, where a 64-bit floating-point number was incorrectly converted to a 16-bit signed integer. This made the rocket think it was 90 degrees off course, and when it went to correct at high velocity, it went boom. Luckily, there was nobody on board.

---

### Bug No. 13: Prius Brake Delay

But in 2010, the Toyota Prius put a bunch of people in danger due to a bug in its anti-lock braking system, which would cause momentary delays in braking under certain conditions, like on icy roads or potholes.

"There's something wrong with the brakes." The computer created a 0.4-second delay switching from regenerative braking to friction braking. This resulted in a recall of 400,000 vehicles, which was a beautiful thing because it meant there weren't as many Prius drivers driving slow in the fast lane.

---

### Bug No. 14: Citibank's Bad UI

That was a big mistake made by low-level systems engineers, but frontend developers screw things up too, like the 2020 Citibank bad UI disaster.

Citibank was intending to make an interest payment of $8 million. However, due to a poorly designed UI, they accidentally transferred the full loan amount of approximately $900 million. The software had a confusing three-screen process for payments, and the interface made it appear as though checking certain boxes would ensure only interest was paid, but in reality, it did the opposite.

Now, after Citibank accidentally paid back this money, they asked the lenders if they could have it back, and they were like, "No, bro." So Citibank took them to court, but the court ruled in favor of the lenders and let them keep the $900 million that Citibank accidentally transferred due to the bad UI.

---

### Bug No. 15: Y2K Fakeout

That's pretty bad, but this tier wouldn't be complete if we didn't talk about the Y2K bug.

In the early days of programming, no one thought the world would still be around by the year 2000, so they typically used only two digits to represent years. As the year 2000 approached, people realized this and began to panic that computers would interpret `00` as the year 1900 instead of 2000.

What's funny about Y2K is that this issue never caused any widespread disasters, but the media hysteria around it led to billions of dollars being spent in preparation for the end of the world.

---

### Bug No. 16: Knight Capital Money Burn Speed Run

But now it's time to ratchet up the pressure in Tier 4, which includes critical bugs that caused widespread damage around the world, like the Knight Capital money burn speedrun.

This company used algorithms to perform trades in the stock market. However, the developers accidentally reused a flag linked to an outdated testing algorithm called Power Peg, which had been inactive since 2003. This algorithm was designed to manipulate virtual markets by buying high and selling low. Now, if you don't know much about investing, usually you want to buy low and then sell high—that's not financial advice, though.

When they pushed to production, the algorithm went haywire and started flooding the New York Stock Exchange with incorrect trades—4 million trades in just 45 minutes to be exact. Knight Capital lost $440 million in a single day and wiped out 75% of investors' equity.

---

### Bug No. 17: Heartbleed

But a far scarier bug is Heartbleed of 2014, which was a vulnerability in OpenSSL, a library that's supposed to make internet communication secure.

Heartbleed was caused by a simple coding oversight: a missing bounds check in the implementation of the Transport Layer Security (TLS) heartbeat extension. Normally, when a client sends a heartbeat request, it includes a payload and expects the server to reply with the same payload. However, due to improper input validation, an attacker could send a malicious heartbeat request that appeared legitimate but claimed a payload size larger than what was actually sent.

This allowed attackers to repeatedly request memory contents from the server, potentially gaining access to highly confidential data without any way to be detected. And that's unimaginably bad because two-thirds of the internet's servers were vulnerable.

---

### Bug No. 18: Toyota Full Send

Now, we already talked about Toyota's braking problem, but they also implemented an acceleration problem where your car would magically speed up uncontrollably and try to kill you.

It led to 6,200 complaints, 52 injuries, and 89 deaths. This one could have gone in Tier 5, but it was a multitude of issues that caused the problem, not just the software. Still, the investigation revealed that a software bug in the electronic throttle control system was partly to blame.

Apparently, the code had terrible error handling logic, lacked redundancy, and was structured in a way to allow multiple failure points to cascade through the entire system. That's not good when that software is in control of your throttle. Toyota had to recall 9 million vehicles and pay $1.2 billion in fines and settlements.

---

### Bug No. 19: CrowdStrike BSOD

In the previous tier, Y2K was a bit disappointing, but just a few months ago, CrowdStrike gave us the Y2K we deserved.

As a cybersecurity company, they convinced companies to install this thing called the Falcon sensor, which has kernel-level access to all their employees' machines. Everything was going great until one day somebody pushed a bad configuration file called Channel File 291 to production.

This resulted in millions of Windows machines entering the Blue Screen of Death. Hospitals shut down, flights were canceled, and people nearly starved to death after the Arby's drive-through went down.

---

### Bug No. 20: Northeastern Blackout

It was bad, but not as bad as the Northeast blackout, which occurred on August 14th, 2003, when nearly 50 million people in the United States and Canada lost power.

The FirstEnergy Corporation had a monitoring system for the power grid, but its error handling code wasn't so good. If multiple alarms were generated in a short period of time, the entire system would enter an unrecoverable state without notifying the operators. This meant that no new alarms would be shown and no existing ones could be cleared.

As a result, it looked like everything was normal to the operators, but in reality, half the damn country didn't have power. Luckily, nobody died, but now our submarine is making a weird cracking noise as we get down to the bottom tier.

---

### Bug No. 21: Chinook Overflow

In 1994, a military helicopter of the Royal Air Force took off in Scotland in foggy conditions.

The aircraft had an automatic throttle control that takes inputs from sensors placed around the aircraft. But in these challenging conditions, the system became overloaded and didn't know what to do. When things started getting weird, the pilots tried to regain manual control but eventually lost total control, and 25 people died in the process.

The investigation found that the throttle control software was not adequately tested under these conditions.

---

### Bug No. 22: Therac-25

But perhaps the most famous deadly software bug is the Therac-25 radiation machine.

This was a device used to treat cancer patients by providing a therapeutic dose of radiation. Unfortunately, it was yet another device with inadequate error handling, and when it encountered a race condition, it wouldn't just break, but it would deliver the patient a lethal dose of radiation. At least three patients died after receiving radiation doses 100 times higher than intended.

In addition to the race condition bug, the device also removed mechanical interlocks that provided a physical safeguard from things like this happening, and instead chose to rely entirely on software. That was a fatal mistake.

---

### Bug No. 23: Patriot Clock

But usually, when software kills people, it has to do with the military-industrial complex. In 1991, the United States was fighting the Gulf War in Iraq, and Saddam launched a Scud missile that should have been easily intercepted by the Patriot missile system.

Unfortunately, there was a bug in the system's clock and timing calculations. It had a 24-bit timer that tracked time in tenths of seconds, but after it was in operation for over 100 hours without a reset, the floating-point truncation error accumulated. This caused it to report incorrect tracking information about incoming threats, and that incoming Scud missile killed 28 American soldiers.

---

### Bug No. 24: Aegis Combat UI

For that issue, you can blame a backend developer. But the 1988 Aegis Combat System disaster was caused by a frontend developer.

One day, it accidentally shot down a civilian plane from Iran with 290 souls on board. The investigation revealed that a lack of user-friendly information on the system's display was one of the key reasons that they misidentified the civilian plane as a threat. There was a timing lag that led to misleading altitude data, which ultimately led to a tragic mistake.

---

### Bug No. 25: 737 MAX Disaster

One of the biggest military contractors, though, is Boeing, and they make many of the jets we fly on, like the 737 MAX.

Thanks to programmers, these modern jets practically fly themselves, but maybe that's not a good thing. These planes were updated with a system called the Maneuvering Characteristics Augmentation System, or MCAS, which would automatically push the nose down to prevent a stall.

There were two angle-of-attack sensors hooked up to the system, but it would initiate the nose-down sequence if only one of them provided weird data. That was a major oversight in the programming, because if one of the sensors provided faulty data, it would start pushing the nose down.

That's exactly what happened on two tragic flights: Lion Air Flight 610 in 2018 and Ethiopian Airlines Flight 302 in 2019, where 346 passengers and crew lost their lives. Boeing's reputation was permanently bricked after all 737 MAX planes were grounded, and the fix was to simply make sure that both sensors were providing consistent data before pushing the nose down.

---

This final tier was tragic, but on the bright side, good code has saved a lot more lives than the lives lost by bad code. Writing entirely bug-free code is difficult, but remember: there are two ways to write error-free programs; only the third one works. Thanks for watching, and I will see you in the next one.
