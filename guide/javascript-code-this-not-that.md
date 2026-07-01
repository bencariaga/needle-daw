# JavaScript, Code This, Not That

## 10 JavaScript Pro Tips

JavaScript is a programming language that people love to hate. A long time ago, developers used to pride themselves on being back-end developers because it was more challenging and complex. JavaScript was just a toy for annoying people on websites.

But it's 2026, and today we have tools like the cloud, Docker, and many APIs that abstract away the complexity of back-end development. If you're starting up a company today, there's a good chance you'll do the majority of your development on the front end with JavaScript. So today, I want to show you how to write good JavaScript with modern features and avoid bad JavaScript.

If you're just finding me, like and subscribe. And if you have your own JavaScript pro tips, let me know in the comments. One lucky comment will win this one-of-a-kind t-shirt via livestream next week.

So, the first thing you need to know is how to debug your JavaScript like a pro, and the way we do that, of course, is by console logging stuff. And I'm saying that with a straight face. There are good ways to console log and bad ways.

Let's imagine we have three different objects, each one assigned to its own variable. The obvious way to log these is just one after the other, but the main problem is we don't know the name of the variable when this gets logged. But there's a trick we can use here called computed property names, where we add the variables to an object. Not only does this reduce the code footprint, but it also tells us exactly which variable defined this data. One line of code, one console log, and all the information we need.

But maybe this data is extra important, so we want to make it stand out with some custom CSS styling. You can substitute data and also CSS styles by using a percent sign. So we'll add `%c` and then have the second argument be our actual CSS style, and now we get this bold orange color in the console.

One thing you might have noticed is that the objects all share common properties, so maybe we could display those as a table. This is really useful when you have an array of objects; just do `console.table` with the array.

I could probably do a whole video on console logging, so I'll just show you a couple more things here. If you're benchmarking performance, you can actually keep track of time in the console. We'll first define our timer, and we'll give it a name of "looper". Then we'll set up a while loop, and we'll go through a million iterations in that loop. When that's done, we'll run `console.timeEnd`, and as you can see here, it takes an average of about 4 to 5 milliseconds to loop a million times.

Keeping track of time is great, but what if you need to know where a `console.log` originated from? Let's imagine we have a really important function that deletes items from our database, and we want to make sure that we don't accidentally call this method twice. You can add a `console.trace` to your function, and it will give you a stack trace for where it was called and what defined it. If we run this code, we'll get a console log that tells us the function was defined on line 35 and then called on lines 37 and 38.

So now that you're a debugging expert, I'm going to show you a few different ways you can make your code as concise and efficient as possible.

Let's imagine we have an object with some animal data, and we need a function that will tell us how to feed the animal. This is just a function that returns a string, so inside that string, we'll interpolate a few values from that object. This doesn't look too bad, but you'll notice that we're repeating the word "animal" over and over again.

There's a technique called object destructuring that we can use to eliminate most of the repetition here. If we have a function that takes an object, but we only need to use a handful of its properties, we can destructure those in the argument itself. We just wrap it in brackets and then pass in the names of the object properties that we want to use. So now we can format the same string, but we never actually have to use the word "animal" directly. This might seem like a modest gain on this simple function, but when you have a big object with a lot of properties, this can make a huge difference.

And I completely understand that some people don't like that bracket syntax in the object argument, so there's actually another way we can do this which is just as good. This time, we pass in the animal object like we did originally, but then we set up a variable that has the names of the properties in that object set equal to the object. Now we can use those properties like variables throughout the function, and this tends to be the better way to go if you have multiple objects to destructure in a single function.

The next thing we'll look at is template literals, which we've already been using in the code, but there's more to talk about here. When I first started programming about 10 years ago, jQuery was the cool thing in JavaScript, kind of like React is today. But unfortunately, it didn't have all of the awesome things that we have in JavaScript now. For example, you would see a lot of string concatenation that looks like this, where you have a variable plus a string, and you have to manage the spaces in between, plus an expression, plus a whole bunch of other stuff. This type of code is incredibly annoying to deal with, but template literals in modern JavaScript solve this problem completely.

Instead of concatenating values together, we can actually interpolate them directly into the string. You can do this by defining your string with backticks and then use dollar sign brackets and then whatever variable or expression you want inside of there. So we'll go ahead and grab the properties we need with object destructuring that we learned just a minute ago, and then we'll interpolate those into the string itself, which is a lot more readable and a lot easier to maintain.

