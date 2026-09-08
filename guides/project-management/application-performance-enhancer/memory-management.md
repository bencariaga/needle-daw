# Memory Management

## Summary

This guide covers JavaScript memory management, garbage collection algorithms, WeakMap/WeakSet usage, diagnosing memory leaks via Chrome DevTools Heap Snapshots, and fixing closure scope sharing leaks.

---

## How Does Memory Management in JavaScript (Garbage Collection) Work?

If you want to be a top-tier JavaScript developer, then you need to have a mastery over how JavaScript handles memory. So, in this video, I'm going to be covering everything from the simple concepts of how garbage collection works, all the way up to the incredibly complex concepts of how to use your advanced debugging tools to find things like memory leaks inside of your application. Welcome back to Web Dev Simplified. My name is Kyle, and my job is to simplify the web for you so you can start building your dream project sooner.

Now, the very first thing I want to mention anytime you're dealing with memory management is I highly recommend you do this inside of an incognito tab in your browser. For example, here I have this entire web app open in an incognito tab. It's a blank web app because there's not much going on, but I want you to open it in an incognito tab because otherwise, you're going to get memory for all your extensions and all the other things you have downloaded on your browser. So doing it in Incognito just makes it easier to figure out what's actually part of your application versus what's external to your application.

### How Does It Work?

Now, the first thing I want to talk about is how JavaScript handles garbage collection, because understanding that allows us to solve a lot of memory problems automatically. And the nice thing about JavaScript compared to languages like C and C++ is garbage collection handles all the memory management for you. For example, it'll clean up memory when it's no longer needed.

Now, in this very simple bit of code, we have just a class called `Test` and we have two objects that we're creating: we're creating a test object and we're creating this string right here. And both of these variables are essentially global variables. They're available everywhere in our code, which means that they're never going to get cleaned up by this garbage collection because they could be used other places in our code since these are essentially global variables.

But if we create a scope—we could do something like inside of an `if` block like this, or we can just create a scope by using these curly braces just like this—this is going to create a scope where the variables are only accessible inside that scope. So, for example, if I instead create some variables in here, and instead of calling them global, I'm just going to call them inner, there we go. So now we have this inner test and this inner string. You can already see they're grayed out because they're never being used. So let's just go ahead and console log `innerTest.name` and we're going to console log the inner string as well, just so they're actually being used.

So JavaScript will create space for them, but these variables are inside of a scope right here, and they're never accessible outside that scope, which means as soon as this scope is done executing, these variables are automatically going to be cleaned up out of memory by JavaScript for us.

And you'll notice on the right-hand side of my screen I have all this information. This is the memory tab inside of the Chrome debugger tools, and this allows us to look at every single thing that's stored in memory for our entire application. It's a ton of information, but it can be incredibly useful for understanding how garbage collection works as well as finding problems inside of your actual code.

Now, the easiest thing to get started with is to use this Heap snapshot. Essentially, that just takes a snapshot of everything that's stored inside of your heap memory all at once. It just takes a snapshot of it and shows it to you. So if we click this record button right here, that'll actually take the snapshot for us. You'll notice we have 2.2 megabytes of information being stored. And as you can see, it's a lot of stuff that's showing up inside of this list of information that we have stored. We have strings, we have arrays, we have functions—I mean, you can see there's almost 10,000 strings being stored. A lot of these strings are essentially strings for different error messages and so on that they may need to show us.

But if we want to search for a specific string we have, for example, if I want to search for `globalString`, I can hit Ctrl+F. That gives me this finder down here. I can just type in `globalString`, and this is going to show me every single place that I have `globalString` defined. So the first thing that pops up right here is essentially all of my code; this entire file is stored as a string inside of my memory, so obviously that code for `globalString` is going to be inside this file. And the next place is the actual string itself. As you can see, if I scroll up, this is inside of the strings category. There we go, you can see this is inside the string category, and it is storing that global string directly inside of here. So we can see that that variable is being stored, and you can see exactly how much space that's taking up inside of the memory of my program. So we can really see exactly what's going on down to the individual bits and bytes of your code.

Now, I know this is a lot of overwhelming information, but I promise you by the end of this video, this is going to make a lot more sense to you.

Now, the next thing I want to search for is this inner string. So we can come in here, let's search for `innerString`, do a little paste, and we'll notice it obviously shows up right here where we've created all of our code—that's this entire file. But if we hit enter again, you'll notice `innerString` is actually still stored inside of our memory right here in the strings category.

Now, that may be a little bit counterintuitive because I told you garbage collection will clean things up that are no longer needed, but in this case, you can see the string is still there, even though it should be removed since we're outside of this scope. We can actually see this even more in action if we search specifically for the class of `Test`. So if we search for that class of `Test` and we open this up, you notice only one thing is being stored in here: that is my global test. My inner test for that inner test variable we have inside the scope, that is not being stored anywhere in our memory. It has been cleaned up and removed.

And the reason that there's a difference between the way that it handles classes and the way that it handles strings is because JavaScript has two different types of values. There are primitive values—these are essentially strings, booleans, numbers, all those things that are built into JavaScript—and then there are objects, arrays, and other things that are built on top of primitives. So anytime you have something like an object, an array, a class, anything like that, those are going to be garbage collected automatically. But anytime you use a string, a number, a boolean, those will stay in memory essentially forever because they are not being garbage collected. That's why the string for `innerString` still shows up when I actually search for that down here. You can see that this is showing up here, while that inner test variable is removed because this is essentially an object, and objects are automatically garbage collected.

To show you a little bit more exactly how this is working, I'm going to throw in a debugger statement right here. So I'm going to put a debugger statement inside of this particular scope, and I can actually show you the difference between what it looks like before and after we get to this point. So I'll give this a quick save. You can see we're in that debugger statement. I'm going to clear out my current snapshot and create a brand new snapshot.

And now what I'm going to do is I'm going to search for `Test`. You notice inside of here we have three different test things inside here: we have a test for global, we have another test for global, and then we have a test for inner test. Now, the reason we have two global tests showing up right now is just because I'm using Live Server, so every time I refresh my site, it keeps the data from before. So there may be some things where this one hasn't been garbage collected quite yet, but hopefully will eventually be garbage collected. You'll also notice if I search for `innerString` that the inner string is still showing up inside of there, as well as my outer string, or I called it global string—you can see that that is still showing up inside of here as well.

