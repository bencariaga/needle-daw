# Application Performance Enhancer

## The Ultimate Guide for Web Performance

If I don't capture your attention in the next five seconds, you're not going to watch this video. Humans today have extremely short attention spans thanks to the nearly unlimited number of ways to get instant gratification and pleasure. And because of that, web developers need to be obsessed with initial page load performance. If your website is slow, it will lose money because people won't get their instant gratification and then bounce.

But achieving optimal performance is complex. Like, do you really understand things like Largest Contentful Paint, First Input Delay, and Cumulative Layout Shift? By the end of today's video, you'll understand what these are, but more importantly, how to measure and optimize them in your own project. And I'm not just talking about Lighthouse here, but I'll show you how to use some tools you've never heard of, like Unlighthouse and the new Web Vitals Chrome extension. And we'll use them to analyze popular websites in the real world, like Amazon, Google, and of course...

In order to use these tools effectively, though, we first need to understand Core Web Vitals. Let's start with the Largest Contentful Paint. Simply put, this metric is most important for measuring loading performance. When a website loads, it needs to fetch a bunch of assets from the internet somewhere, like your CSS, HTML, JavaScript, images, and videos. Initially, you'll get the First Contentful Paint, then gradually the web page will load all the images and videos, which will be your Largest Contentful Paint. To achieve good performance, Google says you need to get to LCP within 2.5 seconds. Anything beyond 4 seconds is bad and will likely have an impact on things like search engine optimization.

The most basic way to analyze it is to open up the network tab in your browser and examine the network waterfall. This will show you how each asset is loaded, and you can identify bottlenecks because they'll have a really wide bar in the chart.

So once you've identified an issue, how do you actually optimize for Largest Contentful Paint? Well, there's quite a few things we can do. The first and most obvious thing is to reduce the resource load time. If you have massive images and assets, they're going to take longer to load. Make sure your images are compressed, and you likely want to use modern formats like WebP. Same thing goes for fonts, and you should only use the bare minimum number of fonts that you need to render the page. That's step one.

But in production, you'll also want to make sure you're serving your assets from a Content Delivery Network. If you deploy to a place like Firebase or Vercel, it'll handle all the CDN magic for you automatically.

The other big potential issue is render-blocking JavaScript. For example, maybe you need to run some JavaScript before you display the actual image in the page, which will delay LCP. You should try to avoid this at all cost, and it's one of the reasons that server-side frameworks like Next.js have taken favor over single-page applications like plain React. Because on initial page load, single-page applications need to run a bunch of JavaScript before they can render the main content.

That's good to know, but there's at least one more cool optimization we can make. In modern browsers, you can optimize resource priority by using preload links to make sure that important assets are discovered first. In addition, you can change the fetch priority on images to either high or low, so that low-priority images at the bottom of the page won't get loaded before the more important ones.

Unfortunately, though, Largest Contentful Paint isn't the only thing we need to worry about. We also have First Input Delay, which measures interactivity. A website needs to have a First Input Delay of 100 milliseconds or less, and at 300 milliseconds, it becomes bad. What it's measuring is the amount of time it takes from the moment a user interacts with the page, like when they click on a button, to the time it takes the browser to process event handlers for that interaction. Basically, you don't want a website to render if the actual things on it don't work.

Measuring it is a little more tricky, but I'll show you how to do it in just a minute with the new Web Vitals plugin. And basically, the only way to optimize it is to reduce your JavaScript execution time. But one does not simply just get rid of their JavaScript. You can use tools like Web Workers and PartyTown to move some of your JavaScript into a worker, or most JavaScript frameworks have the option for lazy loading, like React.lazy for example. Or there are frameworks like Qwik that are optimized for instant interactivity by using highly aggressive lazy loading.

But that brings us to our final metric: Cumulative Layout Shift. It measures visual stability, or in other words, elements on the page shouldn't be jumping around in unexpected ways. You can measure it by generating a Lighthouse report in Chrome DevTools or with the Web Vitals extension, as we'll see in a minute.

One of the easiest ways to get bad CLS is to use images without dimensions. When using images, they should always have a width and height, or alternatively use the CSS aspect-ratio property. That's usually an easy fix, unless you have responsive images that need to change their aspect ratio based on the viewport. In that case, you'll likely want to use srcset to use different images under different conditions. In addition, you might get bad CLS as a result of advertisements being injected into the website or from poorly designed animations that try to do too much.

We could talk all day about performance, but I think these three metrics are the most important to understand. Now that you know how they work, let's do some real-world analysis.

The Chrome team at Google just released a new Web Vitals extension, and go ahead and install it and then also go to the settings and enable console logging. After that, go to your favorite web page like fireship.io and open up the console. You'll notice that we now get console logs for CLS and LCP.

When it comes to Largest Contentful Paint, it will tell us exactly which element is affecting that metric, which is extremely important because that's the thing you want to optimize. In addition, it will break down the time for its subparts like Time to First Byte and element render delay. Then, when it comes to layout shift, it will give us the elements in the DOM that are affecting that metric, so we might want to investigate those and see if we can do anything to optimize them. If we then click on something, we'll also get a log for First Input Delay, and we'll also get measurement checks for any interactions thereafter. This will allow you to pinpoint any bottlenecks with interactivity.

I've only been using this extension for a couple of days now, but it's been a game changer for analyzing performance on my own website, primarily because it's so good at pinpointing the exact things that need to be fixed. But when you have a website that has hundreds or thousands of different pages, it's impossible to go through and analyze performance on every single page.

And that's why you should know about this other tool called Unlighthouse. It's an open-source tool that runs a Google Lighthouse report on every single page in your website, and it does everything in parallel, so it only takes a couple of minutes to analyze hundreds of pages. To run it, simply create a new directory and then run `npx unlighthouse --site` with your website address. It'll bring up a UI to show you how bad your website performance is in real time. And while I was happy to find that most pages had great performance, there were some unexpected pages that had very poor performance, and I never would have known that otherwise.

I thought that was pretty interesting, so I went ahead and ran Unlighthouse on a variety of popular websites. First, I tried amazon.com. I expected it to have relatively poor performance just because it's relatively complex with tons of images, but it actually did quite well, although when using the Web Vitals plugin I noticed a lot of Cumulative Layout Shift issues on Amazon. Google, as expected, performed very well because they're the ones that create all these performance rules in the first place. And almost every major website I analyzed, including Reddit and GitHub, all performed extremely well with an average performance of around 90.

The one website that really crushed it in performance, though, is astro.build, the homepage for the Astro framework. It almost got perfect 100s across the board, so it really does live up to its claims for awesome performance. What's cool about Unlighthouse, though, is that it also has an SDK, so you can integrate it into your continuous integration pipeline as well.

If you want to learn more about stuff like this, become a Pro member at fireship.io for even more content. Thanks for watching, and I will see you in the next one.

---

## Use Memoization If Some Code May Be Doing Too Much Work

What if I give you this 5x5 grid and I ask you to figure out how to get from the bottom left to the top right by way of the optimal path? Sounds simple, right? Just take the diagonal. Sure. But let's make it more interesting. What if each square has a different cost? And I want you to take the lowest cost route. All of a sudden, I have dozens of possible paths to check. Make the grid 10 x 10. Now there are tens of thousands of paths to check. And make it 20 by 20 and there are literally billions of options. An algorithm that checks every single one is going to be way too slow for any practical use case. Enter dynamic programming. It's an approach to writing algorithms that avoids wasting work. And to use it on a problem, that problem needs to have two things. One, overlapping subproblems. And two, an optimal substructure. I'll explain. Going back to our grid, say I calculate the cost of this path going straight up to the top, then all the way over to the right. And its total cost, summing the numbers, is 37. Then say I go calculate the cost of this other path goes straight up, then to the right a little earlier, then up one tile. Its total cost is 33. But in both paths, I actually summed part of the route. 2 + 9 + 0 + 8 twice. I did a bunch of addition again. That's an overlapping subproblem. Both paths share that partial computation. So to save time, I can actually reuse that result instead of recalculating it from scratch. Dynamic programming algorithms keep track of the results of the overlapping subproblems, then use the optimal solutions to those overlapping subproblems to solve the larger problem. And there are two basic approaches when it comes to actually writing a dynamic programming algorithm. One, memoization or topdown. Memoization basically means caching. We write the algorithm as usual, but instead of recalculating the cost or the results of every subproblem every time, we store the result in some sort of cache. For example, a simple nested dictionary in the case of our grid. And then number two, tabulation or bottom up approach. Instead of solving the problem recursively with a cache, we build a table of known results iteratively, we actually build out every single result to all of the overlapping subproblems, filling in every result as we go. Now, if all the overlapping subproblems in a larger problem need to be solved to get the right solution, tabulation is usually more efficient because we can pre-allocate memory and fill out all the answers to all the overlapping subproblems as we go. But if only some of the overlapping subproblems need to be solved to solve the overall problem, memoization is usually better because we only need to store what we actually need in a sort of lazy loaded fashion.

---

## Timsort Algorithm

Merge sort is faster than insertion sort with this array, but insertion sort is faster with this one. So, which one should you use? Merge sort works by splitting a list apart, then merging everything back in order. It's great with large messy data, but not the most efficient with nearly sorted data. Insertion sort takes one number at a time and slides it into the right position. On small or nearly sorted lists, it's really fast, but on large random data, it starts to fall apart. Each algorithm has a weakness. So what if used the best of both? Well, that's exactly what Timsort does. First, it scans the array looking for sections that are already in order and cleans them up using insertion sort. Then those sections get merged together using merge sort. Its power is choosing the right algorithm for the right time.

**Timsort** is a hybrid, stable sorting algorithm, derived from merge sort and insertion sort, designed to perform well on many kinds of real-world data. It was implemented by Tim Peters in 2002 for use in the Python programming language.

The algorithm finds subsequences of the data that are already ordered (runs) and uses them to sort the remainder more efficiently. This is done by merging runs until certain criteria are fulfilled.

### Key Specifications

| Metric                | Complexity / Value                                |
| --------------------- | ------------------------------------------------- |
| **Class**             | Sorting algorithm                                 |
| **Data Structure**    | Array                                             |
| **Best-case Time**    | $O(n)$                                            |
| **Average-case Time** | $O(n \log n)$                                     |
| **Worst-case Time**   | $O(n \log n)$                                     |
| **Worst-case Space**  | $O(n)$ auxiliary                                  |
| **Optimal**           | No (Powersort and Peeksort are closer to optimal) |

### Language Adoption and History

Timsort was Python's standard sorting algorithm from version 2.3 until it was replaced in 3.11 by **Powersort**, a derived algorithm with a more robust merge policy. Timsort is also widely used across the software ecosystem to sort arrays of non-primitive types:

- **Java SE 7** (via `java.util.Arrays.sort`)
- **Android platform**
- **GNU Octave**
- **V8 JavaScript engine**
- **Swift**
- **Rust** (used a custom version until May 2024)

The "galloping" technique used within the algorithm derives from Carlsson, Levcopoulos, and O. Petersson's 1990 paper *"Sublinear merging and natural merge sort"* and Peter McIlroy's 1993 paper *"Optimistic Sorting and Information Theoretic Complexity"*.

### Operation

Timsort takes advantage of *natural runs*—consecutive ordered elements that already exist in most real-world data. It iterates over the data collecting elements into runs while simultaneously tracking those runs on a stack. Whenever the runs on the top of the stack match a defined merge criterion, they are merged. This continues until all data is traversed, at which point all remaining runs are merged two at a time until only one sorted run remains.

The advantage of merging ordered runs instead of fixed-size sub-lists (like traditional mergesort) is that it drastically decreases the total number of comparisons needed.

Each run has a minimum size (*minrun*), which is calculated based on the size of the input at the start of the algorithm. If a natural run is smaller than this minimum size, **insertion sort** is used to manually add subsequent elements to the run until the minimum size is met.

#### Merge Criteria

To preserve sorting stability (ensuring elements with identical keys retain their original relative order), only consecutive runs on the stack are merged. Merging non-consecutive runs could inadvertently change the order of equal keys.

To ensure merges stay roughly balanced, Timsort looks at the top three runs on the stack—conventionally labeled **X**, **Y**, and **Z** (where Z is the deepest and X is at the top)—and maintains two strict invariants:

1. $|Z| \gt |Y| + |X|$
2. $|Y| \gt |X|$

If either invariant is violated, **Y** is merged with the smaller of **X** or **Z**, and the invariants are checked again. This keeps merges balanced while exploiting fresh runs sitting in the CPU cache.

#### Merge Space Overhead

The traditional merge sort algorithm is not an "in-place" sort; it requires a temporary space overhead equal to the size of the entire data array ($N$). While completely in-place merge sorts exist, they introduce severe time overhead. Timsort strikes a middle ground: it runs fast but uses significantly less temporary memory than $N$.

1. **Shrinking the Scope:** Timsort uses a binary search to find exactly where the first element of the second run should go in the first run. It does the same for the last element of the first run inside the second run.
2. **Isolating the Work:** Elements outside these boundary boundaries are already in their correct final positions and are ignored.
3. **Copying the Smaller Run:** Timsort identifies the smaller of the two shrunk runs, copies it into temporary memory, and merges it with the larger run into the newly freed spaces. If the left run is smaller, it merges left-to-right; if the right is smaller, it merges right-to-left.

> **Example:** If you are merging `[1, 2, 3, 6, 10]` and `[4, 5, 7, 9, 12, 14, 17]`, elements `[1, 2, 3]` and `[12, 14, 17]` are already where they belong. The algorithm isolates the remaining sections, `[6, 10]` and `[4, 5, 7, 9]`, reducing the needed temporary buffer size from 4 down to just 2.

#### Galloping Mode During Merge

During a standard one-by-one merge, Timsort tracks how many consecutive elements are selected from the exact same run. If this number hits a specific threshold called `min_gallop`, Timsort assumes that the remaining data in that run is likely smaller or larger than the element it's comparing against, and it triggers **Galloping Mode**.

In this mode, the algorithm searches for the insertion spot using a two-stage process:

- **Exponential Search (Galloping):** It checks indexes exponentially ($2^0, 2^1, 2^2, \dots$) until it finds a region of uncertainty where the element belongs.
- **Binary Search:** It performs a narrow binary search within that specific region to pin down the exact location.

Galloping isn't always efficient on random data. If it ends up requiring more comparisons than a regular linear search, Timsort will exit galloping mode. The algorithm dynamically adjusts `min_gallop` based on success: if galloping pays off, `min_gallop` is decremented to trigger it easier next time; if it fails, the threshold is increased.

#### Descending Runs

To leverage data that arrives sorted in reverse, Timsort looks for strictly descending runs. When it finds one, it reverses the elements in place before adding the run to the stack. Because it only reverses *strictly* descending sequences (excluding equal elements), the stability of the sort is perfectly preserved.

#### Minimum Run Size (Minrun)

Merging is most efficient when the total number of runs is equal to, or slightly less than, a power of two. Timsort deliberately chooses a `minrun` size from the range of 32 to 64 inclusive to hit this sweet spot.

The algorithm evaluates the six most significant bits of the array's size and adds one if any of the remaining bits are set. For small arrays under 64 elements, this calculation sets `minrun` equal to the array size itself, effectively turning Timsort into a highly optimized insertion sort.

### Complexity Analysis

- **Worst-case Time Complexity:** $O(n \log n)$ comparisons.
- **Best-case Time Complexity:** $O(n)$ linear time when the input data is already fully sorted, making it a highly effective **adaptive sort**.
- **Run-length Performance:** For an input containing $r$ sorted runs, the running time is $O(n \log r)$. Expressed more formally, the time is $O(n + n\Eta)$, where $\Eta$ represents the run-length entropy of the input run sizes:

$$
\Eta=-\sum_{i=1}^r \frac{n_i}{n}\log_2 \frac{n_i}{n}
$$

When galloping is factored in, the number of value comparisons is bounded by $O(n + n\Eta^{*})$, where $\Eta^{*}$ tracks the dual-run entropy based on how often galloping routines are interrupted.

### Formal Verification and the 2015 Bug

In 2015, German and Dutch researchers operating under the EU FP7 ENVISAGE project applied the **KeY tool** for formal software verification and discovered a structural bug in the standard implementation of Timsort.

The implementation had historically preallocated a fixed stack size assumed to be safely large enough to handle up to $2^{64}$ bytes of input without tracking overflow bounds. However, while the safety proofs required the stack invariants to hold across *every* consecutive trio of runs deep in the stack, the code only checked the top three elements during merges.

Under specific, highly rare input layouts, invariants deeper down could fail, causing the stack to grow beyond its allocated size. In Java and Android, this threw an unexpected `ArrayIndexOutOfBoundsException` on inputs of size 67,108,864 ($2^{26}$) or larger.

Following the discovery, the preallocated stack sizes were safely updated and rewritten in Python, Java, and Android to check the **four** topmost runs instead of three. Python maintained this layout until migrating to Powersort in 2022.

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

## How Does This Website ([McMaster-Carr](https://www.mcmaster.com/)) Perform So Fast?

How is this website, which is 100 years old—it's not 100 years old, but a 100-year-old company—how do they have the fastest website on the internet? That's a tweet from Kenneth Cassel last night. I did a quick look into why this website feels so fast, and I thought, let's make a quick video detailing why it is.

From a high level, it looks like an old website and you think, "Oh, good old HTML is nice and fast." But that's not the case. I believe that the engineers behind McMaster-Carr's website are doing everything possible to make this website as fast as they possibly can, and they are using all of the tricks in the book. So, let's dig into how I figured that out, as well as explaining how a lot of these things work.

---

### Server Rendered HTML

First of all, they are server rendering all of their HTML. It's not using any JavaScript framework or anything like that; the server simply returns HTML, and the browser is very good at rendering out HTML.

---

### Prefetching HTML

They are also prefetching HTML. Watch when I clear this out and I hover over some of these links here: you'll notice that my network is going crazy, and if you click on one of those, you'll see that it is returning some HTML.

What's happening is when you hover over top of a link, they send the request to get the HTML for that page. Then, if you do end up clicking on it, they're able to render it instantly. Watch when I click on these anchors right here; watch the URL bar and watch the actual page. The page renders before the URL changes. What's happening there is they are simply just taking this HTML and swapping out what they call a "shell." I understood from viewing the source that they're just replacing the part of the website that does change. Things like the nav and your shopping cart don't change from page to page. Obviously, they change that—that's not new, we've been doing that for a long time with `pushState`—however, they are doing that so it feels nice and snappy. So, between pre-rendering it, pre-downloading it, and then using `pushState` to put it on the page, it flies.

---

### CDN Caching

Now, they are also using caching pretty aggressively. If we take a look at the headers of one of these requests, you can often see headers that will tell you if it's been cached or not. This one looks like it was not a cache hit, but you're often going to see something like "Hit" or "Miss" in here.

This Akamai Technologies header also tells you that they're using a CDN to store the pre-rendered HTML. The `TCP_HIT` or whatever that means—that's using something called Squid cache, which is just a little proxy that will cache a lot of your HTML.

---

### Client Caching With Service Worker

They are also using a service worker for the HTML. If you take a look at your network here, if I clear it out and click on the homepage again, you're going to see that in that case, it took 65 milliseconds to load that page. That's very, very fast for coming from the server. But I think if I refresh this page here, you'll see now it's 7 milliseconds. That is because they're caching it both on a CDN around the world, but they also are caching it in your browser using something called a service worker.

What that allows us to do is intercept requests with a service worker and then serve up the cached version. That's especially helpful for offline Progressive Web Apps. I believe they're using this to power their iOS app, and the mobile app is also really, really good.

---

### Preloading Assets

Viewing the source on here, you take a look around at what they're using. These capital letters tell me immediately they're using ASP—that's just a thing that ASP.NET does quite a bit. But there are some good clues into what's going on right here, specifically these `link rel="preload"` and `dns-prefetch` tags.

These preloads tell the browser, "Hey, I'm going to need this." Right here, that's their logo, and these are all web fonts. It's telling the browser, "Hey, I know you don't know this yet, but I need you to go ahead and pre-download these fonts for me so that when I do need them, they're going to load instantly." If you don't do this, what tends to happen is the HTML will load, and once it has downloaded all the HTML, it will start to parse it out. The parsing of it will often come across things that it needs, like links to external CSS, links to JavaScript, and links to images. What often happens is a waterfall effect: "Oh, I found a CSS file." Then inside the CSS file, "Oh, I found that I need a web font." It takes two or three waterfall requests before you actually get to it. By preloading it in the head before it even knows it needs the CSS, it will already have those files hot and ready for you, like Little Caesars.

This `dns-prefetch` is also crucial. Part of the request cycle, of course, is downloading the actual image, but part of that is simply just finding out where the image is. If an image is on `images1.mcmaster.com`, where is the server for that? It has to do a DNS lookup, and that takes some time. You can tell the browser, "Hey, figure out these domain names and figure out where those actually live so that when I make a request for an image, you already know that part." There's not going to be a DNS lookup, and it's going to be much faster. They're doing a whole bunch of other preloading here as well. We'll get into how they do images in just a second.

---

### Critical CSS

What is also kind of interesting is their CSS. If you scroll and scroll and scroll, and if you look for a CSS file on the page, you're not actually finding any `link` tags that load in external CSS. What they're doing here is they are loading their CSS in a `style` tag before you even get to the body.

What that does is provide what is called "critical CSS." The browser has already downloaded the CSS, doesn't need to stop and go get it, and just has to parse all of that CSS before it even loads any HTML on the page. The benefit of doing this is that as soon as this HTML is rendered to the page, the browser already knows what CSS to apply to it, and you're not going to get any weird page jank. It just renders immediately.

There also is some JavaScript here that looks like it loads in additional CSS that is needed, but the stuff to load the actual homepage and the basic layout is loaded right inline as part of the HTML. They must have some process for figuring out what is actually needed.

Also with CSS, if you take a look at the performance tab here, you'll see 174 milliseconds for their LCP (Largest Contentful Paint). That's how long it takes the browser to render the largest element on the page. If you have a bunch of CSS, and then it loads in an image, and then that moves, and then it downloads some more CSS, and then a web font, the browser has to re-render several times. This is extremely fast—174 milliseconds—because they have that preloaded CSS and there's no jank. Look at this: the only thing you see change is a split second while these images are downloading, but nothing else moves on the page when we're doing that.

---

### Fixed Size Images

Now let's talk about the actual images on the page. One thing they're doing, if you inspect element on these things here, is they have fixed widths and heights for their actual images. What that allows you to do is prevent layout shifts. If the browser doesn't know how large an image is going to be, it's going to give it 0 pixels by 0 pixels, and then it downloads, and then it has to push down the content. That's another re-render. But if you explicitly give an image tag—or in this case, they're using background images, I'll get to that in a second—if you explicitly give it a spot, and then the image loads and fits exactly that spot, you don't get any jank on that actual page.

By the way, I know I'm going to make performance people mad about this because I'm not a pure performance guy, but I do know how to make websites fast. I might not be using all the correct words, but I'm not too worried about that.

The actual images on there use an age-old technique called a CSS sprite. Look at this: if you open this up in a new tab, this is all of the images for that page in a single image file. What that does is it cuts down on the amount of requests that are actually needed to download them. It just downloads one image that is 193k. Yeah, 193k worth of actual images—pretty nifty. That's probably smaller than a single image on Amazon.

---

### JavaScript

Let's talk about the actual JavaScript needed on the page. If we go to our network tab, do a hard refresh of the page here, and filter for JS, you'll see they are loading quite a bit of JavaScript. This one is a browser extension, but everything else is code where they are figuring out exactly what JavaScript is needed on what page, and they're only loading that specific JavaScript on that page.

I called that dependency injection in a tweet, and people got mad. They're essentially saying, "I need these dependencies for this page, so only load them on this page." If you take a look, if you start clicking around here and look at one of the product pages, in the response there will often be some data in this little metadata that tells it what pieces of JavaScript it actually needs. Here we go: `JS include file paths`. They must have some tooling on the backend that will split up the JavaScript by page. That's very easy to do if you're using like a server-rendered React framework, and you don't have to worry about it, but there are lots of websites out there that simply just load all the JavaScript on all the pages because it's too hard to figure out what JavaScript is actually needed. I don't know much about ASP.NET—this might be just part of their web framework—but the server knows about their CSS, their images, and their JavaScript, and they're able to bundle it in such a way where they only load the actual necessary JavaScript on the page.

---

### jQuery and YUI

What JavaScript are they actually using? I took a dip into that as well. If we go to our JavaScript tab here and take a look at some of these, first of all, if you see `window.performance` and `performance.mark`, you know that they care a lot about this type of stuff. They are measuring absolutely everything on this page to make sure that it works really well.

But I was clicking around trying to see what they're using, and they're using YUI, which has a copyright of 2008. This is a very, very old library—a free, open-source JavaScript and CSS library for building richly interactive web applications. This is from a long, long time ago; it was from Yahoo. They also are loading in jQuery on this page as well. I'm not sure if you can see it from the console or not, but yeah, there's jQuery right there. So, a wicked fast website does not care what framework or whatever you're using. You can be using 15-year-old tech, and it's still loading a fair amount—I think it was 800k of JavaScript—but it feels fast because they're doing it in such a way that it's not getting in the way of the actual important stuff, which is loading the HTML on the page and not blocking, and not rendering, or doing a whole bunch of funky stuff. This stuff can be done with server-rendered React, or this stuff can be done with 20-year-old ASP tech, which is really interesting to me.

---

### Slow Pages

There are parts on the website where they will be slow because I'm sure they have 700,000 products on here. They have to do database lookups, which can be slow. I'm sure they spend a lot of time improving the performance on that, but they have to render it all out and they've got to cache it all.

Look at this: so in that case, there was a pretty good spinner showing on that page. It wasn't brutal, but I'm on pretty fast internet here and I'm sure I'm close to it.

---

### Wrap Up

But because they're using all the techniques that we just talked about, the website feels really fast, it works really fast, and the people that are using this website here love it. They need to be able to find lid support hinges that have gas springs and work up to 392 degrees, and they need a 19.49-inch version of that. Being able to quickly dive into this catalog and absolutely get all of the information is key.

The people that are visiting this website are fat-fingered machinists and fabricators. They have an OtterBox on their six-year-old iPhone that is very, very dirty. They don't want to fuss with a slow UI; otherwise, they're going to pick up the phone and try to call them to actually order, or they're going to go back to the paper catalog because that's what they want.

So, this is a very, very impressive website. I thought it was fun to dip into it. Let me know if you see anything else about it!

---

## The Original Microsoft Windows Task Manager

Did you know that the original Windows Task Manager was so lightweight it could run on a computer with only 80 kilobytes of free memory? This legendary utility was built by a veteran Microsoft engineer, David Plummer, in his spare time, and he recently shared the secret sauce that made it a masterpiece of systems engineering.

Basically, in the mid-'90s, when a system was crashing, you couldn't afford a heavy monitoring tool like Better Stack. So, David wrote the core in optimized C, keeping the footprint tiny to ensure it would always load even if your RAM was completely fragmented.

But his most clever trick solved a classic distributed systems problem: *How do you know if another instance is already running?* Instead of using a file on disk, which might be locked, or a complex global mutex, Task Manager looked for itself in the process list. However, there was a race condition—if two instances started at the exact same millisecond, they would both see nothing and launch. His solution was brilliant: when Task Manager starts, it creates a unique named pipe or a global atom in the system's memory. If the creation fails because the name already exists, the new instance knows that a "brother" is already alive. It then sends a message to the existing window to bring it to the foreground and immediately kills itself. This ensured the Task Manager remained a singleton without adding overhead.

It also used a smart refresh technique. It only updated the specific lines of text that changed on the screen rather than redrawing the whole window. This saved precious CPU cycles when the processor was already at 100% load. This is truly a masterclass of defensive programming. David's philosophy was that the tool used to fix the system shouldn't become part of the problem.

---

### Inside Dave's Garage: The Design Philosophy of Task Manager

Hey, I'm Dave. Welcome to my shop. I want to tell you a slightly embarrassing truth about the original Task Manager.

It was written by a younger version of me who was just smart enough to be dangerous, just insecure enough to way over-optimize things, and still only a couple of years removed from writing games for a 1 MHz Commodore 64. That last part matters because once you spend your formative years on a machine where every instruction has to justify its existence like it's applying for a loan, you never fully recover from that. You stop seeing software as this soft, fluffy thing made out of abstractions and start seeing it as having weight, mass, drag, and friction. Every line has a cost. Every allocation leaves footprints. Every dependency is a roommate that eats your food and never pays rent.

And so, when I ended up writing Task Manager, I didn't approach it like a modern utility where you start with a framework, add nine layers of comfort, six layers of future-proofing, and then act surprised when the thing needs 800 megabytes and a motivational speech to display just a few numbers. I approached it like a guy who had been recently living on a 6502 diet of scarcity and consequences. Task Manager on Windows today is about 4 megabytes, but my original version came in at under 80k. Not because I was trying to win some ascetic monk contest, and certainly not because I foresaw somebody needing a good YouTube story, but because in that time and place, small was fast, and fast mattered.

Task Manager is the sort of program that you invoke when things are already going wrong. If the system feels sick, if an app is hung, if the machine is gasping, Task Manager does not get to arrive fashionably late, staggering in under the weight of its own dependencies. It has to be there now, and it has to feel crisp. It has to look calm even when the rest of the system is not. Task Manager has to show up like The Wolf, always wearing its best tuxedo: *"Task Manager, I solve problems."*

#### Paranoid Singleton Logic

One of my favorite little bits of paranoia is right up there at startup. Most people imagine that when you hit the hotkey, the system just checks whether there's already a Task Manager running and, if so, activates it. But that's not quite enough because the existing instance itself could be hung, wedged, or in some other way "out to lunch." That would be a pretty awkward quality in a program whose job is diagnosing hung things.

So, the new copy doesn't just assume the old one is alive simply because a window exists. It actually interrogates it with some private messages and waits for a sane reply before deciding to hand over focus and then exit. In other words, the first thing the Task Manager does is refuse to be fooled by appearances. And that, in a funny way, is the whole philosophy of the program in miniature: **Don't do the obvious thing. Do the thing that still works when the obvious thing is broken.**

#### Going CRT-Free for Instant Launch

Now, that obsession with startup speed also explains one of the more unhinged things I did in the code, which is that Task Manager is basically CRT-free. For the normal people out there, the C Runtime (CRT) is the baggage handler that gets your C program dressed, fed, and out the door in the morning. But young Dave looked at that startup baggage and decided, in effect, *"I'm going to carry my own baggage."* So, there's a custom module entry, a manual walk of the CRT initializer tables, and a general attitude of deep suspicion towards any byte that wasn't absolutely earning its keep. It's the sort of thing you do when you're young enough to think that manually replacing the runtime startup code is a reasonable afternoon activity. But it did buy a smaller binary and a faster launch. And at that point in my career, a faster launch was the whole deal.

That same suspicion of baggage shows up everywhere in the support code. I didn't drag in any heavy framework machinery where a tiny, purpose-built structure would do just fine. There's a homegrown pointer array that grows with simple heap heuristics instead of hauling in larger collection libraries. Strings that are used constantly are loaded once into globals instead of fetched over and over.

Rare functionality, though, only gets loaded if and when it's actually needed. If there's some obscure feature like ejecting a docked PC, I don't want the startup path paying for `configmanager32` just because that code might, under a blue moon, get called sometime. There's a wonderful old engineering principle buried in all of this: **Rare code should be rare not just in usage, but in cost.** If there's a function that's only needed rarely, I dynamically link to it so it's not part of the base code for everybody.

---

### Architectural Choices & Kernel Efficiency

I'm not here to say that modern engineers are just dumb, because they're not. Their world is vastly more complicated now. Security is harder, accessibility is more mature, internationalization matters, and threat models are uglier. But what we often do now is pay every cost upfront, all the time, for every user, whether or not they benefit. Old code like Task Manager had the opposite bias: nothing got to live in the hot path without a fight.

#### Single-Trip Kernel Queries

Take the processes page. One of the reasons it could refresh so cheaply and fast is that it doesn't reconstruct process state by wandering around the system making local API calls and asking questions one process at a time. That's the software equivalent of trying to do the census by knocking on every door separately and then asking each house three different follow-up questions.

Instead, Task Manager asks the kernel for the entire process table in one shot. If the buffer is too small, it grows the buffer and retries until it works. That means only one trip across the user-kernel boundary, a more coherent snapshot, and dramatically less churn when refreshing the list. It's one of those optimizations that sounds pedestrian until you remember that doing things the slow, expensive way was exactly how you got a UI that felt sticky and hesitant on a modest machine.

#### Consistent Mathematics

Once I had that process table, I still didn't want to waste any work. CPU percentages are computed in two passes:

1. Task Manager walks the process data to sum the total time delta across all processes.
2. In a second pass, each process computes its percentage against that same shared denominator.

That may sound like a tiny detail, but it matters for two reasons. First, it avoids recalculating the denominator over and over for every row, which saves work. Second, it keeps the percentages internally consistent. Row 1 isn't being measured against a slightly different universe than row 87. Everybody gets judged against the exact same clock. Numbers that feel jumpy, inconsistent, or suspicious are exactly how trust in a utility quietly dies.

---

### UI Optimization: The War on Flicker

Every process row has a packed dirty bit union of 32 bits for exactly which columns changed. Not *did anything change in this row*, but *exactly what changed*. Did the CPU change? Then mark the CPU bit. Did the working set change? Mark the memory bit. Is the handle count unchanged? Then leave it alone.

That sounds pretty fussy until you remember that repainting a list view was not free. On '90s hardware, flicker wasn't just cosmetic; flicker was evidence that you were doing dumb work on the UI thread somewhere. So, Task Manager diffed fields one by one and refused to wake up the display unless it actually had something specific to say for that individual cell.

The modern, lazy way to synchronize report views would be to just bulldoze it—clear everything, rebuild it, repaint the world, and hope the machine is fast enough that nobody notices. Task Manager does the opposite:

- It turns all redraws off.
- It matches rows by a stable object pointer.
- It updates only changed rows and only the cells within them.
- It only inserts or deletes at the tail when needed.