But you can actually take things a step further and build strings in a purely functional way. So we'll write a function here called `horseAge` that takes an array of strings as the first argument, and then it can take whatever other arguments it wants after that. We can look at the arguments to this function and use them to compose a string. Here we're going to look at the age of the animal, and if it's older than five, we'll say it's old; otherwise, we'll say it's young. The last thing we'll do is return the actual value of the string.

That's a pretty standard looking function, but the interesting thing here is that instead of passing a regular argument to this function, we can actually just attach it to a template literal and it will parse the arguments in it. This might seem kind of weird at first, but instead of doing parentheses with the arguments, we'll just attach our template literal, and it will parse all of the string segments as an array of strings as the first argument to the function that we defined. Then it will handle all the other arguments in the order in which they appear inside of the dollar sign brackets. In other words, you can take a single argument and use it to compose multiple values in the return string. This can be a very powerful concept for templating, and it's actually used in the Polymer project now via a library called lit-html.

So now that we know how to work with strings, we're going to move on to the spread syntax to work with objects and arrays.

Let's imagine we have one object for a Pokémon and the other one for the stats that define its various attributes. Let's say we want to assign the properties from the stats object to the Pikachu object. One way to do that is to just redefine them one by one on the original Pikachu object. For one, this is just really ugly and verbose, but we're also mutating the original object when we most likely want to create a new immutable object because, let's say that our Pokémon levels up over time, we want to represent each level up as its own object.

We could use `Object.assign` here and take the original object and merge it in with the stats, and this will merge them together from left to right. Or, if we just wanted to update a single property, we could add an object with that property in it. This isn't too bad, but there's a more concise way to do this with the spread syntax. By creating a new object and placing our existing objects in it with three dots in front of them, it will compose a new object from left to right, so the properties farthest to the right will have the priority. Again, this is mostly just syntactic sugar, and it just makes your code more readable and easier to maintain.

And it's also possible to use the spread syntax on arrays. So let's imagine we have an array of strings and we need to push additional items to this array. The old-school way to do this would be to just push new items to the array one by one. But in today's world, we can reduce these three lines of code to just one by defining an array with the new items and then the spread syntax on the original array. If we add the three dots to the beginning, then it's the equivalent of doing an array push because it will append the new items to the end of the array. But the nice thing is we could just add this to the end of the array, and then we have the equivalent of `unshift()` in arrays. We might even take the original values and just splice them in the middle of the array, giving us even more flexibility.

And this code brings back some memories. You see this little trailing comma here? This used to be the kind of thing that would break an entire JavaScript program and be really difficult to figure out. But luckily, in modern JavaScript, it just works, and it's actually kind of considered a good practice because you can reduce the number of lines that change when you do Git commits.

Now it's time to move on to loops.

Let's imagine we have an array of numbers here that represent the order totals that we've had throughout the day in our app. Now let's say we need to compute some values based on this array, such as the order total, maybe we need to add some tax to each one, and filter out the high-value orders to be reviewed by a manager.

One option is to just use a classic for loop like you'll find in pretty much every programming language. We have an integer that starts at zero; while that integer is less than the orders' length, we will increment it by one. Personally, I hate loops that look like this, and I almost never use them in JavaScript.

But while we're in the loop, we can start computing values for the total. We will just do `+=` with the order total. Then to create a new array with the tax added to it, we'll go ahead and take the order amount and multiply it by 1.1 to add 10% tax. Then, if we have order values that are greater than 100, we'll go ahead and add those to the high-value order array. This code is A, very ugly, and B, it's mutating values, which might make our code a little more unpredictable.

Luckily, we can reduce this down to just three lines of code by using modern JavaScript array methods. If we want to take an array and then have it accumulate to a value that equals, say, a total amount, we can use array `reduce`. It takes a callback function as the argument, where the first argument is the accumulated value and the second argument is the current value in the loop. So if we want to sum up all of the items in the array, we can just do the accumulated value plus the current value, and when the loop finishes, that will give us the total of all elements in that array.

Mapping and filtering values is even easier. If we want to add tax to all the items in the array, we can just take the values in the array, then map them to their value times 1.1. And lastly, we can use `filter` to create an array that only has the values greater than 100 in it. Whenever the callback function equals true, it's going to allow a value through. So in other words, if the value is greater than 100, it will allow that value through to the new array.

I wanted to save the best for last, and that, of course, is async/await.

Let's create a method called `random` that returns a promise that resolves to a random number asynchronously. Now let's imagine that we want to retrieve three different asynchronous numbers one after the other and then add them all together at the end. That might seem like a silly example, but that's actually how things work a lot of times in the real world when you have to retrieve one item from the database, get some data, retrieve another item from an API, and so on.