Now, if I were to let this code continue by just clicking the play button right here, that'll let my code continue on, and I go into my memory and I create a brand new snapshot, we should hopefully see inside of here that if I search for `Test`, we are now back to just one single global test. So this is actually really a good example of how garbage collection works. You noticed back in this example, when we searched for only our `Test` class, we had three different test objects, and two of them were our global test. That's because originally I had one global test, and then I refreshed my application, so it refreshed my page and I created a brand new global test, but the old one was still stored in memory because it hadn't gone around and cleaned up my memory yet. Cuz garbage collection just happens randomly over some period of time. So I had two of these global test variables both being stored. Then eventually, a little while later, when I took this second snapshot, garbage collection had happened, and it cleaned up both my inner test, which is no longer needed, as well as that original global test, that again is now no longer needed since that file essentially no longer exists since I refreshed my application.

Now, the reason I'm getting this refresh behavior is because I'm using something called Live Server, which automatically refreshes my site every time I save my files, and it's doing some magic behind the scenes to make all of that work. But this is essentially what would work anytime like you call a function. If you call a function multiple times back to back, it may have multiple instances of that variable still in memory just because it hasn't gone through and actually done garbage cleanup yet with the garbage collector.

So that's pretty much the basics of garbage collection. Anytime you have an object or any other non-primitive type, it's going to be removed from memory anytime it is no longer needed. And there's different algorithms that are used behind the scenes to try to figure out when this thing is no longer needed, but essentially you can assume whenever the code is outside of its current scope, it's probably going to get garbage collected eventually.

### Memory Management Advanced Tip

Now, this big memory thing, if you don't have something to search for, is incredibly difficult. And the annoying thing is, is you can't search for objects very easily inside of here. You can search for classes very easily, but objects are really hard to search for. So one thing that I like to do to make this a little bit more manageable on what's actually going on is I like to add a debugger statement at the very top of my file if I need to do some really complex memory management. So I'm going to add that debugger to the very top of my file. You can see I've hit it right here. Go into my memory, clear everything out, and create a brand new snapshot.

This essentially will avoid a lot of the generic JavaScript stuff that gets automatically created when your program actually gets started. This will hopefully minimize the amount of new stuff that's being created. Then we can go ahead and just click continue so it runs our entire application, and now we can take another brand new snapshot. You notice both these snapshots have a ton of information inside of them, but the really nice thing is there's a dropdown up here that I can say I only want to look at the things that were allocated between snapshots 1 and 2. And now you can see the list of things is much smaller, and these are only the things that were given memory between the time that this debugger statement ran at the very top of my application and then after all my code ran and I actually clicked the snapshot button.

This is a much more manageable way to look at your code because obviously there's a lot of stuff in here automatically generated by JavaScript, but I can look at this and be like, "Okay, here's my test right here. That's my test variable." If I look inside of string, you can see I have some string information showing up inside of there. Now, the reason that you don't actually see `globalString` or `innerString` inside of here is because those are created essentially immediately—that's just kind of how JavaScript works. But generally, if you're dealing with memory problems, it's not because of strings; it's probably because of objects and other things. So this gives you a really clean way to essentially look at your code and figure out what's actually happening.

And I love being able to go between different snapshots, and using debuggers is a great way to do this. For example, I threw a debugger originally into this section of my code because I wanted to see what essentially was being created in this very section of my code. What did the memory look like at that exact moment? So debuggers are a great way to actually make sure you take a snapshot exactly where you want to, and then you can use this only looking at things between multiple snapshots to see exactly what happened between each snapshot.

### How To Find Memory Leaks?

Now, in order to talk about other potential problems, I want to clear this out and talk about the different types of profiling types we have. These other two options are essentially the same thing. This first one is allocating essentially all of your different memory across the timeline. So when I click this record button, it'll actually record memory usage until I click stop. This one right here called allocation sampling is just a version that samples at a much lower frequency, so instead of being completely up to date with exactly what memory it is at all times, it just takes snapshots periodically and then compares those snapshots to each other. It's more so if you want to do something long-running, as compared to this option which is much more accurate but it's much more performance-intensive, so it's not as good for maybe longer running tasks.

So I want to talk about how these can be really great, specifically when you want to deal with a memory leak in your code. So if your application is just ballooning and ballooning in size, this will help you figure out what that problem is. So what I'm going to do is I'm going to remove all of this code so we can talk about and show how this works. I'm going to come in here with a `document.addEventListener`. I'm going to add a `click` event listener that takes in an object. I'm going to create a variable `a` which is just going to be equal to a string—we just come in here, this is going to take our `clientX` and it's going to say "position" or something. It really doesn't matter what this thing does; I just want to show you how this allocation instrument timeline works.

So what happens when my application starts up, I can click this play button and you can see I have a gray bar going along. Every time you see blue on that bar, that means there's new memory being allocated. So every time I click on my document—I'll just bring this over real quick—every time I click inside of here, you can see a blue bar showing up. Even when I was moving things around, there was a blue bar showing up because there's different like size events and so on that are happening in JavaScript to allocate all this additional memory. But the main memory is from me clicking on this. You can see pretty much every time that I click, I get this blue bar showing up on the right-hand side.

Now, I'm going to bring this back over so it's out of the way. We can stop this test, and we can see all the information about all the memory that was allocated during the entire time that this snapshot was running, which is a really great way, again, to only look at memory that was created during a specific time period.

Now, I want to talk about how we can use this to actually find memory leaks inside of our code. So I'm going to replace this code real quick with some code that looks like this: essentially, we're creating a map starting at index zero, and every single one millisecond we're adding a brand new entry to that map and adding one to `i` every single time. Now, if I give this a quick save, essentially what's happening behind the scenes now is every single millisecond I'm adding a new value to a map. So we can come in here, we can click play, and you can see right here immediately there's tons of information being stored into memory. Every single blue bar means there's more information being stored into memory, and it's obviously going to constantly grow and grow and grow and grow.