It synchronizes incrementally instead of rebuilding theatrically. It is not so much "recompute the list" as "update it and make it current." I almost want to tattoo this on some product teams: **Synchronize, don't trash. Update, don't recreate. Respect continuity.** The machine likes it, and the user's eyeballs will like it, too.

Even the text you see in those columns is lazier than it looks, and I mean that as a compliment. The sub-item strings aren't all pre-formatted and sitting around waiting to be admired. They're generated lazily only when the list explicitly asks for them through `LVN_GETDISPINFO`. That means if a row is offscreen, or if a given sub-item never needs to be painted, no one burns cycles formatting it just on principle. For stable, permanent fields, Task Manager even lets the control cache them with `LVIF_DI_SETITEM`. Don't manufacture strings that nobody requested. It's like catering a dinner party where you don't plate every meal at 8 a.m. just in case somebody orders it later.

#### Advanced Region Clipping

As a young game programmer, I had some very strong opinions about flicker. In the '90s, flicker was one of those sins that instantly made a program feel cheap. You could have all the right numbers, all the right features, and all the right menus, but if the window repainted like a carnival mirror every couple of seconds, the user would conclude that the thing was janky—and they would be right.

So, there's a bunch of custom anti-flicker work in Task Manager that was, frankly, a bit ridiculous, but it seemed like a good investment at the time. The list views are subclassed so the background erase only happens in areas not occupied by the items themselves. Think about it like painting a room where you only paint what people can see: if the couch is sitting there, don't repaint the hidden wall behind the couch.

The normal erase-and-repaint behavior was wasteful and caused visible flashing. To fix this, Task Manager computes the visible regions occupied by the list items, subtracts them from the whole client area, and erases *only* what needs erasing.

The little graph containers got similar treatment. There's a custom group box called `DavesFrameWnd` that is just there to keep the parent from repainting and stomping over the child graphs. Clip the siblings, clip the children, don't blast the background out from under active controls, and in general, stop behaving like a drunk house painter with a roller and no supervision. This is the sort of code that makes younger developers look at you funny because it seems like an absurd amount of work just to stop some flashing. But on old hardware, it was absolutely worth it—and honestly, it still is. Smoothness is never frivolous; it's latency made visible.

---

### Defensive Engineering and Low-Memory Operations

The performance graphs themselves are double-buffered, meaning they are drawn offscreen into memory and then copied onto the display in one clean move. The history is stored in compact byte arrays, not some grandiose object graph. On each timer tick, Task Manager just updates the history and validates only the graph controls, not the whole page. And if the window is minimized, it skips the repaint work entirely, because there's no prize for beautifully drawing pixels that no human can see.

That may be the most timeless optimization in the whole program: **Don't do work when the user doesn't benefit from it.** It sounds obvious, but entire classes of modern software appear to have misplaced that idea somewhere around the seventh telemetry pipeline.

Beyond painting, Task Manager also features a dedicated low-memory mode. You won't see it much these days, but if the machine were starved enough, it would instantiate only the first two tabs. None of the bells, none of the charts, none of the nice-to-haves—just the core stuff you likely needed to help you get the machine sorted out and working again. This is such an unfashionable idea today that it almost sounds radical: *maybe software should scale its ambitions to match the machine that it's running on.* Not every system deserves a full Broadway production. Sometimes what it needs is two tabs, a working process list, and a prayer.

I have a real soft spot for that design choice because it captures the overall mood of the code. The best feature of Task Manager might not be any single visible thing; it might be that, over and over, the code declines to be self-important. It declines to do work just because it could. It declines to load things just because they exist. It declines to repaint, reformat, re-query, re-layout, or recompute unless there's a clear, immediate benefit to the person sitting in front of the machine.

That's the real contrast with a lot of modern utilities. It isn't just that they're big; plenty of modern software has legitimate reasons to be bigger than old desktop utilities. It's often that they lack this instinct for refusal. They don't ask, *"Does the user benefit from this work right now?"* They ask, *"Can the hardware do it?"* And those are not the same question. One is respectful; the other is opportunistic.

---

### The Value of Craftsmanship

I don't want to over-romanticize this code. There are definitely parts of the old Task Manager where I can see a younger Dave strutting around the office thinking he's a lot more clever than he really is. Some of it is gloriously practical, some of it is just gloriously weird, and some of it is the kind of thing you only do when you haven't yet been humbled by enough production incidents. But even in the parts that make me chuckle a bit now, there's still a discipline that I admire. The code is trying very hard not to waste your machine, and that's a value I wish more software still treated as sacred.

Hardware abundance was supposed to buy us luxury. It was supposed to buy us instant response, richer interfaces, safer systems, more graceful fallbacks, and more polish. Instead, way too often, it just brought us complacency. We took the extra headroom and spent it on layers we never costed, services we never justified, and constant background activity that would have gotten us laughed out of the room in the '90s. And that's not progress; that's just bloat in better shoes.

Task Manager came from a very different mindset. It came from a world where a page fault was something you felt, where low memory conditions had a weird smell, and where if you made the wrong thing redraw too often, you could practically hear the guys in the other offices moaning. And while I would absolutely not want to go back to that old hardware, I do wish we had carried forward more of that taste. Not the suffering—the taste. The instinct to batch work, to cache the right things, to skip invisible work, to diff before repainting, to ask the kernel once instead of a hundred times, to load rare data rarely, and to be suspicious of convenience when convenience sends a bill to the user.

Part of what keeps me honest is that I still do a lot of coding on the PDP-11, which is about the speed of the original IBM PC. You only get 64K to work with at any one time, and the disks operate on a geological time scale. Recompiles are best done over lunch. That skill set has remained relevant even if the hardware has not.

If there's a lesson somewhere in all of this that still matters to modern teams, it's not *"write everything in raw Win32 and manually walk the CRT tables like a madman."* Please don't take that as the lesson. The lesson is simpler and much more useful:

- Measure where the time and the bytes actually go.
- Respect startup.
- Respect idle.
- Respect the UI thread.
- Treat repainting as real work, formatting as work, allocation as work, and abstraction as work—because it is.

The hardware may be faster now, but that doesn't make waste noble. It just makes it harder to notice until it's piled up into one of those utilities that needs an update service, a GPU compositor, and an emotional support framework just to tell you that a process is using 12% of the CPU.

Maybe that's why Task Manager still feels pretty good even all these years later. Not because it was ever perfect—heaven knows it wasn't—but because it had the manners to get in, say what it needed to say, and then get out of the way. It did the job with a kind of stern little efficiency that came less from genius than necessity. I wasn't trying to build a monument; I was trying not to get caught wasting cycles by a machine too slow to hide my mistakes. And honestly, that's not a bad way to learn to write software.

---

## Stop Fighting the Central Processing Unit

Two loops, same math, but one is significantly slower. Why? It comes down to how your CPU sees a 2D grid. In your RAM, a matrix isn't a square, but a long continuous line of data. In C, Python, and most general-purpose languages, it is stored in row-major order, meaning all the items in row zero are placed first, then row one, and so on. When you loop through the rows first, you are walking in a straight line through memory. Your CPU loves this. It fetches a cache line—a block of neighboring data—and puts it in the high-speed cache. When your loop moves to the next item, it's already in the cache. This is a cache hit. But when you swap the loops to go column first, to get the next item in a column, the CPU has to jump forward by thousands of addresses to reach the next row. This jumping misses the cache entirely. The CPU has to stop and wait for the much slower RAM to find that distant address. This is called a cache miss, and it's one of the biggest performance killers in modern software. To write fast code, you have to think about the layout of your data in memory. Follow for more coding tips.

---

## Increasing Page Loading Speed with One Line of HTML Code

One of the most important factors in the process of web design and programming is page loading speed. A website with a higher page loading speed will be highly appreciated. To check the page loading speed of a website, you can right-click and select Network, then refresh the page to see its full information, including how many kilobytes it takes for the browser to load the page and how many seconds it takes.

Let's say your website contains an image. Well, the browser has to spend more than 900 kilobytes to load your website. But no website has only one image. For example, here I will create up to 20 images, and so right now, it will take the browser 10 megabytes to load your page completely. In the video, you can see that it doesn't take much time. That's because the image library is already on our computer, but when it is uploaded to the real website, it will take a lot of time to load the page.

One of the professional solutions in this case is to use the lazy load technique. The purpose of this technique is to delay loading images that are outside the frame that the user can see. For example, in this case, when loading the page, the user only sees the first two images, so the browser only needs to load these two images, and the other images will be loaded later when the user scrolls the page. This will reduce the initial page loading time. No need to use any framework or library—just one lazy loading HTML statement, everything will be solved.

And the current page is still 10 megabytes to load. It's not a browser error because this HTML feature works with almost all browsers today. The reason is that we haven't met its requirements yet. This HTML feature will delay page loading, but not to break the website interface. The system will need to know how big the image is to keep the space, ensuring the design doesn't break when this image is missing. Therefore, to be able to use this magical feature, the images used must fully declare information about width and height so that the system can use it as a placeholder, helping to delay loading the image but not break your design.

And it worked. On the first load of the page, the browser only loaded the three images closest to the screen, and it took less than 3 megabytes to load our website. When the user scrolls the page, the remaining images are loaded one by one. Compared to the original megabytes, we have optimized it to only megabytes with just one line of lazy loading HTML code. It's impressive, right?

Here is the code before, unstyled and not properly loaded:

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>

    <body>
        <img src="img/1.jpg">
        <img src="img/2.jpg">
        <img src="img/3.jpg">
        <img src="img/4.jpg">
        <img src="img/5.jpg">
        <img src="img/6.jpg">
        <img src="img/7.jpg">
        <img src="img/8.jpg">
        <img src="img/9.jpg">
        <img src="img/10.jpg">
    </body>
</html>
```

Here is the code after, styled and lazily loaded:

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>

        <style>
            img {
                width: 100%;
                height: 100vh;
                object-fit: cover;
            }
        </style>
    </head>

    <body>
        <img src="img/1.jpg" loading="lazy">
        <img src="img/2.jpg" loading="lazy">
        <img src="img/3.jpg" loading="lazy">
        <img src="img/4.jpg" loading="lazy">
        <img src="img/5.jpg" loading="lazy">
        <img src="img/6.jpg" loading="lazy">
        <img src="img/7.jpg" loading="lazy">
        <img src="img/8.jpg" loading="lazy">
        <img src="img/9.jpg" loading="lazy">
        <img src="img/10.jpg" loading="lazy">
    </body>
</html>
```

---

## Avoid This TypeScript Performance Killer

If your TypeScript suddenly is building really slow, then watch this video.

Let's take a look at this example. Here is a common helper type called `DeepPartial` in `recursion.ts`.

```typescript
// This recursive type is slow
type DeepPartial<T> = {
    [K in keyof T]: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
```

It makes every property in an object optional. And then if the property is an object itself, it goes deeper and deeper and deeper recursively. For deeply nested types, TypeScript can spend seconds trying to resolve all levels, and that's where performance suffers. And here's a smarter way.

```typescript
// This recursive type is now faster
type DeepPartial<T, D extends number = 5> =
    D extends 0 ? T : {
        [K in keyof T]: T[K] extends object ? DeepPartial<T[K], [-1, 0, 1, 2, 3, 4][D]> : T[K];
    };
```

You can limit how deep the recursion can go. This version adds a second generic `D`, which starts at five and then decreases every time when we recurse. And when it hits zero, it will stop going deeper.

Now, the issue with that fixed array trick `[-1, 0, 1, 2, 3, 4][D]` is that it's hardcoded. If you want a depth of 10 or 20 to handle crazy nested API responses, it completely breaks down. It's like hardcoding a loop limit in a PHP script—we just don't do that.

To make this truly dynamic without hardcoding an array of numbers, we can use TypeScript's tuple length trick to handle the subtraction. We build a tuple dynamically and count its length to decrement the depth counter.

Here is the clean, complete, and completely dynamic version of your `DeepPartial` type.

```typescript
type Decrement<N extends number, T extends any[] = []> = 
    T['length'] extends N ? T extends [infer Head, ...infer Tail] ? Tail['length'] : never : Decrement<N, [...T, any]>;

type DeepPartial<T, D extends number = 5> = 
    D extends 0 ? T : {
        [K in keyof T]?: T[K] extends object ? DeepPartial<T[K], Decrement<D>> : T[K];
    };
```

### What Changed Here?

- **The `Decrement` Helper:** This utility type acts as a dynamic math engine. If you pass in `5`, it constructs a tuple of length 5, peels one element off using variadic tuple types (`...infer Tail`), and returns the new length, which is `4`. No hardcoded arrays needed.
- **The Optional Operator (`?`):** In the original snippet from the video, the `?` was actually missing in the mapping `[K in keyof T]`. Since the whole point of a partial type is to make properties optional, I added that right in so it actually behaves like `Partial`.
- **Infinite Depth Support:** Now, if you have a massive object and need to pass `DeepPartial<MyType, 15>`, TypeScript will handle it dynamically up to its maximum instantiation depth.

And if you find it helpful, then follow me for more TypeScript tips.

---

## How To Make JavaScript Perform Blazingly Fast?

We've all probably seen code that looks something like this, in which an `object` is created if `Ops` is not provided, and then we create this `config` option as a series of merges between a brand new empty `object`, the `default` values, and the `options` passed in. There's also other variations of this exact same thing; you can think of `prop` spreading and `React` and all that. There's always some form of `object` creation or spreading or copying that goes on in JavaScript. It's very frequent. I don't know what it is, but I emotionally can't handle seeing `objects` ever being created, even in like the medium path—not even the hot path—and let's do an entire video why that hurts me. Okay, why that hurts me deep down. And yes, you'll notice that there's some crap all over my hoodie. I was making some dough with my kids for their volcano project, okay, so this is called being a dad. Okay, this is a dad bod dad life. Just between me and you, I even get a little bit like whenever I use a `Array.map` or `filter`, because I know I'm creating a `closure`, I know I'm creating a new `array`, okay, and it does hurt me a little bit. I know it's silly, but it does; for me, it hurts.

All right, so let's actually look at this code for a quick second. So what is going on here? Well, what's actually happening is we're creating an empty `object`, then we're going to merge all the keys of our `default` values into this `object`. Now this is done obviously in C++ so it's pretty fast, but nonetheless key references and value references have to be stored now in this new `object` container, and after that all the `options` from the past and option then have to be stored in there as well and overwritten. Now this `object` has to live, but how long does it have to live? Well, V8 has this algorithm called `Mark` and `sweep`; if you want to know more about `Mark` and `sweep` and how it exactly works, you can check the description down below. And as you scroll down to that link, why aren't you hitting the like button on the way down? It's so convenient, it's there, it's like literally it's right there, so just press it, okay. Back to code—obviously we also create a `closure` here in which closes over the convict value and any other values that are above this `function` that you refer to inside of this `closure`. So that means we probably have some sort of `function` or `Arrow function` `object` that gets created; we get some sort of `closure` that's wrapping the values that is the container of the things that are created. We also get this many `objects` being created right here; all of these have to be held onto V8 and their life cycles have to be determined when they can be cleaned up. It's a lot of stuff. Now you hopefully see why `objects` and copying emotionally hurts me. But seriously, man, it's functional, you and you're functional—okay, that's what I have to say. That's not too much, is that the part that I just finally crossed the line? "I will unsubscribe from this Channel right now." Okay, do it then, re-hit that button, and you can too. Who's not even subscribed? Go ahead, press it right now.

Let's make an experiment in which we test the performance of garbage collection and creation. It's pretty darn simple. First off, this `function` just creates new `objects` either with five properties or ten properties, depending on what value I pass in up here. The fourth argument we'll tackling the fifth, given the fourth intercede argument into this program. After that, I have this little copying `function` that goes on right here that actually just passes the `props` from one of these `objects` to another `object`. So instead of just explicitly copying, I'm moving over properties one at a time. Obviously this looks way less efficient than three dots `spread`—it ship it. Lastly, I created this very simple `Object` `Store` in which if you try to `get` and there's some items left, we'll grab and use an item out of the pool, and when you're done using it, `call` this `function` and it will `return` those items one at a time back into the pool, increasing of course the length right there.

Based on Prop count, we either create an `object` `store` with the factory `function` of `object` prop 10 and we have a copying `function` `copy` 10 or `copy` five, okay, so you kind of see what's happening here. And lastly, the kind of the Crux of this experiment—even though I think lastly I set it up there but anyways—this is kind of like the Crux of the experiment: either we `spread` the prop or we cache this `object` and we keep track of its life cycle and we move the `props` over one at a time and `copy` them into new places. After that we just do something pretty dang simple: every 100 milliseconds I'm gonna go and I'm going to release all the `objects` I have created up to this point and either release them back into the `object` pool or just simply erase references to them and let garbage collection handle them later. And then right here I create about a hundred `objects` at a time and I increment my total count by 100 `objects`, and if 100 milliseconds gone by we do the thing you've already heard about that, and then we just run—we run until `collect` has been called a certain amount of times and then it will stop. Hopefully that all makes sense. I know that was quick, but there's a point to this experiment, right? Either A, I create a new `object` and then `spread` it into new `objects` over and over again, or B, I create a new `object` whenever I don't have any more inside my `object` `store` and then `spread` `props` into it one at a time via a `function` I `call` `copy` five or ten. All right, let's get to the results. Let's get to the results. I know you want to see them, so what I'm going to run here of course is going to be style zero, that means just use prop spreading. Uh, we're gonna do 200 runs through that 100 millisecond and we're going to use 10 prop `objects`. All right, so let's look at the results right here. We ran for effectively 20 seconds, we created this many `objects` and we had about 4,600 `objects` per millisecond created—that's pretty damn fast, or could be fast. All right, let's do it again except for this time let's use style one. Again we ran for an extra couple milliseconds right there, we literally created almost 10 times the amount of `objects`, or in other words reused those `objects`, which ended up meaning that we were doing about 24.6 thousand `objects` per millisecond. Yes, I do know that was a micro Benchmark ran on my computer and right now I'm listening to weed music in my headset while we were running those, but when it comes to these type of benchmarks if they were close at all I would have been a lot more worried and I would have probably re-ran them or did something, but it really shows that it doesn't matter that much. But we're talking six, seven, eight X faster, so directionally it is significantly faster to not let V8 use the garbage collection mechanism if you do not have to. So I'm actually going to rerun this again but this time with the inspector attached and we're going to do 2000 so runs for a long time—approximately 200 seconds. All right, so let's just start recording. Obviously we're on the profiler tab so we can kind of see what's happening within our program. All right, when we stop it, what you're going to see is all these little gray lines here and each one of those gray lines represent garbage collection. While garbage collection is running, your program cannot do anything. Yes, there are some scavenged and some various things that V8 can do off thread, but this part is just like "sorry, you're done, you're stopped, you can't do anything." And when you highlight over it you'll notice something that the self time of this one `function` is 19 milliseconds, but the aggregated total time of all these `functions` is almost seven seconds, and we let this thing run for like what, nine and a half seconds? That means we're only running about 22% of the time; the rest of time is garbage collection. All right, let's rerun it but this time with our little `object` pooling strategy. Jump back over here, re-record this sweetness. Yes, I'm using a mouse, don't tell my mother, okay, I don't think she would like that. Boom. What do you see here? You don't see very much garbage time. Who knows what happened right here, obviously something went wrong there, but nonetheless like very little anything is going on within the program. And look at this: a huge amount of time is spent within this right here—we spent a lot of time 500 milliseconds recollecting these `objects`, but that is certainly better than the seven seconds spent garbage collecting in the other program.

All right, so before you just run out there and start implementing these things, okay, I want you to hold on. Okay, I want you to hold on. I want you to listen to me for a second. Okay, listen to me. Do you see how crispy that Camel looks right here? Why do I look so blurry? Nobody even knows. I suck at AV, okay, I suck at it. So first thing you need to know is that obviously it is a lot faster, but you've got to put it in terms of something that makes more sense, right? If your program is doing a lot of stuff, is garbage collection really affecting it? So profiling it would be a very first good step. How much time proportionally are you spending in garbage collection? Is a 10% win worth some complication? It very well could be if you have hundreds of servers running in production; a 10% win is real money. But personally I would not probably do anything like this if it's not on the server or in a library, because the library you tend to know the life cycle of your `objects`; you're kind of guaranteeing that no one on the outside has access to them, you know what you're doing. Also on the server you could imagine something like `fastify`—it has these request response bodies that it's constantly dishing out; a simple caching of those `objects` could be a really good performance win for `fastify`. Somebody tweet Mateo right now, don't say it's from me—you can take credit, okay, you can take credit and give them this great idea. But again, I do want to say that this strategy is very complicated and should not be your first reach for Server performance. It should be one of your later reaches. Profile your server, find out what's slow, fix the slow; if that's not working, start looking at memory. So I actually have used this strategy more than once at Netflix. I recently improved the performance of a tool by about 50% by ditching `Promise`s which create tons of memory and instead having a series of defined `function`s as like a kind of like this step that you'd walk through, and it's because with `Promise`s I was spending about 20% of the time in garbage collection, and so by just removing that the program flew so dang fast. And of course `Promise`s there's also other problems with it and performance, but you get the idea.

I hope that you enjoyed this. I know this was a fairly technical one. Tell me what you think about it, because I often don't show that much code—do you like it? Did you hit the Subscribe button? Have you pressed the like button? Are you sending me those algorithmic signs yes or no? And have you joined the Discord? If you haven't joined the Discord, you're weak. Probably even see you on Twitch; you probably are off there flapping your gums telling me all about why Go is the greatest language. I mean it's a pretty good language, it's pretty good, I'd give it two thumbs up. The name is ThePrimeagen.

---

## How To Make TypeScript Perform Blazingly Fast?

"Blazing Fast JavaScript": the promise of every JavaScript library or framework. But you're probably asking yourself, how do you make fast that which is slow? Astute question and observation. So you can't really—I mean, technically JavaScript's slower than a lot of other languages, but you can definitely make it fast in comparison to itself. Blazingly fast!

But how do you make it faster? Well, it's actually a little bit surprising, some of the techniques you can use to make your JavaScript applications faster. So I'm going to walk you through how to actually do it—how to actually make JavaScript basically fast.

So, what did we build? And by "we," I mean me building the actual application, and of course, degenerates on Twitch explaining to me what I've done wrong and what I should be doing.

"Wow, so Zig has zero macros and zero metaprogramming, yet it's still powerful enough to express any complex program in a simple and concise manner."

What are you, a walking pamphlet? Get the hell out of here!

So, what I did build was actually a pretty simple game server that runs at 60 ticks per second, and we measured how successful we were at maintaining 60 ticks per second. The game starts off with two players. Each are given a fire rate. It's obvious that one of the fire rates is slower; therefore, one of the players is going to lose every single time. After receiving a ready up command and a play game command, the players will start firing at each other every 200 milliseconds, which means that the slower firing rate will be disadvantaged and eventually will lose the game.

The game looks like this: we start with the ready state. Once both players are ready and started firing, we enter into a loop. We check for any fire commands and create any new bullets if needed. We check for collisions and move the bullets according to how much time has passed since the last loop. Then we check for an end state to the actual game. So, this should give us a pretty robust place to be able to test out some performance improvements.

So let's get started. Let's try to make this application a bit more blazingly fast. No, Karen, "blazingly fast" is not a euphemism. I mean, I guess it kind of—I mean, I guess it kind of is. Yeah, okay, reasonable. I will stop saying that. You win, Karen. I'll update my vocabulary.

Blazingly fast. The must-do first step to improving any performance is to get a baseline measurement. What are you trying to improve? If you recall from earlier, this was our game loop. Now, every single time it runs, we may get some good loops, but sometimes we get some bad loops, meaning something happened that caused it to run a little longer than expected. And of course, we can take all these times and we can actually bucket them together. Therefore, there are seven good loops, there are two, you know, kind of exceeding ones, and then one that gets even further exceeded.

Now, with the actual data that I was capturing, I had many more buckets to fill in. And of course, we would have somewhere between 200 concurrent games to 800 concurrent games being played at once on a linode.com/prime single CPU instance so that way it was, you know, a fairly repeatable experiment. A little side note: you shouldn't run your experiments on your own computer, just because your computer has a lot of things happening. So I always have an instance that is at least more quiet and more predictable than my computer.

With the base implementation, no performance improvements at all, I had about 96.6% of the ticks actually considered good ticks within 16 to 17 milliseconds. The rest after that were comprised of mostly 19 to 20 milliseconds, after that a very small percent for anything above that. Once we increased to 400 concurrent games, or about 800 active players, the percentage dropped quite a bit. Even more so once we got up to 1200, and at 1600, less than half of the ticks even were considered good. So the TypeScript server fell apart pretty hard as it got under load.

So now we have a goal: just simply make this blue bar bigger. Again, Karen, not a euphemism. We're just trying to make a big, girthy blue bar, okay? Totally normal, totally normal.

One of the easiest ways to understand what's happening in your server is to do a flame graph. Now, with Node, it's pretty simple. You pass a simple flag, --perf-basic-profs, run perf, throw it through the little Perl script, and of course, generate the flame graph. And boom! You got yourself a flame graph.

Now, how do you read this thing? Well, effectively how perf works is it's like taking a stack trace hundreds or thousands of times a second. It takes all those stack traces, sorts them so that the x-axis isn't meaningful in a time sense—meaning you couldn't say, "Okay, this one call over here is 45 milliseconds." No. What it is instead is it's proportions. So when I look at this, I can see that right here, this is 45% of my program; I am within this function. So it's actually a really easy way to see what is taking a long time to run.

Now, when I look through a lot of these peaks, what I'm going to see is a lot of like e-poll. So probably not going to improve that part of my program. I see TCP, probably again not something I'm going to improve. Node internals when it comes to firing timers, Node internals when it comes to reading streams—all of these, I'm probably unlikely going to improve this running time. My application really consists within this stack right here.

So let's look at this top one specifically. It is called collisions. It's taking 20 percent of the time. When I can do a little control-find, I can do collisions, and in case it appears else in the stack, I've raised myself up just so you can see this down below. This says 21.5 percent of the time I am in this function. I know what function this is, and I know probably how to make this faster.
So this looks like a great place for me to try to improve. The reason being is that I just did a simple N^2 algorithm: take every single object and just compare it to the rest of them. So what I could do is break up Player 1's bullets to Player 2's bullets and only test against each other, because Player 1 bullets will never collide with each other, Player 2 bullets will never collide with each other. It's only this direction. So, easy win.

All right, so I re-ran the program, and what I see is that my collision went from 21 and a half percent of the time to only eight percent of the time. This means we should see an effect on this; we should actually see our program run faster. At least, I would assume so. At this point, I made a pretty decent-sized improvement here. You'll notice that this side of the graph actually got larger, meaning that we have more time to be able to do operations that I can't quite control their running time by reducing the amount of time that I can control.

So I re-ran the exact same experiment, and what I see is a dramatic improvement in the amount of blue ticks in both the 800 connection and the 1200 connection. Comparing it, I see about 62.4 percent of the time I'm in the blue bar section, or the well-behaved ticks (16 to 17 milliseconds) in the original server, versus 72 percent of the time. So this is definitely better.

All right, so if you don't know how to run perf, I will include the commands in the [README.md](https://github.com/ThePrimeagen/tyrone-biggums/blob/master/README.md) of my [repository](https://github.com/ThePrimeagen/tyrone-biggums). Do that free five o'clock crack giveaway again. Yes, yes, Twitch did choose the name, okay? Stop judging me. All the links will be down below.
Were you surprised at how much of an improvement we got? That was a decent 10% improvement by fixing something that was pretty trivial to fix. Often what you'll find is that you've made some pretty simple mistakes when you look at a flame graph. But let's try to improve our server, but on a completely different dimension. Something that might surprise you.

You can run Node with the --inspect flag, and you'll be able to see a memory tab in the Chrome debugger. By going to allocation sampling, you can measure, just like perf, traces of memory being created instead of CPU being used. They're identical in how to read the graphs. So this one, you read it, of course, as: this takes up a lot of memory, this takes up some memory, this takes up a lot of memory. The total amounts of memory probably don't really matter because it's not quite correct—it's a sampled amount—but it's again, you just look at portions and can you improve it proportionally.

You'll notice right here, that looks kind of crazy. About 33 percent of the time, we're generating all of our memory from a place called processMessage. Now, what processMessage does is it takes in a fire command from the WebSocket, creates a bullet, and adds it to the world. I was a little bit surprised seeing that, and when we look at our flame graph, only 2.7% of the time are we in this function. So it's not like it's a heavy CPU function, but it is a heavy memory generation function. Along with that, we generate a lot of memory just listening to sockets. So if we could improve that, along with how we keep stats for the game, the players we create, we could see a much better performance in our server.

So we're going to improve this by creating memory pools. Effectively, a memory pool allows you to cache an object and reuse it over and over again. Since I'm going to create literally thousands of bullets a second, I should probably just have a pool. These short-lived objects can be created once and just used over and over again, if I can just simply reset their position and their direction.
So to create a memory pool, I created a very simple ring buffer. If you're unfamiliar with the ring buffer, a ring buffer allows you to have a fixed-size array where you have two pointers: one where you need to insert at, and one where you need to remove at. And as you insert and remove, they go around. Eventually, you could have your insertion catch up to your removal. At that point, you need to create a bigger area to store your items. Or the other direction, your removal catches up to your insertion; then you just need to create a new object to be held by the memory pool.

Now, the dangerous part about doing this is you have to manage your own memory. Meaning, you can't just let the bullet be garbage collected; you need to manage its lifetime (RUST BABY!). When I create a bullet, I actually have to remove it from the pool, update all of its positions, and set its direction. And every single time I need to remove a bullet, I actually have to call the cleanUp method and make sure that the bullet re-adds itself back to its own pool. Which also means when we tear down our world, I need to remove all the bullets and go one by one through the list, along with removing the lists themselves, releasing the players, doing all of that. So this can actually become quite cumbersome, and easily you can mess this up.

But the effects are incredible. So here's the previous one. Now notice, if you look at this graph, this section pretty much over here represents ws, the blazingly fast WebSocket library, and you can see some more of it right in here as well. So about 40 percent of it is comprised of just ws memory and stuff. When we look at the new version, you'll notice that processMessage becomes nothing. I do have to JSON parse, so of course that's gonna have some effect, but on top of it, the ws memory that's being used is now like 66 percent of the program. We've really slimmed down our program to be as optimal as possible.

Now, before I show you the results, what do you think is going to happen? Will we actually be faster, or is all this memory management not gonna improve anything? Because you could defeat the compiler, right? JIT may not be able to run, I have no idea. The JavaScript engine is a very complicated piece of machinery. What you think may make it faster may make it slower.

So just to remind you, about 64.2 percent of the time we had good frames at 1200 connections in our base implementation. Now, when we look at our memory pool, we actually see that 74.7 percent of the time we have good ticks. This is actually a bigger improvement than our hot spot implementation! For me, this was kind of surprising. I did not think it would be a better improvement. It didn't really show up in flame graphs the way I thought it would. I thought the fix was kind of obvious. So for me, this was a bit surprising how good it was.

And something else that was actually kind of surprising is that you'll notice that the memory used in our base implementation was getting up over 200 megabytes at 1200 players, versus right around 110 megabytes for our memory optimization. Look at the memory—much smoother, barely grows. The average is literally twice as much for our base implementation versus our memory optimized.

All right, so for the final experiment, I played a hundred thousand games with the base implementation versus the final implementation—both the memory and the hotspot improvement—to compare the differences. Of course, when we get into the final one right here, we're looking at 46.1 percent of the frames are within our acceptable range. That means over half of the frames were 18 milliseconds or higher, which is actually pretty surprising. Like, our server was really slowing down.

All right, so let's look at the exact same graph at 100,000 games played. 54.1 percent of the time the ticks were good, which is actually an over 20 percent improvement compared to the base implementation. At 1200 connected players, it's 75 percent versus 64 percent—another huge improvement.

Okay, yeah, come on in, Twitch. Okay, yeah. Oh, okay, yeah, YouTube, yeah, you can come in too. I get it, you guys want Rustlang and GoLang. Yeah, well, here's the deal: like I said last time, give this video a like, do a little comment, let me know that you like this content. Because once again, if you guys don't interact with me, how am I supposed to measure the improvement here? Okay, come on. As you can see, I like graphs, so if you're not providing me the information, I can't graph it.

And of course, YouTube, you want to see this created live, you gotta head on over to Twitch. I mean, look at Twitch—what a nice character, huh? You like him? Well, guess what? You can hang out with Twitch all day long!

---

---

## How To Increase Performance In React Apps?

Hey guys, how's it going? I'm back here with another video, and today I decided to bring this video where I'm going to be going over some really cool tips that you can use to actually increase the performance of your React.js applications. Before we get into the video, if you could leave a like and subscribe, I would massively appreciate it. It would help push my videos to more people, and it will just help me with my content. So yeah, that's basically it. With that in mind, let's get into the video.

Okay, so the first thing I want to talk about is the use of the hook `useRef` to increase performance. A lot of you guys might think this is a weird thing to include in this video because many of you guys actually misunderstand one of the main purposes of the `useRef` hook. A lot of tutorials out there, including tutorials I've made in the past, stress the fact that the `useRef` hook is used to be able to grab and edit elements from the DOM as if you are using, for example, a `document.getElementById()` or `querySelector()` in normal JavaScript. But the thing is, that's not its only purpose. For that reason, I see a lot of people not actually using the `useRef` hook a lot because when do you actually need to directly edit an element from the DOM? It's for rare occasions such as, for example, focusing on an input or grabbing the value or something like that. I see a lot of people just neglecting this hook and not using it as much as it should be used.