With promises, you wait for an asynchronous value to resolve and then you handle it with a callback function inside of `then`. Once you have your data, you can return another promise and then chain another `then` callback to it, and continue this pattern on for as long as you need to. You end up with this ridiculous looking code where you keep saying "and then, and then, and then".

But fortunately, there's a really nice solution to this, which is async/await. Basically, it allows us to express asynchronous code in a synchronous format. We can come down here and rewrite our promise chain; the only difference is adding `async` in front of the function, which will force it to return a promise. But the real benefit here is that we can use `await` in front of our promises and have them resolve to an actual variable value. So instead of using those `then` callbacks, we can just say `const first = await random()` and do the same thing for the second and third number. Now it's much easier to read and understand this code because we can just go line by line and see that we're awaiting one number, awaiting another number, and so on.

Async/await is one of the most awesome things to ever happen to JavaScript, and it really deserves its own video. Right now we're out of time, but in the future, I'll show you some of the cool things you can do with it, like use it in conditional statements or use it in for loops and things like that.

I'm going to go ahead and wrap things up there. If this video helped you, please like and subscribe, and make sure to check out the livestream next week to see if you won some free swag. And if you're serious about building apps, consider becoming a pro member at angularfirebase.com. You'll get all kinds of exclusive content designed to help you build and ship your app faster. Thanks for watching, and I'll talk to you soon.

---

## JavaScript Loops

Welcome to another episode of "Code This, Not That," where we try to write the best code possible and avoid the bad stuff. Today, we'll look at loops or iteration in JavaScript, which is a lot more interesting than you might think. We'll look at this from both a readability and performance perspective to figure out the best loop to write in your code.

If you're new here, like and subscribe, and I recommend following along with the source code on fireship.io. And if you want to see more videos like this one, let me know in the comments.

When we talk about loops, we're actually talking about iteration, which happens when we tell a computer to do something over and over again until we tell it to stop. The best way to understand this is by looking at the traditional for loop. First, we need to keep track of the number of iterations that we've made, which usually starts at zero. Then we need a condition to stop the loop, and then we need to increment the counter each time an iteration is completed. It's kind of like saying, "Start here, stop here, and do this after each completed loop." This loop is very explicit because we can look at it and understand exactly what it's doing without making any assumptions. But this code is kind of hard to digest, and usually as programmers, we want to write as little code as possible and make that code understandable to other human beings.

Luckily, JavaScript provides two other ways to loop over things that are much more sugary and easier to understand for the average person.

The first one is the for...of loop, and it's very similar to a for loop except we use the `of` keyword and pass in the thing that we're iterating over. Certain things in JavaScript are iterable; for example, arrays, maps, and strings. So in this case, JavaScript will assume that we're iterating to the end of this array and will give us access to the elements in the array inside of the brackets. So when just looping over an array, this is a lot less mental overhead than a traditional for loop.

But in order to really understand what's going on here, let's look at things at a lower level. The array itself is iterable, and it implements an iterator function that allows it to be looped over. We can actually override the default behavior of the for...of loop by implementing our own iterator function. So when we use the object in a for loop, it's going to call this iterator function over and over again. So what that means is we need to implement the same logic that we had in that traditional for loop.

So first, we set up an index at 0. Then the array itself will be the `this` context inside of this function. Now, the actual spec itself requires us to return an object that has a `next` property, which is itself a function that returns an object that will tell the loop whether or not it's done and also provide the current value at this iteration. So this isn't something that you would have to deal with on a daily basis, but it's good to know that JavaScript provides a way for you to make your own classes iterable or override the default iteration behavior on an existing object.

I like to put emojis everywhere, so I'm gonna go ahead and add an emoji to every item in the loop. So obviously it's not a very practical use case, but you can see we're just doing a regular for...of loop here, but we're getting additional emojis added to the items in the loop.

We'll look at some more tricks we can do with for...of in just a minute, but there's also one other way we can loop over items, and that's using a `forEach` loop. In this case, we're calling a method that exists on JavaScript arrays, and we'll look at a bunch of these a little bit later, but basically it just allows us to pass a callback function that will be executed for every item in that array. So we could go ahead and `console.log` the value, or we could even simplify this because `console.log` itself is a function and we can just pass it in like this. So it gives you the opportunity to write really concise functional code.

But when I did my original "Code This, Not That" video a few months ago, the main criticism was not considering the performance implications of these different types of loops. Those are absolutely valid points, so let's go ahead and look at the performance side by side.