I'll click stop on this for now, and we can actually search for our map. You can see there's eight maps being stored. We just need to find the one that is ours. So if we open up the table, we should be able to find one as soon as we get the table open that has all of our information inside of it. Looks like it was none of these—must be this top one right here. There we go, you can see I open up my table, and this map right here has tons of information in it. If we can even look at the size of this table, you can see it is massive. It's 114,000 bytes of space that's being taken up. Compared to almost everything else, that is a much smaller amount of size being stored inside of here. If we look at the retained size right here, 245,000—this is 10% of all the memory in our entire application is going to this one particular map.

So this is a great way for us to be able to detect that there's a memory leak inside of our application because you can see we're constantly allocating memory, and this thing right here is constantly growing. We can even do this with normal snapshots. I can come in here for a heap snapshot, take a quick snapshot, and you can see that if I look at my retained size, I search for map, and we look inside here, you can see 28% of my application is taken up by just this map at 924,000 bytes. Now, if we do another snapshot and again search for map, you can see that this is growing. It's gone from 924 to 997. We take another snapshot, we should see that this eventually will surpass a million, so it's just constantly growing and growing.

So this is how we can narrow down and figure out what's actually causing memory leaks inside of our application. We can see it is this map, and we can find the really large map, and if we look at the table for it, we can see, "Hey, it's this map that has all these different index values inside of it." And hopefully, from there, you can narrow it down inside of your code.

---

## WeakMap and WeakSet

Now, this was actually a purposeful example of me using the map because I want to talk about how you can use a weak map instead to solve certain memory issues that you're having in your application related to possibly using maps or sets. That's because both maps and sets have a weak map and a weak set version. Now, the only difference between the normal map and the weak map, and the normal set and the weak set, is that a weak map will garbage collect your keys automatically for you.

So in our case, as you can see here, this key `i` is no longer used ever again in our application after this point—we're incrementing it by one, it no longer exists—so we realistically could remove this value from our map because we know we can never access it again. Now, in some cases, you want to have a map where you can later access it by some other means, by like automatically typing in a value from a user input or something like that. But sometimes you have a map where you only want to store the value and keep the value in that map if the key is essentially still around. That's the case of a weak map and a weak set.

Now, a weak map and a weak set require you to use objects as the keys because those are the only things that are garbage collected. So let's convert this to an object that uses this `i` variable inside of here instead, and automatically just by doing that, we should actually clean up our entire memory leak. Because what's happening is this object right here is being created, and then it's automatically being garbage collected because it's no longer accessible outside of this particular scope. We can even make this a little bit more clear by saying that this is going to be our object, and we'll use this as the key right here. As you can see, this object is never accessible outside this scope, so essentially it's setting this variable in the map, and then garbage collection is automatically cleaning it up for us.

So we'll give that a save, clear out of all of our snapshots, we'll go back to this allocation instrument, and if we give this a quick run, you can see with the snapshot recording we get no giant blue bars showing up anywhere in our application. When we stop this and we look for our map and we come into here, you can see right now we have that big map from before. That's I think because of our way that our live reloading is working. So I'm actually going to hard refresh my application to hopefully clear out everything that's inside of there. And now I'm going to do another brand new snapshot, and then we're going to stop that snapshot. And I had to go through and do a little bit more clearing, but I got all the extra data removed, so now we're just left with essentially our normal application.

So I'm going to give this a quick save, I'm going to do a snapshot start. You can see there's a couple places where memory is being allocated but not too bad. And if we stop and we search for map, you can see that maps are taking up almost no space at all—0%—and we specifically have all of our weak maps. This weak map right here is the one that we created, and if we look inside the table, you can see there's absolutely nothing being stored inside of our table.

I can even prove this by adding a specific value inside of here. We're going to set this to object, which will say `outerObject` is going to have a value, and then let's create that outer object. This is just something that won't be garbage collected. So we'll say `outerObject` is equal to this, we'll say `i` is negative one, there we go. Now we give that a quick save, do my snapshot again, give it a second to run, open this up, search for weak map specifically. We can pull up our weak map, and you can see the only thing being stored in here is our outer object, and then we just have a bunch of other stuff that's in the process of being deleted because, as you can see, it's essentially labeled as a hole, which means there's no data being stored there because it's been garbage collected.

So the idea behind a weak map and a weak set is essentially anytime that the object that you use as the key leaves the scope of that particular map or set, it's going to delete all the information related to that from the map. So it's going to delete the key, and it's going to delete the value, while a normal map and a normal set keep all the information in them as long as possible.

Another difference between the two is you cannot loop through a weak map or a weak set because there's really nothing to loop over, because it only keeps in place the keys that actually exist, so there's constantly data being removed from it, which is why you can't loop over it.

Now, this is a pretty niche use case. You're probably not going to use weak maps or weak sets all that often because most of the time when you have a map or set, it's because you want to keep data in there long-term and reference it later by creating brand new objects or brand new values that reference those things. While in the case of a weak map and a weak set, it's where you have to deal with data that's constantly going to be changing—maybe you have a really large map and you want to make sure you automatically remove values from it that are no longer needed. Those are the particular scenarios where a weak map would be really useful.

Now, I know this is a ton of information that I covered, but if you want to go even deeper into debugging best practices and advanced debugging techniques, I highly recommend you check the video right here—that's an entire crash course on debugging. Also, if you enjoyed this video where I really deep-dove into how JavaScript works, I highly recommend checking out my JavaScript Simplified course. It teaches you everything you need to know about JavaScript to go from a beginner to an absolute master of web development, no matter what your skill level is. So if you're interested in that, I'll leave a link in the description for you. With that said, thank you very much for watching, and have a good day.

---

---

## Memory Leaks Explained

Yep, I think I see the problem. So you've had slow program loading, poor multitasking, and overall sluggish performance lately. That, combined with what I found when checking the system's random access memory usage, I'd say you've got all the telltale signs of a memory leak.

And we're back. Now, the term "memory leak" is used to describe a range of communication errors that result from poorly written application programming that reduce the available amounts of dynamic heap memory. You see, whenever we start up a program on our computers or other devices, a request for hardware resources known as a system call is triggered. In the case of RAM, it reserves chunks or blocks of application heap memory for a program to occupy while it's doing whatever it is the programs on your computer do. When you're finished with that and you exit a program, these reserved blocks of RAM are supposed to be cleared for later use or reallocated to another running program that needs them.