However, one of the main use cases of the hook that I see people overlooking a lot is the fact that the `useRef` hook allows you to store a mutable value that persists across re-renders. This is really useful because there are a lot of situations where you can actually decrease the amount of times the component re-renders by using the `useRef` hook. On the screen right now, I'm actually just showing you guys a very simple but clear example of how this can exist. You guys are seeing the code right now, and this is an example of how, for example, you can grab the value of an input and set it to be a state. For example, if you want to grab the value of a specific input and do something with that value, such as in this case, you're just going to click on the button and `alert()` whatever you wrote in the input. It's normal for people, including myself in a lot of my videos, to just create a state and store the value of that input into that state. However, since we only really, in this case, need the value from the input when the button is clicked, we don't need it while we're typing in the input. We just need the final value of what the user typed into the input when you click on the button. In this case, it isn't necessary to actually use a state because it will re-render the component every time the value of that state changes. We use this `useEffect` in this example, which console-logs the word "re-render" every time the component is re-rendering. You're seeing it right now that what's happening is every single letter I type will actually re-render the component once more, which is, again, unnecessary.

What we can actually do to fix this is, instead of using a state, we use a ref to keep track of the value of the input. With the ref, you can just create, for example, a constant called `inputRef`, set it as the reference to the input, which you don't even have to put an `onChange` method or anything like that. Then, when you click on the button, you just grab the current value of that reference. With that, we won't actually be re-rendering the component every time there's a change to the input because we'll only grab the value of the input when it is done. This is a really cool use case. We kind of decrease the amount of re-renders of this component from technically an infinite amount, because you can just keep typing in the input forever and it will keep re-rendering the component. We decrease it from an infinite amount to actually just one because it will only re-render once when you click on the button. Yeah, that's pretty much it. So does that mean that whenever you have an input you should always use the `useRef` hook instead of creating a state? No, absolutely not, because there are use cases where you need a state. Also, minor renders like this one are not that big. It depends on the size of your project and depends on how many users are going to be using it. However, it's just a tip to increase performance because it will indeed decrease the amount of renders. So keep that in mind whenever you're building your next project.

Okay, so the second thing I really want to talk about is how to properly download dependencies. I see a lot of developers being very extreme with how they deal with dependencies. It can be either from one side where I see developers not downloading any dependencies, trying to build their project from scratch, not using component libraries, not using CSS libraries, just trying to do everything from scratch. Which, in my opinion, is dumb because the reason why we got to where we are in the web development community is because we use work from other people to allow us to write code faster. We keep building upon what has been built before to progress with our career or progress with programming in general. Whenever you don't want to use a library that is just going to make your life so much easier, it's kind of like you're not actually taking advantage of all the tools that are provided to you. So I don't think that's a good approach. But on the other hand, I see, especially beginners, when they find out the amount of libraries and dependencies that exist out there, they just download almost any dependency they see for any use case. For example, they need a carousel or they need a modal for their project. Well, let me just download Material UI with a bunch of different stuff, a super-heavy library, and just use it for that specific use case. That's also not a good idea, in my opinion.

You've probably done this where you need a specific small thing from a library, maybe a function, maybe a hook, maybe a component from Material UI, for example. You just need that one thing. So what you do is you download the entire library, add it to your dependency list, add that thing into your bundle, and at the end of the day it works. But now you've just increased the bundle size of your application unnecessarily. That continues increasing as you progress through a web app because you're going to run into new situations where you need to download new dependencies. So this is what I would do to avoid unnecessarily doing this kind of stuff. First of all, I would install an extension that I think is almost like a standard extension in the market nowadays. It's called Import Cost. I have it in almost all of my videos. A lot of people ask about it. It's really famous. It does nothing more than just tell you exactly the size of what you're importing whenever you import a package in VS Code. It's really cool because it really gives you a perspective. Obviously, you could just see the cost and the size of your packages before, but I know how we are as developers. We don't think as much as we like to think we think before doing stuff. I think this extension is really cool to have inside of VS Code.

Not only this, but carefully choosing your dependencies and packages, always outweighing the benefit of the functions, methods, and components you're getting from that specific package with the cost of its size and also other stuff. For example, the package can become outdated, and then you have to replace everything. You have to rewrite the code because it's not going to be maintained. That kind of stuff. You really need to compare and contrast different packages, not just get the most popular one, and really understand what you're putting into your project. Think about it this way. You're injecting code into your project, so you're kind of responsible for anything that happens from that code to the users who are using your project. So keep in mind it's like basic ethics of programming. It's important that you always keep that in mind. If you do that, I can guarantee that your projects will start becoming faster because you're thinking about the size of them while you're developing them.

Okay, so the third thing I want to talk about is really small, but it's something that's really cool because it affects a lot of developers. I think a lot of you guys might know this or already do this. However, I wanted to emphasize it because it is something that will affect a lot of you guys, which is virtualizing your lists. In React, and in any web development project out there, it's very common to have some sort of list being displayed inside of your app. Especially in web apps where millions and millions of users are using them, those lists can become really large. It is necessary that you make your app scalable depending on how big that list is. An example of it would be displaying all the posts on Instagram. They don't display everything at once. That would be stupid. It would take years to load everything that has been posted, and while it's loading there would be more stuff being added to the list as well. So they progressively load everything. They show the posts and keep fetching more and more as you scroll through your app. Therefore, this whole concept of virtualizing your list, which is basically just rendering a list into chunks so that you don't have to render it all at once, is really important.

There are different libraries out there that can actually help you with this. Now, if I'm talking about fetching data and you're getting the data from an API or something like that, you can just use different methods of progressively fetching more data. I've made a video on this, on how to do this with GraphQL, for example. If you're doing this with just a normal REST API, you can constantly be fetching. There are different methods out there that you can use for this. There are also libraries specifically in React that you can use to render your lists in chunks. An example, and the most famous one, and the one that I would recommend the most, is `react-virtualized`. It's really famous. I can leave a link for it in the description if you want to check it out. Read the documentation. I can even make a tutorial on it if you guys want. But this is definitely something you guys should keep in mind while building your apps.

Now, the final thing I really want to talk about is actually probably one of the most important ones, in my opinion, which is knowing how to use, and actually using, the React Profiler. React has what is known as the Profiler API, which basically measures how many times your app or your components are re-rendering and what is the cost of those re-renders. You can use that information to your advantage because I've seen that a lot of the issues with performance in React don't come from organizing and structuring your code prior to writing it in a way such that you think it is performant. Rather, when you build your code, you go and analyze what's happening in your app and then make the changes necessary. So my methodology for improving performance in a React app is not what you guys might think. I don't just follow every single best practice, not even some of the ones I'm talking about in this video, on every app I build. You don't build a performant app by micro-analyzing every piece of code you write because it would probably just take a very long time. Some changes are not going to be that necessary in the long run when you also compare the cost of the time you're building your app to how many users are going to be affected by that and in which situations the users will be affected by that.

All the tips I gave you guys in this video are good, and they will solve specific use cases when you're having performance issues. But sometimes those changes will be negligible if you don't have the issues that are being caused by those problems. So what I mean by that is I build more performant websites in React by searching for problems in my app and then fixing them, not by starting out trying to prevent the problems from happening. If a component is re-rendering many times, making the app become slow, I will go ahead, find that problem, and fix it rather than already knowing the problem was going to exist beforehand because sometimes you just don't. One of the main ways I do this, search for problems, and find them is by using, for example, the React DevTools. You can download it as a Chrome extension. It is a Chrome extension you can download inside of your browser, and it allows you to really analyze how your components are existing. Also, because you're using the DevTools from your specific browser, like Chrome, you can actually change how your website is being displayed. Maybe change it because when we are developers, we usually create our websites on really good CPUs with really good internet connections. So it's hard for us to really understand how a user in a place where they don't have a really good computer or a really good internet connection is going to experience our website. We really don't get that idea. Just because a list with two million entries is rendering in 10 seconds for us, it doesn't mean that's going to happen for most of our users. So we always have to test with different internet connections and different computer systems. We can actually do that and simulate it by using your own browser DevTools. I can make a whole video explaining how to properly analyze the performance of your website with the React DevTools. I think that would actually be really cool to do. Let me know if you guys want to see that in the comments. But I just wanted to mention to you guys that this is definitely the methodology I would approach whenever building apps. I know for a fact this is the methodology that a lot of big companies use because they don't really want to be wasting time writing the perfect code. That's not what senior engineers are doing. They're more meant to find problems and fix them, like I mentioned. That's basically it for using the React DevTools, and this is also basically it for this video.

I really hope you guys enjoyed it. If you enjoyed it, please leave a like down below and comment what you want to see next. Subscribe because I'm back this year. I just said it in my last video. I know at the end of last year I was kind of slowing down a little bit, but it's just because of a lot of stuff that was happening with me in my personal life. Now I'm changing that. I'm coming back stronger than ever. Last year we hit 100k. This year my hope is to just become more connected with my community and grow as much as I can. I'm hoping for at least 200k. That would be awesome. But I can't thank you guys enough for everything you guys have done for me, all the support. Yeah, I really hope you guys enjoyed it. If you enjoyed it, leave a like down below and comment what you want to see next. Yeah, that's basically it. I really hope you guys enjoyed it, and I'll see you guys next time.

---

## How To Maximize Performance In React Apps?

Debugging a slow React application to fix performance problems is incredibly time-consuming and difficult. But if you use the right tools and you know how to use them correctly, it can become incredibly easy. That's why in this video, I'm going to show you how to use these tools and actually understand what all this mess on the screen is saying. Welcome back to Web Dev Simplified. My name is Kyle, and my job is to simplify the web for you so you can start building your dream project sooner.

---

### Demo Application

And to get started, I have a fairly complex project here that has a lot of stuff going on. For example, we have all this different sorting that we can do. You'll notice when I click on certain things, my page is really, really slow. That's what we're going to be fixing in this video—these different performance problems. You'll notice I can do a bunch of different things, but again, when I click on a lot of these buttons, you'll notice there's a huge slowdown on this task board page, which is obviously not ideal. I have a job listings page which is blank for now. I can view my own job listings if I'm logged in, I can create listings, and you'll notice some of these pages are quite snappy to go to, while other pages, such as this task board page, are incredibly slow.

Now, this project is part of my React Simplified course. It's actually the final project in the entire course, so if you're interested in checking that course out, I'll have it linked down in the description for you. I'm currently still finishing up this project, so the course isn't quite ready yet, but it should be ready rather soon. So, I'd recommend just going down, clicking that link in the description, and checking to see if it's available. And if not, you can just enter your email, and I'll let you know as soon as the course is ready.

Anyway, though, I noticed that this task board page is rather slow, and I really want to fix this task board page. You'll notice that since all the slowdown is on this page and all the other pages seem to be rather quick compared to this one, you'd think, "Okay, my problem is clearly with this task board page." And if you were to look through the code, you could spend forever looking through all the task board-related code. You'd never actually find the bug that's slowing it down because the bug that's slowing down my application really doesn't have anything to do at all with this task board page.

---

### Basic Profiler Features

So, the best way to find performance-related bugs inside of React is to use the Profiler, which is part of the React DevTools. So, if you have the React DevTools installed and you inspect the page, you should be able to see over here, you can open up the Profiler section, and this gives you all of your different profiling-related data. Now, if you don't have the React DevTools installed, all you need to do is just go to whatever browser you want, just search for "React DevTools extension," and you can install it. It's available for pretty much every single browser out there.

Now, if we want to start profiling our site to see what is slow, all we need to do is just click onto this blue button that's going to start profiling, or you can click this "Reload and start profiling," and that'll give you essentially your first page load, and it will include that as part of your profiler. So, depending on if you want to profile an entire page load or just profile like a single individual action is going to depend on which one of these you choose. For now, I'm just going to click "Start profiling." You'll notice this turns red, and now I can do anything I want on my application, and that is going to be saved inside of the profiler.

So, I noticed when I did sorting, it was really slow. So, let's sort ascending. You'll notice it's really laggy, really slow. Okay, that just finished up. I'm going to go back to my profiler, and I'm going to stop it. So, I can just click this red button, and that's going to stop the profiler. Now, if we go over to either of these charts, you notice this number in the top right here—this 1 out of 16. This essentially is telling me how many times my React application rendered. So, pretty much whenever your hooks change, your state changes, or whatever, your context changes, anything that causes a re-render is going to be saved in this section—1 out of 16.

If I have 16 different times my React application rendered, and you'll notice if I go through here, they are all these different bars on the right-hand side. And these bars tell me how long different things took. So, if I hover over one of these small bars, you can see that it rendered in 0.9 milliseconds, my layout effects were 0.1 millisecond, and my passive effects were 0.1 milliseconds. So, I mean this entire bar took 1 millisecond essentially to render everything. While these larger bars, these taller ones, you notice they took 806 milliseconds to render, so they were much, much slower than everything else. So, if you want to debug where the slowest part of your application is, do the action that is slow while you're profiling, and then look for whatever the tallest bar in this section is. You notice there's two specific sections where it was an 800-millisecond render time. So, I know these are the two places I want to look. I want to click on both of these to figure out, "Okay, what are the things that are slowing down my application?"

Now, on top of that, there's different things that you can do to look at the information you're getting. For example, there's three different views you can use. You can use the Flamegraph view. This is really good for seeing like a hierarchical view of how everything's going. So, as you can see, it kind of breaks down the very top level of my application, and it breaks down all my different hierarchy into all my different components, even some of my really small ones. And the ones that are actually changing are going to be highlighted in these colors here, as you can see. So, that's great if you want to see like an overall hierarchy. But if you want to just determine what are the things slowing down my application, this Ranked chart is going to be the way to go because when you click on essentially whatever your slowest thing is, it is going to show up at the very top, and it's going to go down from there.

For example, if I click over here, you'll notice this drop-down menu content is taking about 40 milliseconds to reload every single time. So, I know that my bug is related to this drop-down menu content and has nothing to do with my task board. It's entirely to do with my drop-down menu. So, now that we know that, we've clicked this button to clear out of our profiler, and then we can actually go to the code to see what is causing that problem and fix that bug.

So, this is just the code for the project. If I open up my client, and I know that this is in that drop-down menu component, so I can come over into my components section in the UI, and I have this drop-down menu inside of here. Now, I know it's in the drop-down menu content because that's what it told me the name of the component is, and I can look at the code inside of this section to see, "Okay, where is my problem?" And well, here we go. Obviously, this is a problem. I have this `sleep` function being called which is waiting for 20 milliseconds and doing nothing. Now, obviously, this is a very contrived example because it's not actually something that you would run into—you would never have a `sleep` function in your code—but just imagine there was something slow in my code and I didn't realize it. That's essentially what this `sleep` function is representing: something that is slow and taking time. So, now I can remove this, and hopefully, just by doing that, I've essentially fixed all of my code problems.

Now I can come back into here, and I can just test around here. I click on my task board, you'll notice now all my sorting stuff is super snappy, so it seems like that has fixed the problem. But in order to truly tell if the problem has been fixed, what we need to do is we need to do our profiler. So, let's inspect our page, go back over to our profiler, and let's just click the "Start profiling" button. I'm going to do the exact same thing. I'm going to navigate around, let's maybe try sorting a couple different columns here, maybe we'll change the status of one of these to a medium status, and now I'm going to stop my profiler. So, let's go back to that profiler, and we should see that there's really no bars that are taking a super long amount of time. So, we can see that this bar is rather long here, but again, if I look at the actual total time that it is taking, it's 25 milliseconds to render. That's really not that big of a deal, especially with all the data I'm rendering on my screen. If I go through and I look at all these, you notice that really none of them are taking that terribly long. I mean, there's a ton of different re-renders happening, so I have tons of state changing. You'll notice as I scan through all of these, there's really nothing taking more than 25 or so milliseconds, which is great. That means my application is rather quick, and the huge slowdown I had is essentially fixed.

---

### Advanced Profiler Features

So, that's pretty much the easiest and most basic way that you can use this tool, but there's a lot of other more advanced information you can glean from this if you really want to deep dive into debugging your application. Like I mentioned, the Flame chart is really nice because it gives you a good idea of how everything in your application is re-rendering. So, you can see if there are certain things that are taking a really long time. Like in my case, most of the render time that is happening is this data table being rendered. As you can see, there's a ton of information that's being rendered inside of it, which is why it's taking, you know, 22 milliseconds to render.

You'll also notice that there's two different numbers being printed out here—there's 1.9 milliseconds and then there's this 22.6 milliseconds. What that is essentially saying is that the data table and all of the children inside of it took 22.6 milliseconds to render, but the data table itself, with none of the children, only took 1.9 milliseconds to render. This is a really great way for you to figure out, "Okay, is my actual data table slow, or is it the children inside of the data table that are slow?" My data table took a total of 22.6 milliseconds to render itself and all of the children, but the data table itself only took 1.9 milliseconds. So, most of the slowdown is just in the sheer number of different children that it needs to render. Even if all of them only take up, you know, 0.1 millisecond, there's so many of them that it slows it down quite a bit.

Another really nice thing about this view is you can see highlighted in green here is essentially everything that's changed. Everything that's not gray has changed. As you can see in the gray section, it did not render at all. As we go through here, you'll notice that different things are gray because they didn't have to re-render or they didn't render at all. So, that's really helpful that you can kind of see that information, while the things that are colored are actually changed and they are being rendered.

Also, if I were to click on something—like let's say I want to click on my data table to see how many times that's re-rendered—on the right-hand side here, you can see all of the different instances that this component was re-rendered. If I click on it, it's just going to jump to that exact time where that state was changed. So, if you want to look at a particular component and you wondered, "How many times is this being rendered? When is it being rendered based on different things in my application?" I can click around just like this to see exactly why it's rendering and when it's rendering.

And speaking of why something's rendering, you'll notice I have this section called "Why did this render?" right here, and it tells me, "Okay, Hook 1 changed, Hook 3 changed here." If it's the first time the component rendered, it'll tell me exactly why it's re-rendered: "The props have changed." And this is really useful. And if you see something like "Hook 3 changed," all that means is the third hook inside of your component is the one that has the change occurring in it, which is causing the re-render. This is really great to see: "Is my component re-rendering too many times?" And you can check why is it actually re-rendering that many times.

Now, by default, this information is not actually going to be shown to you. If you want to see this information, you need to click on this cog right here, go to the Profile section, and then just click "Record why each component rendered while profiling." That'll give you this "Why did this render?" section right here, which is really useful. If you don't have anything clicked on at all, it'll essentially just give you information about the basic things on why this actual re-render happened, like the duration and then what actually caused that thing to update. In our case, the data table changed, which is what caused this re-render.

Now, we already talked about this Ranked view, which is really great for finding your slow components, and there's also this Timeline component here. This one's a little bit more difficult to parse and figure out exactly what's going on. If I just zoom into a particular section here, you'll notice that this kind of gives me a breakdown of exactly what's happening on a timeline. So, I can really see, okay, at a specific time, my drop-down menu state update was scheduled, and it ran the React render, it committed those changes, and passive effects happened. Then, as you can see here, another change changed here—my presence state updated, so now I was doing some more rendering. So, all these top sections are essentially like why your React state changed, whatever actually caused your re-render. This bottom section is just all the different time it took to render every single step of the React render process. This is really great if you need to get like super nitty-gritty and figure out exactly what's going on and why different steps are taking the time that they are. This can be useful, but I find that this Timeline view is really not that useful compared to the actual Flame chart and the Ranked view here.

Now, another thing that's really important for your settings is you can actually hide commits that take less than a certain amount of time. So, for example, I can say, "You know what? Any commit that takes less than 5 milliseconds, I don't even want to have show up at all." And now you'll notice there's only 7 total re-renders that are being shown because there's only 7 renders on my page that are taking more than 5 milliseconds. This is great if you want to hide some of those really small things, which makes it easier to find the things that are actually slowing down your application. For example, you could set this threshold to like 50 milliseconds, and now you'll only see re-renders that cause your application to take more than 50 milliseconds, which is kind of a good cutoff for figuring out what is actually slow inside of your application. Otherwise, you can just leave it as 0, like I have here, if you want to see absolutely everything that's going on.

Now, another really important thing about debugging and profiling is that oftentimes, the computer you're working on is rather powerful and fast compared to the computer or mobile device that your users are actually using. So, in order to emulate a slower device, if you go to this Performance tab here, you can actually massively throttle your computer. For example, you can 6x slow down your CPU, and you can even, if you have a like multi-threaded processor, you can say, "You know what? I only want to use one of those threads at a time," to really limit the power of my computer as much as possible. That way, when I go about and I do my profiling, you'll notice that it's going to be much slower.

If I come in here, I'm going to do my profiling. I'm just going to, you know, come in here. You'll notice automatically just by doing this, I feel a little bit of slowdown on my application. It's not like massive and destroying things, but it is just a little bit slower. If we come over back to the profiler and stop this, you'll notice that the timing for different things is going to be much larger. For example, here, some of these longer renders, these are taking 23 milliseconds, but like the passive effects here, you can see they're taking 50 milliseconds for that and so on. And if I wanted to come in here and I said, "You know what? Show me everything that's greater than 50"—actually, let's do 100 milliseconds. There we go. Now you can see I had two renders. So, generally, if you're trying to debug your application and preemptively find areas that are slow—like maybe you don't notice things are slow when you're first testing, but you want to test to see if there are any spots that are potentially slow—making sure you throttle your performance as much as possible is a really great way to see what the slowest part of your application is, even if it doesn't feel slow on your computer.

Now, if you want to learn how to build this project in React, you're going to want to take my React Simplified course because it is the final project inside of that course. Now, I'm not 100% done with this project or the course. I'm working on the last section right now, so it's currently not available, but it should be available very soon. So, just go to the sales page, and you can check to see if it's available. And if it's not, you can enter your email at the bottom, and I'll let you know as soon as the course is ready for you to take. Honestly, if you want to master React, this is the best course out there to do so because it not only teaches you all the fundamentals you need, but it teaches you all the more advanced concepts you need to understand in order to build full-fledged projects like you just saw. So, if you're at all interested in mastering React, I highly recommend checking out the link in the description down below. With that said, thank you very much for watching, and have a good day.

---

## How to Optimize the Performance of React Context?

If you're using Context within your React application, you've probably already run into this issue at some point in time, maybe without you even noticing it. So where's the issue? Imagine I have three children wrapped by a parent, and whenever I update the value for my parent, for some reason children also get re-rendered. As you can see, children have this render ID number, and they are generated on the fly. I just put them there for testing purposes, and whenever I press the button, the session ID updates for the parent, and children get re-rendered unnecessarily because, as you can see, the user ID is static, child is static, so we have no props to the children, but they still get re-rendered. Why? Because we're using the Context in the wrong way.

Let me also prove to you that they are re-rendering by simply opening the React DevTools like this, going to Components, and opening the view settings. And here we need to make sure that Highlight updates when components re-render is ticked on like this. And whenever I press this Update Session button, we're gonna see that our child components are highlighted with a marker. And now you can see that every component is being re-rendered. This is bad. Now, you're probably not going to notice any difference in such a small application that I have, but if you have a large application which has a big component tree, you're definitely going to notice the difference, and your application is probably gonna become sluggish. So in order to avoid this, we need to make sure that our React Context is optimized.

So let's go back to our code and let's take a look at our children. As I told you, we don't really have any props except for the children to just render the child's number, and we're doing it by passing it in the root component too. So the root component has a parent and three children, and we're also passing the session ID just to make sure that the parent updates whenever the prop changes. And we're changing the props by clicking on this button. So `sessionId` from the `useState` is being passed down, and the `Parent` ID looks interesting. So we have a state here as well, and it holds the current user ID. So we also can set the current user ID, and we also have a `login` method which logs the user in and does something, but it's being triggered from the child. All right, and how does our Context look? If I open this, we can see that it's pretty much empty, and it has a `null` as well, so it doesn't even make sense to look at this `AuthContext`.

So the interesting thing here is that we are wrapping our child. So as you can see, children which are coming from the root, which is a child component, we're wrapping it inside the `AuthContext.Provider` and providing this `currentUserId` and `login` method as Context values. And inside the children, which is this component, we want to render the user ID, so we simply grab the user ID from the Context here, which is being passed here like this. And we also, as I told you in the very beginning of the video, simply render a random number just to show that this re-rendering happens. All right, so why do children re-render when I simply update a value for my parent, right? They shouldn't be re-rendered. The problem is here. When we are passing the value to our Context to be able to grab this value in our child component, we are passing them in the wrong way.

First of all, every time this `Parent.js` updates, the state re-instantiates. It means that this value is going to be new every time the `Parent.js` re-renders. And it's the same thing with `login`. It's a function, which means functions in the background of JavaScript are still objects, right? And when the `Parent.js` re-renders, the child, even though the child uses `memo` to make sure that it memoizes the props that are coming into it, it's still gonna reference a completely new function. I explained all of that in one of my previous videos where I was explaining how you can optimize your props that you're giving to your children with the help of the `useCallback` and `useMemo`, but this is pretty much the same issue, although this is in the context of the Context. All right, so how can we alleviate this issue and make sure that children don't get updated when I update the parent? So this is how we're gonna do it.

First of all, we're gonna make sure that our `login` is not just a method, but it's also using `useCallback`. So we're gonna do it like this: `useCallback`, and it automatically got imported, so let's use it the right way. We also need to provide an array of dependencies, but in our case we want it to be instantiated only once, so the array of dependencies is empty. And to just make our life easier, and we also know that we would like to wrap this `currentUserId` in a `memo` as well, we will create a new variable, let's say `contextValues`, and it's going to be something like this. We're gonna use `useMemo` like this, and it accepts an anonymous function like this. And the anonymous function is going to return an object which consists, first of all, of the `currentUserId`, so we're gonna put it here, and the second is going to be the `login`. So I'm using, of course, modern JavaScript. Otherwise, you would have had to do it like this: `login: login`, so that you're passing the same variables. But since I'm cool and I'm using the `ES6` features, I'm simply going to remove them, and I'm gonna use `contextValues` instead of the object that I'm passing here. And that's it. That should work.

And of course, let's make sure that we also pass an array of dependencies with the `useMemo`. And here is where the trick lies. So we want to make sure that we only update our children when the user ID updates, right? Otherwise, we have no reason to update our children. So we're gonna say update the children only when the user ID updates, and that's pretty much it. And of course, our ESLint is going to complain because usually you want to use all the dependencies that you're referencing inside, so let's also pass the `login` function. Oops, not like this, but like this. And now no ESLint complaints, and we're good to go. Let's go to our child, or our application, take a look at our child render IDs, and I press the button, and the session ID updates, but our children are static and they don't get triggered. So this is how you would optimize your context.

Here's one interesting thing, though, and it's a pretty cool thought that I've already seen many people discussing. So whenever you find yourself providing too many properties here inside your context, and you need to make sure that none of them are being updated, so let me do something like this. Imagine we're passing a lot of properties. This could be a sign that you probably need to split your context. So you have one context, maybe create another context for a different domain. For example, one context can be responsible for authentication, and another context can be responsible for the visual part of the authentication. So make sure that you don't put everything into one context, otherwise it can be cumbersome to manage it.

All right, if you liked this video, and if you learned something new today, make sure you subscribe to the channel, press Like because it's gonna help the channel a lot and gonna show it to affiliate developers, and I'm gonna see you in the next video. Goodbye.

---

## How to Make React Context Fast?

You may already know about how to share a state using React's built-in `useContext` mechanism. Now, the way most people implement it, everything from the provider on down will re-render anytime that state is changed, which is fine for low velocity data like the user identity or the theme. What if you want to share high velocity data where re-rendering the application every time would not be good for performance? Well, I'm here to tell you it can be done, and by the end of this video you will have code that you will need no additional third-party libraries for to share state performantly throughout your application using just React's built-in contexts mechanism. Let's get right into it.

So here we have the demo application for this video. I've styled it in a way where you can see visually the component structure, so you have the app component on the outside, then within that the content container, and within that the form container and display container, and then within those, the form container has two fields in it—two text inputs. You can change the text input for first and then it shows up in the first down there, and it's totally fine, but there's actually chaos going on. Well, not really chaos, but let's go check it out. So if I bring up the inspector and I make sure that over in the components panel that I have—if I have Redux, I go over to the gear in there and I make sure the "Highlight updates when component render" is on—then I can kind of see these component renders. So if I type in here again, every time I type a character the entire app re-renders. You can see that from that blue flash there, so a lot of app re-rendering going on. And the reason for that is because app holds the state of the first and last, and anytime that you have a `useState` and you set that state, then everything from that component down re-renders, so that's why the entire app is re-rendering and that state is shared via context. Now that kind of state sharing just using context to share your state is fine for low velocity data—the user ID, the theme, things like that—but this is high velocity data; this changes with every single keystroke, so we really don't want to do that. In fact, the ideal output here is if I were to change a letter in J, there only this component—the first component with the text input—and then this display would change. So by the end we'll get there, and using context and with just the hooks based right in React.

### Demo Application Walkthrough

Okay, first thing we're going to do though is we are going to recreate this so we see how this works and we see if we can make some small enhancements on it, which we can, and then we'll get into the fast context. Okay, so over here in the code which is available to you on GitHub for free in the link in the description down below, there is a folder there called `starter`. There are also the other folders that are the completed applications, but I'm going to start here with `starter` and show you what's going on. So we've got our components—if you start down here with app, that has the content container in it. We've got the content container which includes the form container and the display container. Display container which has the displays, and then the form container that has the text inputs. And the text inputs are basically the input wrappers that look at a particular value or field—in this case first or last—and they give the input for that. Same thing with the display—they're showing either first or last—and then we specify that down here at the first and last as values. Now of course, before you write in the comments and say you could do all this of props—it's so much easier, this is a really small app, what are you doing, you don't need context for this—yes, I get it, it's a small app. When you do videos like this, you create small test apps like this to show you how things are done. In reality, anytime you use context, that's—I'm of course—it's going to be in a much larger application. Okay, so now in the console I'm going to do `yarn dev` just so we can see what we're working with, and yeah, so we've got all the text fields but they don't do anything because there's no data going on here. So let's go and copy this into a new project folder. We'll call it `simple context` and it will be a state-based context so we can see how that works.

### Simple `useState` Based Context

All right, now within that we're going to do `yarn dev` again, and it's the same thing—good—so a nice clean copy there, and then let's go over into that and start making some tweaks. Okay, so what are we gonna do? Well, we need some state, so we need some state in app to hold our data. So let's go and bring in `useState`, and then down in here we'll define our store—given that `useState`—it'll have the first and last, and now we've got to somehow magically teleport this state array—this state array here—in fact, let's just call this the store—down to the text input and display. So how are we going to do that? Well, we could use props obviously, but we want to try out context. We need to create some context to move that state down to those components, so we'll first bring in our `createContext`, and then we'll create some context—we'll call it `StoreContext`. And since we don't have it here, we should define it as `null`—that's the starting point—and then let's provide it. And now if I do Command+K Command+I—TypeScript—yes, this is TypeScript is telling us that there's a problem: you defined that the provider is `null` and now you're giving me a value that is not `null`—it's this array that has these two items in it—what are you talking about? So we need to do instead is we need to tell this `createContext` that instead of just `null`, it could be `null` or the result of that `useState`. So that would do that—well we put in the chevrons and then we can first set it—it's `null`—that's one option; we can use the pipe to say essentially "or", and then it's going to be some sort of array. But actually that's a pretty sophisticated type—if I go over here to Command+K Command+I, we can see it's array, first one is that object, and then the second one is this React dispatch or React setState action and blah blah blah—that's a lot to think about. So what I'm gonna do instead is I'm gonna copy this and make it its own custom function, and then we can use the return value of that custom function as the type here, so it makes it reusable but it also means we can get that type really easily. So let's create that function—call it `useStoreData`—and it'll just return the output of that `useState`. So now we have `useStoreData`—if I do Command+K Command+I, we can see that the output of that is that array that we want. So how do we get the type of that and put it in here? Well, we can use a utility type in TypeScript called `ReturnType`. So we'll say that we have a type—it's a `useStoreDataReturnType`—and it is the `ReturnType` of that `useStoreData`. Then we can use that in here for our array, and now everybody's happy because the provider is getting a value and that value is either `null`—in this case it's not `null`—but it is the store, and that's exactly what it's looking for. Perfect. So now we need to use it. So let's go back over here to our display—that's pretty much the easiest part to start with—and so we need to do is get the context, so we need to use that context and then extract that value—whichever one it is, the first or the last. So let's bring in `useContext`, and we'll drop it down here into display and we'll give that `StoreContext`, and now it's basically telling us as unused, so let's go use it. So let's replace this empty string with that store—referenced by that value—but it's also telling us that that could be `null`. So the way that we can assert that it is not `null`—we know in this context that it is non-null, we've set it up here—it's never going to be the `null` that we initially gave it, so that's fine. So all we need to do is just put in a bang and that basically tells TypeScript "hey, it's cool, it's not null." So that's good. Now let's do the same thing up here in text input, and we can just use this code for the value of that input, and then we need to make an `onChange`, and that `onChange` is going to have to call `setStore`, so let's bring that in. And let's implement that `onChange` so we get the event and we can call that `setStore` with the current store contents—that's why we destructure a store there—so we get both the first and last from the store, and then we overwrite just the first or last depending on what we're looking at. So let's hit save and now let's try it out, and wouldn't you know it—it works. How cool is that? Super easy. You teleported state all the way from app down to anywhere we want to use it in the tree—so in this case the text input and display. But of course it has this updating problem—so I go over here and I type again, yep, the whole app re-renders because we have state that we declare up here and anywhere where we set state, we are going to re-render anything from there down.

### Does Memoization Help?

Now we can do a little bit of an optimization by memoizing some stuff, so let's try that. Let's bring in `React.memo` and then we can memoize a couple of components—we can memoize `FormContainer` and `DisplayContainer` and `ContentContainer`. And that helps a little bit, so now just the app and the fields themselves and the displays themselves—those update a little bit better, but not great. But do we really want to memoize this? Um, I don't think so—seems like a lot of overhead to do, and I think it's better to go because it's high speed data with an entirely different approach.

### Creating A Ref-Based Fast Context