I've created an array with a million items in it, and we'll go ahead and run our loops inside of a console timer. First up is the traditional for loop, and you want to try to optimize your loop to do as little work in the loop itself as possible. For example, you don't want to call `array.length` if you don't have to. So in this case, we'll start by calling `array.length` in the loop, and we get about 1.7 milliseconds. If we just go ahead and pass in the number directly, we get slightly better performance at about 1.6 milliseconds.

Next up is the for...of loop, and when we run this, you can see we get about 11 to 12 milliseconds. That's about six times longer, which is pretty crazy, but when you think about all the extra work in that iterator function that we implemented earlier, then that performance loss makes sense. But that shouldn't scare you away from using for...of because if you're only looping over say a thousand things, it's not going to matter. It's really only a concern when every nanosecond counts, and at that point, you might want to consider something other than JavaScript.

Now back in our tests, we'll try `forEach`, and we'll see that we get much better performance than for...of at around two milliseconds or so. But the interesting thing about these methods is that they can be chained together, and each one that you've chained together is another iteration over the entire array. So this time we'll add `map` before we do our `forEach` loop, and now you can see our performance is around 10 milliseconds. So that's roughly 2 milliseconds from the `forEach` loop and then another 8 milliseconds for `map`. We can add another `map` in there, and the performance will continue to decrease, this time around 18 to 20 milliseconds. So again, this probably won't matter if you have a small array, but something to keep in mind if performance is critical.

Now for the rest of the video, we're going to switch gears and just write some code that solves common problems that you'll encounter when running a loop.

The first one is how do you loop over an object, because an object is not iterable by default, although you could technically implement your own symbol iterator like we did earlier. The easiest method is to just change your for...of loop to a for...in loop; that will loop over all of the keys in the object. Then you can simply use that key to access the value from the original object itself. Another alternative would be to keep the for...of loop in its original form, but this time use `Object.values` on the original object. That will convert all of the values to an array, which of course is iterable.

And if you have an object that you know you need to loop over in different ways, I recommend converting it to a Map. A Map shares a lot of similarities with a regular object except it maintains the order of the keys in which they were inserted. In other words, if you want to maintain a specific order of the key-value pairs in the object, then you definitely want to use a Map and not a plain JavaScript object. We can convert it by calling `Object.entries` on the original object inside of the Map constructor, and we can loop over it by simply calling the `values` method on the Map itself.

Now let's take a look at some of the very awesome methods that are available on the modern JavaScript array.

Here we have an array of faces, but you might notice one that doesn't quite fit. It was meant to go in a completely different array, so let's go ahead and create that array by filtering it out of the original. We can do that by calling `filter` on the original array, and keep in mind this is not removing it from the original array but instead creating a new array with only that value. So we can do this all in one line with `array.filter` instead of setting up a for loop, which would at least take five lines of code.

Filter is pretty useful, but I think the most useful method is `map`. It allows you to take the incoming elements in the array and transform them into something else.

But a lot of times when you're looping over an array, you're just testing that it contains something or maybe it doesn't contain something. In our case, we're going to iterate over our faces array to see if it contains a certain unwanted emoji. If any of the elements return true on this function, then the `some` method on the array will return true. And on a similar note, we can use the `every` method to ensure that every element in the array follows some pattern. In our case, we're just making sure that it's a high Unicode character, which is where the emojis live.

Now let's say we had some more unwanted characters in this array and we want to see how bad the situation is by counting all of the unwanted characters. The array `reduce` method allows us to loop over the array while accumulating a certain value, and by accumulate, I just mean a value that changes after each iteration of the loop. So the callback value contains that accumulated value as the first argument, and then the current value in the loop as the second argument. So all we're going to do is test that the emoji is the unwanted character, and if so we'll add one, otherwise we'll add zero. And when using `reduce`, you have the option to pass the second argument, which is the starting value to accumulate from, which in our case would just be zero. So now we know that we have three unwanted characters in this array.

So let's go ahead and sort it so all of the unwanted characters are at the end. We have another array method just for that called `array.sort`. It allows you to pass in a compare function to sort the array based on whatever logic you want. Once we have that sorted the way we want it, we can then call `splice` on the array to get rid of the elements that we don't need.

I'm going to go ahead and wrap things up there. Hopefully, this video showed you that there is always more than one way to solve a problem in JavaScript. Make sure to grab the full source code from fireship.io. Thanks for watching, and I will talk to you soon.

---

## Lazy-Loaded Images