The issue of leakage arises whenever an application fails to communicate that this reserved memory can be cleared, causing it to be ostensibly locked in time and space, or when a program stacks requests for repeated tasks on top of each other instead of starting and closing them as needed, until all RAM is consumed and the OS is forced to use lead-footed hard drive space as a reserve—at least on PCs, that is.

So let's give an example of what this might look like if your web browser was causing a memory leak. You'd open up yet another tab and fire up a website, and a chunk of RAM would be assigned. You'd open another, and boom, chunk of RAM again. Well, imagine your sister walked in and you closed that first site quickly before she could see it was the fan site you made about her best friend. But instead of actually closing down the running process when the tab was terminated, your computer simply made it disappear, making it difficult to track down what's using all that RAM.

So now we know what a memory leak is, so how do we diagnose them? Well, first we can look at system specs versus the tasks that the user is trying to perform, and if performance is painfully sluggish relative to that, it might be a problem. Then you can fire up good old Task Manager, or a third-party app if you're on a phone, and either monitor it periodically for gradual increases in RAM usage that just pile up over time, or by tracking down the typical application memory usage to compare to what you're seeing on the Google. Not to mention that other Googlers complaining about a leaky program is another solid indicator.

All right, so we've gotten this far. Then how do you fix the blue things once you find them? Well, a couple of ways.

Number one: Did you try turning it off and turning it back on again? No, seriously, a restart will force hardware resources to be given up until they're requested again.

Number two: If the problem is caused by your operating system, huh, you're probably stuck waiting for an update.

And number three: If the problem is caused by a sloppily coded program or game, check for updates again. And if there aren't any, then I guess the only solution is to toss them, because if a manufacturer can't be bothered to make sure their software operates correctly, then they don't deserve your business. That is, unless, of course, you've already given it to them.

Are you a webmaster with a slow, janky, or frozen website? It sounds like you might have a memory leak. You see, normally a JavaScript app allocates memory to the heap, uses it, then disposes of it automatically with the garbage collector. But if your code references objects that are no longer needed, then the garbage collector can't do its job.

Go to the performance panel in Chrome DevTools and hit record. As you use your website, it records CPU usage, frames per second, and takes a bunch of screenshots along the way. But we're interested in this blue line, which shows the amount of memory in the heap. If it goes up, up, and up, you may want to go to the memory tab in Chrome, record a heap snapshot, and inspect the actual values in it. That's how you find a memory leak. Now, it's up to you to fix it.

I think that's pretty much it, guys. Thanks for watching. Like the video if you liked it, dislike it if you thought it sucked, leave a comment if you have suggestions for future videos, and as always, don't forget to subscribe, follow, and all that good stuff for more videos from me and other people.

---

---

## Memory Leaks in JavaScript (Part 1)

A memory leak is a programming language term used when a program holds on to memory that it doesn't intend to use anymore. Just like a water leak wastes water, a memory leak wastes memory. A memory leak can slow down a program as it continues to request more and more system resources, and over time it can lead to an out‑of‑memory error, causing the program to crash. To demonstrate a memory leak, consider a simple `function` that allocates a lot of memory: it creates an `array` of 2500 items, where each item is a heavy item which itself is an `array` of a hundred thousand items filled with the bank emoji. Allocating memory by itself is not going to be a memory leak, but holding on to a value after you are done with it is a memory leak. For example, if all that we cared about was to read the `length` of the `result`, after we are done with that reading we should get rid of the `result` as we no longer need that value anymore. If we don't do that and just keep creating more variables for more allocations and not getting rid of those variables, then we will eventually run out of memory. Let's demonstrate that by executing this code: you can see that we can allocate memory and we can read the `length` of the `results`. However, now you can see that the JavaScript runtime is struggling, and in fact it will exit with an out‑of‑memory error. If we scroll up a bit, you can see the error that we crashed with: it is "JavaScript Heap out of memory".

### Fixing Simple Leaks

As we saw in our garbage collection tutorial, JavaScript manages memory for us, so fixing a memory leak is a simple matter of letting go of resources that you no longer intend to use. For example, scoping your variables only to functions where you use them, or even setting a variable to `null` when you are done with its value. In this simple example, as soon as we assign `results` to a different value, the previous value is available for garbage collection. So we can allocate as much memory as we want and store that into different `results`, and once we are done reading its `length`, we can reuse that variable for something else. And now if we execute this code, even though it is allocating a lot more memory than it was before, all that memory that we do not use anymore can be garbage collected and the program runs to completion successfully.

### Closures Cause Memory Leaks

It can be argued that the key reason for the success of JavaScript is its support for closures, but sadly it's also the number one reason for a memory leak in JavaScript. This is because functions can have implicit strong references to variables outside of the scope which prevents the garbage collection. Here's an example of a simple `function` that takes a `value` and then wants to keep a strong reference to it because it intends to use it in a local function. We `return` the `getLength` function from our closure, and as long as this `getLength` function is in scope, the original `value` is also going to stay in scope. So we invoke `closure` with some memory allocated for the `value`, and as long as the `return` function `fn1` is going to be in scope, the original `value` is going to be in scope. We can see that because we can use `fn1` to read the `length` of the original value. So every single time we invoke the `closure` function with a `value`, the `return` function is going to hold on to that `value`. And if we do it a few too many times and execute this code, it will eventually really run out of memory and the program will crash with an out‑of‑memory error. Now of course our particular functions are holding on to very big values, but I wanted to make clear the fact that a `function` can increase the lifetime of a value. So essentially until we get rid of the `function`, that `value` is going to stay around in memory.

### Fixing Function Memory Leaks

The solution for values being held by closures is the same as any other memory leak: you need to think about which values you don't need anymore. For example, you can discard the `function` or discard the references to the data within the `function`. As an example, instead of keeping a reference to the `value`, what we could do is we could note down the `length` of the `value` by itself, and then within the `function` that we are returning we only reference a `length`, and there are no more references to `value` once this particular `function` returns. So now if we run this code again, even though we are holding on to the `function` `getLength`, it is not referencing `value`; it's referencing a simple number, and therefore the `value` itself can be garbage collected and our program executes without any issues.