So we're going to call that fast context. So let's go back out and go with directory and then recursively copy that `simple context` into a new directory called `fast context`, and we'll bring it up. Okay, looks like it's doing good and it's exactly where it was before. So let's go over and edit on that. Here's our `app.tsx` from the fast context, and let's do some things first—let's get rid of those `memo`s because we're not going to need those. Let's see, now it has that same behavior it did when it started. Okay, awesome. So what's the approach here? What's the strategy? The strategy is that we can't use `useState`—we've got to have a way to hold our data at the top level but in a way where when it updates it doesn't automatically cause a re-render pass from there on down. So could we use `useReducer` for that? Nope, the reason being that `useReducer` has the same semantics as `useState`—when you change the state, everything from that point down re-renders. Can't use that. So what we could do is we could use refs. Now `useRef` associates some data with a component, but when that data changes it doesn't force a re-render—sounds good. Let's change up `useState` to `useRef`. So now we have store and the value of store is in `store.current`, and when we set `store.current` it just doesn't do anything—it just sets that current value and then that's it. So good, but when we set it, how do we know we've set it? How does text input get alerted that things have changed? How does the display get alerted that things have changed? So what we need to do is we need to essentially create an entirely new communications mechanism between this store data and these components, and what I would recommend is we use a pub/sub model. It's a pretty good pattern—seen a lot of good use over the years. So let's have it so that the text input subscribes to the store and when that store changes it gets a callback, and then same thing for display, and so the only things that actually would update when the store changes are the text inputs and the displays—which is exactly what we want. So sounds like a good model. It's a bold strategy, Cotton—let's see if it pays off for them. So what do we want out of here? So coming out of `useStoreData`, we're going to want a way to get it—get the current store—we're going to want a way to set it—set the current store—and we're going to want a way to subscribe to it. So let's go and figure out what those three things are. It's gonna be an object, and it's going to have a getter, so that getter is going to be a function that returns first and last—that object we have. It's gonna have a setter that's going to take that (we'll use an object as a parameter) and then return `void`. Now I'm seeing we're repeating ourselves here—we know DRY—so don't repeat yourself. So let's go and specify that as a type and then reuse it. And then next we need a `subscribe` function, and the current hotness in subscribe functions is that you give it a callback, and then the subscribe function itself returns to you a function which is your unsubscribe—it's a really clean approach to doing subscribe and unsubscribe. So that's what we've got. And then lastly, I do want to make this a little bit easier to use, so I want it to be where when I set, I don't have to give it the full object—I can just give it part of the object, like if I just want to set first, I just give it an object with first. So what I can do for that is I can say that we want a `Partial<Store>` which means that you can send me any parts of the store and it makes them all optional.

Okay, so let's start building this out. So we're not gonna return this store; we are going to create a getter, so let's do that. It's just a function that's going to return the current store. Now this is a custom hook, and when you build custom hooks I recommend that anytime you're building a function that you're going to return out of a custom hook, that you wrap it in `useCallback`. And the reason is that you don't know how the consumer of this custom hook is going to use this, and they could put that get in a dependency array, and what's going to happen with this `useStoreData` is anytime it's rerun, it's going to give you a new `get`—if I just return this out of here, every time `useStoreData` would get run, then we would get a new reference to `get` every single time, and we would trip any dependency arrays down the line that depended on `get`. So the way that we can get around that is we can use everybody's least favorite hook—`useCallback`. Why is it everybody's least favorite hook? I don't know—I love `useCallback`; I think it's great. So I'm going to wrap this into `useCallback`, and then we need to specify a dependency array. Now this is going to be evergreen—it's never going to change that `get` is always going to remain the same because this store reference is always going to remain the same—`current` will change, but that's okay because `get` is just going to dereference store and so that's fine—it'll just return the most recent value of `current` every single time. Okay, so now let's do our setter, and again we use `useCallback` and then we'll just set the store to be everything that is in the store currently plus whatever you give us—so any override. So if we just want to set first, just give us first and we'll take the last that we had before, and again we'll use an empty dependency array because we're getting value coming in so it's not stale, and `store.current` is never stale because we're dereferencing off of the store reference. Okay, so that's our setter, and now we need to subscribe. So our `subscribe` needs to have a list of subscribers—let's use `useState` for that? Nah, because if we use `useState` again we would get into that refresh cycle. Now that would only refresh four times because we're only going to get four subscriptions from the two text inputs and the two display counts, but still we don't want that. So let's use a `useRef` for that—since we really don't need it. So let's try the `useRef`. Okay, so let's say that we have a subscriber list, and we'll use `useRef`, and now we could use an array for that, but if you were to subscribe with the same function multiple times, you would get multiple instances in the array which you then have to delete, so it's kind of a pain in the butt. So the easiest thing to do here is to use a `Set`. Now a `Set` is just like an array but you can only add the same value once, so the first time you give me a particular function reference for callback—give it to me 10 times—I'll just have it in the set once. So that's good. So let's use a `Set` for this, and that `Set` is just going to be a set of functions that return `void`—that's it. Now let's create a `subscribe` method, and it's just going to add the subscriber to that list of subscribers, and then it's going to return an unsubscribe method where we delete that callback from that list. And again we use an empty dependency array because again nothing is going to change here over time—the subscribers reference is always going to retain the same value. Okay, so let's bring in `subscribe` and we are good. Okay so TypeScript is happy—our output here is matching our description there. So cool, we got our `useStoreData` and that's great. Let's take a look down here—our `StoreContext` is good—now we're returning out that `get`, `set`, and `subscribe`—or no? So let's do ourselves a little bit of a favor and create a provider here, because I'd rather that than actually have to do this `StoreContext.Provider`. So let's go down here and make a provider, and we'll take some children, and then we will return a `StoreContext.Provider` with the value of the store, and we can just take that and put that in there. All right, good, cool, and we can take that provider and just drop it down into here. Oh, and we can also get rid of that `useState`—I should have returned to replace that with the `useStoreData` from before—my bad, it was the same thing. Okay, so we got our provider, it's good, and now the only problem is that these `useContext`s are looking for the old style—they're looking for the store and then the setStore. So let's go and create a new custom hook called `useStore` that will return to them this store value and then the setStore, but it'll use the `get`, `set`, and `subscribe` to connect to that. So let's create `useStore`, and first it's going to get that `StoreContext`—and you know what, let's put a conditional in here to say if we don't have a store, then we'll put up a nice little error message "Store not found". And so what do we want out of here? Well, we want an array, and that array would have a store as the first element and then the store setter—so it's going to take the partial store and return `void`, just like this setter up here. So in fact, actually we could just do something like this: we do `store.get` to get the current value, and then we pass along `store.set`—the only problem is that the getter in this case just gets once, so we're going to get the current value and then that's it—anytime you update nothing's gonna happen. In fact, let's actually try that. So let's go over here to `useStore`, drop that in there, see if I am right or I am wrong. Okay, let's try it—so I hit refresh, yeah nothing happens. So updates go in but nothing comes out—it's like our roach hotel. Okay, so we need to go and subscribe to this now. The easiest way to subscribe to this would be to have `useStore` have some state in it—which is fine, because `useStore` is going to be local to the text input or the display, so having state in it is fine—and it'll just have the initial version of that get, and then with a `useEffect` it will subscribe to the store, and then when the `useEffect` unmounts then we will unsubscribe. Cool, okay so let's try that. Let's add in `useState` and `useEffect`. So down here we need to first store the state, and we'll give it the initial value of that store, and then we'll do our `useEffect` where we will subscribe to that store. So we will return out of our `useEffect`—which we will run just once—the return from the `subscribe`, which is in turn itself an unsubscribe, so that's the cleanup function—is the unsubscribe—and then the function we give it—it'll be a function that when it's called will do a `setState` on the new value of the snapshot, and then this state we can just drop in here where the store—I get—and it's not working. So why is that? Well, let's go back over here and do a little diagnostics. Okay, so we have our list of subscribers—we can subscribe. Okay, so when we do our `set`—which is the only time we change the state—we're not actually calling those subscribers. So let's go do that. In fact, let's move this up here and then let's call using `forEach` and call the subscribers. Okay, looks good, let's give it a try—oh, look at that, that is nice. Okay, that's perfect, I love it. All right, so that's really good, but we can actually do it more easily.

### Porting to `useSyncExternalStore`

And the reason is because down here in the `useStore` we do this `useState` and this `useEffect`—there's actually a new hook in React 18 called `useSyncExternalStore`, and it's meant to do exactly this—it's meant to subscribe to some data source—any data source will do—and then when that subscribed data source says "Hey, I've changed", it will go and get a snapshot from that data source and store it locally. It basically is exactly this code. So why do we need to rewrite this? Let's go and use that. So let's do `useSyncExternalStore` here, and then we can immediately get rid of our `useState` and our `useEffect`, and we can replace those with a state getter—calling `useSyncExternalStore`—and then we give it our `subscribe` and our `get` from our store. Now let's try it out—that is neat, I love it, that is great. Okay, so that's much easier, but we still have the issue—so we still have the issue here where we type into first—let's do it nicely, right? And as we're typing into first, everything lights up. So when I type in J, right, what we should see is just first and the first down here light up, and yeah, it's obviously not a big deal in this case—there's only four—but if you had a really big store with lots of different fields in it, you would have lots of updates. So not great. So how do we do that? Well, what we need to do is we need to have each one of these components basically tell this `useStore` hook "hey, I'm only interested in first or last."

### Adding Selector Support

So given a store, I just want the value that I'm interested in—first or last—and the same thing down here, and then coming out of this instead of being the whole store, it would just be the field value, and we wouldn't have the whole store. So let's get rid of that—I made that a partial—and then we'll have the same thing down here, and there, but of course we don't actually support this, so let's go and build support for that. So we got to go over here to `useStore` and take a parameter—we'll call it `selector`—and we'll take the store and return—well, we don't know at this point actually, but let's just say for example it'll just be `any`—we'll put `any` there because that's going to be the output—if this is going to be the `any` but now we need to implement on this. So what we need to do is instead of just giving us back the whole snapshot, we need to give it a function which will give it our selector—sub-capturing of that snapshot—is that a word? Sub-capturing? I think I just made that up. Okay, so we've got our selector—we're getting that stuff—and let's see if this works—it does! How cool is that? That is awesome. So now our updates are optimal and the only thing that changes when I change first is first. How cool is that? But the field value of `any` is pretty lame, I gotta give you that. So what we can do is we can capture the output of that selector—the type of that—and we call that, say, `SelectorOutput`, and then we can say that this is going to be `SelectorOutput`, and the way that we enable that is we make this function generic, and now whatever comes out of this selector is going to be the type of what comes out of that array. Let's take a look—this one is selecting out a string—I'm going to do Command+K Command+I here—it should say we are a string. Cool, so now we are tip to tail type safe. All right, so there we go—a very fast version of context. But of course, if you want to use this in your project, I'm guessing you probably don't have a store that has a first and last string in it, so wouldn't it be great if I were to give you a version of this that's generic that you can use on whatever store you want? Well, heck yeah, so let's do it.

### Making Fast Context Generic

So what I'm gonna do is I'm going to go back over to our console, I'm going to stop that particular server, go back up a level, and we've got `starter`, `simpleContext`, and `fastContext`. Let's go and have `fastContextGeneric`, and that is going to be a version that has a `createFastContext` function that will take any data structure that you want as an initial value and give you back everything you need to drive that the way that I've shown. So let's recursively copy that directory, and then start it up and hit refresh, and we are back to where we started—good. Okay, and now I'm going to go into that directory and then go into my `app.tsx`, and so we really want to do is want to basically take everything from here down to about there and turn that into its own thing—its own function—this `createFastContext`, and we'll just call it `createFastContext`—that works. Okay, so copy that and I'll create a new file—we'll call it `createFastContext` and we use `.tsx` because that provider component has some JSX in it, so we need to use `.tsx`. Let's paste that in there, and so we don't know what the type of store is, so let's get rid of that and we need this new function—so let's export a default function and we'll call it `createFastContext`, and we'll take an initial state, and we'll call that store, and we'll specify that store is a generic, and we can take this implementation and just drop that into our function. Now we get an initial state and put it in there for that initial state—cool. And so now we have this local set of functions again—`useStoreData` which we really only need internally here—we've got the `useStoreData` return type again pretty much used internally—we've got the `StoreContext` which we have handily wrapped in our own provider, and then we've got `useStore`, and really what we want out of this is just this provider and this `useStore`—those are the only things that we use over in the app itself. So let's return those. And now I've got this handy dandy little `createFastContext` function—cool. Let's go over here to the `app.tsx` and try it. So let's get rid of literally like, wow, most of this stuff—so let's get down here to the text input—bye bye—and then import `createFastContext`, and then call it with our initial value—start off with John Doe—sure—and then get the provider and the `useStore` derivative. Okay, let's try it out—awesome. Okay, oh that is really cool—that is really, really slick. Okay, let's just make it equivalent to what you'd get normally.

Well, there you have it—an ultra fast context-based state sharing solution using just the hooks based right into React, and as you can see it's pretty sturdy. Now of course I don't think you should use this for low velocity data again—like the user ID or the theme or things like that where it moves really slowly. I think basic state sharing using context is fine, but if you want a state sharing solution between disparate parts of the tree where you're going to have high velocity updates, I think this is actually a pretty good solution. So give it a try. Of course, if you have any questions or comments, please put that in the comments section down below, and if you like this video, hit that like button, and if you really like the video, hit that subscribe button and click on that Bell and you'll be notified the next time a new Blue Collar Coder comes out. Thank you.

---

## How to Optimize Rendering Performance in React.js?

You have a lot of components in your React app, and you're passing props around from parents to children to lists and so on, and everything seems to be working when it comes to the app logic. But then you start to realize that the app becomes sluggish for some reason, or maybe you use React DevTools and notice how a lot of components get re-rendered for no reason. In this video, I'm going to show you how to fix exactly this issue, and we're going to learn a lot about optimizations in React. If you're curious, let's get started.

All right guys, before we dive deep into code and start optimizing our app, I would actually suggest going to React documentation to see what they actually recommend us when it comes to optimizations. So in the docs under Advanced Guides, we have this section called Optimizing Performance, and there they give different techniques on what to pay attention to when it comes to optimizations. And this section is what we're going to be focusing on: how does React re-render its children and how does it decide to do so. I would actually suggest going through this content to be familiar with it.

Now going back to our example lab, I gotta say that it's unfortunately not performant. We have this state in the parent, and we're rendering three children boxes with input fields. As soon as I start typing something, it's going to propagate back to the parent and update the state. But look at these re-rendered numbers. These are simply random numbers that I put there, but as soon as I start typing in one of the boxes, all three start changing. It means they're being re-rendered. To kind of prove that, we need to have React DevTools installed, and I have it. And I'm gonna go to the Profiler. In the Profiler settings, I'm gonna turn on this checkbox called Highlight updates when components render, and now it's going to give us a really nice representation. So I start typing something. As you can see, all three boxes have highlighting. It means the components are literally being re-rendered every time I type a letter. So obviously that's not good. Why should other components get re-rendered when I'm typing only in one of them?

Let's go to the code. In the code, our parent component is called `App`, and it holds the state for three items that are being looped through. The loop is here, and we are creating an `Item` component and passing different props to it, such as `key`, `id`, `value`, so `id` is here, and we're also passing `value`, and we're also passing a handler function as a prop. In the `Item.js`, which is basically the child, we have this rerender that I told you about, but we also have this `onChange` function, which is going back to the parent, and we then fire `changeValue` function, which basically updates the states with this `setItemValues`. So there we `map`, we look for the exact same `id` that triggers the input change, and we're updating its value. Pretty simple so far, right? So let's take a closer look at what's happening here. So I'm gonna start changing the value in the middle box. So as you can see, the state also changed, but apparently it triggers re-rendering in two adjacent boxes. Why? Why is one of the objects changing, and we are re-rendering all three objects, meaning all three items here? Well, one of the most common misconceptions about React is that it's not gonna re-render children unless these three props have not been changed. In fact, that's not true. As long as the parent gets re-rendered, it re-renders all of its children recursively. So that's what's causing our performance issue.

To alleviate that, we can use this `memo` function. So we simply wrap our component in `memo`. `memo` function simply memoizes this component. Memoizing means that it's going to remember what the previous prop was, and if it didn't change, then it's not going to re-render our `Item.js`. And we imported it very simply. And I think that should fix the problem. Let's go back to the app, refresh, and start typing again and hope that it works. Well, I start typing "example," but you see that the components are still getting re-rendered. Something is wrong here. I wonder why. So it means one of these props still changed. So the parent still changed one of these props. But why? It should have been memoized. Well, let's dig deeper. Let's go to the Profiler again and now turn on this thing under Profiler, and it's called Record why each component rendered while profiling. Very self-explanatory. Let's start recording, and as we record, I'm going to change the value in this middle box. So I am editing. And let's stop the recording and see what we have. So we have these three boxes that have been changed. So let's start from the middle box. Why did this re-render? So props changed: `value`. Obviously, I changed the `value`. All right, makes sense. And `onChange`. Let's look at the first box. Props changed: `onChange`. That doesn't look right. And the same here.

So going back to the code, it seems like this `onChange` prop got updated although these two guys are fine. So let me explain why. When the state in the parent gets updated, React recreates the whole component. Basically, it re-renders it. And whenever it gets re-rendered, this `changeValue` function gets recreated. So imagine it's recreated. How does the child know that this is the same function that was passed before the re-rendering? It doesn't. That's why we need to make sure that it somehow stays in the memory. Well, not literally in the memory, but keeps the same reference. Well, for that we can use the hook called `useCallback`. It works very similar to memoizing, so `useMemo`, although it doesn't work with usual props, but it works with functions. So I'm gonna import `useCallback` now, and what we do is we simply wrap our `changeValue` function with `useCallback`. Okay, something is wrong. There's a yellow underline. Let's see. Did you forget to pass an array of dependencies? Well, apparently `useCallback` works very similar to `useEffect`, so it expects an array of dependencies. In our case, we don't have any dependencies. We simply wanted to kind of memoize the function, so we pass an empty array. And now let's get back to our app, and we're gonna be typing again. But first, clear the console and let's change one of the boxes. And editing. And as you can see, the re-render numbers are not changing, and also there's no outline in other boxes, meaning React DevTools does not recognize any re-renderings anymore.

And that was it. I hope you enjoyed the video, and if you did, please give this video a like. It's going to help me a lot. And if you are interested in optimizing your JavaScript code as a whole and you want to find memory leaks in your apps, make sure to check this video out. It's gonna be interesting, I promise.

---

## How to Optimize Performance in React.js?

Optimizing performance in React is a topic that has been covered very extensively ever since the inception of React itself. I mean, if you do a quick search on how to optimize the performance of your React application, you're going to find a bunch of videos, tutorials, and guides on how to do it and how to follow the best practices to keep the performance optimal. The thing is, however, React is not the same as it was many years ago when a lot of these guides were created, right? React has evolved, and naturally so. Now we're in something that we call modern React, right? Where it's no longer just a simple client-side-focused library to build user interfaces. It now extends much more than that. It goes on the server. We have new APIs. We have new ways of doing things. And a lot of these performance optimizations that previously were the most important are no longer. So in this video, I want to give you updated information on how to improve the performance of the modern React applications. In this video, I'm only going to give you a couple of tips that are going to be super important, but I've also gone ahead and compiled a free guide of a bunch more equally important tips that I'm offering to you completely for free. To get it, the only thing that you have to do is join the Import React newsletter, which is completely free, and it's great value. If you use the first link in the description below, as soon as you join, you're automatically going to get sent the performance optimization guide. So, if you want the guide, click the first link in the description. Now, let's get into the video, and let's talk about performance in modern React.

### React Compiler

All right, so let's begin. Let's talk about performance optimization in modern React. The first tip that I'm going to give you is the one that is the simplest to set up while having the biggest value that you can have across the board, no matter what kind of application you are building, and that is going to be to install and integrate the React compiler into your application. The React compiler, if you somehow haven't heard about it already, is essentially a way for you to not have to write useMemo, useCallback, to not worry about memorization across your entire application anymore. The React compiler is a simple thing that you can integrate into your application that is going to do all of these things for you automatically, and you don't have to worry about it at all.

Now, this is really important because if you look at other performance guides, right, before we had the React compiler, the first thing that they would always tell you would be to memorize your things in React. Memorize components, memorize values, and memorize functions, right? Use things like useMemo, useCallback, and so on to prevent unnecessary rerenders because that's a huge bottleneck if you don't do it correctly. With the React compiler, this same concept still applies, right? You still want to memorize things, but instead of you doing it yourself, you let the compiler do it automatically for you across the board, right? So, that's a huge benefit. Also, something that is not talked about enough is the fact that this does it automatically for you, right? It's code, right? It just scans your entire project and applies it, and compiles it basically to automatically memorize it behind the scenes. Because it does it automatically for you, that means that it will do a much better job than you could possibly hope to do, usually in most cases, right? Because the reality is, when you're writing useMemo and useCallback, it's actually not that simple.

Using these things, using these hooks, requires you to know and understand what memorization is, when it makes sense to use useMemo and useCallback, because you shouldn't use them all the time, and also understand the trade-off because using these is actually not free. And in some cases, if you use them incorrectly, you can actually reduce the performance. And then not only that, right, even if you know how to use them, maybe you might forget in some places, right, which is totally normal and totally expected. Or maybe the code changes at a later point, and now the useMemo is no longer valid, and you forget to change it, or it's not obviously apparent that you have to do that. Right? These are all things that could slip through the cracks if you do it manually. But if you use the React compiler, you have none of these problems because it's an algorithm, and it essentially applies it to all of your code without you having to even worry about it.

But there's also another benefit of using the React compiler that's actually not talked about enough, which is that the React compiler is not going to work. It is not going to memorize and optimize your components if you're not following the Rules of Hooks. Right? So in React, we have this thing called the Rules of Hooks, if you haven't heard, right? Which basically restricts how you're able to use hooks in the way that you're able to basically code some parts of the components. For example, right, you can only call a hook at the top level of a component, right? And you cannot call a hook conditionally, or you cannot call a hook, for example, in a for loop or inside of the JSX of the component, right? These are rules that, as React developers, we have to follow.

Now, the thing about these Rules of Hooks and just rules in general is that not everyone actually follows them because they're not strictly enforced. Yes, you might have ESLint in your application that is going to warn you whenever you're not following a specific rule. But React would still, in some cases, not in all cases, but in some cases, work even if you're not following the Rules of Hooks, right? For example, if you're not providing every single dependency in the dependency array of a specific hook, that is a recipe for introducing bugs in the application and also reducing the performance of the application. The Rules of Hooks are there for a reason. They make your application better, and they make it follow the way that React was essentially intended to be used. And so what we have here is that previously, if you weren't following these rules, well, that was on you. You would have reduced performance, and you would have some extra bugs in your application. That's on you to deal with them. Now, the compiler is actually going to bail out of optimizing that component if it finds and detects that you're not following the Rules of Hooks, which basically means that the React compiler is now forcing you, if you want all of its benefits, to follow the Rules of Hooks. It will tell you, it will scream at you if you don't. And it's going to wait until you fix it, and then only once you fix it and you're properly following these rules, then it will continue to actually optimize the component. And this is great because it reduces bugs and it increases performance, and it's honestly a no-brainer.

Now, the second performance tip that I'm going to give you is, ironically, to move things outside of React whenever possible and whenever it makes sense. So, what does that mean? What does it mean to move things outside of React whenever possible? It doesn't mean to ditch React and to use something else, right? That's not what I'm saying. All the haters, you can comment as much as you want. That's definitely not what I'm saying. What I'm saying is that React is made to build user interfaces, right? It's a library. It's a JavaScript library that helps you build user interfaces, and it excels at doing that. But when building user interfaces, there's often a lot of different things that come into play, right? For example, data fetching. To build a user interface, usually you would need to fetch data from someplace that is not going to be hosted in the application, right? So data fetching is something that we add on to building user interfaces rather than use to build user interfaces. And these are things that are not part of React directly. It's about those things that I'm talking about to try to move them outside of React whenever possible and whenever it makes sense.

And here's why. Let's actually use data fetching because it is a really good example. Let's say that you have an application, you have a user interface, and you want to display some data that you're fetching from an API. Now, there's multiple places that you could fetch that data. If you choose to fetch that data in React, that means that you're fetching it inside of a component through useEffect or React Query or something similar, then that has a couple of drawbacks. The first drawback is that you essentially force the user to download the entire JavaScript bundle with all of the JavaScript code necessary. That is all of React, that is all of the libraries they're using, in the case of React Query, for example, and have them download all of that before they can even begin to fetch some data in the first place. Obviously, that's inefficient, that's slow, and that can be avoided. So, that's one thing, but then the second thing is that by fetching your data inside of your components inside of React, you're actually polluting the React component with data fetching code, right? Because to fetch data, you need to have the code enabled. Either you're doing this in a useEffect, which honestly you shouldn't—at least do it with React Query—but even then you have to handle loading states, you have to handle error states, you have to handle optional chaining everywhere inside of your component because the data can be undefined, and you also have multiple rerenders as that whole data fetching process is happening, right? So this is inefficient, especially if it can be avoided.

Now, how do you avoid this? How do you make this much more performant? Well, you would use a navigation library or a framework if applicable. If you're using a framework, use a framework. If you're using a navigation library, use a navigation library. Usually, the way that navigation libraries work is they're going to have a place for you to run some code before the component is even loaded. Oftentimes, before the JavaScript bundle of that component is even loaded in the first place. That is the place where you want to actually fetch your data and run all of your logic to provide the data rather to the component that is going to consume it. Usually, that's going to be a loader, which is a function that you can run asynchronous code in, fetch all of your data, and then provide it to the component. This has a couple of benefits, right? First of all, you can actually load the data that the component actually needs at the same time that you're loading the JavaScript bundle for that same component, right? So it's actually faster for the user. And second, you can use that same loader, and you can use the navigation library or the framework to actually handle your loading states, your error states outside of the React component, right? A lot of these libraries integrate really nicely with Suspense. You can show a nice fallback spinner, right? Some UI until the data is loaded, and then once your component actually has the data—or rather, once the data has been fetched—the component can then be rendered and can have it guaranteed that the data is going to be there. Which then means that your component is simply just going to access the data from the loader, right? Directly from the function or using the cache from React Query, for example. It no longer needs to worry about any rerenders, no longer needs to worry about loading, no longer needs to worry about undefined or anything like that. And then it can just do its job, which it's really good at, which is to build the user interface using that data. Right? And doing it this way, fetching your data inside of loaders has a bunch of other benefits, right? It keeps your components super small, super easy to understand and to maintain, right? The code for them is really simple. And if you also follow things like the Single Responsibility Principle, which basically means you make extremely small components that only do one thing, then you can actually build applications at scale super easily without having any sort of spaghetti code. And honestly, it's such a small thing to do, right? Because if you're building user interfaces, usually you would want to have different pages, right? There are few applications that only need to have one page with all of their content, and so you're going to be using a navigation library anyway, right? So just use it for what it's good at, right? Put the data fetching in there and let React focus on what it is good at, which is to build user interfaces using the component model.

And also, I just want to remind you I only used data fetching here as an example, but there are other use cases where this also makes sense. Essentially, what you want to do is whenever something is not directly related to the user interface, move it outside of React as much as possible. Another example is something like state management, right? If you have complex client state management, put it outside of React. Use a state management solution like Redux or Zustand or something like that.

### Server Components

Performance optimization tip for modern React is going to be to try to use server components whenever possible. Now, I know that server components, right? Not every developer is liking them currently. I know that there's a lot of drama around that. I don't want to get into the drama. I just want to focus on the benefits that server components can add if you use them correctly and if you use them the way that they were meant to be used. Because the thing is, server components do require a different mental model of how React works, right? That's the whole point of modern React, right? This is now React on the server, and it's completely different from the client, right? There's no more rerenders, there's no more hooks, there's none of that. And actually, there's no more JavaScript, right? In terms of what gets shipped to the user. What gets shipped to the user is the actual HTML output of the function that was the component, right? Because components are functions, right? So that's a function that runs on the server, can be asynchronous, can do all kinds of cool things, and then returns some HTML that is then sent to the user. That's kind of the simplest way to think about server components.

And actually, those are the very reasons that server components offer better performance in your React applications, right? So the fact that a component can actually run on the server means that all of the JavaScript and all of the dependencies and all of the things that it's needed to actually compute its output, the HTML, can run on the server and does not have to burden the user, the client, with all of that. That means that on the server you can have any expensive libraries, you can do any expensive code that you want to. It's your server that is going to handle that. And whatever output that function produces, that's the only thing that is going to get sent over the wire to your actual users. So from a user perspective, that is really performant because they don't have to download a JavaScript bundle. They don't have to wait for all of that to load, right, to download all of these dependencies. The server does everything and just returns the simple HTML for the user, right? So that's already a huge benefit for server components.

But that's not all, right? Because server components actually run on the server, there's no concept of rerendering, right? They don't rerender. How can they rerender? Because they're on the server. There's nothing to rerender. The only thing that the user sees is HTML. So by the point that the user actually sees the HTML, React is kind of no longer there. It was run once on the server, at least usually, and that's it, right? They just get HTML. I know we're all used to basically having all of these rerenders and stuff like that because we've been working with client-side React for all of these years, but running on the server, there are no rerenders, which means that it's more performant, right? There's nothing that you can really shoot yourself in the foot with and have expensive rerenders or have infinite rerenders because that just isn't a problem in server components. So, it is more performant. So, it is better for performance.

Now, this doesn't mean that you should go and completely get rid of all of your client components and convert all of them to server components because that doesn't work. That would not be efficient, and that would break a lot of your application. Because when you think about it, right, because we have server components, right, we have no JavaScript bundle. We have no rerenders. So, we also don't have any of the React features like hooks, for example. We don't have any concept of state, right? We don't have any concept of effects or memos and stuff like that. All we have is HTML. And the truth is applications need state. We need to run effects, right? We need to have all of these functionalities that are interactive. We need to listen to events, right? A button click, the user typing on an input. These are foundational parts of a web application, and you cannot go without them. Right? So it's not about converting everything to server components, but rather using a mix of both server and client components and actually using each one for what it is good at. And that's where a lot of people unfortunately struggle with server components because, again, it is a skill that you have to learn, and it is a different mental model, right? You have places for server components, places where it makes sense, and then you have places for client components. And orchestrating them together is a difficult matter because you have to learn this new mental model, and you can shoot yourself in the foot very easily as well. And you can actually, unfortunately, too easily run into worse performance if you're using server components the wrong way, which kind of contributes to some of the drama and some of the pushback of many developers on server components. But if you truly learn and take the time to adapt this new mental model, I promise you, you will see the value in server components, and you will actually get performance benefits of using server components if you use them correctly, in the right way, and also in the places that they should be used, and leave everything else to the client.

And finally, the last point that I will leave for this video because it's getting quite long already. And again, there's a full document in the first link in the description with a bunch more of these equally as important, totally for free. So, just make sure to get on that.

### Transitions

Transitions in React are essentially ways to mark state updates. So, we're now back on client-side React, where honestly a lot of these performance optimizations actually matter. And it's to basically mark state updates as transitional, which means that they can be interrupted if something else has higher priority and should update earlier. And this is usually done through the use of the useTransition hook, which basically will give you two properties. It will give you back an isPending property and then a function to actually start the transition. And then what you want to do is you basically want to wrap your state update, right? The set function that is going to update your state. You want to wrap it in that startTransition, and that is going to mark the transition as being interruptible. And this is huge because we didn't always have this for the entire existence of React. This is a relatively new thing. It's not new in React 19, but it's relatively new in the grand scheme of React. And essentially what this allows you to do is to really decide which state updates are important and which aren't.

Because in a React application, some state updates are more important than others. For example, typing on an input, right? If a user types on an input, you want that update, the actual value of the input, you want that to be instant, right? You want that to be priority. However, the thing that the input might update, right, as a result of a different value in the input, for example, the search results, right? That is less important, right? Because you want, if the user types something, you want the input to respond immediately, and you can delay the actual updating of the search results because they're less important than the actual input. And this is huge for performance because it plays into the perceived performance of your application. Right? So how a user perceives the performance of your application, which ultimately is the only thing that really matters, right? That's why a lot of these applications use really clever and really cool tricks to hide some parts of the application just to make it feel a little bit better for the user, right? Which ultimately is real performance because if the user feels that the application is faster, it has better performance, then your application objectively has better performance. And transitions are a great way to do that.

And unfortunately, in a lot of the codebases that I see and that I review, I don't see this hook and this concept being used that often. So, no wonder why people are complaining about performance in React, right? Because they're not using the tools that React gives you to actually improve that performance. So, if you haven't used transitions, do an audit of your app. Look at some of the components that you're actually using and ask yourself if transitions are a good approach here, right? Go in the React documentation. If you don't know about transitions, look it up, read up on it, get some knowledge, and then figure out if it makes sense for the specific use case, the component, the field, the input, whatever you're using, to use a transition if you're not using one.

So there you go. These are four of the most important performance optimization tips in modern React. Right? If you use all of these four, you're going to see significant improvements in the performance and perceived performance of a React application. Right? If you add the React compiler, you're going to see the biggest improvement for the least amount of effort. Putting things outside of React whenever possible does require more effort, but has huge benefits. Server components arguably have the most effort required because they require you to adopt a whole new mental model. But again, there's value, and there are benefits from doing that. And then transitions are something a little bit smaller, not to be used everywhere, but still very valuable and can make a significant impact.

So, if you want the full list of all of the other performance optimization tips, once again, all you have to do is join the Import React newsletter, which is my newsletter all about React, which is of great value anyway, and it's completely free, using the first link in the description down below. As soon as you join, you're automatically going to get the document of all of the other super important performance optimizations that every React developer has to know.

So, that's it for me. That's all that I had for this video. If you've enjoyed it, of course, leave a like, subscribe. My name is Darius Cosden. This is Cosden Solutions. Thank you so much for watching, and I will see you in the next one.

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

## TypeScript + React.js vs. Rust + Yew

On the Rust side, we have Actix, a Rust web framework that is extremely fast—actually blazingly fast. Yew, a Rust framework for creating front-end web applications using WebAssembly, and it uses Rust, which is blazingly fast and was everybody's favorite in 2016, '17, '18, '19, '20, and '21. On the Node.js side, we have Express.js. Yeah, it's fast and react-efficient, at least they say. Yes, we're doing it: TypeScript versus Rust, server-side rendering front-end frameworks. Wait, wait a second. I'm not in my front-end attire. Much better.

Yes, we're doing another performance video. It's actually based on a video I did right here, in which I talked about how I would love to see full-stack frameworks only in Rust and not using JavaScript all the time. I personally do not like JavaScript. I think I have JavaScript fatigue. I think I've seen enough JavaScript for everybody, and so I would love to do something different. I would love to be able to write my front ends and my back ends in a single language, and the one that seems to have the most opportunity to do this is Rust.

Now, the results of this may actually surprise you, and there are two parts to these results, so it's gonna get a little bit even more surprising towards the end.

We built a pretty simple front end in both React and Yew that can scale based on the URL. So as you can see, I have a five here; if I turn it to a one, you can see there's only two elements per block. If I put this into, say, 30, you'll see that it does a ton of elements per block. And the reason why I did this is I wanted to really be able to test how much workload based on a URL can the server do, and so this gave me a really easy way to control that. So that way I could do, say, a hundred concurrent requests with a depth of three, with a depth of five, with a depth of ten.

And like I said, I'm gonna be testing the server. I do find that to be the more interesting of the two things to test. We all know that the client is gonna be slower in WASM versus JavaScript right now; there just hasn't been the invested amount of energy in it, and there's some limitations that make WASM a bit slow when, say, communicating with external APIs. But I do believe a lot of that will simply go away as more of the community adopts WASM and more of the focus becomes on the performance and integration. The same thing was said about JavaScript not too long ago, so things can change even if they don't seem possible in this moment.

So the experiment is actually pretty simple. First, we just create a server—it's going to be either a Node.js or Rust runtime—and of course, I call into it with a render depth and girth. Girth... girth is my favorite unit. Now obviously, what I can do is I can make parallel amounts of requests: 25 out at any one time, up to 100. It's actually pretty incredible to do this with Rust. I was pretty shocked.

I had Benny—yes, this Benny, who's terrible at chess but writes fantastic Rust—help make this test client so that way we're really optimizing and making as many requests as possible, and truly load-testing this server. Now, every single request to Node.js or Rust will actually measure the amount of time it was SSR rendering, plus we'll keep track of how long did it take us to, say, request 25,000 renders of this page, and then with that information, measure how many requests per second we were able to achieve with 25 parallel, 50 parallel, 100 parallel, 500 parallel record connections... connections, yeah.

Now you're probably saying, "Just give me the data. I want to see how much better is Rust. How much better is TypeScript?" What if TypeScript is better? You don't even know yet. I'll give you a little hint: the data's gonna be like, "Oh, that's interesting," and then I'm gonna follow it up with a little bit of something extra.

But before we keep on going, I do want to say something really, really quickly. Our boy Shy Ryan wrote an Elixir version, and if you want to see that Elixir version, I need this video to reach 5,000 likes. That's the only way I'm doing it. If you guys are engaged and you want to see an Elixir against Node or Rust version of the exact same application, you better be slapping and tickling that like button. All right, let me expose to you my data. Basically fast.

So I broke the data into two major categories: one, the SSR time, and two, the RPS time. Of course, we have Yew versus Node. I probably should have said React instead of Node, but you know, just deal with it. All the timings right here are in microseconds. Of course, obviously, this is requests per second over here on this side, and the one, the three, the five, and ten represent the depth.

Now remember, if you forgot already because you have a bird brain—now, if you forgot already, the depth means how many elements per each one of those squares will be rendered. So at a depth of 10, approximately 320 elements will be rendered, whereas at a depth of one, about 32 elements will be rendered.

As you can see, Yew is faster, but it's not a lot faster. It's somewhere between 240 to about 174, and it seems to kind of start approaching a number right here, right in this category. So not even 2x as fast.

But that number is a bit deceiving. The reason why is that 6.6 milliseconds right here for Node is 6.6 contiguous milliseconds running the Node runtime, right? That means no other JavaScript can be executing at the same time. Whereas with Rust, the 3.8 milliseconds is actually interleaving many requests at the same time, so it disproportionately affects RPS. So the 174% faster does not mean the RPS is 174% faster.

Looking at the RPS, you can see that it's not the same. So for a depth of one, it wasn't a huge win. So if you're just doing 32 elements—which, I don't know of any site that's just doing a very few amount of div tags, right?—it's... it's... it's not incredibly faster. But it... it did keep rising and being faster as we created more and more elements. The wins were actually rather large. All right, hey, that's pretty fast!

And for those of you who like graphs, here you go. It's not a great graph. Like I said, it's kind of disinteresting, right? But like I said, there's actually a second part that I find to be way more interesting about this whole Yew versus React thing going on here.

So right now, I'm running my local host with the React server. I'm gonna do a render depth of three, and I'm going to count how many bytes come back from that payload. It's about 12,000. Doing the exact same thing, except for I'm running the Rust server, you'll see that the payload is 15,600. So I think this final chart's actually what is really interesting. Now, what this is is in kilobits per second transferred. You'll notice that Yew does a significantly higher amount of bits transferred per second based on depth, whereas Node doesn't really increase that much beginning with a depth of 1 up to a depth of 10.

To me, what this says is that Yew has a huge amount of capability to make this a lot faster. First off, talking with some of the team, there's still some optimizations that they can make that's gonna make this a bit speedier, and then on top of that, they could improve the packet size or the... the payload size. I think with those two things combined, we could see Yew performing 5x better than Node, and for me, that would be pretty dang exciting. That's actually starting to get into the realm of, "Wow, that's pretty awesome."

Node, could you come on in? Yeah, yeah. I would just like to let you know that I'm sorry that you're slower, not as athletic, and honestly, not that good-looking. I'm sorry. Could you gently get the hell out of the startup? Sure.

The win is not as big as I wanted it to be, but I'm still pretty excited about that. I think from here on out, I'll probably be building most of my front ends using, you know, WASM and probably exploring it around with Yew or some of the other front-end frameworks that are available now.

I hope that you guys like this. If you do like this and you want to see some more kind of front-end focused items, I would love to think more about the client garbage collection times and things like that. If you would like to see a breakdown of, say, React versus Svelte versus SolidJS, you need to leave a comment. You gotta like the video, you gotta let me know, okay?

And don't forget, Shy Ryan is really hoping that you like this video enough because he wants to see that Elixir comparison, baby!

Of course, all this was developed again on Twitch, so get in... get in. And Discord is where we tend to discuss the finer details, and the degen army has kind of been a bit degen lately. I don't know what you guys been bringing in, okay? But it's a... it's a little bit filthy.

And of course, I'd like to thank Linode for always sponsoring these types of videos, always giving me the servers to be able to just do this stuff for free. If you want to check out Linode, links down below. I would appreciate it, and you get a hundred dollars of hosting. Think about that. Thank you for watching. My name is ThePrimeagen.

---

## Making JavaScript Multi-Threaded

JavaScript is often referred to as a high-level, single-threaded, garbage-collected, interpreted or just-in-time compiled, prototype-based, multi-paradigm, dynamic language with a non-blocking event loop. But what if we could change one of those words, like "single-threaded" to "multi-threaded"? Believe it or not, we can actually do that thanks to workers in node.js and the web workers API in the browser. In today's video, I'll show you how to unlock massive performance gains by running multi-threaded JavaScript.

But before we do that, let's talk about concurrency versus parallelism. These terms sound similar and they're related, but they're two very distinct concepts. Normally, JavaScript is a single-threaded language, which means it can only take advantage of one CPU core called the main thread. However, this one thread can execute code concurrently thanks to JavaScript's non-blocking event loop.

For example, when you have a time-consuming operation like a fetch call to an API, that code gets executed off the main thread. Then, when it completes, it goes back to the main thread and executes a callback function. A callback function is named that way for a reason—it's literally like saying, "Execute this code, then call me back when you're done." With concurrency, you're doing multiple jobs that overlap over different time periods in no specific order. It's kind of like a restaurant that only has one cook in the kitchen: you might have something on the stove, in the oven, and in the microwave all at the same time, but when it comes to preparing a plate of food, the chef can only handle one at a time.

But now let's talk about parallelism. It's also all about doing things at the same time, but instead, it utilizes multiple CPU cores to run code that would otherwise block the main thread. For the chef in the restaurant, it's like having extra cooks alongside him to prepare multiple plates of food at the same time. In practice, multi-threading is ideal when you have multiple CPU-intensive jobs going at the same time, like looping over a large array or processing a bunch of images at the same time. What it's not very useful for, though, is I/O-intensive work like reading and writing to a database, the file system, or network communication. Because in those cases, you're waiting for the disk or the network to supply the actual data, and the CPU can't do a whole lot to speed that up. So, it's important to keep in mind that multi-threading doesn't just magically speed everything up; it's just a way to distribute work across multiple CPU cores when the CPU is doing the heavy lifting.

Historically, people have criticized JavaScript as a toy language, in part because it was single-threaded, but it's actually been capable of multi-threading for many years. There are libraries like PartyTown that use web workers to run scripts in the background, and that same API is also supported in Deno. But what we're going to look at today is the workers API in node.js. To follow along, simply create an `index.js` file in your editor.

---

### Simulating a Blocked Main Thread

Now, before we get into workers, I first want to simulate a CPU-intensive task that would block the main thread. Let's imagine we have an array of jobs to simulate something that we need to compute. In this case, I'll just populate that array with the number 1,000,000,000 one hundred times. From there, we'll create a nested `for` loop that loops over each one of those jobs, then simply iterates from 0 to 1,000,000,000 until it reaches the end. Totally pointless, but it's good exercise for the CPU.

Now let's go ahead and use the performance module to grab a timestamp before and after this code runs to measure the execution time. Now we can go ahead and open up the terminal, run the node command, and wait. In my case, it took just over 40 seconds to count to 100,000,000,000. And that's a lot faster than I could do it, but not very impressive compared to a compiled language running on multiple threads.

However, contrary to popular belief, JavaScript is not slow when it's just-in-time compiled by V8. It actually performs way better than many other interpreted languages because V8, which is built with C++, compiles it to machine code before executing it. Performance will vary based on your machine, and in my case, I have an Intel i9 processor with 8 physical cores, but because it does hyper-threading, we technically have 16 cores to work with.

Just a side note: a core refers to the physical component of the CPU itself, which can only execute one task at a time, whereas a thread refers to a sequence of instructions that can be managed independently by the operating system scheduler. There's a distinction to be made there, but from a practical standpoint, the amount of node.js workers you can run in parallel is equal to the available number of CPU cores, which in this case is 16.

---

### Implementing Worker Threads

Now, to keep this code organized, I'm first going to create a new file called `worker.js`, and we can simply move the loop that does the actual work into it. The goal is to have the code in this file not run on the main thread. We could actually combine all this code in a single file because the node worker module allows you to check if you are actually on the main thread, but I think it's a lot easier to reason about when you put your worker in a separate file.

And back in the main file, I'll go ahead and import the `Worker` class from the `worker_threads` module. Then from there, I'll create a function that takes the array of jobs as an argument and then also specifies the number of concurrent workers or threads that we want to run in parallel. From there, I defined a helper function called `chunkify` that will take the initial array of jobs and then split it into an equal number of sub-arrays so that way each one of our workers is doing roughly the same amount of work. Like if we have 100 jobs and 4 CPU cores, each worker would get 25 jobs. From there, we can loop over each one of those chunks and then instantiate a new worker by pointing it to the `worker.js` file that we just created.

Now, here's where things get interesting: your workers can pass messages back and forth between the main thread. After you instantiate a worker, you'll need to pass the message telling it to get to work, and that message can also include data, which in this case would be a chunk of jobs from the initial array.

Now let's go back into the worker file and see how we can receive that message. By importing the `parentPort` from the `worker_threads` module, we can receive that message from the main thread. The message will contain the data we passed in from the main thread and allows us to execute a callback function to process that data on a completely separate thread, which is automatically allocated by your machine. Now finally, when the work is done, you'll need to notify the main thread, which is accomplished by calling `postMessage`. With this method, you can pass data back to the main thread, or in this case, we'll just simply tell it that we're done, although you could just do `process.exit()` here if you don't want to pass any data.

The final step is to listen to messages on the main thread from the workers. For each worker, we'll set up a listener for the message, at which point we'll know the worker has completed. In real life, though, you'd likely want to collect the data from the worker and do something with it on the main thread.

You might also be wondering if threads can share data while they run, and the answer is yes. There's a channel called *Code with Ryan* that has a great video about this called "Node.js is a Serious Thing Now," but I'm not going to get into it in this video because a long time ago, I tried to synchronize data across threads in Python and I ended up with so many race conditions that the doctors had to amputate my leg.

---

### Performance Results

But now it's time to find out if this showed results in any actual kind of performance gains. The last thing I'll do here is use the node.js performance module to measure the amount of time it takes for all the workers to complete. And now we're ready to fire up the V8 engine.

Remember that first run on the main thread took 44 seconds. So now let's go ahead and run two workers in parallel. Currently, my CPU usage is at about 5%, but that should change after we run this code. We see a definite increase in utilization up to about 15%, and then the total execution time was about 20 seconds—roughly twice as fast as the initial run on the main thread. And that's exactly what we would expect because we're now using two threads instead of one.

But now let's find out what happens when we give it some more juice with four workers. As expected, CPU usage goes up to about 30%, and the execution time is once again cut in half to about 10 seconds. Let's go ahead and double it again to eight workers. Now this time, CPU usage goes above 50% because that's half of our available threads, and total execution time goes down to 6.2 seconds—a definite increase, but we're now starting to get some diminishing returns.

Now finally, let's go ahead and give it everything we've got with 16 workers. This time, the CPU goes to 100% utilization and total execution time comes down to 4.7 seconds, making it a total of 10 times faster than the initial run on the main thread. Now we could continue to add more workers, like say a hundred, but there will no longer be any increase in performance because there's no available CPU cores to use those threads. Everything on the entire machine is completely blocked.

---

Now, to finish up this video, I want to show you a really cool trick related to threads. While this video is playing right now, go ahead and open up your browser DevTools. Inside the console, create a `while` loop with a condition of `true`, and then inside the brackets, just go ahead and do nothing. I'll go ahead and give you a moment to do that because it's important to run this code while the video is playing.

Remember, the browser is also single-threaded, so when you run this code, it will lock up the main thread and the page should become unresponsive. And that means you'll be stuck on this video, allowing me to achieve infinite watch time. I can now tell you anything I want and you'll never be able to click away from this video.

And I'd like to take this opportunity to invite you to become a Fireship Pro member to learn how to do all kinds of other cool stuff with JavaScript. Thanks for watching, and I will see you in the next one.

If you're still here, that means your browser is probably frozen, and I apologize for that. To fix it, all you have to do is unplug your computer and then plug it right back in, or you can right-click on the browser tab and close it, because every tab has its own thread. And if that doesn't work, just leave me a comment below the video and I'll try to troubleshoot from there.

---

## Node.js Is A Serious Thing Now

Over the years, I've found that Node.js is kind of strange in the world of back-end development. Let's say you wrote some code for a back-end API server and you deploy that code to a machine with four gigs of memory and two CPUs. Then, you start receiving traffic to your server over the internet. Now, this is a Node.js server, which means, well, what does that mean?

First of all, Node.js is not a programming language. JavaScript is the language, and TypeScript gets transpiled down to JavaScript. Also, Node.js is not a server; there are plenty of general-purpose apps built with Node.js that have nothing to do with servers. Node.js is a JavaScript runtime environment. It's a thing that executes JavaScript outside of the browser, and most of the time we use it to build back-end applications.

And so, since our app is written in JavaScript, that means it's a single-threaded application. It can only utilize one CPU at a time, which is a big waste of resources. This is why we typically run multiple Node.js processes, each server running on a different port, and for that to work we have to use a load balancer like Nginx. PM2 is a process manager, Kubernetes is a container manager, and then Heroku and Amazon are Cloud platforms, but all of these are solutions to the load balancer problem.

Now, what's interesting is that if we chose just about any other mainstream language, then we can use true multi-threading, meaning your application running on a single process can utilize all of the CPUs on the machine. Also, threads are a lot lighter than processes; they're faster to spin up and they take up less memory, ultimately making your application a lot more efficient. So, it's kind of a bummer that in order to achieve maximum performance with Node.js, you have to spin up multiple processes—or at least that's what I thought until recently.

Alright, ladies and gentlemen, so it turns out that there is a way to achieve multi-threading with Node.js. But I think I should demonstrate first why you would even want to use multi-threading when we have an asynchronous runtime. Right, Node.js is async; it can already handle concurrent requests, so what do you need multi-threading for?

So, here I have a little demo. I have a Fibonacci function, then I have this thing called `doFib`, which is just wrapping the Fibonacci function inside of a Promise. The goal is to make this Fibonacci function asynchronous and make it so that we can invoke it multiple times concurrently. Of course, if you have enough experience with Node, you know that we can't do this, but we're going to try it anyway. Here I have `Promise.all` and I'm running `doFib` 10 times, hopefully concurrently. Then I'm going to print all the values and let's go ahead and see what happens here. So, let's go ahead and run this.

Okay, so we can see it is invoking the function a few times. So, we see that each individual time it invoked the function, it took about 470 milliseconds, and in the end, it took about 4.7 seconds to get it all done. So obviously, it didn't actually execute all of these concurrently; it actually did it one at a time. It did it synchronously. Why? Because in JavaScript, you can't just take a synchronous function and then wrap it in an async Promise and expect it to magically become async. So, this is ultimately the big problem with single-threading: if you do any CPU-intensive calculations, it's going to block the entire event loop, which in turn is going to block your entire app—and that's especially bad in a server environment.

Okay, so this time around we're going to do the same demo, except we're going to use worker threads instead. So, we have our `doFib` function, and so inside of this `doFib` function, we're saying `worker = new Worker()`. We're going to execute `fib.js` and pass in some arbitrary parameters there. We're going to say once we receive a message from the worker, we're going to log that and then resolve the Promise, and once we receive an error, we're going to reject the Promise.

And this is how `fib.js` looks: so, we have our Fibonacci function here, we're getting the result, and we're saying `parentPort.postMessage()`. And so, this is going to send the data from the worker back up to the parent. And so, in terms of the main logic, we're doing `Promise.all` with `doFib` 10 times, same as before. And remember, before it did all of these synchronously—did them one at a time. What we're hoping is that this is going to invoke these all concurrently instead. So, let's run the code and see what happens.

Okay, boom! That was fast. So, it took about one second for each worker to complete; everything was done in about 900 milliseconds as well. So, this suggests that these did not invoke one at a time sequentially; no, they invoked all concurrently. And we know that these all invoked on a different thread of execution because it didn't block the entire app. So there you go, that's proof that worker threads do actually create new threads.

And this is not the same as using `fork`, because when you fork a process, that's creating a whole new child process, which has a lot of memory overhead. It's also very slow to spin those up; if you try to spin up a bunch of processes on the fly, it's not going to be very performant. So, this is pretty awesome—the fact that we do have true multi-threading now. The API is a little bit funny, right? Passing messages around and all that, but it's not really that unusual nowadays. Message passing is kind of a popular way of doing multi-threading.

So, one of the issues with using worker threads is that it's a little bit different than traditional multi-threading. With worker threads, each thread runs in its own context; it has its own block of memory. Let's say you have a one or two-gigabyte buffer of memory and you want to pass that to a worker thread and then perform some transformations and then pass it back to the main thread. That's a lot of data transfer, especially in a server environment. So, what you generally want to do for performance is not necessarily copy the data around, but rather pass ownership of the data around. You want to share memory between threads, and fortunately, there is a way to do that with worker threads.

And so here, what we've done is create a shared buffer, and what we're going to do is fill this buffer with 5s—so `5, 5, 5, 5`. And then we're going to create a worker and we're going to pass in that shared buffer to the worker. The worker is `w.js`, right? And then once we get a message from the buffer, we're going to go ahead and print that buffer. Ultimately, the goal here is that this `w.js` file should mutate the buffer directly without needing to copy it around.

So here with `w.js`, we have the buffer, and we grab the shared buffer from the `workerData` that was passed in from the parent. And then now we're going to mutate that buffer, and we're not going to pass the data back to the parent—we're just going to tell the parent that we're done. If this works, this is the ultimate evidence that we're not actually copying data around, but we're able to mutate it between two different threads. So the goal is that by the time we get down here, the buffer should be `7, 7, 7, 7`. So, it should have started off as `5, 5, 5, 5`, we passed the shared buffer to the worker, then afterwards it's `7, 7, 7, 7`. So, let's see if this works. Let's do it and... boom!

"Buffer before modify: 5555. Buffer after modify: 7777."

So, this is undisputable proof that we can indeed share a buffer of memory between threads without needing to copy that buffer around. And this is a really great thing when it comes to performance. Let's say you want to spin off some worker threads to resize images, create thumbnails, or convert PDF files—or there's a lot of things you might want to do, and fortunately, we can do those in a very efficient way.

So there you go, ladies and gentlemen. Kind of crazy, right? JavaScript is single-threaded, but with worker threads, we can achieve multi-threading, and we can do it in a relatively efficient way. Yes, we've always had web workers on the front end, but to be able to do this stuff on the back end is kind of a new thing, and I think it is kind of a game-changer. I don't think it's necessarily going to replace other languages like Go and Rust and whatnot, but nonetheless, for folks who are already using Node.js in their stack, this is just another tool to help achieve higher performance.

So hey, if you like the video, please like and subscribe, support a little YouTuber like myself, and thank you for watching.

---

## JavaScript Performance Is Weird, Write Scientifically Faster Code With Benchmarking

Node.js can absolutely replicate and, in many cases, match or slightly exceed these performance results in both JS and TS without using Deno at all.

Here is why. Deno is powered under the hood by Google's **V8 engine**. Node.js runs on that exact same V8 engine! Because the underlying compiler, optimizer, and garbage collector are the same, pure ECMAScript execution (like iterating loops, using `Set`, or sorting arrays) will perform nearly identically across both runtimes.

Where runtimes differ is in their native APIs (like file system access or HTTP handling) and their built-in tooling. While Deno has `Deno.bench()` right out of the box, Node.js has fantastic, highly accurate built-in tools to do the exact same thing.

Let's look at how we can implement the exact benchmarking logic from the video using native Node.js features!

### 1. Replicating the Loop Benchmark in Node.js (in both JavaScript and TypeScript)

Node.js has a built-in `node:test` module that supports benchmarking via the `style: 'position'` or native `performance.now()`. However, for a clean, direct competitor to `Deno.bench()`, Node 22+ introduced a native benchmarking utility under `import { bench } from 'node:test';`. Alternatively, we can use the incredibly precise `performance.now()` from the built-in `perf_hooks` module to measure average execution time.

Here is the clean Node.js implementation for the loop comparison.

```javascript
import { performance } from 'node:perf_hooks';

const size = 1000000;
const array = Array.from({ length: size }, () => Math.floor(Math.random() * 100));

function testForEach(arr) {
    let sum = 0;
    arr.forEach(num => sum += num);
    return sum;
}

function testReduce(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
}

function testForOf(arr) {
    let sum = 0;

    for (const num of arr) {
        sum += num;
    }

    return sum;
}

function testTraditionalFor(arr) {
    let sum = 0;
    const len = arr.length;

    for (let i = 0; i < len; i++) {
        sum += arr[i];
    }

    return sum;
}

function runBenchmark(name, fn, arr) {
    const start = performance.now();
    fn(arr);
    const end = performance.now();
    console.log(`${name}: ${(end - start).toFixed(4)} ms`);
}

console.log("Running benchmarks...");

runBenchmark("Array.prototype.forEach", testForEach, array);
runBenchmark("Array.prototype.reduce", testReduce, array);
runBenchmark("For...of Loop", testForOf, array);
runBenchmark("Traditional For Loop", testTraditionalFor, array);
```

If you run this in Node.js, you will see the exact same architectural behavior Jeff explained: the **traditional `for` loop** wins on large datasets because it avoids function call overhead and iterator protocol abstractions.

### 2. Replicating the `Set` vs `Array.includes` Optimization

The faster performance improvement from the video isn't a Deno feature, it's a fundamental computer science concept (Algorithmic Complexity / Big O). Moving from $O(N)$ lookup in an array to $O(1)$ lookup in a Hash Table (`Set`) works identically in Node.js.

Here is how you write that benchmark natively in Node.js:

```javascript
import { performance } from 'node:perf_hooks';

const bigArray = Array.from({ length: 100000 }, (_, i) => `id-${i}`);
const searchValues = Array.from({ length: 1000 }, (_, i) => `id-${i * 2}`);

function benchmarkIncludes() {
    let found = 0;

    for (const val of searchValues) {
        if (bigArray.includes(val)) {
            found++;
        }
    }

    return found;
}

function benchmarkSet() {
    const searchSet = new Set(bigArray);
    let found = 0;

    for (const val of searchValues) {
        if (searchSet.has(val)) {
            found++;
        }
    }

    return found;
}

const startIncludes = performance.now();
benchmarkIncludes();

const endIncludes = performance.now();
console.log(`Array includes: ${(endIncludes - startIncludes).toFixed(4)} ms`);

const startSet = performance.now();
benchmarkSet();

const endSet = performance.now();
console.log(`Set lookup: ${(endSet - startSet).toFixed(4)} ms`);
```

### What about TypeScript?

To run these exact benchmarks in TypeScript without Deno, you don't even need to manually compile them using `tsc` anymore. Modern Node.js versions (Node 22 and 23+) have **native TypeScript execution support** built right in behind an experimental flag!

You can save any of the code snippets above as a `.ts` file and run them instantly like this:

```bash
node --experimental-strip-types benchmark.ts
```

The performance will match the JS execution perfectly because Node simply strips the types and feeds the clean JavaScript directly to the V8 engine.

### The Takeaway

As developers, we sometimes get distracted by shiny new tools. Deno's `Deno.bench()` is beautiful syntactic sugar, but the execution speed comes down to V8. In your studies and your coding journey, keep this in mind: **Write clean, simple code first, measure when you hit bottlenecks, and remember that good data structures win over runtime hype every single time.**

---

## Avoiding Premature Optimization

### Premature Optimization and the Trade-off Triangle

I truly do believe that premature optimization is the root of all evil.

Most conversations about performance are a total waste of time—not because performance isn't important, but because people feel very, very strongly about performance. I tend to think of performance as an element of this trade-off triangle:

- **Velocity:** How quickly one adds new features.
- **Adaptability:** How well the system can change to new requirements.

You might think that velocity and adaptation go hand in hand, and they do, but sometimes one can hurt the other. Focusing on pure velocity means hacking together something as fast as possible, taking the shortest path to the feature—future maintainers be damned. At the beginning, you'll gain a lot of immediate velocity as you hack things together, but as you do this, you're creating a bunch of technical debt which will weigh you down to a halt.

Adaptability is about writing the code in a way to enable changes as new requirements come in. Think creating reusable, extensible components, beautifully crafted interfaces, and configurability. With the right designs, you can increase velocity by reducing the size of changes needed to add new features. But if you make things too adaptable, you also hurt velocity. If you had a crystal ball and could see the future, you'd be able to know exactly which use cases you'd need to design for and also which ones you don't need to design for. But when you build a highly adaptable system that can adapt to a whole bunch of cases that never happen, then all of that just ends up being a big waste of time.

With highly extensible systems, you also hurt performance. Adding lots of adaptability naturally adds more abstraction and indirection in your code, which usually has a negative impact on performance. But this trade-off is usually worth it because of the adaptability it allows.

You might think you always want something in the middle, but I actually believe this depends on the stage of your project. A feature-complete game pushing its final ship date would focus on performance. You might be okay with reducing the velocity of new changes and adaptability in order to squeeze out the last little bit of performance. But when a game is earlier in development, you might focus on getting more features out quickly or building up an extensible system that lets you tweak the game freely.

---

### The PHP Example: Facebook's Scaling Journey

When Mark Zuckerberg wrote Facebook, he did it in PHP. PHP is an awkward language, to say the least, and it gave Facebook a whole slew of scaling issues as Facebook grew. They ended up making a PHP-to-C++ compiler, and later, when that hit a performance plateau, they basically created a dialect of PHP called Hack.

But would Zuckerberg be better off if he wrote it in highly optimized C code to start? No, I don't think so. I think writing in the inconsistent, inefficient PHP was the right move because it meant that he could build Facebook quickly. Once performance became a real problem, engineers went to solve it. If he focused on choosing performance over velocity, it's not clear that Facebook would have taken off, and Zuckerberg wouldn't have had the privilege to visit Congress as much as he has.

So, the key with the triangle is that performance is a problem, but it's not usually the *first* problem, and you should be deliberate about which way you're leaning.

---

### Macro Performance vs. Micro Performance

It's useful to differentiate performance issues into two camps:

1. **Macro performance:** What I think of as design-level performance. These are system-wide performance considerations.
2. **Micro performance:** Fine-tuned performance. This could be looking at the performance of a single module or function.

Premature optimization usually occurs for micro performance. This is typically where someone comments in a code review that you should do X instead of Y because X is faster than Y.

But computers are really fast. I have some Python code that helps me generate the code animations for this series, and that Python code does some horrific stuff. Each character in my code is basically in a big array, and on every frame, I just linear search through it to find the relevant characters. And it still renders me out a video fast enough that it's not worth making it any faster.

At the end of the day, you're writing code to solve a real-world problem, and typically getting to the solution of that real-world problem faster is better than solving the problem slower with faster code.

---

### The Pre-Increment vs. Post-Increment Investigation

Let's look at a few examples of premature optimization.

In C++, there are two operators that both let you increment a variable by one. Proponents of `++i` will say it's faster because, technically, `i++` needs to make a copy of the value, since when it's part of a larger expression, the incrementation needs to happen after the expression is evaluated.

Oh man, this one gets me. You might say, "But Code Aesthetic, if it's faster, well then why don't you just do it? Why don't you just always do `++i`?" Because, sir or madam, think of the precedence! I don't know for a fact that it is indeed faster, and so should I blindly trust Daryl because he thinks it's faster? No, of course not.

So now I need to go through and do a thorough and lengthy investigation into the distinction between `i++` and `++i`. Now I gotta go and disassemble it. I write a `for` loop with the pre-increment operator and look at what it does:

```assembly
; Pre-increment assembly snippet
MOV EAX, [I]
ADD EAX, 1
MOV [I], EAX
```

Okay, here it loads the value from `i` into a register `EAX`, then adds 1 to it, and then puts the result back into the memory for `i`. Okay, seems straightforward. So let's look at post-increment.

And it's identical! You get the same code for both.

Okay, but this is just an `int`. What if it's an iterator? We have a vector, which is just the C++ version of a list, and you can access the elements of the vector through an object that overrides the two `++` operators. The post one would need to make a copy, right?

Well, let's look. Aha, gotcha! Look at the difference between these two long functions. You'll notice that this one calls the function for the post-increment, and this one calls the function for the pre-increment. And the post version of this has four extra assembly lines to make a copy of the iterator, and it calls into the other operator. So you got me—it does cost a little bit more to do `i++`.

Except when you turn on optimization, those function calls completely disappear, and you end up with identical code for both cases. So now the answer is a thorough and totally satisfying *maybe*. We must measure.

After measuring the difference on my MacBook, the speed of the slowest increment is 3.4 nanoseconds. If you notice the little counter below, this is how many worst-case increments have occurred since I started talking about this. Is my increment really going to execute this many times? Is my code going to even ship? What if the startup fails? Spent three hours on this investigation—could have spent three hours building the best dog-walking app known to humanity. Does anything really matter?

So my point with this is that you should ask yourself: is this conversation even worth it? If it brings you joy to figure out which is technically faster, go for it, but I don't think this should end up on a code review because it doesn't matter. Otherwise, I have to go through this whole thing again. I like `i++` because I think it looks prettier, and until someone tells me that we can't ship because our app is too slow, and we've measured that the solution is to change all of our `i++`s to `++i`s, I'm sticking with it.

---

### Function Extraction and Data Structures

This also applies to functions. In many of my previous videos, I've argued about using extraction to help readability. Some have argued that functions are expensive, but rarely has the cost of a function been so significant that removing the function is the solution to a performance problem. And in the rare instance that it *was* a solution, it doesn't mean that it's proof that it's worth the readability loss by default.

A big issue with making performance rules to follow is that often the rules have a lot of exceptions.

Here we have a class that keeps track of the currently logged-in users. Our first implementation just has an array which contains the list of users. Then we have this `loggedIn` method which returns whether or not the user is logged in. It has a simple `for` loop which looks through the list searching for the current user.

During a code review, someone says, "Hey, this thing is slow. You shouldn't just search the list of users like that; it's slow, and you should use a set instead—a data structure that lets you look up unique elements much faster."

But when you measure the difference, you actually find that a set is slower when you only have a few users logged in, which is normal for your system. I'd speculate this is because our integers in the array are right beside each other in memory, and the implementation of a set likely allocates objects in lots of different places in memory, reducing cache hits. But like I said before, until you've shown that this function specifically is the leading cause of your performance issues, go with what's more readable.

So, I do think that a set creates cleaner, more readable, and less bug-prone code, so I'd go with that.

---

### The Path to Proper Optimization

There are so many factors to performance that there's only one way to properly optimize: measure, try something, measure again. Measuring is critical because, like we just showed, your assumptions of what will make things faster can actually make things slower.

You can help form a hypothesis of how to make things better by doing an analysis. Data structure selection by far is the most important, and that's because choosing the right data structure can give dramatically better results over the wrong data structure. When dealing with performance issues, I tend to think in terms of 80% moves first. What are changes that could have an 80% reduction? And often, the only things that can get you that far are data structure changes. Once you've implemented them and measured the difference and still see it's not good enough, then you have to look at the smaller things.

You might not know where to start, and that's where you'd want to look at a profiler. A profiler can tell you what the hot spots of your code are. It can point out functions that are the most expensive.

There was kind of a funny story about Grand Theft Auto V Online. It was so slow to launch that one player, who goes by t0st, wanted to figure out why, even though they didn't have the source code. t0st used a profiler to figure out why it was so slow. It turned out pretty much all of the time was spent parsing and processing a JSON file. A patch to fix just that one part improved the load time by 70%. That's the funny thing with performance: sometimes when things are slow, it's just one silly thing slowing everything down. For GTA V, all someone had to do was look at their data structures and profiling.

Then you just have to start making educated guesses, thinking about how your code could be working underneath the hood and finding ways to simplify stuff. A lot of performance comes from how your code uses memory. Allocating memory, which is done whenever you make a new object or array, can slow things down in critical sections because the system has to find free chunks to put stuff. You'll get a lot of speed for having critical elements close by in memory because things are much, much faster when they're in the CPU's cache.

But again, I wouldn't worry about these things until you know you have a performance problem and have tried other things first.

---

### Summary Workflow

So when you optimize:

1. First, have a real performance problem.
2. Then, measure it.
3. Try to make 80% moves by swapping data structures or moving to a well-known, faster algorithm.
4. Profile and find hot spots.
5. Then, worst case, start thinking about what your code is doing under the hood.

What are some interesting cases you've hit while trying to make code faster?

When a video of mine is getting long, I sometimes cut sections and post them as deleted scenes on my Patreon. For this video, we talked about micro-optimization, but there's a section on my Patreon about macro-optimization strategies if you're curious.

---

## Shortening the Loading Times in Grand Theft Auto V

### The 7-Year Loading Screen

When Grand Theft Auto V came out in 2013, people fell in love with the game basically instantly. But when it comes to Grand Theft Auto Online, well, it took them forever to just get into the game.

After logging in seven years later, the programmer t0st realized it was just as slow as it was on release date. So, doing what any normal gamer would do, they took matters into their own hands.

Gamers are always finding ways to break things—they even made it a competition. Some gamers were able to buy the game to avoid the initial game logos and Rockstar logos, but even though that helped, that wasn't the part that bothered me the most. It was almost always the dreaded screen where you had to be booted into GTA Online after the story mode.

t0st timed six minutes to boot up GTA Online. You could get a degree by the time that booted up! This was very common, too, as most players were waiting between 3 to 15 minutes. If I knew I had to wait that long, I would start cleaning my house.

We can attribute a lot of things to this type of load time, like computer hardware, networking, how much swag your GTA character has—if your computer is a toaster, let's be real, it's gonna take time to load up intense things. However, t0st was noticing it took six times longer to load up online versus the story mode. Of course, this raised some red flags. GTA Online uses almost all of the assets from the story mode, which is already loaded in anyway. What would cause it to be six times longer to load?

---

### Investigating with the Task Manager

Now, if only there was some sort of insanely scientific computing platform where you could see when all of these events were triggered... Oh, the Task Manager! Who would have thought?

Opening up the CPU panel, t0st ran Grand Theft Auto V and monitored the results. What they noticed was that during the first minute, it was easy to see what was being used to load in the story mode stuff. However, after that, it was four minutes of mashing out a single core and doing nothing else. It's like the CPU was on fire! Since the graphics card, disk, and network usage were basically zero, this was setting off some massive red flags—the kind of red flags that go off when there's bad code in the area. I get the same feeling whenever I look at some of my code.

It's worth noting that when you load up a game, a lot of different things are happening. First, your computer could be using your graphics card to render the items easily. Since this is an online game, it could be making lots of network requests to Rockstar's servers to get your awesome collectibles. Not every loading screen is the same, but you know something is loading correctly if most of the computer's assets are being used in synchronization. At this stage, it's safe to say that there was a bad bug lurking around some dark side of the code.

---

### Reverse Engineering A Closed-Source Game

For programmers, especially in the world of game development or computer science, CPU profiling is software that shows the programmer what functions are consuming the most and least percentage of CPU time. Programmers use this to better optimize their code; if they see something that's slowing down, they'll go to that specific function and see what they can do in order to fix it up or make it faster. In almost all code editors or IDEs, the CPU profiler exists in one way or another, helping programmers squash those pesky little bugs.

There is one major issue, though: CPU profilers work when you are working with source code, so it can direct you to the point that is taking so long. What happens if you don't have the source code, however? t0st didn't have the source code or a perfected stack error. It was just four minutes of CPU burning and a dream.

In comes another form of software detective skills: stack sampling (or CPU sampling). This is really the only option for closed-source applications. What you do is take snapshots of what is running at a set time and then create a calling tree so that you can see how long something takes, as well as its following functions.

The author of the blog that I'm basing this video after used one called Luke Stackwalker, which is really old software. Everything about this software fits the old-school programmer aesthetic—the strictly HTML website, the utility-only purpose—it just looks fantastic. Since it was closed-source, you aren't automatically able to tell what each function is, but they have roughly the same function address. As we can see, there were two bottlenecks: one at 55% and the other at 45%.

When a video game, business software, or anything usually comes to you, it comes in a compiled version so that you can't access the source code. A disassembler takes this machine code and converts it into Assembly language. Assembly language is still pretty hard to read, but for the case of reverse engineering, it's the perfect tool to dig into the source code. A disassembler is the perfect tool for modders, hackers, or debuggers.

After popping open the disassembled code, it was purposely messed up to stop reverse engineering from happening. Oh, DRM—when are companies going to learn? You know what, not this video. Fun fact: while t0st was completely reverse engineering this game, GTA Online was still loading!

To avoid this process, `Process Dump` was used, which is a command-line tool for Windows that dumps memory to the disk for you to analyze. What t0st needed to do was dump the memory while it was being used. After putting the machine code from memory into the disassembler, we finally had some answers.

---

### The Two Bottlenecks

#### Problem Number One: The `sscanf` Nightmare

Looking at the disassembled code, we're able to see that at some point, it is using the `sscanf` function. `sscanf` in the C programming language library reads input that you give it. It seems fairly simple, but it actually had some issues in the past. It turns out it was scanning a 10-megabyte JSON file. If you don't know what JSON is, think of it like a big data file similar to an Excel spreadsheet. This 10-megabyte file contained mostly metadata about your Rockstar account when entering the lobby.

However, with the implementation of how `sscanf` was inserted, it was doing something even more crazy. Imagine 10 megabytes worth of data in memory. Then it moves to the next value. It then counts every single character in the 10-megabyte string for every single read of data it goes by, and then it returns the scanned value—just one of them.

Now, this isn't 100% accurate, but a 10-megabyte file is nothing for a computer. 10 megabytes is 5 million words. But imagine this: let's imagine 5 million different values. If you were to read the first value, scan it, and then count every single character in the 10-megabyte string just to return the scanned value, it would seem like sort of a waste, right? Well, this was happening recursively with each individual value. Good to know.

#### Problem Number Two: The O(N²) Array Check

t0st found problem two right next to number one. Here's how it works: after parsing the item, it stores it into an array. It stores it with an unsigned integer and the item itself. Here's the issue, though: before it stores the item, it checks the entire array one by one to see if the item is in the list already or not.

This doesn't sound bad in hindsight, but it's 63,000 entries long, and it adds up pretty quick. With some quick math, you get close to 2 billion checks!

t0st made a little interesting discovery here: each of these items had a unique hash of some sort, so it would have been easier to use a hash map. Think of it like this: with an array, in order for you to compare the items, you have to go from the beginning to the end to see if it's there. I think we understand already how this can make things complicated. With a hash map, imagine if it was instead stored in a bucket that had unique attributes affiliated with it to be easier to find. For example, if I was trying to search for "Lewis", it would be easier to look in the 'L' drawer instead of a gigantic stack of unordered names.

But the truly funny thing is that each individual item that was being stored in the array was already unique. It didn't even have to check the existing array to see if it was unique! So they essentially were just scanning this gigantic array for nothing.

---

### Implementing the Solution

t0st found the problem and even found a way to fix it, but now he needed to work on implementing the final solution. The JSON file is something that clearly can't go away, as it is sending information required to make the game function. So instead of stopping that gigantic file from coming, t0st would wait for an extremely long string and cache the start and length of it. If it was called again within the string's range, it would instead just return the cached value. For the second problem, they just removed the checks entirely, since all the values were unique anyway.

So, a little throwback:

- **6 minutes** is how long it took before.
- When removing the duplication check, it took **4 minutes and 30 seconds**.
- When it was just the JSON parser patch, it took **2 minutes and 50 seconds**.
- With both combined, it dropped to **1 minute and 50 seconds**.

That's a 70% load time improvement. Absolutely insane.

The article that t0st wrote was published in 2021 and went viral across tech communities online—so much so that Rockstar actually found the post and implemented a patch that fixed it in their official system. When tested, similar results were found. Incredible! Even better, t0st was awarded $10,000 for finding this bug. Wow, well deserved.

---

### Takeaways

So, what could we learn from this example? Well, simple little things can make massive performance improvements. I don't know Rockstar's early intentions, but there probably was a time where they weren't expecting to pipe in 10 megabytes worth of data.

Something to note, too, is how companies like Rockstar are operated as a whole. Rockstar would have for sure understood that this issue was happening, but in order to continue growth, financial incentives, or whatever for GTA Online, they were required to fulfill other things that they deemed a priority. The Grand Theft Auto brand is so strong that waiting 6 to 15 minutes for GTA Online wasn't stopping growth, clearly.

The `sscanf` function also calls the `strlen` function, which is something that even t0st didn't see at first—a clear oversight that was not intentional whatsoever. The fact that a passionate programmer was able to discover this bug using disassembling and inserting hooks is incredible. It inspires me to reverse engineer other things.

I highly recommend you check out the full article that t0st wrote; I've linked it in the description below. Also, consider donating some money to him as well—if you played GTA Online, you probably owe it to him anyway for a seriously massive performance improvement. Oh look, we're in now!

Thank you so much for watching today's video. What video game do you want me to talk about next? If you like this type of video where I go behind the scenes of all your favorite software and games, I have videos on Discord and how they store millions and billions of messages, how Instagram stores billions of videos, and much more. I also have a newsletter where I send this directly to your inbox called *The Better Dev*. Make sure you go subscribe. Make sure to like, comment, and subscribe to be a better dev. Peace out, coders!

---

## How I Cut GTA Online Loading Times By 70%?

**t0st** — *February 28, 2021*

GTA Online. Infamous for its slow loading times. Having picked up the game again to finish some of the newer heists I was shocked (`/s`) to discover that it still loads just as slow as the day it was released 7 years ago. It was time. Time to get to the bottom of this.

### Recon

First I wanted to check if someone had already solved this problem. Most of the results I found pointed towards anecdata about how the game is so sophisticated that it needs to load so long, stories on how the p2p network architecture is rubbish (not saying that it isn’t), some elaborate ways of loading into story mode and a solo session after that and a couple of mods that allowed skipping the startup R* logo video. Some more reading told me we could save a whopping 10-30 seconds with these combined! Meanwhile on my PC…

### Benchmark

```text
Story mode load time:  ~1m 10s
Online mode load time: ~6m flat
```

*Startup menu disabled, time from R* logo until in-game (social club login time isn't counted).*

- **Old but decent CPU:** AMD FX-8350
- **Cheap-o SSD:** KINGSTON SA400S37120G
- **We have to have RAM:** 2x Kingston 8192 MB (DDR3-1337) 99U5471
- **Good-ish GPU:** NVIDIA GeForce GTX 1070

I know my setup is dated but what on earth could take 6x longer to load into online mode? I couldn’t measure any difference using the story-to-online loading technique as others have found before me. Even if it did work the results would be down in the noise.

### I Am (Not) Alone

If this poll is to be trusted then the issue is widespread enough to mildly annoy more than 80% of the player base. It’s been 7 years R*! Looking around a bit to find who are the lucky ~20% that get sub 3 minute load times I came across a few benchmarks with high-end gaming PCs and an online mode load time of about 2 minutes. I would ~~kill~~ hack for a 2 minute load time! It does seem to be hardware-dependent but something doesn’t add up here. How come their story mode still takes near a minute to load? (The M.2 one didn’t count the startup logos btw.) Also, loading story to online takes them only a minute more while I’m getting about five more. I know that their hardware specs are a lot better but surely not 5x better.

### Highly Accurate Measurements

Armed with such powerful tools as the Task Manager I began to investigate what resources could be the bottleneck. After taking a minute to load the common resources used for both story and online modes (which is near on par with high-end PCs) GTA decides to max out a single core on my machine for four minutes and do nothing else. Disk usage? None! Network usage? There’s a bit, but it drops basically to zero after a few seconds (apart from loading the rotating info banners). GPU usage? Zero. Memory usage? Completely flat. What, is it mining crypto or something? I smell code. Really bad code.

## Single Thread-Bound

While my old AMD CPU has 8 cores and it does pack a punch, it was made in the olden days. Back when AMD’s single-thread performance was way behind Intel’s. This might not explain all of the load time differences but it should explain most of it. What’s odd is that it’s using up just the CPU. I was expecting vast amounts of disk reads loading up resources or loads of network requests trying to negotiate a session in the p2p network. But this? This is probably a bug.

## Profiling

Profilers are a great way of finding CPU bottlenecks. There’s only one problem - most of them rely on instrumenting the source code to get a perfect picture of what’s happening in the process. And I don’t have the source code. Nor do I need microsecond-perfect readings - I have 4 minutes’ worth of a bottleneck. Enter stack sampling: for closed source applications there’s only one option. Dump the running process’ stack and current instruction pointer’s location to build a calling tree in set intervals. Then add them up to get statistics on what’s going on. There’s only one profiler that I know of (might be ignorant here) that can do this on Windows. And it hasn’t been updated in over 10 years. It’s Luke Stackwalker! Someone, please give this project some love :). Normally Luke would group the same functions together but since I don’t have debugging symbols I had to eyeball nearby addresses to guess if it’s the same place. And what do we see? Not one bottleneck but two of them!

## Down The Rabbit Hole

Having borrowed my friend’s completely legitimate copy of the industry-standard disassembler (no, I really can’t afford the thing… gonna learn to ghidra one of these days) I went to take GTA V apart. That doesn’t look right at all. Most high-profile games come with built-in protection against reverse engineering to keep away pirates, cheaters, and modders. Not that it has ever stopped them. There seems to be some sort of an obfuscation/encryption at play here that has replaced most instructions with gibberish. Not to worry, we simply need to dump the game’s memory while it’s executing the part we want to look at. The instructions have to be de-obfuscated before running one way or another. I had Process Dump lying around, so I used that, but there are plenty of other tools available to do this sort of thing.

### Problem 1: It's `strlen`?

Disassembling the now-less-obfuscated dump reveals that one of the addresses has a label pulled out of somewhere! It’s `strlen`? Going down the call stack the next one is labeled `vscan_fn` and after that the labels end, tho I’m fairly confident it’s `sscanf`. It’s parsing something. Parsing what? Untangling the disassembly would take forever so I decided to dump some samples from the running process using x64dbg. Some debug-stepping later it turns out it’s… JSON! They’re parsing JSON. A whopping 10 megabytes worth of JSON with some 63k item entries.

```json
{
    "key": "WP_WCT_TINT_21_t2_v9_n2",
    "price": 45000,
    "statName": "CHAR_KIT_FM_PURCHASE20",
    "storageType": "BITFIELD",
    "bitShift": 7,
    "bitSize": 1,
    "category": ["CATEGORY_WEAPON_MOD"]
},
```

What is it? It appears to be data for a “net shop catalog” according to some references. I assume it contains a list of all the possible items and upgrades you can buy in GTA Online. But 10 megs? That’s nothing! And using `sscanf` may not be optimal but surely it’s not that bad? Well yeah, that’s gonna take a while… To be fair I had no idea most `sscanf` implementations called `strlen` so I can’t blame the developer who wrote this. I would assume it just scanned byte by byte and could stop on a NULL.

### Problem 2: Let’s Use A Hash Array?

Turns out the second offender is called right next to the first one. They’re both even called in the same if statement as seen in this ugly decompilation. All labels are mine, no idea what the functions/parameters are actually called. The second problem? Right after parsing an item, it’s stored in an array (or an inlined C++ list? not sure). Each entry looks something like this:

```c
struct {
    uint64_t *hash;
    item_t   *item;
} entry;
```

But before it’s stored? It checks the entire array, one by one, comparing the hash of the item to see if it’s in the list or not. With ~63k entries that’s $(n^2+n)/2 = (63000^2+63000)/2 = 1,984,531,500$ checks if my math is right. Most of them useless. You have unique hashes why not use a hash map. I named it `hashmap` while reversing but it’s clearly `not_a_hashmap`. And it gets even better. The hash-array-list-thing is empty before loading the JSON. And all of the items in the JSON are unique! They don’t even need to check if it’s in the list or not! They even have a function to directly insert the items! Just use that! Seriously, what!?

## PoC (Proof of Concept)

Now that’s nice and all, but no one is going to take me seriously unless I test this so I can write a clickbait title for the post. The plan? Write a `.dll`, inject it in GTA, hook some functions, ???, profit. The JSON problem is hairy, I can’t realistically replace their parser. Replacing `sscanf` with one that doesn’t depend on `strlen` would be more realistic. But there’s an even easier way:

1. Hook `strlen`
2. Wait for a long string
3. “Cache” the start and length of it
4. If it’s called again within the string’s range, return cached value

Something like:

```c
size_t strlen_cacher(char* str)
{
    static char* start;
    static char* end;
    size_t len;
    const size_t cap = 20000;

    if (start && str >= start && str <= end) {
        len = end - str;

        if (len < cap / 2)
            MH_DisableHook((LPVOID)strlen_addr);

        return len;
    }

    len = builtin_strlen(str);

    if (len > cap) {
        start = str;
        end = str + len;
    }

    return len;
}
```

And as for the hash-array problem, it’s more straightforward - just skip the duplicate checks entirely and insert the items directly since we know the values are unique.

```c
char __fastcall netcat_insert_dedupe_hooked(uint64_t catalog, uint64_t* key, uint64_t* item)
{
    uint64_t not_a_hashmap = catalog + 88;

    if (!(*(uint8_t(__fastcall**)(uint64_t*))(*item + 48))(item))
        return 0;

    netcat_insert_direct(not_a_hashmap, key, &item);

    if (*key == 0x7FFFD6BE) {
        MH_DisableHook((LPVOID)netcat_insert_dedupe_addr);
        unload();
    }

    return 1;
}
```

## Results

Well, did it work then?

```text
Original online mode load time:        ~6m flat
Time with only duplication check patch: 4m 30s
Time with only JSON parser patch:       2m 50s
Time with both issues patched:          1m 50s
```

$$(6 \times 60 - (1 \times 60 + 50)) / (6 \times 60) = 69.4\%\text{ load time improvement (nice!)}$$

Hell yes, it did! :))