Welcome to another episode of `Code This, Not That`, where we try to write the best code possible and avoid the bad stuff. Today, we're going to look at Intersection Observer and how to determine the visibility of elements in the DOM. This is a very useful tool because you can use it for things like infinite scroll, lazy-loaded images, and animations. In today's video, we'll look at two different ways we can build out this lazy-loaded image feature using nothing but vanilla JavaScript. If you're new here, like and subscribe, and grab the source code from fireship.io. And I'll be giving away the first-ever fireship.io t-shirt! All you have to do is leave a comment below, and we'll pick a random winner next week.

---

### Understanding Intersection Observer

Intersection Observer is a browser API that we can use to observe the visibility of an element in the viewport. It's currently supported by most browsers, with the main exception being Safari, but there is a polyfill that you can use as needed.

I actually use it on fireship.io to lazy load the comment section. The comments live in Firestore, so this prevents unnecessary reads to the database. Another thing you might notice on Fireship is that page transitions are super fast. This is made possible, in part, by a library called Quicklink, which uses Intersection Observer to preload all the links that are visible on the page.

So, there's all kinds of cool use cases, but let's go ahead and get started by writing some bad code.

---

### The "Bad" Way: Scroll Event Listeners

What we have here is just a basic HTML page, and we have some high-resolution images on it that we want to lazy load. So, when the user scrolls to an image, it will load it and then do this little CSS animation. The CSS itself is pretty straightforward: we start with an opacity of zero and a transform, and then we fade in by adding this `fade` class, which sets the opacity to one.

Then, in the HTML, we'll go ahead and reference a script called `app.js`, and that'll be a deferred script. Then you'll notice with the images in this page that, instead of having a `src` attribute, they have a `data-lazy` attribute. This is our own custom attribute that we can use to point to the image itself, and then we'll use our JavaScript to set it as the actual image source when it becomes visible in the viewport.

The first thing we'll do is grab all of the images in the DOM by using `querySelectorAll`. Then we'll listen to the `scroll` event on the window, and every time the user scrolls, we'll be able to recalculate whether or not an element is visible. After that, we can loop over each image and run the calculation.

The calculation is determined by the `getBoundingClientRect()` value, so we'll be looking at the top of the element. If the top of the element is less than or equal to the `window.innerHeight`, then we know that it's visible. From there, we'll go ahead and read the `data-lazy` attribute so we know the true source of the image, and once we have that value, we'll just go ahead and call `setAttribute` for the source, and we'll also go ahead and add that `fade` class to run the animation.

**The Problem:** That code's actually very simple and it works, but it's also very inefficient and will very likely cause performance issues. If we go back to the demo, you can see that I'm console-pooping every time that calculation runs. By the time we get to the bottom of the page, we've already taken over 3,000 console poops! Not only that, but the event listener is still running even after all the images load, so it's doing all the calculations for no reason in the background on the main thread.

---

### The "Good" Way: Intersection Observer

Let's see how we can use Intersection Observer to clean up this mess.

We'll start with a function called `lazyLoad` that takes a DOM element as its argument. Then we'll create an Intersection Observer for each image that we want to lazy load. It has a callback function that has the `entries`, which are the actual observations on the element, and then `observer` is the interface that we can use to manage the actual instance of this observer. By default, it will listen to the top-level viewport on the document, but you can pass in an options object if you want to listen to a specific div or element.

At this point, I want to make a note that you can use a single Intersection Observer to listen to multiple images, but in this demo, I'm going to give each image its own observer, and I'll show you why in just a minute.

The next step is to loop over the entries and see if any of them are intersecting with the viewport. Fortunately, we don't have to do any of our own calculation; we can just call `entry.isIntersecting`, which will return a boolean true or false. However, there are situations where you probably want to do some calculations here, so you have access to all of the bounding boxes for the elements.

From here, we need to get the actual image that has intersected with the window, which we can do by calling `entry.target`, and then we can run the same logic that we did in the previous example that adds the attribute and the `fade` class.

Now, at this point, we know the image is visible, so we can get rid of the observer by calling `observer.disconnect()`. That means we won't have any unnecessary work happening on the main thread like we did in the previous example, and it's also why I set up an observer for each image.

The last thing we need to do in this function is call `observe` on the target element, and then finally, we'll loop over all of the elements in the DOM and apply this observer to them.

---

When we reload the page, we get seven console logs initially, which are for the seven images on the page. Then, as we scroll down, we'll start to intersect with the images and trigger additional console logs. In total, our code only runs 13 times, which is much better than the 4,000 poops we took a few minutes ago! I'm going to go ahead and wrap things up there. If this video helped you, please like and subscribe. Thanks for watching, and I will talk to you soon!