### Event Handlers and Memory Leaks

We've seen that functions hold on to memory for external variables they reference due to closures, but it will not make your program crash as long as you don't store too many functions. But we can end up in this situation by mistake when we are adding event listeners on some interaction but not removing the event listeners that are no longer relevant. Consider the simple example of a Photoshop‑style application: when the user clicks on the paint tool, we want to add an event listener that handles all cursor moves. If we add an event listener every single time the user clicks on the paint tool, then we will end up with lots of event listeners, each with their own memory preventing garbage collection. So the memory consumption of our application will continue to go up and up, and if you have enough event listeners referencing enough values, then our program will eventually run out of memory and crash. The solution to this problem is pretty simple: whenever we are passing around functions for event handlers, we want to make sure that we unsubscribe if it is no longer relevant. This particular event listener gives us back a `function` which we can use to unsubscribe. So every single time we make a new subscription, we make sure if you already have a subscription present, we remove that using `removeEventListener`. This will ensure that `addEventListener` is not referencing functions that it no longer needs, and they can be garbage collected. And now if you run this code again, every single time a new subscription is added, the previous subscription is removed, which means that the previous `function` can be garbage collected and we don't have a memory leak in our code anymore.

Here is a simple takeaway from this tutorial: don't hold on to references to data or functions which you no longer need. This allows the garbage collector to jump in from time to time to clear up any unused resources, and this will keep your JavaScript programs snappy and efficient and your users happy. As always, thank you for joining me, and I will see you in the next one.

---

---

## Memory Leaks in JavaScript (Part 2)

Today we're gonna dive deep into memory leaks. I'm gonna explain what memory leaks are, what causes memory leaks in your app, how to analyze them using your browser's dev tools, and of course how to prevent them. I would say if you're ready, let's get started.

### What are Memory Leaks?

So we're gonna start by defining memory leaks and let's go through a bit of a theory. So memory leaks has symptoms. One of the symptoms has definitely happened to you. Have you ever had a case when the Chrome starts complaining that the page is unresponsive and you either have to wait or quit? That is mostly a clear sign of a memory leak. The second one is when your browser simply gets slow and you cannot switch tabs anymore. That's also one of the signs of a memory leak. And the third one is probably when your OS, when your operating system, just your computer is become slow because your browser eats up more and more RAM of your computer.

Well, let's look at a practical example. What causes actually what can actually cause a memory leak in your JavaScript code? And we're going to start by defining a constant variable called – let's say let's call it `x`. `x` is equal to 10. And I'm going to draw a rectangle. This rectangle simply represents our memory of the memory of our computer. Let's make it transparent for simplicity. And this constant points to some area in our whole memory and it points to this specific chunk. Let's make it green. So `const x = 10` basically refers to this green chunk, but there are some other chunks as well that are also being referred from within our code. Let's make a different color so that it's easier to understand. So I'm going to draw some more arrows just signifying that there are references from our code to these chunks in the memory.

So when does a memory leak happen here? It happens when we have an arrow but in fact there shouldn't be an arrow, meaning there shouldn't be any reference to the memory. This variable is not needed anymore but for some reason the arrow stays there.

Well, how ideally should a memory be cleared up? Because in JavaScript the memory is cleared up automatically – should be cleared up automatically – and it's cleared up automatically using a thing called garbage collector. So JavaScript is a language that has a garbage collector, meaning you don't have to manage your memory manually; it gets cleared automatically and assigned automatically.

So what does garbage collector do? It has a specific process consisting of three steps. First step: find the root node in your code and recursively go through every child and its child. The root node in the browser code is the `window` object; in Node.js it's the `global` variable. So the second step is mark every child including the root as active or as inactive. Active means this part of memory is referenced – this part of code is referenced in the memory. Inactive means it's not referenced from anywhere. And the third step is simply delete all inactive ones, which means if the variable is not needed anymore in the memory, simply delete it. Looking at our example above, so `x = 10` should be deleted from the memory.

Now I'm going to ask you a question: why do you think a memory leak happens here? Well, I already draw an arrow – it happens exactly on the third step? For some reason actually on the second step, for some reason the variable that needs to be cleared out doesn't get marked as inactive and it doesn't get deleted. Well, there are three causes that can cause memory leaks.

### Causes of a Memory Leak

Do you see this `window.x`? That's a global variable. You probably heard many times that it's a really bad practice to have global variables – never have global variables. It can also be a function. Let's simply say `window.calc =` to some function that imagine it does something heavy inside. That's obviously gonna stay on the root because root is accessing it, and the garbage collector thinks that it's always active because it sits on the root. First thing that you can do is obviously use strict – `'use strict'` is going to prevent you from these memory leaks because it's going to throw errors as soon as you have global variables, or simply not use any global variables – just keep this in mind.

Second point when a memory leak can happen is when you have `setTimeout` or `setInterval` and you have a callback inside that has some dependencies. Dependencies are bad in a timeout as long as you don't clear the timeout. So imagine we have this `let node` and let's grab something from the DOM: `document.getElementById` – let's imagine there's some node inside. And usually when you delete a node from your JavaScript, what you're going to do is you on the next line you're going to grab the element again. So let's grab the node and remove – so that's how you're removing. But this timeout is always going to keep a reference to this node even if it's deleted, so make sure you always clear your timeout. The way you clear your timeout is by first assigning your timeout to some kind of a variable, so let's call it `myTimeout`, and now simply call `clearTimeout` and put your timeout variable inside it. That way, when the timeout is cleared, all the references inside it are also going to be garbage collected.

The third case – and one of the four cases actually – therefore third case is when it's similar to the second one, when you have let's say a list of an object that contains list of elements or references to the DOM, and let's say `getElementById` – let's say there's some kind of a `btn` reference to a button. And normally again, the way you remove this element is you would access it again and run `.remove()`. But it's still not deleted from the dictionary from the object, so `nodes` still has the reference inside. So always make sure you delete it from the object itself as well, otherwise it's never going to get garbage collected. So what we do is simply write `delete nodes.btn` – that's how you make sure that it's deleted.