Most likely, this won’t solve everyone’s load times - there might be other bottlenecks on different systems, but it’s such a gaping hole that I have no idea how R* has missed it all these years.

### tl;dr (Too Long; Didn't Read)

- There’s a single thread CPU bottleneck while starting up GTA Online
- It turns out GTA struggles to parse a 10MB JSON file
- The JSON parser itself is poorly built / naive and
- After parsing there’s a slow item de-duplication routine
- R* please fix

If this somehow reaches Rockstar: the problems shouldn’t take more than a day for a single dev to solve. Please do something about it :<. You could either switch to a hashmap for the de-duplication or completely skip it on startup as a faster fix. For the JSON parser - just swap out the library for a more performant one. I don’t think there’s any easier way out. Thank you <3!

### Small Update

I was expecting to get some attention but nowhere near this much! After reaching the top of HN this post has spread like wildfire! Thank you for the overwhelming response :)! I’ll do more writing if something interesting comes along, but don’t expect anything of this scale soon - there was a lot of luck involved. A few people suggested spamming this post to Rockstar’s support - please don’t! I’m sure they’ve seen this by now. Continuing would only bog down support tickets for everyone else. Social media is fair game in my book though. Several HN comments suggested I add a donate button, as they would like to buy me a beer (thank you!) so I’m placing a link in the footer. Thank you for reading and all the support :)

---

- March 15, 2021: Official Fix Confirmed and Bounty Awarded
- Got confirmation from R* that this is getting a fix soon.
- Just got awarded $10k through their H1 in-game bounty as an exception :)) (usually only for security issues).
- Trying to figure out what’s a W8 and how to fill it (lol).
- I did try asking for more technical details but they couldn’t say anything.
- Will do another benchmark on my same old setup as soon as the update is out, I’m sure their engineers won’t disappoint :)
- March 16, 2021: Update Released & Fully Fixed `R*` released the update! Downloaded it and got my first run results - same hardware, same measurement - from `R*` logo to fully online.

Fully fixed! t0st approves! Thanks again for all the coffees, and thanks to R* for taking the time to look into this and the generous bounty!

---

## Making the Bundle Size of the Built / Compiled Website / Application as Small as Possible

### For React.js

Hey friend! That video from The PrimeTime hits the nail right on the head. He's talking about the famous **14kB rule**, which exists because of the TCP slow start algorithm. When a browser first connects to your server, the server sends an initial burst of about 10 packets—which equals roughly 14kB of data—and then pauses to wait for an acknowledgment before doubling the speed.

If your initial bundle fits under 14kB (after Gzip/Brotli compression), it renders in exactly one network round-trip. But as Prime mentions, a standard React library on its own can easily blow past that budget before you've written a single line of your own code.

If you want to compile your React application down to the absolute absolute minimum footprint, you need to attack it from multiple angles. Let’s look at how to get this done.

#### 1. Route-Based Code Splitting

Stop forcing your users to download your whole application on the very first page load. Break it up so they only download what is visible above the fold or on the current route.

```tsx
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./routes/Home'));
const Dashboard = lazy(() => import('./routes/Dashboard'));

export default function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
```

#### 2. Swap React for Preact

If you genuinely want to get close to that 14kB holy grail without rewriting your codebase, swap React for **Preact**. It gives you the exact same Component/Hooks API but shrinks the core library size down from ~45kB to a mere 3kB.

If you are using Vite, you can configure an alias in your configuration file so your build engine swaps them out automatically during compilation:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/react-swc';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            'react': 'preact/compat',
            'react-dom': 'preact/compat',
        },
    },
});
```

#### 3. Audit and Shake Your Trees

Large dependencies are the absolute silent killer of bundle sizes. Ensure your bundler is successfully performing **tree-shaking** (removing dead, unused code).

- Swap `moment` for `date-fns` or native `Intl` browser methods.
- Swap `lodash` for individual utility functions or native modern JavaScript array methods.
- Explicitly check your `package.json` to make sure libraries don't mark themselves as having global side effects if they don't need to.

#### 4. Fine-Tune Minification and Compression

Make your bundler work harder during production compilation. If you use Vite, configure the Rollup asset chunking strategy to keep things strictly organized, and make sure your production web server serves compressed files using **Brotli** instead of older Gzip formats wherever possible.

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/react-swc';

export default defineConfig({
    plugins: [react()],
    build: {
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
            },
        },
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        return 'vendor';
                    }
                },
            },
        },
    },
});
```

### For Electron.js

That video you shared from The PrimeTime hits the nail right on the head. If web developers are sweating over every single byte to beat the 14kB TCP slow-start limit, we desktop developers have an even bigger elephant in the room when using Electron. As you probably know, Electron bundles an entire copy of Chromium and Node.js. The moment you initialize an empty project, you are already looking at a baseline of roughly 130MB to 150MB.

While you cannot delete Chromium itself, you can absolutely trim the excess weight from your bundle to ensure your app is as lean and performant as possible for production. Here is how you can strip away the bloat and get your executable down to its absolute fighting weight.

#### 1. Eliminate `node_modules` Bloat

The biggest hidden weight in production executables comes from bringing `devDependencies` along for the ride.

- **Audit your dependencies:** Make sure test runners, build tools, and bundlers are strictly inside `devDependencies` in your `package.json`.
- **Prune before packaging:** If you use `electron-builder`, it automatically tries to ignore dev dependencies, but you can explicitly use selective file patterns to ensure only the compiled front-end and necessary production backend files get packed.

#### 2. Implement Strict Bundling and Tree-Shaking

Never ship raw, un-minified JavaScript or massive source directories. Use a modern bundler like Vite or Rollup for your renderer and main processes.

- **Minify and Obfuscate:** Ensure dead-code elimination (tree-shaking) is active so that unused functions from libraries are stripped away completely.
- **Avoid Heavy Libraries:** Swap massive npm packages for lightweight alternatives (for example, use `date-fns` or native JavaScript options instead of `moment.js`).

#### 3. Compress Assets and Use ASAR

Electron uses an ASAR (Atom Shell Archive) archive format, which concatenates your files into a single archive file.

It avoids exposing your source code and speeds up loading times, but you should also compress it aggressively during compilation.

Here is a clean, optimized configuration for `electron-builder.json` to enforce high-ratio compression and strict asset matching:

```json
{
    "appId": "com.needle.needle-daw",
    "productName": "Needle DAW",
    "directories": {
        "output": "dist"
    },
    "files": [
        "dist/main/**/*",
        "dist/renderer/**/*",
        "package.json"
    ],
    "asar": true,
    "mac": {
        "target": [
            "dmg"
        ]
    },
    "win": {
        "target": [
            {
                "target": "nsis",
                "arch": [
                    "x64"
                ]
            }
        ]
    },
    "nsis": {
        "oneClick": true,
        "perMachine": false,
        "allowToChangeInstallationDirectory": false,
        "compress": "maximum"
    }
}
```

#### 4. Optimize Imagery and Native Binaries

Multimedia assets take up an enormous amount of space if left uncompressed.

- **Run assets through compression tools:** Pass every icon, image, and audio file through tools like `imagemin` or TinyPNG before building. Use SVG or highly compressed WebP formats instead of raw PNGs or BMPs.
- **Clean native dependencies:** If your app relies on native C++ node modules, ensure they are compiled cleanly and do not leave behind debug symbols or build artifacts inside your production bundle.

---

## React Compiler (Part 1)

Some thoughts on React compiler: a lot of us have a lot of thoughts on the compiler, but coming from Dan, I think these will be very useful. I briefly skimmed this thread when it dropped but I haven't had a chance to really sit and digest it, and there's some interesting bits in here I think are worth digesting because the React compiler is both really simple and an incredibly complex piece of technology that I think is worth diving into and digging in a bit more on what it is, how it works, and why we care. Let's dive in. Thank you Dan as always for making great content for me, it's undoubtedly an impressive piece of engineering that can make people skeptical like how do you trust something this complex? I think it's being received so warmly because its output is easy to understand like almost all YouTube overviews correctly explain the generated code. I did not expect to be sub tweeted in the first piece here. Fair, yeah LOL. If you haven't already seen the code, I would recommend my videos, but honestly Jack Harrington's done an even better job and he has a great video about the compiler where he really dives in and shows what the output code looks like and why we should care. Check out his React compiler in depth beyond React comp video if you want to go real deep on the inner code, but that's not what we're going to do here cuz enough videos about that mine has a bit too.

It's interesting stuff, I'm talk about how we think about it. I think it's about more than debug ability, it's more like you know what the compiler is doing because in principle you could do the same transformation by yourself it's just annoying to think about code this way. Simple input, simple output. To double down on this point, we've already seen the performance wins you can get when you memoize everything properly, we've seen the benchmarks in things like that one JS benchmark everybody loves—the site where all the roads moving around a bunch, the one solid wins accidentally. The interesting piece here is that when you run that same code through the compiler, it doesn't end up being meaningfully faster than the memoized version because it's the perfect simple memoized solution. The issue with building that way is as the code changes and scales, gets bigger, more things are added, things are removed, all of that that model gets worse. It turns out when you're thinking a lot about references and memory and how things are allocated and updated, that building it the first time correctly in a simple example isn't too bad, but as soon as the complexity starts to ramp up, as the requirements of the application grow and things start to change, it gets way worse.

Which is why I think Rust is a bad decision for a lot of projects because if the projects requirements are ironed out perfectly and your goal is to just eke out all the performance absolutely Rust will be a huge win, but as things change over time, as things are maintained over time, as requirements shift, as expectations shift, as the actual things we're building on top of change, having code that is flexible and adjustable as a value in the same way that memoizing all your components and all your hooks and dat sucks. Managing your memory sucks too, just let the garbage collector do its thing, just let the compiler compile your memoization for you. I like the solutions that acknowledge that there is a best way rather than force developers to write everything the best way. What if you just make it close enough and you do that aggressively? That's where we start to see these massive wins and that's what the compiler is doing.

I think React compiler makes React feel a lot more like Go as silly as it is to say because you don't have to manage these things yourself. Can Go code ever be faster than perfect Rust code? No, we don't expect it to be, we expect it to be faster to write, make changes to etc. and to be close enough performance-wise that we don't care. But if you know how that code works, if you know what Rust is doing, then you go to write Go you may be like wow I wish I could see underneath. This is the cool part of the React compiler, you can go look at the output and if you know how that deeper level works you can actually understand what it's doing, but more often than that probably don't even need to.

Another thing that I found interesting was how it treats your existing memoization. It will rewrite your component with your `useMemo` but only if the compiler's memoization is guaranteed to cover the same values that you manually memoized, otherwise it just skips that component. So if you are doing that manual memoization you do think you know better than the compiler, it just throws up his hands and says "hey cool, you do your thing, we got you," which I love. The fact that it doesn't override decisions you did make, it just adds better behavior around decisions you didn't make—that's the magic. If the compiler was making massive changes to the way that your code ran or the behaviors you would expect from it, that would be bad. If you write an explicit decision in your code and then it changes that, that would be bad too. If Go let you manage memory and then overrode the memory management decisions you made later on, that would suck. But if Go just doesn't have you do that at all and it just does a good enough job for you under the hood, no one would care. And we've seen that as even developers like Prime who are massive fans of Rust and how it works are moving to a language that is worse to write like Go because thinking about these problems is just so painful and miserable.

But this is a genius little piece, as Dan says here: "this in my opinion is pretty ingenious, it means that you don't mostly need to worry about regression in your logic like effect dependencies depending on memoization due to the compiler memoizing things differently from how you did, the compiler will just stand aside if it can't match your existing code." Then there's the whole rules of React thing, those rules aren't new but they've always been implicit. The compiler enforces quite a few of those rules statically, which means it's the first time we have something like a linter for React language rules like don't mutate props. Yes, finally! It's actually kind of funny that one of the most underrated wins from the React compiler has nothing to do with the compiler at all, it's the better `eslint` rules that you can now apply to your project because with React compiler if you're not following the rules of React it's not as easy to optimize, it just won't be able to make his performative code so they need to wait for you to more easily see if you are aren't following those rules. The existing rules of hooks only covered hooks and only kind of covered them, the new rules of React `eslint` plugin covers components, covers memoization expectations, it covers so much more, which means that your code is going to be better even if you don't use the compiler if you just follow the lint rules instead.

There's the whole rules of React thing, those rules aren't new but they've always been implicit. The compiler enforces quite a few of those rules statically which means it's the first time we have something like a linter for React language, yeah like don't mutate props. I think people forget that props are mutable, they aren't in strict mode kind of it's a mess, but the fact that this is a thing you could do hopefully most of us realize like don't do that. Like if I say:

`function` parent and I have `const` data, `setData` equals sure I'll even give a first here and we return some child which I'll make here `function` child and this takes in props name `string` cool child name data zero I can make this a `string` array I'll make it names `props.name` zero cool so now we're passing this array of names that we have in this `useState` call here which I should `import` and this is cool and fun we have the parent has this data child names what if I did this:

`onclick` equals names.`push` new name, I need to do props that name is cool what does this code do? We are now pushing the new name onto this object that we passed in, this array that we passed in. The fact that you can do this and React is supposed to somehow magically handle it is absurd, and this might seem like oh why would anyone write that code, I'll show you why they would write that code. Let's say that we put second then first but I want to render these as a list, let's write that list rendering code quick. We have a `div`, we have props.names.`map` we've all seen code like this, we have this data second first, we pass it to the child, the child renders as a list. What if we want this list to be backwards? That seems nice and inconspicuous, right? Right? What's really funny here is that data array here is being modified because we're able to mutate the prop which in and of itself disaster, but we also are calling reverse which intuitively doesn't seem like it is modifying the original array, it is actually changing the array that you started with. The only way to do this code safe would be something like this where we spread props.names and then we reverse it so we have a fresh array instance here.

But this is where React's prop passing breaks down, it's not even a problem with props itself it's a kind of a problem with JavaScript where there's no way to say "hey, just because I passed this doesn't mean you can use it however, do not mutate the thing I passed in." In an ideal world, which believe me I wish I lived in one as a functional programmer, arguments would always be immutable, there would be no way to pass by reference, everything would be passed by value and would not be able to be with in these ways, and I cannot tell you how many code bases I found especially before strict mode where bugs like this would cause everything to break down because every time this component renders it's going to flip the lists order which is just insane, and it's so easy to do this like so easy. Somebody said what if we made it as `const`? Good luck, where would I even put that? If you read only the prop here then we get an error that it doesn't exist on `readonly` `string` array so if I do that, but no one's writing code like this, nobody's wrapping their props with `readonly` I believe me I wish they were but they're not. Strict mode helps with this because it throws a bunch of errors if you try to mutate something that was passed as a prop, it just yells at you for it, but yeah I don't think passing as reference makes any sense in React and I wish it was always pass by value, but since we have to pass by reference because it is JavaScript we need something to make sure we don't mutate props, and with the new lint rules you'll just always get those errors instead.

It's better than a linter because when you fix the rules violations your code just gets faster because the compiler doesn't skip it anymore so we finally have a carrot for writing idiomatic React code which is good for all other features and generally helps avoid bugs. Great, this is another fun underrated fact by saying our code can only be React compiler compiled if we follow the rules means that random people at your company they don't feel like following the React rules because "oh I don't really like React that much and I can do this this other way instead," those people now have a factual reason they're wrong that isn't just vibes that is very easy to point and very hard for them to talk on. The compiler being a target that you can dangle a carrot in front of these types of people makes it much easier to pitch these types of things. Very exciting stuff.

I love this slide from the introduction talk, such a clear proposition: same code but faster. Who doesn't like hearing that? Python devs because it triggers them because they been promised that and not gotten it so many times. But yeah I love this and I will say from my experience with the compiler all the projects I have it running on I've had to make no code changes too which is really really cool. Let's talk about the same code bit. The of React compiler is that all the information necessary to achieve fine grained reactivity is already in your React code, you can see it with your eyes. That's why it felt annoying that React isn't taking advantage of it. This is a very very fair point, it's easy for us to read the code and say hey these filtered songs only change when song changes why do I have to manually tell React hey this only changes when that changes? We can read the code and see just from reading it what it's supposed to be, obviously it should be memoized why do we have to write that every single time? And even with proper fine grained reactivity like exists in other frameworks like Solid they solve this problem differently, you're still being explicit when you do it, but when you're being explicit as you do it the syntax is a little bit better because you just call the thing that you're trying to b instead because there's no such thing as a traditional data value in the like signals tree that exists in Solid, you call the signal to get the data out of it but then you lose a lot of the rendering behaviors and things that make React so nice to work with—not saying Solid is bad to work with is actually very very nice to, but the mental model has to shift in order to get those performance benefits.