There's a fourth way of causing a memory leak if we use closures, but it's very rare so I'm not gonna go over it.

And now let's look at two very famous patterns that you're gonna see in memory leaks. First of all, it goes up, it goes down, it gets garbage collected, it goes up again, it goes down – that's what you're gonna see in the performance tab in your DevTools. Or something like this: when it goes up and just stays on this line, it means it gets garbage collected but it causes again. And the second one is much more easier to detect – it's when it looks like some kind of step, so it goes up, it goes up, so it eats up more memory by every second. This one is obviously much more easier to detect.

### Identifying Memory Leaks

But now before we go into our browser to analyze these memory leaks in a practical example, I first of all want to show you the code that is going to cause a memory leak, and this code doesn't look very good but let's take a look at it. So when I said code, I actually meant a very small project consisting of an `index.js` which has a garbage code, and then `index.html`. So let's look at the HTML and it has a button that calls this `grow` function, and the `grow` function is just has all the best practices that we just discussed. So it creates an array and pushes into this global variable `x` – it's already a red flag. And we also have a timeout which never gets cleared – obviously it's another cause of memory leaks – and we are constantly creating new nodes without deleting them or handling them in any way. Obviously that's gonna increase our memory every thousand milliseconds.

Now let's go to the browser. In the browser we're going to work with these two tabs: Performance and Memory, which are going to help us to analyze memory leaks. We have this `grow` button on the top that causes memory leaks, but let's first take a recording in our Performance tab and press the `grow` button to cause some memory leaks. And now let's wait for one second and press stop.

Now we have a cool recording showing us – also make sure you have this Memory ticked so that we see all these spikes. So the blue one, the JS heap, as you can see it looks exactly like the pattern that we discussed before: it gets garbage collected but it goes up the millisecond after. And this green one that goes up steadily – so that's another pattern that we obviously have a memory leak, and it's a number of nodes that is going up.

So to dig deeper, unfortunately the Performance tab is not enough, so you have to switch to the Memory tab to find where exactly in your code the memory leaks originate from. So first of all we're gonna use this heap snapshot and take a snapshot when the app is resting – so there are no memory leaks. And now let's cause a memory leak, and let's press it again and take another snapshot. And as you can see, it's already 4.5 MB vs 4.1 – so I assure you if I press it again and take another snapshot it's gonna be probably even bigger. Let's take a look – yeah, and it is 5.6 – it means our app size is growing and growing with every second as we pressed buttons.

But let's look at the summary of the constructors. So we have this "distance" – do you remember the garbage collector? Distance means from the point of view of a garbage collector, how far is this element, how is this constructed from the root. We have shallow size in bytes – like how much memory it takes in bytes – and retained size is how much memory it takes taking into account all of its dependencies.

Now we can switch to comparison, and we're on snapshot 3, but comparing it to snapshot 2, as you can see the deltas on the right are all increasing, meaning we simply increase the memory compared to snapshot 2 as we're on snapshot 3, and it caused by this `HTMLDivElement`. But if you look down you can't really identify anything – this internal node is coming from the C++ code of the Chrome, so it doesn't tell us much. Maybe in the future they will change this, but for now it's very ambiguous. And we have text that doesn't say us anything either, and concatenated string – okay, well so far we know that there's a memory leak but we're not able to find where it originally is from.

Let's go to the summary again and now let's switch to a different thing: "Objects allocated between snapshot 2 and snapshot 3" – basically what changed between snapshot 2 and snapshot 3. As you can see we have something weird: 1200 div elements that were created between two snapshots, and a string. Wow, this `x` looks very familiar – we're basically concatenating the `x`'s. And as you can see we have this `x` in `window` – this definitely looks familiar. This is the global variable that we saw in the code before. That's a really bad practice and you should never have global variables assigned, and obviously we found the culprit – it's the `x` that is holding all these `x` values and it's causing us a memory leak – 1300 references inside.

But still what about this `HTMLDivElement`? We were still not able to find where it's originating from. Let's now switch to a different way of analyzing – make sure you have this "Record stack traces" as well – and we are on "Allocation instrumentation on timeline". So we're gonna cause another memory leak and start recording. As you can see we have these blue spikes – these blue spikes mean when our memory gets utilized and it gets utilized every second for some reason. Let's zoom into one of these spikes and we see that again we have a lot of references created. And let's take a look – yeah, this looks familiar already. And what about allocation? We switch to Allocation and let's say sorted by size – we see this `grow` function – seems like this `grow` function is using up a lot of memory and it sits on the root. And we also have this `join` function, and we also have this `createSomeNodes` – these are functions that we already saw in the code previously. And obviously, to reduce the memory that is getting used up and overall just to avoid the memory leaks, we need to do something with these functions. And what you do with these functions? You simply follow best practices and refactor your code. We're not going to do this in this video, but at least you know what to do next time you see this kind of memory leaks.

I hope this video was helpful and it was – if it was, please smash like for the YouTube algorithm – it's gonna help a lot. And hopefully I'm gonna see you in the next video. Take care.

---

---

## An Unexpected Memory in JavaScript

### Introduction

Is this a video about Go? No. Believe it or not, garbage collection exists in many languages, not just Go, even if that's where we usually end up discussing it nowadays. Languages like Rust don't have GC, requiring manual memory cleanup, and many JavaScript developers might not even know what garbage collection is. In short, garbage collection collects leftover data after code finishes running—for instance, if a function reads a file and completes, that data shouldn't remain in memory. The solution scans memory, identifies unused data, and cleans it up. While this process makes coding easier, it has flaws, and where better to explore those flaws than in JavaScript, the world's most flawed popular language?

### Garbage Collection

Recently, Jake Surma and Jason discovered some fascinating garbage collection behaviors that I want to break down. While hacking together, we found that garbage collection within a function doesn't work as expected. In their example, they create a large array buffer and set a timeout to log its `byteLength` after a second, while returning a cancel function to clear the timeout. By exposing `globalThis.cancelDemo = demo`, you can call it to prevent the log, but the question is: when does the memory actually get cleaned up?

### Memory Leak