What's going on here is that you don't have to make any mental model change at all, the thing that you're looking at is going to be compiled into what it obviously should be doing not what it is doing what it should be, which is a gap to be clear, but I think it's about as big of a gap as `jsx` is. Where does the average React dev know that `jsx` is just calling a bunch of functions in a chain? Probably not, they probably are just looking at it like HTML. Will the average React dev in the future know that this is being wrapped with a `useMemo` call? Probably not, but code is faster anyways. This is why I'm excited because the average React dev doesn't have to care about all of these things, even if you and I can sit here and nerd out about it in a video like this, the average React dev isn't going to watch this video, the average React dev isn't going to give a the average React dev is a thing I have a whole video dedicated to if you haven't watched it already I love that video I wish I got more views watch this one if you haven't. I think it'll be very clarifying in terms of what React devs do and don't expect on the day-to-day, not the types of enthusiasts and lunatics like y'all who watch my videos but the people that you work with at your jobs. There's a huge gap between these things and I think it's important that we acknowledge it rather than pretend it's not real, as such this is cool because for those people it just works.

In order to do fine grain re rendering the library needs to be aware of the data flow, there's a few ways to do this. One way is to wrap the values in the setters like viewer mobex so that you're not dealing with plain values anymore, we really like our raw plain values in React again love this. If we look at Solid JS again, I know I keep using Solid as an example with signals in Solid this might look a lot like a hook, the key is that you don't have to call this in a component you can call it anywhere. But to use first, first isn't a string, first is a function that when called binds a signal to where it was called and returns the value so the magic here is now in this effect whatever signals were called in this `createEffect` will now trigger when an update happens so if we call `setFirst` or `setLast` it's going to rerun `createEffect` because we called first here. The issue is that first now isn't a string, first is a function so we want to pass that around if we want to transform it and do all these other things we have to plan accordingly, we have to build from the place the value was created to the place where it's changed to the place where it's consumed, it has to stay a function or be wrapped accordingly because it's not bare values, bare values are what you render in Solid they're not what you pass around and use in Solid, whereas in React as I showed here I just pass an array of strings I can put `console.log` data here and it just does what you expect.

That won't be the case in Solid, I could do this in Solid and now it will run once and not again unless I all also wrap it in `createEffect` and if I do this in Solid to be very clear this is the difference between Solid and React here: to `console.log` data in React you do this and now whenever data changes we'll console log, to do it in Solid or something similar we have to wrap it with `createEffect`, we have to call data as a function and pass this an anonymous function that then binds a signal to run this `console.log` when data changes. This is nice in a lot of ways because it's very explicit you know exactly how the data is flowing, but it's also hate to say it this way not JavaScript in the traditional sense because we have data and we expect whenever this is reassigned that what's underneath gets run and that's not the case in Solid you have to to bind what runs. It has a lot of benefits, it's the ultimate in performance because you only update when you tell Solid itself to trigger an update, but is nice as that is and it is nice it also comes with DX hits and React has done their best to find a compromise here and they found a very interesting compromise.

Another way to do this is to do what Solid does splitting the code into two phases non-reactive construction and then the reactive template, but then you have stuff like `when` which is yeah a real component in Solid because you can't just do what we're used to which is like `if` data.length is zero return no data, this code can't be done in Solid to do this in Solid I'm going to whiff this because I haven't used Solid recently you'd have to do like `when` condition data link zero data and then another `when` not or like else type components and yes Solid actually has when's fors el's all these things because it's not going to rerun your component ever, Solid runs your component once and then you force updates separately making the average app faster is a really good thing if the defaults lead you to more success then certain problems disappear or they're delayed significantly so in that sense it does have something in common with signals, idiomatic code is the most performant. Thank you Ryan for being one of the few reasonable people about all this. Yeah so we have a show element which has `when` condition and whatever children you pass it it renders and if the `when` condition isn't met then they don't render, but the fact you need a show component in like a four component yeah there's a four component for if you want to do a list so instead of state.list.`map` you would have to do `for` each state.list and then the children implies this behavior, these things aren't terrible these things are uh interesting different frameworks and solutions do this differently but I've always been amused people say that React is the ugliest or whatever because React's the only option that's actually JavaScript where you're just using the value and using `if` statements and for loops and all of these things in your code.

In the Solid example we encode the data flow graph into the structure of our programs at runtime, we use constructors like `when` or as I showed `show` and memo blocks all to tell the computer what the data flow graph actually is. The data flow graph is already in our React code, we can see it: songs flows to filtered songs which then gets passed to the playlist, we see the flow. Why should we have to write more code to force the flow? What if the flow could just happen? We can see the React data flow graph when we look at the code because we have access to the code unlike React itself at runtime. So React approach is more similar to Svelte, analyze the code ahead of time and restructure the output program to have fine grained reactivity. Now we're talking. Also don't we love the acknowledgement from the React team that Rich Harris was actually right all along? Because I think we'll all slowly realize this over time Svelte essentially the following: if previous count does not equal count update counter count; React compiler is essentially this: let `jsx` if previous count does not count `jsx` is this new value else it's the previous value. It's the same principle but with inverted direction in React we return stuff. Yep, good question did Dan go back to Meta? No, Dan can be part of the React team without being at Meta only I think it's like 2/3 or so of the React teams at Meta right now but they're spread all over the industry, stands at Blue Sky there's some people who are at uh all sorts of random places people at Microsoft contributing to React team now, the React team is a much wider set than just people who work at Facebook on React.

These aren't completely equivalent of course, there are many interesting differences that I'm sure folks will dig into. For example consider a case where you have the following `const` n is list 1.length plus list 2.length suppose item moves from list one to list two so both of their lengths have now changed with Svelte's default approach as far as I know which could be wrong here changing the list sets off a reactive chain of changes and the stuff using n invalidates, however n actually hasn't changed if we're going from 2 + 2 to 3 + 1 their sum is still 4. React compiler bails out here because it compares the result n, this has benefits and negatives and leans into the React thing of we like values. If a shallow comparison of these values be it strings numbers those types of things that are easy to shallow compare confirms that this thing hasn't changed it bails out then. Anyway that's the details.

The other thing I wanted to highlight is how projects like this really need the right set of people at a right point in time. There were multiple attempts at building something like this before but it just didn't happen. One interesting piece here that I learned some insight info is that Joe uh Joe Savona ian.js the other JS at Meta, he's a wizard. He got real deep on the React team because he was trying to get Relay stuff working properly and getting Relay working the new React model was so painful that he was ready to rip it all out and like upset about it, then he had enough sit downs with React team people that eventually convinced him that this way was the right way, but he was still upset enough about performance that he ended up building the compiler. But Joe went from frustrated with React for not making it easy to build something like Relay into React, which is the best way to do GraphQL probably ever where actually at like a low level triggers what things should render as a single query, it's nuts and it's super performant, but to get the performance characteristics he wanted React had to let him hook in from outside. They stopped doing that and things like a `useSyncExternalStore` suck and don't support transitions, it's a mess and he hated that so much that he started arguing with the React team, eventually understood and understood so well that he realized the problem wasn't how he was hooking into React it's that he had to in the first place, and a lot of compiler and a lot of his efforts on compiler came from his frustration building data libraries that integrated deeply within React.

I know that the compiler was in the thoughts of React team sits before hooks, but Joe taking over and being the one to really push it was the result of his really rough experience doing these things in the past. Some of the early React compilation experiments were done by true ADM who yeah is Dominic by the way now working on Svelte at Vercel, which is funny for so many reasons because yes Vercel poached somebody from Meta again but not even to work on React stuff to work on Svelte with Rich, but how crazy is it that he was working on the compiler for React for a bit and then ended up going to work on Svelte anyways. Prepack was part of the work he was doing and prepack didn't work out, but it did lead to two things: it led to because prepack showed how hard it is to optimize classes it became clearer what an optimizable API would look like, and also resulted in RSC's which is kind of nuts that their attempts to build a compiler for React led them to building both hooks and server components, just a wild quote. Sebastian had a vision for an optimizing compiler for hooks pretty early on but it was just an idea, nobody on the React team had real compiler expertise and usually compiler people tend to not be deep into UI so it's hard to find someone who would be a good bridge between those two worlds. This is an interesting and valuable point like we've already seen how hard it is to get back in and front of people to get along much less be the same, compiler people are like a new extreme of backend people it's like the next couple steps back. The distance between being a compiler nerd and being a web dev person is just so large, the likelihood that they would be the same person is near zero so finding these people was really difficult.

One of the original legends on this was uh Zan Hang, hopefully I pronounced his name right, he used to be part of the React team, he was working on forget, he gave the original legend presentation showing how magical forget could be but eventually ended up leaving to do his own thing. He's actually he's yeah he's on he's at ByteDance now and good for him I'm sure he is super happy, it seemed like he wanted to be working on like platform and application code more again happy for him, but he kickstarted the compiler and is a big part of how we got where we did with it so huge shout out to him for that. But to go back to what we were saying here, he was the first one to pick up the project, he was excited both about the UI part as well as the compilation part and his work led to a prototype that showed the promise of the approach, the model still wasn't quite right though and it needed some rethinking. The current iteration of the compiler was done by Joe I mentioned before as well as M Zen who is a wizard, Saia who also presented did a really good job and his knowledge of compilers and everything related to them is nuts, also Lauren who I had a lot of good combos with actually both mfet and Lauren were fantastic to talk to and their understanding of these things was nuts, legends and Cassin I'm not as familiar with John I didn't get to talk with him at all at React Conf but I've only heard great things, but this is like one of those rare wizard teams. Usually when you have teams like this they're for building the whole thing like React, to have a team of people this talented this dedicated and focused not building React but building an optional compiler for it is nuts, and these people all have both UI experience and compiler expertise. We didn't have that years ago but these people come together and at the point of their careers they were able to solve this problem. Yep, I don't think this part will get enough attention and I hope it does more, this is as much a miracle of team building and alignment as it is of technology. I would possibly make the argument that assembling this team and leading them to build this is as impressive a achievement as the actual implementation details themselves. This is so cool, love these guys for doing this, it's an incredible project.

One more quick quote cuz I thought this was interesting: "some people say the React compilers are in mission that `useMemo` sucks and that we pivoted in response to the feedback, in reality we had a sufficiently smart compiler in mind the whole time when we were on hooks in the dependency array pattern never would have shipped otherwise." Yeah as Dan said before hooks came out of the research on a compiler, we've always been believers in compilers, React started as just JS for pragmatic reasons so you can just start using it without rewriting your existing stack. This is also why the compiler doesn't rely on any non-JS syntax or even static types, it's ruthless pragmatism. This I'll say is kind of crazy to me, we saw with Flow how powerful it could be to have new like primitives in your language for things like components and hooks and those obviously make optimization easier in Flow than in other things, but they wrote the compiler to not need that because they wanted the compiler to work on all projects especially just JavaScript once. The very first hooks implementation included some extra runtime methods for a compiler to implement conditional hooks like hooks inside of ifs, loops, blocks etc. Obviously we didn't ship this but it's another example of how future features influence our current designs, this is also how they justify the `use server` versus `use server` action thing so as much as I love this mindset I wish they didn't use it to name poorly.

We're big Svelte fans it's they said uh Dominic now works on Svelte and is previously working on the compiler but it's simply untrue that we've never considered a compiler before then, indeed before the React compiler there were several failed compiler efforts like prepack. Sometimes your first second or third attempts just don't work out, when the idea is good there's no other option but to try harder. Love this picture also, this version where you're this guy you're scared of this person who's so close and you end up going through utter for an unknown amount of time in hopes of making your way to the end. "Best compliment I've ever gotten on the team was while failing at least you try hard by Sebastian Markbåge the legend." This is where the compiler stuff gets so nerdy that I don't know what this is so if you're actually really into compiler stuff follow Dan reading the stuff he's talked about here, I'm not paid enough for this I just write JavaScript man.

But I don't want to call out how cool it is that threads like this are happening. There's been this weird vibe that the React team exists in a box somewhere and they just occasionally come out and show us what they're building when it's ready and they don't really talk to us or involve us at all, it's so far from my experience it's absurd. The transparency both talking to them in person and online as well as threads like this kind of just unfurl everything. I can't imagine another team that has this many people depending on what they do that's this transparent about not just what they're building but how they got there, the people that led them there, the things that worked, the things that didn't, the mindset that got them here in the first place. React communicates so much that it arguably is a failure of itself because if you have enough communication out there people can take any little piece of it and flip it in a way that is misleading at best and that sucks, but rather than just be scared of that and go and hide and never say anything they show everything, all of their notes are public even things like the broken super early Rust rewrite of the React compiler they're just in the branch waiting there for anyone to touch. If you go to the Facebook React repo on GitHub this PR is massive—358,000 lines—but there's a bunch of Rust code in here. We have the compiler which has its own JavaScript packages including the new `eslint` plugin and all that, we also have this crates folder because they were actually working on building this in Rust as well so for the first time now there's actually a good pile of Rust code inside of the React repo that's so cool.

Almost every other project company whatever they would have just hid this part cuz it's so early, like could someone correct me if I'm wrong it is my understanding that there's no way for us to actually use vapor in Vue yet that is kind of just like they're working on it but it's not like a thing that I can go find and like grab the source code for, oh no a few vapor here I'll shut my mouth this is public now really good stuff. The reason I bring this point up is that I find a lot of developers be it open source maintainers even like companies working on things they tend to talk about the thing before they're ready to share it, it's very rare you see what I see with React where they share it before even talking about it they just don't hide these things and then we can figure this out and have conversations ourselves ask them questions they'll partake, it's not like they're trying to hide that they tried this with Rust it's just that they don't want that to be the focus of the messaging so they just left it in the repo and went back to talk about the important bits. They're killing it with comms and honestly kind of breaks my heart that people don't see this as positive because it absolutely is. I think the way would be better if more teams operated the way the React team currently does, they're trying so hard to be part of the community to talk about these things and to help us understand not just what they're doing but who's doing it and why they're doing it, it's so so cool and again I have massive respect for everyone involved in these projects and obviously the compilers. Let me know what you guys think, does this make you more excited about the compiler, are you more trusting the React team now? Let me know and until next time, peace nerds.

---

## React Compiler (Part 2)

So, I've been using the React compiler pretty much in all of my projects ever since it came out in beta just a couple months ago. And for the most part, I didn't really run into any problems. I mean, the compiler is kind of advertised as something that you just install and set up in your project and then you forget about it. You never have to think about memoization ever again, right? I mean, before it was called the React compiler, it was called React forget.

But recently, as I was working on my secret project, which by the way, wait list is open, first link in the description, I ran into some very interesting performance problems that shouldn't happen because I was using the React compiler. Essentially, I was having components re-render when they shouldn't because they were supposedly automatically memoized. And actually, it got so bad that it completely crashed my React debugger as I was trying to debug what was actually going on. Now granted, part of that was my fault because I was running this on an AI chat. So every single token I was getting like so many renderers. But still, this shouldn't happen because I was using the React compiler.

So naturally, I started to do some digging and I went online to try to educate myself on the compiler because there had to be something that I had missed, otherwise I wouldn't be having these performance problems. And it turns out that there actually was. What I found is that the React compiler is definitely not something that you can just install in your project and completely forget about memoization. Completely forget about `useMemo` and `useCallback`. You still need to know about memoization. And arguably now that we have the React compiler, you need to understand memoization even more. And in a lot of cases, the React compiler is actually lying to you in terms of what it's making you believe and it's making you think that you are covered when in fact you are actually not.

So yeah, that was a huge rabbit hole. I want to use this video to tell you everything that I found out because this really is important, especially considering the fact that pretty much every single React application moving forward is eventually going to be using the React compiler.

Let's get into the video. All right, let's begin. Now, first I want to give a very big shout out to Nadia Makarevich for this phenomenal article because this is the article that actually made it click for me and made me understand how the React compiler actually worked and what I was doing wrong. She essentially had very similar performance problems with her applications with the React compiler and she went and did all of the work to try to figure out what is actually going on. Now, we're not going to be reading this article for this video. If you do want to read it, there's going to be a link to it in the description. But what we are going to do is we're going to look at this repository over here. She went ahead and created a repository which has all of the different examples with the compiler and without. So we can actually look at them and understand how this all works and what the problem actually is.

So here I have the repository up and running locally on my machine. This is a `Next.js` application running Next 15 with the React compiler enabled. And here we have three links. We're going to go through each one of them one by one. The first one is going to be just to kind of understand how the React compiler actually works using simple examples. We're going to see with and without the compiler. And then these two are actually what I want to get to in this video. This contains the actual problem in a real world example and how we can actually fix it. I promise you this is going to be worth your time. You really want to see when we get to these two links over here.

So let's start and let's go to the first link which as you can see here will be very slow on initial load because we obviously have some performance problems that we need to take care of. So this is what it's looking like. We have a couple of simple cases here, each one showing something with the compiler and without. Now before we start interacting with any of these and actually look at the code, it is important for us to see that the compiler is actually working. So for that I'm going to come here, open up the React DevTools, go here to components, and we should see a tree of all of our components, right? As I scroll down, you're going to see that things are highlighted on the actual screen. And already we can see that the React compiler is in action. You can tell by this memo here with the sparkles. If you hover over this, it's going to say that this component has been auto-memoized by the React compiler. So, we know that it's working. If I keep scrolling down here, you're going to see that as we get to our simple cases over here, all of them are pretty much memoized. We have all of these tags over here that says every single component is memoized. So, that's good. The compiler, at least at the surface, seems to be actually working in this application.

Now, let's open up the code and see what we're working with. So, I'm going to go here to `src`. I'm going to go here to components and I'm going to go here to simple cases and these are all of these simple cases that you see on the screen directly.

So let's first start with simple case one, right? So simple case one is your traditional expensive component that is unnecessarily re-rendering because the parent component is re-rendering. So right we have the simple case one component here. We have this `useNoMemo` directive here at the top which essentially tells the React compiler to skip memoizing this component which essentially is as if we did not have the React compiler running in this project. Here we have a state variable `isOpen`, right, it can be changed from false to true and then we have a button here that is actually going to change that variable. If the variable is open then we're going to show this dialogue here and then we have this very slow component. This very slow component here is purely simulating the actual slowness by just waiting for 300 milliseconds. And then we'll log to the console every single time that this component re-renders. That's how we're going to be able to track if the component is re-rendering or not.

So if you come back here to our project, this is the component here. I'm going to open up the console here and just clear everything. And now we're going to press toggle dialogue. It's going to take some time, 300 milliseconds. And then we have the dialogue here. But importantly, we saw that we had a re-render of the slow component, right? This is nothing new. We've all seen this. This is your classic performance optimization problem in React. Now, in traditional React, if you're not using the React compiler, how would you go about fixing this?

Well, we have to go here to simple case one memo. So, this one is also using `useNoMemo`. So, there's no React compiler here. And the only difference that we have here is that this one is memoized manually by using the very slow component memo which is defined over here by just wrapping that same component in `React.memo`. This is going to make it so that this component is not going to re-render unless its props actually change which in this case because it doesn't have any props that we're passing to it should never re-render.

So let's see how this is working. I'm going to come here, clear the console, maybe make it a bit smaller. We're going to come here to example one memoize manually. I'm going to toggle this. And now you're going to see that this is instant, right? I can press this as many times as I want and it's re-rendering. And it's very simple. And more importantly, we're not getting the expensive re-render inside of our console log, which means that the component is not re-rendering. That's very good. Now, again, this shouldn't surprise you. This is the way that we've been doing things for many, many years before we had the React compiler.

But now we have the React compiler, so we theoretically don't need to do this. The React compiler should be able to handle this case automatically for us without us having to wrap anything in memo. Well, let's see. That's exactly what we have in this case over here. Simple case with the compiler. So here we no longer have the `useNoMemo` directive here at the top which means that the compiler is going to automatically memoize this component. And then we have the very same code but here we're returning the raw non-memoized component directly to see if the compiler will actually do it.

So let's see. Let's scroll down here to example with the compiler. Let's clear our console logs. And here I'm going to press. And as you can see, it does, the React compiler is memoizing the component every single time. And we're not getting any console logs, which means that it's doing the same exact thing as we would have done if we wrapped the component in memo. But now, because we're using the compiler, we don't have to do it. This is great. This works.

Now, let's look at a different example. This time with props, right? Because that was a very simple example. So here we have simple case two. Once again, we're not memoizing this component. We have the same state variable over here, but now we have a function `onSubmit` and then we have a data array here, which is an array of objects. Both of these are getting passed to the very slow component here as its props.

So if we come back here to our application now, you're going to see that as I press, I'm just going to clear this. As I press toggle dialogue, now it's slow again and we're getting the re-render here as well, right? So the memoization is not working, but of course it's not because we disabled it in the component.

Now moving on here to simple case two memo. This is how we would traditionally memoize this component ourselves. So we would also put `useNoMemo` here. And then we would wrap the `onSubmit` with a `useCallback`, right? Passing here an empty dependency array because it currently has no dependencies. And for the data object here, we would wrap it in `useMemo` again so that we have stable references across renders. And then we're going to now use the memoized very slow component. And we're going to pass the same props over here because we memoized it. And because these props are now stable references, we should not get any new re-renders. And let's see. Let's come here. Let's clear. And now we're going to toggle the dialogue. And it works exactly as we expect. We're not getting any new re-renders, which means that our memoization is working. Again, we've seen this. This is nothing new.

Well, now let's see how the React compiler is handling it. So, we have no `useNoMemo` at the top. So, the compiler is using this, is memoizing this component. We're not wrapping the `onSubmit` and the data in any callbacks or any `useMemo` and we're not using the memo component and we're passing these properties here directly to it. Let's see if the React compiler can do the job for us.

So finally we're going to come here, clear once again, and we're going to toggle this and you're going to see that it is fast and we're not getting any re-renders. So yes, it turns out that the React compiler actually works and for the most part so far we just set it up and we didn't configure anything and it automatically did everything for us and we no longer have to worry about memoization ourselves.

Cool. So then what's the problem? Why am I making this video in the first place? Why am I saying that the compiler is lying to you? Well, the truth is these are very simple examples, right? They're simple components, usually isolated components with very simple props. And this is not really representative of a real application which often has a lot more complex code, a lot more hooks, a lot more functions, a lot more components. And that's where the React compiler actually seems to break down. It doesn't actually, but it seems to.

If I go back here to this article, you're going to see that she actually did the work and she tested this on three different apps and these are the results, right? So this first app here is the biggest one which has around 150k lines of code. So this is actually real code, right? She identified 10 easy to spot cases of unnecessary renders. Right? So theoretically the compiler should be able to fix all of those. So first she did an initial health check which is basically just an `npx` package that you can run that basically scans your components, sees which ones can be memoized and which ones can't and if you have any like incompatible libraries. In this case she had 97.7% of the components that could be compiled and no incompatible libraries. Perfect. ESLint just 20 rule violations. That's usually fine. Uh stuff about React 19. We can ignore that.

But then here we go to testing the app. Out of 10 cases of unnecessary re-renders, only two were fixed by the compiler. Two out of 10. What happened? We just saw two cases and they both worked. What's different in a real application?

She did another test on a second app. This app is much smaller, 30k lines of code, and she identified 10 unnecessary re-renders. Out of those 10, again, only two were fixed by the compiler, even if she has still 97.7% of the components that could be compiled. Once again, what's going on?

And finally, app 3 over here. This one is a very small application. She found eight unnecessary re-renders. Initial health check said that 100% of the components could be compiled. So, that's great. And out of the eight cases, only one was compiled. Huh.

So right this is surprising and odds are if you now go and implement React compiler in your own project you're going to get similar results, right, because chances are that your application is not one simple component with one prop and just doing things very simply you often have much more complex code and that's where the React compiler doesn't work exactly as you would expect.

So why doesn't the React compiler work? Why does it only do one out of eight or two out of 10 in most applications? Well, let's find out.

Well, let's now go to the second link over here and let's see what we have. Now, this is a very simple country list application over here. This is meant to mimic a real world application. We're using a couple of hooks that you would typically use in your applications. And let's see how this actually works and how the compiler is doing with an application that is a little bit more real.

Now, for that, we're going to come here and open up the React DevTools again. We're going to go here to components. We're going to press this cog wheel over here and we're going to toggle highlight updates when components re-render. What this is going to do is this is going to make updates. Actually, I should have the console open. This is going to make updates visually on our screen as we're doing things. We're going to see exactly which components re-render, right? So, here we have countries broken. That's a component. We have our table. And all of these components, they're all re-rendering every single time that I type something on this input. This is going to be useful because we can then compare this to the compiler and see how it is different.

So that's actually the first problem over here, right? This one every single time that I'm typing on this input, every single thing re-renders here including all the individual row components here which really they shouldn't because this is bad for performance. So let's see the code and let's see why this is happening.

So this is the country's broken component over here and let's see what we have. So here we have a state value here which is a string. This is the actual value of our input. Then we have this query client over here because we are using query. Then we're running a query here to actually get the countries. This is I believe just returning a static list of countries. Yeah, these are the countries here. Then we have our delete country mutation using `useMutation`. And then on success, we're just going to manually set the query data using the query key. Again, pretty standard. We have an `onDelete` function here which will call the delete country mutation. And this one important is not wrapped in `useCallback`, right? So there's no manual memoization going there. Same thing we have here for the add country mutation. Another mutation and another function to add the country that is wrapping the mutation and then setting the value here to an empty string.

The body of the component is a bunch of `JSX` over here. A header and a paragraph tag. Then we have this table component here which I believe is some, yeah, it's shadcn, right? So we have the shadcn table component here. We have the caption. We have the header. We have the table body. And then inside of the table body, we're mapping over the countries and rendering a row for each individual country. And finally, we have here this input button here at the top with a button that we can actually type and add a new country.

So this is very representative of a real world application component. It is simple, but it's just complex enough that we can actually see some real world examples with the React compiler, right? Oftentimes you have a query, you have a mutation, maybe you have multiple queries, multiple mutations, you have a bunch of different functions in your component and then you have a lot of `JSX` here and you're mapping over things, you're rendering different parts of it, right? This is very representative of something that is a real application. Now, what's going on here? Because we saw the code, right? And if you go back here to our components and actually scroll down here, we're going to see that all of these components here are memoized, right? If I can just scroll down a bit to get to the actual rows themselves. Here we have table row USA. This is memoized. We have table cell, right? This is also memoized. If I scroll down here, all of these table rows here are memoized. The components within them are memoized as well. But if I come here and I type something, all of these table rows here, the table cell, they're all re-rendering. So what's happening? Is the compiler lying to us?

Well, to understand that and to really see what is going on, we have to actually do the work and memoize the component ourselves to actually see what the React compiler is doing because the React compiler behind the scenes is doing the memoization for you. So, if we do it ourselves, maybe we can get some insight as to what is actually going on.

So, here we have a component that I just created. We have countries broken manual memoization, right? So, this is a manual memoization of the same component. So, this state variable doesn't change. There's nothing that needs to be memoized. This query client here as well. This query doesn't need to be memoized because this data here should be memoized by React Query. So you don't have to worry about it. This delete mutation here again should be memoized by React Query. So you don't have to worry about it. But then we have this `onDelete` function which we have to manually memoize over here. And we're passing it here the delete country mutation because that's its only dependency here. Same thing for the add country, right? So we're not having to memoize anything here because React Query should be memoizing this. Then on add country we're going to use `useCallback` here and then pass the actual value here because we are depending on this.

And finally we have the entire content of previously what was table body here. We have to wrap it in a `useMemo` because again the compiler is going to do this. All right. So we have the same code here. All of the countries that we're mapping over, each one, it's really the same code. It's just rendering every single row here. And then we're passing countries here and then `onDelete`.

And then here we have the updated `JSX`. This is still the same. This whole table thing is still the same. What is different is this table body here. We're now using the actual manual memoized component because again the compiler would do this. And then we're passing it here the memoized body that we just created using `useMemo`. Everything is fine. But now we're passing all of these references here which should be stable references. So actually let's see how this works.

So let me just export it here and let's just remove this manual memoization here and then unexport this one just so that we're using the other component and let's see how this one behaves here in our application. All right, I need to put some underscore here or something to yeah to fix it. There we go. So now we have an error here. Again, we're going to ignore this. This is a hydration error. It doesn't really impact us ourselves.

Cool. So now we memoized everything automatically. So now we shouldn't be having any performance problems, any re-renders, right? So let's see. Let me start typing here. And oh, we have the same exact things over here, but we memoized things ourselves.

So what's going on? Well, to see what's going on, let's look at our code and let's see. Did we forget some dependencies? Did we misconfigure something, right? What could possibly go wrong here? So we have our `onDelete` function over here. We are wrapping this in `useCallback`, right? And as long as this delete country mutation is stable, this should be fine, right? So we have this delete country mutation. This is coming from our library. So it should be fine, right? And then the same thing we have here for the on add country, we're using the same `useCallback`, passing it the add country mutation. This body over here, which is what we're seeing render, right? If I go back to the application, as I type something, we're seeing this table body and the table row re-rendering. So all of this is re-rendering.

Well, why is it re-rendering? It has to be because the countries is different. But the countries is purely here a query. So it can't really be different because this is a stable reference from React Query. It doesn't really change. But then we have this `onDelete` over here which I mean that's the only thing that can actually be causing this problem here. This `onDelete` must be breaking the reference check somehow. Well, the only way that this `onDelete` could actually be breaking this equality check here is if this delete country mutation wasn't stable. Right? That's the only point in our application that something can go wrong.

So let's actually go and see the source code of React Query to see if this is actually a stable reference or not. And here I'm just going to go in this article because again phenomenal article, Nadia actually did like a really good job, both the article and the repository. She actually ran into this problem and did the work and went and looked at the React Query documentation, the source code rather, to see exactly what's happening.

So this is the `useMutation` hook, right, officially from TanStack Query, right? So let's see what this is actually returning, right? So here we have the result that is some result here which we're not really concerned about. We have this `mutate` function here, right? That's what we need. We're calling a mutation here. This is wrapped in `useCallback`, perfect. So it is stable, right? It is memoized, perfect. But then if you look here, what is returned is an object that is not wrapped in memo, right? It's not memoized. The `mutate` function is, right? That is a stable reference here because it is wrapped in `useCallback`. But the object itself is not, which means that what we are returning here, this delete country mutation object, is not memoized. It's not a stable reference. So this will change every single render which will cause this `useCallback` to get invalidated every single render which will cause this `useMemo` here to get invalidated every single render. And that's why we're getting all of these renders here.

So then what if we come here and we replace this by just accessing the `mutate` function directly? Call this delete country mutation and then we're going to pass it here and then replace it in the dependency array here by just a direct function which is stable. What is this going to do? Well, let's type now. And now oh suddenly nothing is re-rendering. Wow, that was the problem. And so our problem wasn't that the memoization wasn't working. It was that we weren't memoizing it correctly. We were passing an object here that was not a stable reference and that was breaking the entire memoization across the chain.

So now what would happen if we come here to this initial one with the React compiler and did the same exact thing? So if you come here and then use `mutate` and then pass it to a delete country mutation, the same exact thing here. We just call it directly, right? And that's the only change that we did. Let's come here and let's export this. And then maybe just rename this one as well so we don't have any conflicts whatsoever. Let's come here. Let's put an underscore.

Now what happens if we run this code here? Right now we have done no manual memoization. We just did it through the React compiler. Well, look at that. We have the same exact results. Everything is memoized automatically. Isn't that interesting? So it turns out that the React compiler wasn't actually wrong. It was doing the thing that it was supposed to do. It was the actual memoization, the way that we structured our components that was wrong. And this really explains why she was having such bad results in real applications, right? Results of like eight on two problems out of 10 being resolved, right? And then like one out of eight even. It was because of the way that the code itself was structured. So the problem isn't the React compiler. The problem is the code that we write. And as you can see here, we will only able to understand this by actually doing the manual work of memoization ourselves. So using the React compiler properly requires us to understand memoization and how it works because we need to understand it for it for us to write the code for it to be able to do its job properly. This is very interesting.

Now our code here, although it fixed this part, it still doesn't fix when we add something re-renders. When we delete something, everything re-renders. We're not going to go into that because it's more of the same, right? It's more of the actual memoization code that we wrote that was bad and the React compiler had no choice but to re-render things because we weren't structuring and passing things properly.

If we go back here to this last URL here, this is with everything fixed. This is what it looks like when you kind of fix everything. And we're going to look at the code in just a moment. Here we have no problem if we're actually typing something. When we add something, not much is re-rendering, but as you saw, the individual table rows are still re-rendering. And then if we press delete again, they are re-rendering. They shouldn't technically render because nothing in the individual row changes. But again, we're going to look at what she had to say in this article and also my own experience in my own project.

So if you go here and we open up this country's fix component, this is what it finally looks like. So what she did is she had to extract this country row in a separate component. The reason she had to do that is she was having some trouble with getting this to actually not re-render. And as we've seen, this actually did re-render every single time that we added or deleted a new row. So even this isn't fully 100% working. Then in the actual component, we have the same state, the same query client, the same queries here. So this good to know this is always going to be stable because we're accessing it directly using the data property. But if we weren't, then this would actually not be stable because I'm pretty sure that this is not a stable reference, the entire object that is being returned from `useQuery`. The mutation here is the same thing. We're not wrapping it in any callback. The add country is the same thing. And then the `JSX` here, the only thing that we're doing is we're passing it the countries here. We're just mapping over a separate component. That's the only thing that we did.

But even with this, as you can see, we delete something, the table row is still re-rendering. And she says it here in this article that she wasn't able to actually figure out the solution and that she's out of ideas on how to fix it with the compiler and that it's also enough material for the article already, right? So, fair enough. She wasn't able to figure this out.

And to be very honest, I also wasn't able to figure out one minor thing in my own project. And this is a bit unfortunate because there seems to still be some uncertainty on how the compiler actually works. And maybe that's why it's still in beta. And maybe when it gets fully released as an official version, then maybe this will no longer be a problem and we'll finally be able to have a solution to this last mini country row re-render. But don't let this discourage you. This is eventually going to be fixed, right? And for my case, I actually had to manually wrap a component in memo because the memoization that the compiler was actually doing was not enough for my specific use case.

Now, granted, I didn't look through all of my code, which I probably should do now that I have a good understanding of all of this here. And I'm pretty sure that I return the object in multiple places. So maybe that's kind of one of the issues. But I think that would involve a lot of refactoring, which I don't really want to do right now because I fixed my performance problems by just altering all the other smaller things that I could have done and then just putting that small memo that just wraps that one component to basically prevent it from excessively re-rendering.

But still, all that put aside, if you're using the React compiler in your application, be very careful because things are not exactly what they seem. Right? Again, if I go here to this broken one, right? And I think we memoized it. So it wouldn't really work. But if you go here and you see all of these memo things, it's very easy to think that you have no problems, that everything is automatically memoized. That's why the title of this video is how the React compiler is actually lying to you. Because this is not always true. And you need to understand memoization now more than ever to make sure that you actually make this be true. Because a React compiler is not magic. It's just a tool that does the work automatically for you. But you still have to set everything else up correctly for it to be able to do that.

So yeah, what's the verdict? The verdict is that the React compiler is good and you could technically just enable it because it does just work, right? We saw it just memoizes everything, but you cannot forget about memo. `useMemo` and `useCallback` and you have to know them better before using it.

This was a phenomenal article. Shout out once again, really I mean this to Nadia for writing this article for the repository. This was super great, super insightful. I learned a ton and I hope that you have as well. That's it. That's all that I have for you in this video. If you've enjoyed this video, make sure to leave it a big thumbs up. You can also click here to subscribe or click here to watch a different video of mine. My name has been Darius Cosden. This is Cosden Solutions. Thank you so much for watching and I will catch you in the next one.

---

## Optimizing Lists in React.js

React is the most popular front-end framework and that's for a reason: besides being founded by one of the largest companies on the planet, it's also built around a few key concepts that make it easier than ever to create robust applications. That said, it's not without pitfalls; it's easy to write inefficient code in React, with useless re-renders being the common enemy. Usually you start from a simple application and gradually build features on top of it. At first the application is small enough to make the inefficiencies unnoticeable, but as the complexity grows, so does the component hierarchy and thus the number of re-renders. Then once the application speed becomes unbearable, you start profiling and optimizing the problematic areas. In this video we're going to discuss the optimization process for lists, which are notorious sources of performance problems in React. Most of these techniques apply to both React and React Native applications.

## Starting From A Problematic Example

We'll start from a problematic example and gradually discuss the process of identifying and solving the different issues. So the example is a simple list of selectable items: if you click on an item, it gets selected; if you click again on them again, they get unselected. Now the problem is that the list is visibly laggy: if we click, we have about half a second before the item gets selected, and our goal is to make this list feel snappy. If you are interested in the code, you can find the complete code sandbox link in the video description, so if you want to practice a bit, you can also go on the link and try to solve as many problems as you can before we go ahead. So without further ado, let's dive right into our example. Before getting started, let's first see what this example does. So we first create the array of the items that we are going to use later to be displayed in the list. Then we have an array containing the selected items: so once we select an item, it will be added to this array. We have a function to toggle the selected and unselected items. Then we have a list of elements, and finally we have the list item which contains this expensive operation right here. In this case this method is used to simulate a slow rendering, but in real world applications usually you don't have a single expensive method but rather you have an item that is very expensive to render for other reasons; perhaps they have a lot of children or a complex hierarchy behind it, and so again this is just a simulation, but the techniques we are going to discuss in this video will be helpful also for real world scenarios. Okay so this is pretty much it for the example and the first thing we notice is that in the console there's "Missing `key` prop" – a warning: each child in the list should have a unique `key` prop. Of course this is a very common beginner mistake and that is caused by this list item here. So we are creating a list of items and we are not passing a `key` to these items. So as you may already know, the `key` prop is critical for dynamic lists to work correctly in React; that helps the framework identify which items have changed, are added, or removed. A common beginner's anti-pattern is to use the index as `key` to solve this problem. So as we know, the `map` function also accepts a second parameter that we can use to access the index of the current element. So if we place `key` here and we place the index as `key`, the warning should disappear. As you can see, the example is still kind of working and we don't have the warning anymore because we provided an explicit `key`. Now despite working for simple use cases, this approach leads to multiple unexpected behaviors when the list is dynamic with items being added or removed. For example, if you delete an item from the middle of the list, then all list items located after that item would have a different `key` because we would have shifted all the items by one, and so the `key` of all subsequent items will get a different index and therefore a different `key`. If you're interested about the potential pitfalls, I highly suggest this article – I'm going to link it in the video description – it goes in great length to explain the potential pitfalls of using the index as `key`. Key takeaway here is: don't use the index as `key` as much as you can. Now in general, if you have data coming from a back end, you will have some kind of unique identifier you can use. In this case we do have the `id` property conveniently for our items, so what we can do is removing the index and then use `item.id` and this solves our problem. If for whatever reason you don't have an `id` in your items – and that might happen for example if the items are generated locally – in that case you might not have an `id` out of the box. One thing you can use is generating the client-side ids with a library like `nanoid` which generates short, fast, and very nice unique identifiers you can use at creation time inside your items and then use those identifiers inside the list item. Okay so I think the `key` solves the previous warning but we still have a significant lag when selecting the items. Now that we solved the `key` warning, we are ready to tackle the performance problem. At this stage, using a profiler can help us track down the slow areas and therefore guide our optimization. So that's what we are going to do now. Before getting started, we'll have to open the example in a new window by clicking this button right here so that we can use the profiler freely.

## Profiler and Profiling

When working with React, there are two main profilers you can use: the first one is the browser built-in performance tab, for example in Chrome, and the second one is the profiler inside the React DevTools extension. Both of them are useful in different scenarios. From my experience, the React DevTools profiler is a good starting point as it gives you a component-aware performance representation which is helpful to track down the specific components that are causing problems, whereas the browser built-in performance tab profiler works at a lower level and it's mostly helpful in those cases where the performance problems are not directly related to a component, for example due to an external slow method or a Redux reducer, just to give you a few examples. For this reason we are going to start with the React DevTools profiler, so make sure to have the extension installed. Then you can access the profiler tool from Chrome DevTools profiler. But before starting, we are going to set up two settings that will help us debug this problem further. The first one is going into the settings of the React DevTools profiler, then check "record why each component rendered while profiling", and the second one is going in the performance tab and specify a performance throttling either 4x or 6x. I suggest to do this because it makes performance problems much more explicit, and so if the UI is snappy even with those slowdowns, it means there's a good chance it will be super snappy without them. Without further ado, let's go into the React DevTools profiler, hit record, and then select a few of those items. Now due to the slowdown, these processes will be extremely slow, but that helps us debug these things further. So after selecting a few items we hit stop, and in the top right side right here you see the highlighted components. In short, these are the renders that cause the DOM to update, and as you can see the current one took more than two seconds. By hovering on the various elements, you can see how much rendering time is spent on each of them. As you can see, most of the time is spent rendering all the list items. And every time we select a new item, we still re-render the whole list. Now for each item we are currently spending 20 milliseconds on average, and spending 20 milliseconds on a single item is not inherently bad, as long as the entire operation takes less than 100 milliseconds, the action would still be perceived as instantaneous by the user. Our biggest problem is that selecting a single item caused all the items to be re-rendered, and that's what we are going to tackle right now. A question you should ask yourself at this point is: what's the expected number of items being re-rendered after an action in this particular case? The answer is one, because if we click on an item we only need to update the look of a single item; the other ones won't be affected. So in this case the correct answer is we want one re-render for each selection. But let's say you have a list in which you can only select a single item; in that case you expect two re-renders because if I select an item, then I expect both to unselect the previous item (so updating its UI) but also selecting the new selected item. So in that case we would expect two re-renders. In this case just once. Okay so the first thing we'll try to do right now is preventing re-renders with `React.memo`. Ideally we would like to re-render only the items whose looks are affected by the new selection, and we can do that by using the `React.memo` higher-order component. This one – `React.memo` – compares the new props with the old ones and if they are equal it reuses the previous render; otherwise if the props are different, it re-renders the component. It's important to note that `React.memo` performs a shallow comparison of the props and this must be taken into account when passing objects and methods as props. You can also override the comparison function like this, but I would personally advise against it as it makes the code less maintainable, and we are going to talk about this later.

## Memoizing our `ListItem`

So now that we know the basics of `React.memo`, we can try memoizing the item. So let's create a new component right here: `const MemoizedListItem = React.memo(ListItem);` Finally we can use this memoized list item in place of the previous one. Now we have memoized the list item, so let's go ahead and try the application. We go back to the new window, we refresh, we delete the profiler, we wait for the application to load, we hit record and we start selecting a few items. Now the first thing you immediately notice is that the list unfortunately is still slow. As you can see we are still re-rendering all the items. Why is that happening? So if you hover on the various items, you see a very useful information: "why this render? props changed: `onClick`". This is telling us that the particular items (the list items) are being re-rendered because the `onClick` prop has changed. As we previously discussed, `React.memo` does a shallow comparison of the props by default, which basically means we are calling a strict equality operator over each prop. Let's say we write the comparison operation explicitly, that will be roughly equal to something like this: you see we are comparing the different props from the previous and the new ones using a strict equality operator. `name` and `selected` are compared by value because they are primitive values (`name` is a string and `selected` is a boolean). `onClick` is compared by reference as it is a function, and because we are passing `onClick` as an anonymous function, every time the list re-renders, we are passing a new anonymous function to the `onClick` prop, and therefore we are passing a new callback function. From an equality perspective, the callback has changed and therefore `MemoizedListItem` is re-rendered. If the equality aspect is still unclear to you, let me show you a very small example: if I say `true === true`, the answer is `true` because those are primitive values. If I say `a === a`, the answer again is `true` because we are comparing the two values by value. And if I create a closure – in this case I'll have to use parentheses – this is a closure, and if I say `closure === this closure`, the answer is `false` even though the closures are functionally equivalent; there are two different closures from the JavaScript perspective and so the identities are different. That's exactly what's happening in this particular case: we are passing a new callback to the `onClick` prop and therefore a new identity is received, and the default `memo` behavior is to re-render the items because the `onClick` here is different. Before discussing the best solution, let's analyze a common anti-pattern being used in these cases.

## Antipattern: Custom Memo Comparator

Given that, as we said, `React.memo` accepts a custom comparator as the second argument, we might be tempted to pass a custom comparator like `arePropsEqual` we have right now, which again, as you remember, this is functionally equivalent to the default behavior of `React.memo`. We might be tempted to remove the `onClick` prop from the comparison. If you go ahead and try this approach, you'll notice the list feels snappy now, but there are a few problems: if you select multiple items, you'll notice that we have some strange behaviors – some items are getting unselected and sometimes random items are being selected. This is happening because the `toggleItem` right here is not pure as it depends on the previous value of `selected`. If you exclude the `onClick` prop check from here, then your components might receive an outdated or stale version of the callback, causing all those glitches. In this particular case the way `toggleItem` is implemented is not optimal and we can easily convert it to a pure function – in fact we are going to do so by the end of the video. But my point here is: by excluding the `onClick` callback from the check, you are exposing the application to subtle bugs. Some might argue that as long as the `onClick` callback is kept pure, then this approach is perfectly acceptable. Now I personally consider this an anti-pattern for two reasons: in complex code bases it's relatively easy to transform a pure function into a non-pure one by mistake, and also by writing a custom comparator you are creating an additional maintenance burden – what if the list item at one point accepts a new prop like `color`? Then you'll need to update the comparison operator with something like `prevProps.color === nextProps.color` – so again it creates an additional maintenance burden, and personally I would really like to avoid it, and again if you forget adding the new prop you just added, you are exposing the application to subtle bugs. So again, if possible, stay away from custom comparators in `React.memo`.

## Making Identities Stable (Part 1)

Now if the custom comparator is not advisable, what should you do? And the answer is making the callback identities stable. Our goal is to use the base version of `React.memo` without the custom comparator as it is right now. Choosing this path will both improve the maintainability of the component and its robustness against future changes. For the memoization to work correctly, though, we'll need to refactor the callback to keep its identity stable – this callback right here – otherwise the equality check performed by `React.memo` will prevent the memoization. The traditional way to keep function identities stable in React is the `useCallback` hook. The hook accepts a function and a dependency array, and as long as the dependencies don't change, neither does the identity of the callback. So let's refactor our example to use `useCallback` instead. We want to extract this handler into a separate function, so we'll call it `handleClick = useCallback(() => { ... }, [toggleItem]);` and then what we are going to do is call the `toggleItem` prop that we receive as prop. And we don't know yet what here, and then because we depend on the `toggleItem` function, we place `toggleItem` as a dependency. Finally, what we can do is replacing this anonymous closure with the `handleClick` handler we just created. Now of course we have a problem: previously the anonymous function we had received the `item` during the iteration and it passed it to the `toggleItem` as an argument, but now we are not declaring the `handleClick` handler inside the loop, so we don't have access to the `item` inside `handleClick` – at least as of now. So what we are going to do is refactoring the `ListItem`. Firstly, we change the `ListItem` to accept the `item` prop, and because the `item` itself as we know from the beginning contains the `name`, we can remove the `name` prop because it's now redundant. Okay, and then finally what we do is passing the `item` we received as prop to the `onClick` callback, so we would again create an anonymous closure passing the `item`. As you can see, the `onClick` handler now provides the current item being clicked. Now some of you may argue: "Hey, but you just said we shouldn't use anonymous closures inside React components?" That's not correct: what I said is we shouldn't use anonymous closures inside the list iteration we are trying to optimize. There's nothing inherently wrong in using an anonymous closure right here. Now you could use `useCallback` here as well, but that wouldn't provide any benefit for this particular scenario, so in this case let's stick to the anonymous closure because it's cleaner. So finally we can refactor the `List` component because now the `handleClick` will receive an `item` as argument, and we can use that argument – we can pass that argument to the `toggleItem` function. We save it and, okay, we have a little bug because we don't have the `name` anymore; we can use the `item` and access the `name` from there. We save it and if everything was right – we do have a problem because we didn't pass the `item`, so let's pass the `item` here. Okay, so after saving, what we have if we open the list in another tab is that the items are now working, but it's still slow. In fact if we open up the profiler and record the selections, you can see that we are still rendering the whole list, and if we hover on one of the items we can still see that the reason why the items are being rendered is that `onClick` prop has changed. It means the identity of the `onClick` prop is not stable yet – that means the identity itself of our `handleClick` handler is not stable, so we'll have to work around this issue as well. Before diving into the proper solution, let's discuss another common anti-pattern used in these cases.

## Antipattern: Excluding Dependency Inside `useCallback`

So because `useCallback` accepts a dependency array, we might be tempted to remove the `toggleItem` dependency from here. If we save it and open it up in another tab, you can see that the list feels snappy but we are still suffering from the same stale bugs we saw in the other anti-pattern. So why is it happening? That's happening because we are not specifying the correct dependencies here. Because `handleClick` depends on the `toggleItem` method, then we must specify `toggleItem` as a dependency, otherwise again we are running the risk of using stale callbacks. In this case it would have been a stale `toggleItem` reference, and we are again exposing the application to stale bugs. So always specify the dependencies in your `useCallback`, `useEffect`, and `useMemo` hooks, because otherwise again you expose yourself to a lot of tedious bugs to solve.

## Making Identities Stable (Part 2)

As we previously discussed, the problem with our `handleClick` handler is that the `toggleItem` dependency changes at each rerender, which in turn causes the `useCallback` to change the identity of `handleClick` as well. Our first attempt is to wrap the `toggleItem` with another `useCallback` call, so we wrap it with `useCallback` and we specify as dependency `selected` because it depends on the `selected` state variable. So again we save it, we try it in our example, and it's still slow – so it's not glitchy but it's still slow. Why is that happening? Well, the problem is that our `toggleItem` method as it is right now depends on the `selected` state variable. Every time `selected` changes, the identity of the `toggleItem` changes as well. Now if we want this identity to remain stable, we need to make `toggleItem` a pure function, and to do that we can use `useState` functional updates. Basically you can set a state in two ways: we can either pass the value of the new state, or we can pass a function that accepts the previous value and computes and returns the new value based on the old one. So what we do is wrapping everything in the `setSelected` setter (which is the setter for our `useState` hook) and this setter gives us a parameter `prevSelected` like this, and then we take the existing logic and we adapt it to the new selector. So in this case what we do is: okay, the previous selected – if the previous selected doesn't include the item, then we will return a list with the newly selected item, otherwise we return a list without the selected item, like this. Now because `toggleItem` does not depend on `selected` anymore, we can remove it from our dependency array. So okay, here you have to say `prevSelected` – sorry, right now the `toggleItem` is now pure because it does not depend on anything outside its scope. If we go ahead, refresh the page, and try it out, we can see that finally our list is snappy and it's not buggy. If we open up the profiler and we start recording and select a few items, what you can see is that we are now rendering only one item every time we do an action, and that's exactly what we hoped for – our target was one re-render for each selection, so that's good. We finally got to our goal. I wanted to make another note about these functional state updates, which are critical if you want to optimize React applications.

## What About Complex States?

In this example, converting our `toggleItem` function to become pure by using the functional mode of `setState` was relatively trivial. In real world scenarios, though, things might not be as straightforward. For example, your function might depend on multiple state pieces. So let's say I create another state variable like `isEnabled` and `setEnabled` – `useState` let's say `false` – and then we only toggle the items if `isEnabled` is `true`, like this. So I change it, I place it here, and I say that it depends on `isEnabled` because it currently does – so every time `isEnabled` value changes, your `toggleItem` identity will change as well. In these scenarios, you should either merge both sub-states into a single one so that you can use again the functional state updates, or even better you can use the `useReducer` hook, given that `useReducer`'s `dispatch` function identity is stable. You can scale this approach to very complex states, and the same applies to Redux `dispatch` functions. So if you're using Redux, you can create something like this – say I already created this example, but let's say you are using Redux – you could write something like this: you have the `dispatch` function and then the `toggle` function itself depends on the `dispatch` function which is stable, so you could in theory not add it right here, but because the ESLint plugin usually complains, let's make it happy by adding the dependency, and this is what you would get with a Redux type of state management.

## Virtualized Lists

Before closing the video, I wanted to briefly cover list virtualization, a common technique used to improve performance for long lists. In a nutshell, list virtualization is based on the idea of rendering just a subset of the items in a given list – generally the currently visible ones – and deferring the rendering of the others until needed. For example, if you have a list with a thousand items but only four are currently visible at any given time, then we might only render these four items first, and then the others can be rendered on demand when scrolling. List virtualization offers two main advantages compared to rendering the whole list: we have a faster initial start time as we only need to render a subset of the list, and we also have a lower memory usage because only a subset of the items is being rendered at any given time. That said, list virtualization is not a silver bullet you should always use, as it increases complexity and can be glitchy. Personally, I avoid virtualized lists if you are only dealing with hundreds of items, as the memoization techniques we discussed in this article are often effective enough for most use cases. Now on older mobile devices you might need to lower this threshold. As always, the right approach depends on the specific use case, so I highly recommend profiling your lists before deciding on any complex optimization techniques. You now have all the tools needed to optimize your lists. We are definitely going to cover list virtualization in one of the future videos; if you are interested, I suggest you take a look at the `react-window` library if you're using React for the web, and the `FlatList` component if you're using React Native, as those are the most common ways to implement virtualized lists in React and React Native respectively.

---

Alright, in this video we covered list optimization in depth. We started from a problematic example and gradually solved most of the performance problems. We also discussed the main anti-patterns you should be aware of along with potential ways to solve them. `React.memo` is an effective tool to mitigate performance problems, but you might need to refactor your application to make your props identities stable. If you are interested, the final code is available in a CodeSandbox – the link is in the video description below. If you want to practice, there is one small `useMemo` optimization left to add in our example. Can you spot it yourself? Let me know in the comments. Right, that's it. Thank you very much for watching. If you like the video, please consider leaving a like and subscribing to the channel because it really helps, and hope to see you in the next one.

---

## React Profiler

So someone sent me a message that they were noticing some performance problems with their application after upgrading to the latest version of `Redux`. In that version, they introduced hooks, so he converted over his code to using `Redux` hooks and then noticed some performance problems. Now, I think he was able to figure them out, but I figured this would be a great opportunity to look at the React profiler and show you guys how you can find performance problems in your application, and then find the components that are causing them, and then how we can go in and fix those. So here I have his application up and running, and we're gonna do just that. This is an application where there's some filters at the top here, and then there's some cards that are being displayed. What we're going to do is we're going to do this checkbox right here, or the switch – this seems to be causing the most jank. When I click this, there's a little bit of lag, a little bit of jank, and then it renders, so that is the thing that we're going to be taking a look at.

To run the React profiler, we're gonna right-click, Inspect, and if we go over to the React tab here, this is where we're gonna use the React DevTools, so you're gonna need those to be able to do this (it's a Chrome extension or Firefox). There's this tab here called Profiler. I think you have to have a recent version of React for this to show up. All we can do is we can push this Record button, and we can start recording, and then we can do an operation that we want to record, like this. Then I'm gonna hit Stop, and I can actually see how long stuff took to render and whatnot. This bar at the top here is important – I can use this to see all the different commits that happened and how long they took. This one seemed to take the longest, so we're gonna focus on this guy right here. This is what I usually do: pick the biggest one and go check that one out. Here we can see this took 154 milliseconds, and we can also see the breakdown of components and see how long each one of them took to render.

So we can see our main problem here is this Cocktail Browser. If I click on that, I can see that took the 154 milliseconds, and then I can even see – and this is a component, by the way – and we can see that this is broken down into components that I was rendering. So it was rendering a Cocktail Filter and a Cocktail List. If we click on this, we can see it was rendering a whole bunch of small components, so we can click and see even more information about it. It seemed to be that this was taking a while because it was rendering all these little items. We can also see the number of total renders – we can see it took two renders. We can click up here, we can see how many times this rendered too; it looks like two for each one of these guys, and we can see the Cocktail Filter took 20 milliseconds to load, and we can see the individual breakdown of stuff. Okay, so now we kind of know what components are causing the problems.

Let's start and focus on the Cocktail List first and see what's going on there. If we take a look at the code, we can open up the Cocktail List page. We can see the main component is this Cocktails List, and it has some styling, but the cocktails are these right here, this list. You'll notice the list doesn't change whenever we hit this checkbox, so really this shouldn't even be rendering when we flip this on and off. And if we take a look at the component, there's nothing stopping it from re‑rendering every time that the Cocktail Browser re‑renders over here, and so when this re‑renders, I think it is triggering that. What we can do is we can wrap this component in a `memo` – so we can say `React.memo` and wrap that.

Hit Save, and we can come back and we can see if this helped at all. So we can go to our profiler. I'm going to run it, and then I'm going to switch this on, and I'm gonna hit Stop. Now we can see a breakdown of stuff. We can see here there's a small bump here, took 30 milliseconds. You can click this, took 38 milliseconds. We can see in general we have brought down the load time quite a bit, and this one is being the largest right now. So we can see now we're memoizing this Cocktail List – looks like it only re‑rendered once, which is awesome. And so this Cocktail Browser took a total of 40 milliseconds now, so we really brought it down. So we can crack down into each of these individual components and continue to kind of just recursively take a look at them and see if we can get them to render less or to take less time. We can see now these are rendering a total of five times, I think, each; you know, each commit is gonna have a different number of renders.

But this Cocktail Filter is another one that's re‑rendering, so this is another one which is not really needing to re‑render. So we can go into Cocktail Filter and we can take a look at it, and we can see what it's doing in here. So it is taking some classes, it is using a `selector`, and I'm not really seeing anything that would cause it to re‑render. We can try wrapping this with a `React.memo` and see if that helps at all. It may be causing re‑renders from the `useSelector`. The other thing I noticed is if we take a look at these `getGlasses` and `getCategories`, we can see these are some functions that are doing some operations on the cocktails list. So we can see they're getting the unique values, and they are compacting them, so these are some things where they could be intensive to run. We can memoize this so it is not running every time, only when the all cocktails changes. This is something where we can introduce a library like `Reselect`, or we can introduce a `useMemo` hook, and that is just built into React now. And we can just call `getCategories`, and we want this to change whenever all cocktails changes. We can do the same thing with `getGlasses`, `useMemo` in front. And now these are only going to recompute and do that computation whenever this changes.

So let's head back to our components. Looks like it refreshed. Profile, Start, and start this off. All right, so we can click here. We can see it's 31 milliseconds for this one. We can click on this, and we can see what's kind of causing this. So we have five renders here – you can see this is rendering a single time now, this is rendering two times, and this is rendering two times. So maybe we could go in there and try to reduce the renders even more, but this is basically the strategy I would use. A lot of times you may just be rendering a lot of content, and you'll notice in this Cocktail List there's a lot of stuff being rendered. These are cases where you may want to go ahead and lazy‑load some information, or not display it all at once, and you can prevent some of how long it's taking. But we seem to have memoized this pretty well. You can see how this one's doing over here, 24 milliseconds. We can go into this Cocktail Filter and see what's causing it to take so long. So it's taking 30 milliseconds, so this seems to be the bulk of what's causing this one to be so long now. If we click, we can see the Ingredient Picker is taking 10 milliseconds – doesn't really seem to be doing much inside of this; it's not rendering any components. We can go check it out. So using a `selector`, this is one where we may be able to wrap a `memo` around it and see if we get any improvement out of that. All right, Profile, Start, Stop, and take a look. Looks like it helped a little bit, shaved off maybe three milliseconds off this, but that doesn't look like it's doing a whole lot. There may be some computations inside of Ingredient that are taking a long time – doesn't look like it, but maybe this includes – no.

But anyway, this gives you an idea of how you can use the React profiler. We don't have to get into all the nitpicky details of how we can get this even less or more performant – this gives you a good idea of how we can use the React profiler. So in conclusion, basically what I do is I will start the profiler, do the operation that I want to profile, and then I go and I see the largest thing that's taking the largest amount of time, and I just go and recursively break down where it's coming from. Okay, Cocktail Browser is taking the longest time – why is it taking the longest time? I can see which components inside of it are, and then we can go see, well, should this component be taking this much time? If not, what can I do about it? But there you go. I hope that was helpful and gives you a better understanding of how you can start using the profiler.

---

## React Scan

What are two performance killers in React? Well, one is rendering too often, and the other is a slow component. So let me show you one tool that addresses both of those problems from my good friend Aiden by. Let's get right into it.

All right, so to see what we can do with this new tool, we need an application to test it on. So to make that, I'm going to use `createTSRouterApp` – that's going to create us a TanStack Router app – and I'm also going to add an additional flag `add-ons`. `add-ons` are extra features you can add to the application. Let's go and start this up. I'm going to call this `react-scan-demo`; doesn't really matter which one I use here. I'm going to use `file router`, and what I'm looking for is the TanStack store because it has a really nice example; it's going to make it really easy to show over‑renders. Let's hit Enter there. Now bring up `react-scan-demo`. Okay, now that's up, let's fire up the application. I'll bring it up in the browser, and look how easy this is. So we've got a store page over here; we get this nice little store example. This is TanStack Store showing off TanStack Store, which is a very simple state manager.

So let's go take a quick look at how this is implemented. Over in our source directory, we have a `lib` – that's where the store is. The first thing we're going to do is bring in `derived` and `store`, and then we're going to use `store` to create a new store. That store is going to store an object that has the first name and the last name, and `fullName` is going to be a `derived` value from first name and last name, so that whenever that dependency – or those deps in this case – the store changes, will automatically rebuild `fullName`. It's kind of like a `memo` in a sense.

All right, let's take a look at how this is actually used. Over here in `demo.store.tsx`, we're going to bring in that store and that `fullName` from the demo store, and we're going to bring in the `useStore` hook. Now TanStack Store is actually connected to multiple different platforms, so we're going to use the React version of that because we're on React, but it also supports Solid and Vue and a bunch of other frameworks. And we can see parent component `DemoStore` – it just invokes `FirstName`, `LastName`, and `FullName`, which are components. `FirstName` and `LastName` – since we just use the same component – they just look at two different fields. We use the `useStore` to get the current value of the field, and then we have an `onChange` that sets the store state using `setState`. And then `FullName` just uses that same `useStore` hook on the `derived`, which can be used just like a store. So really nice and symmetric there.

### Installing React Scan

All right, so in order to understand when things go wrong, let's take a look at when things are going right with React Scan. So I'm going to stop the app, I'm going to bring in React Scan, and now I'm going to go over to my `main`. And now before I bring in React, what I want to do is bring in React Scan – now that ordering is important, so you want to bring in React Scan first. So I'm going to bring in `scan` from `react-scan`, and then really anywhere down in here we're going to enable it. So I'm going to say `scan` and then say `enabled` is `true`. All right, let's launch our server again.

### Trying Out React Scan

All right, when I hit refresh up here, we can see that React Scan is up in the corner over there – how easy is that? And if I hit refresh again, we can see those components are actually rendering; you get that little flash. So now every time I make a change here, we would expect – actually what we were getting – which is if I make a change to say Smith here (which is the last name), all I would expect to render would be the last name as the values changed, and then the full name which is the join of those two values. So right now it's working.

Right now, before we break this and see how good React Scan is at figuring out our problems in our application, let's talk about today's sponsor, which is Infinite Red. So React Scan doesn't handle React Native, which is sad, but my friends over at Infinite Red do handle React Native. They are the OG React experts, and if you've got performance problems in your React Native app, or structural problems, or architectural problems, the folks that you want to talk to are the same folks that I talk to when it comes to React Native – and that's Infinite Red. Infinite Red has been in the React Native game from the start, not just on the technology side of the house in the application building side of the house, but also in enriching the community. They've got excellent open‑source efforts; they've got a fantastic Ignite framework that you can use to help scaffold your React Native application. They run a fantastic conference called Chain React right here in my hometown of Portland, Oregon – I was so happy to go and speak there last year; I hope I get the chance again, we'll see. But where they really shine is bringing their customers' applications to life. You can see it in these case studies – they're really excited and engaged and really work with customers to build the best apps possible. And I can't be prouder to have Infinite Red as a partner with this channel. So thank you so much, Infinite Red, for sponsoring the channel. If you're looking for help with a React Native app, look no further than my friends over at Infinite Red. I'm serious – these are the folks that I go to when I have questions about React Native, and you should too.

### Debugging Extra Renders

Okay, let's mess up our example. So how do we mess up an example like this? Well, pretty easy actually. So you see this `useStore` information here – that's when we actually pull the data from the store, and you give it two things: you give it the store, and you give it a `selector` function. That `selector` function gets given the current state of the store, and it gets to pick off any values from it that you want. But what happens if you leave the `selector` off? Well, you're going to get back the full store. So what you really want there is you want to actually destructure that to get out `firstName`, and we'll do the same thing down here. And now when I hit refresh, we can see that anytime I change either of those fields, all of the fields light up – and that's wrong. And that's one of the things that React Scan is showing us.

But let's drill down deeper into it. So if I go and click on `FirstName` here, we get a lot of interesting information about the `FirstName` component. So if I click here, it actually tells us over here what changed – why did that component re‑render? – which is really cool. And the reason is that the last name changed. How informative is this? This is much, much deeper than what you get with React DevTools.

### Finding Slow Components

So if you're having issues with components rendering too much, clearly React Scan is going to help you with that. But will it help you with the performance angle? Will it help you identify a slow component? Let's create a new problem by making our application slower. To do that, I'm going to change the implementation of `FullName`. So `FullName` is just going to take the full name and actually use a `Character` component to render each one of those characters individually. So let's bring in that `Character` component – `Character` just takes a character and displays it. Now to use that, let's go down here and we'll take our full name and split it up character by character, and then use that `Character` component to render it. Well, let's take a look – wow, right away, yeah, a lot of stuff rendering, but it's actually still going pretty fast. So if I keep on typing here, look at the FPS over there – it's maintaining a steady state of 60 FPS. So even though, yeah, we're creating a lot of DOM elements and that sort of thing, it's still really fast. And yes, React natively is fast. So we really need to add something extra to slow it down. So over my `Character`, I'm going to add some stalling code. I'm just going to go and create a 40,000‑item array, fill it up with all the numbers, and then sum up all those numbers – really anything would do, but this is pretty easy. And let's see how we go.

So – oh, right away we can see the FPS start to drop, and the FPS is actually going to get worse as we go because the longer this string gets, the longer those weights go. And ah, there we go – that's it.

### New Notification System

So this is the other thing I wanted to show you, which is this really cool notification system here. You actually enable audio alerts – that's great too. But what it shows you is that "oh, we got an FPS drop here." So why is that? Well, when we click on it, we're getting all the information that we need. The issue is the `Character` component – it's getting way too many renders, and the renders are really slow. You can also get overview information, trying to give you some kind of synopsis of why you're having issues. And then, intriguingly, you also get some AI prompts. The idea here is you can actually copy and paste this prompt into something like Claude or ChatGPT, and maybe it'll help you at that point work through the problem. So you're essentially giving Claude or ChatGPT all the information it needs, hopefully to help you figure out what the problem is.

---

All right, I hope you enjoyed that quick look at React Scan. Give it a try in your own application – it's free, and it gives you all kinds of insights about where you might be having problems in the performance of your application. Aiden by is killing it – I'm loving seeing utilities like this from the Million folks. You know who else is killing it though? My friends over at Infinite Red. Thanks again, guys, for helping support the show. If you want to support this show, leave a comment, ask some questions about this, hit that Like button if you really like the video, or hit the Subscribe button if you really, really like the video, and click on that Bell and be notified the next time a new Blue Collar Coder comes out.

---