Initially, the big array buffer appears to leak forever, which was unexpected because after a second the referencing function is no longer callable and the returned cancel function doesn't reference it. My guess is that returning the timeout `id` keeps the buffer in scope via a reference chain from the buffer to the anonymous function, to `setTimeout`, to `id`, and to `globalThis.cancelDemo`. JS engines are reasonably smart: this doesn't leak if we simply call `demo()` directly, nor does it leak when `setTimeout` is called normally because the reference counter dies and the scope gets cleaned up. The engine sees the buffer referenced by inner functions and keeps it associated with the scope created when `demo()` was called, but after a second the function is no longer callable and the buffer is destroyed—it's about references, not callability. If we assign `id` directly to `globalThis`, the same leak would occur.

The examples demonstrate that the buffer only gets bound if it's included in the timeout function, but it gets messy once we log it—now the engine sees the buffer referenced by the inner function, and even though after a second that function is no longer callable, the scope remains because the cancel function is still callable, so the buffer stays in memory. Setting `globalThis.cancelDemo` to `null` wipes the remaining reference and allows garbage collection. This isn't specific to timers; if we set `globalThis.innerFunc1` and `globalThis.innerFunc2` to log the buffer, both retain it until all `globalThis` references are cleared.

I tested this in the browser to see when memory isn't freeable. With 101 MB allocated, setting `globalThis.innerFunc1 = null` didn't free it, but clearing `globalThis.innerFunc2` finally did. Using `window.innerFunc1` instead made no difference—the buffer stayed bound because `innerFunc2` remained on the global proxy. Wrapping the allocation in an outer function and returning the inner function also didn't prevent the leak; even assigning the returned function to `globalThis` kept everything alive. It turns out that any call to `globalThis` inside a function means that any key in that function will continue to exist and won't be cleaned up until every `globalThis` reference has been dereferenced. If you define any functionality in the same scope as the `globalThis` binding, that shared scope keeps the buffer alive—the function doesn't even have to be on `globalThis` for that to happen. A function scope cannot be cleaned up until every `globalThis` binding in that same scope is cleared, so the creation of a function that calls the buffer at the same level as a `globalThis` assignment means both references must be cleared before anything can be freed.

I tested this with V8, and my findings match the observed behavior—it's apparently a cross-browser issue that others have written about, including a React Query case that's worth checking out. My head hurts; this is what happens when I talk about memory too much, and I feel like this is one of those memory leaks I'll never unallocate. Let me know if this stays in your memory or if you'll just garbage collect it out, and until next time, peace, nerds.

### Garbage Collection and Closures

Me, Surma, and Jason were hacking on a thing, and discovered that garbage collection within a function doesn't quite work how we expected.

```js
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);

    const id = setTimeout(() => {
        console.log(bigArrayBuffer.byteLength);
    }, 1000);

    return () => clearTimeout(id);
}

globalThis.cancelDemo = demo();
```

With the above, `bigArrayBuffer` is leaked forever. I didn't expect that, because:

- After a second, the function referencing `bigArrayBuffer` is no longer callable.
- The returned cancel function doesn't reference `bigArrayBuffer`.

But that doesn't matter. Here's why:

### JavaScript Engines Are Reasonably Smart

This doesn't leak:

```js
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);
    console.log(bigArrayBuffer.byteLength);
}

demo();
```

The function executes, `bigArrayBuffer` is no longer needed, so it's garbage collected.

This also doesn't leak:

```js
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);

    setTimeout(() => {
        console.log(bigArrayBuffer.byteLength);
    }, 1000);
}

demo();
```

In this case:

- The engine sees `bigArrayBuffer` is referenced by inner functions, so it's kept around. It's associated with the scope that was created when `demo()` was called.
- After a second, the function referencing `bigArrayBuffer` is no longer callable.
- Since nothing within the scope is callable, the scope can be garbage collected, along with `bigArrayBuffer`.

This also doesn't leak:

```js
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);

    const id = setTimeout(() => {
        console.log('hello');
    }, 1000);

    return () => clearTimeout(id);
}

globalThis.cancelDemo = demo();
```

In this case, the engine knows it doesn't need to retain `bigArrayBuffer`, as none of the inner callables access it.

## The Problem Case

Here's where it gets messy:

```js
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);

    const id = setTimeout(() => {
        console.log(bigArrayBuffer.byteLength);
    }, 1000);

    return () => clearTimeout(id);
}

globalThis.cancelDemo = demo();
```

This leaks, because:

- The engine sees `bigArrayBuffer` is referenced by inner functions, so it's kept around. It's associated with the scope that was created when `demo()` was called.
- After a second, the function referencing `bigArrayBuffer` is no longer callable.
- But, the scope remains, because the `cancel` function is still callable.
- `bigArrayBuffer` is associated with the scope, so it remains in memory.

I thought engines would be smarter, and GC `bigArrayBuffer` since it's no longer referenceable, but that isn't the case.

```js
globalThis.cancelDemo = null;
```

Now `bigArrayBuffer` can be GC'd, since nothing within the scope is callable.

This isn't specific to timers. It's just how I encountered the issue. For example:

```js
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);

    globalThis.innerFunc1 = () => {
        console.log(bigArrayBuffer.byteLength);
    };

    globalThis.innerFunc2 = () => {
        console.log('hello');
    };
}

demo();
// bigArrayBuffer is retained, as expected.

globalThis.innerFunc1 = undefined;
// bigArrayBuffer is still retained, as unexpected.

globalThis.innerFunc2 = undefined;
// bigArrayBuffer can now be collected.
```

TIL!

### Updates

#### An IIFE Is Enough To Trigger The Leak

I originally thought this "capturing" of values only happened for functions that outlive the initial execution of the parent function, but that isn't the case:

```js
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);

    (() => {
        console.log(bigArrayBuffer.byteLength);
    })();

    globalThis.innerFunc = () => {
        console.log('hello');
    };
}

demo();
// bigArrayBuffer is retained, as unexpected.
```

Here, the inner IIFE is enough to trigger the leak.

#### It's A Cross-Browser Issue

This whole thing is an issue across browsers, and is unlikely to be fixed due to performance issues.

- Chromium issue
- Firefox issue
- WebKit issue

#### I'm Not The First To Write About This

- A low-level look at why this happens, by Slava Egorov, back in 2012.
- Meteor engineers discover it, by David Glasser, in 2013.
- This React-centric look at it, by Kevin Schiener, as recently as May 2024.

#### And No, This Is Not Due To `eval()`

Folks on Hacker News and Twitter were quick to point out that this is all because of `eval()`, but it isn't.

`eval` is tricky, because it means code can exist within a scope that can't be statically analysed:

```js
function demo() {
    const bigArrayBuffer1 = new ArrayBuffer(100_000_000);
    const bigArrayBuffer2 = new ArrayBuffer(100_000_000);

    globalThis.innerFunc = () => {
        eval(whatever);
    };
}

demo();
```

Are either of the buffers accessed within `innerFunc`? There's no way of knowing. But the browser can statically determine that `eval` is there. This causes a deopt where everything in the parent scopes is retained.

The browser can statically determine this, because `eval` acts kinda like a keyword. In this case:

```js
const customEval = eval;

function demo() {
    const bigArrayBuffer1 = new ArrayBuffer(100_000_000);
    const bigArrayBuffer2 = new ArrayBuffer(100_000_000);

    globalThis.innerFunc = () => {
        customEval(whatever);
    };
}

demo();
```

…the deopt doesn't happen. Because the `eval` keyword isn't used directly, `whatever` will be executed in the global scope, not within `innerFunc`. This is known as "indirect eval", and MDN has more on the topic. This behaviour exists specifically so browsers can limit this deopt to cases that can be statically analysed.

---

### The Fix

That whole closure memory leak behavior in JavaScript engine implementations—often called the **"Lexical Environment/Scope Sharing Leak"** or **"Closure Scope Capture Issue"**—is a classic. It has been driving JS developers crazy for years, especially when dealing with heavy objects like `ArrayBuffer`s, canvas context, or large datasets.

To put it simply: **JS engines optimize performance by sharing a single Lexical Environment object among all inner functions created within the same outer scope.** If *any* inner function accesses a variable (like `bigArrayBuffer`), that variable gets attached to the parent scope object. If *another* inner function (like `cancelDemo` or `innerFunc2`) stays alive in memory via a global reference, it keeps the **entire parent scope object** alive—and along with it, every variable inside that scope, even the ones it never touches!

Engine developers at V8 (Chrome), SpiderMonkey (Firefox), and JavaScriptCore (Safari) haven't fixed this directly because doing fine-grained variable tracking per closure function adds massive CPU and memory overhead during function creation.

### The Proposed and Practical Solutions

Here are the standard solutions and architectural patterns used to fix or work around this specific memory leak:

#### 1. Manual Nullification (The "Clean Up After Yourself" Approach)

The simplest fix when you know a variable is no longer needed is to explicitly set it to `null` or `undefined` right after its last usage.

```javascript
function demo() {
    let bigArrayBuffer = new ArrayBuffer(100_000_000);

    const id = setTimeout(() => {
        console.log(bigArrayBuffer.byteLength);
        // Nullify after usage so the scope reference is cleared
        bigArrayBuffer = null; 
    }, 1000);

    return () => clearTimeout(id);
}

globalThis.cancelDemo = demo();
```

> **Why it works:** Even if the parent scope remains alive because of `cancelDemo`, `bigArrayBuffer` now points to `null`, allowing the actual 100MB allocation to be collected by GC.

#### 2. Scope Isolation / De-nesting (The Cleanest Solution)

Don't create the large object in the same lexical scope as the long-lived functions or callbacks. Separate them into distinct scopes or top-level helper functions.

```javascript
// Keep the heavy allocation in its own scope/function
function processBuffer(buffer) {
    return setTimeout(() => {
        console.log(buffer.byteLength);
    }, 1000);
}

function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);
    const id = processBuffer(bigArrayBuffer);
    // This returned closure only closes over `id`, NOT `bigArrayBuffer`
    return () => clearTimeout(id); 
}

globalThis.cancelDemo = demo();
```

> **Why it works:** `processBuffer` creates a completely separate lexical scope for the timer callback. The closure returned by `demo()` never shares a scope with `bigArrayBuffer`.

#### 3. Explicit Cleanup Callbacks / Destructors

If you are returning a teardown function or managing subscriptions (like in React's `useEffect`, RxJS, or event listeners), explicitly release references inside the cleanup handler itself.

```javascript
function demo() {
    let bigArrayBuffer = new ArrayBuffer(100_000_000);

    const id = setTimeout(() => {
        if (bigArrayBuffer) {
            console.log(bigArrayBuffer.byteLength);
        }
    }, 1000);

    return () => {
        clearTimeout(id);
        bigArrayBuffer = null; // Explicitly drop reference on cancel
    };
}

globalThis.cancelDemo = demo();
```

#### 4. Leverage WeakRef and FinalizationRegistry (For Advanced Cache Scenarios)

If you need to keep references without preventing garbage collection, ECMAScript provides `WeakRef`.

```javascript
function demo() {
    const bigArrayBuffer = new ArrayBuffer(100_000_000);
    const weakBuffer = new WeakRef(bigArrayBuffer);

    const id = setTimeout(() => {
        const buffer = weakBuffer.deref();

        if (buffer) {
            console.log(buffer.byteLength);
        } else {
            console.log("Buffer was garbage collected!");
        }
    }, 1000);

    return () => clearTimeout(id);
}
```

> **Why it works:** `WeakRef` allows the engine to GC the buffer if no strong references exist elsewhere, preventing unwanted leaks through closures.

### Quick Comparison of Fixes

| Solution                 | Best For                            | Pros                         | Cons                               |
| ------------------------ | ----------------------------------- | ---------------------------- | ---------------------------------- |
| **Manual Nullification** | Quick inline fixes, simple timers   | Immediate, easy to write     | Easy to forget (`let` required)    |
| **Scope Isolation**      | Clean architecture, production code | Permanent, zero risk of leak | Requires slight refactoring        |
| **Cleanup Callbacks**    | Event handlers, UI lifecycle hooks  | Explicit control             | Relies on user calling cleanup     |
| **WeakRef**              | Caching, heavy transient buffers    | GC-friendly                  | Adds complexity, non-deterministic |

---
