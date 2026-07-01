# Making React.js as Performant as Other JavaScript Libraries and Frameworks

## React.js versus Svelte.js (According to Fireship)

### Introduction

Any reasonable developer in today's world would learn React because it's the status quo and that's where the jobs are. But life is a lot more fun when you become unreasonable and go against the status quo to push web development forward for future generations.

In today's video, we'll compare React and Svelte side by side by looking at common patterns and design choices by the framework creators. I'm not here to tell you that one is better than the other, because that's what the comment section below this video is for. The only way to truly find out which one is best is to build something with both of them and decide for yourself.

I just released a brand new full SvelteKit course yesterday and also have a full Next.js 13 course for Fireship Pro members. Going through each one of these courses will give you a really good idea of which framework is best for you.

---

### Rendering

First up, we need to talk about rendering. Both of these frameworks do the same thing: they help developers build reactive UIs with JavaScript by organizing code into reusable components. An end user would never be able to tell the difference between the two, but when it comes to the developer experience, there is a world of difference.

React.js uses a runtime called the virtual DOM. It keeps track of data changes in the application in order to render them in the actual DOM in the browser. The drawback is that this runtime requires some initial JavaScript, and in frameworks like Next.js, your baseline is around 70 kilobytes just to render a hello world.

Svelte, on the other hand, takes an entirely different approach using a compiler to eliminate the need for a runtime. It takes your Svelte code and converts it into vanilla JavaScript, which results in a far smaller hello world. Using a compiler, though, is kind of like cheating. React.js is just JavaScript, whereas Svelte can take non-JavaScript code to allow developers to do things more efficiently than they could otherwise. But some JavaScript fundamentalists might consider this black magic. What's ironic, though, is that vanilla JavaScript libraries tend to be much easier to work with in Svelte when compared to React. However, React does have a massive ecosystem of dedicated libraries to help you get things done.

Now let's look at an actual code example of component state. Here we have a basic counter app in React. We use functions to create components and then add reactive state to them with the `useState` hook. That returns a reactive value and a setter function to update the state. Pretty simple.

But let's see how it compares to Svelte here on the right side. In Svelte, you have only one component file and define the logic within the script tags. To create reactive state, all you do is create a variable with the `let` keyword. From there, we can define a function on the click event that mutates the value directly. The Svelte code is able to be more concise because it doesn't require any imports or function calls to initialize the state. It looks and feels like vanilla JavaScript, but that's just an illusion.

---

### Props

So now let's look at how props work between the two frameworks. To pass props in React, we do so by defining them as function arguments, which are typically destructured like so.

In Svelte, things look a lot different. Putting the `export` keyword in front of a variable allows it to be passed in from the outside. On the other side, using props looks basically identical in both frameworks, although Svelte does use some syntactic sugar allowing you to more easily match variable names to props. When it comes to props, though, one thing you can do in React that you can't do in Svelte is pass components as props.

And that brings us to our next comparison: children.

---

### Children

In React, because we can pass components as props, we can render them directly in the JSX. In addition, if we want to insert UI inside of a component, we can use the built-in `props.children` value.

Now, in Svelte, we have an entirely different system called slots. The default slot is the equivalent to `props.children`; however, you can also create named slots that allow you to insert UI at specific points in this component's markup. That gets the job done, but I do kind of miss the ability to use components as props.

---

### Lifecycle

And so now let's look at how we might run code when a component is initialized. In React, we have the `useEffect` hook, which takes a callback function followed by an empty array to signify that it doesn't have any dependent data, so it only runs once.

In Svelte, we have a similar pattern with the `onMount` function. It's more readable, but more importantly, it can handle an async function, which is not possible in React, which means you need to jump through this extra hoop of defining your own async function that's separate from the main callback.

---

### Side Effects

But now we're going to see a much bigger divergence between these two frameworks with side effects and computed state.

In React, we can create a side effect with the `useEffect` hook again that updates the document title anytime the count changes. We just need to tell it to watch the count by putting it in the dependencies array.

In Svelte, we have an entirely different mechanism called reactive declarations that start with a dollar sign and a colon. This looks kind of weird at first, but what it tells Svelte to do is rerun the code whenever any dependent data changes. In this case, the compiler knows that this code is dependent on the count value; therefore, it updates the document title whenever the value changes. Not only is it more concise, but it also tends to be more reliable than React because it's easy to screw up the dependencies array and get unexpected results that are hard to debug. That's just one of the reasons they call it Svelte gun.

---

### Computed State

But we can also use reactive declarations for computed state. In React, you can easily create computed state by simply defining a variable that's dependent on some state. The problem is that this code will run every time this component is rerendered; therefore, if you have an expensive computation, you'll need to wrap this code in `useMemo` and once again tell it explicitly which data it depends on. This will cache or memorize the value between renders.

In Svelte, you don't even have to memorize the word memoize. We can just use the same reactive declaration as before to define a new variable. Again, it automatically knows to only run this code when the count changes. That's pretty cool.

---

### Conditional Logic

But now let's look at some differences in templating, starting with conditional logic. React uses JSX, where you put your HTML in your JavaScript, whereas Svelte has its own templating approach, where you bring JavaScript into your HTML. JSX is one of React's great innovations. If you like some of the ideas of Svelte but don't like its templating system, a good alternative is Solid.js, which is kind of like React with a Svelte-style compiler.

When it comes to conditional logic in React, we can't directly use an `if` statement because a function component needs to return a JavaScript expression that represents a single value. To represent a basic if-else statement or true-false situation, we can use a ternary operator and represent everything with a single line of code.

Now remember, Svelte uses a compiler, which means it can come up with any kind of templating magic that it wants to. It allows you to create if-else statements in the HTML very similar to how you would in normal JavaScript. It's a bit more verbose, but more readable in my opinion. And the readability is very noticeable when you have multiple conditions like an if-else statement, because in React, you'll occasionally see nightmare code like this of nested ternaries, although there are better ways of doing this like extracting the logic to its own dedicated component.

---

### Loops

And now let's take a look at loops. The most common way to loop in React is to use the `map` function on an array. This allows you to define a callback function that returns the UI for each item in that array. In addition, we can make it a keyed loop by adding a `key` prop to the child.

In Svelte, we can loop over an array of data within each loop. It creates a template variable for each item, and then we can use its data inside the tags. To make it a keyed loop, we can add parentheses with the value for the key inside of the each block.

---

### Shared State

Now let's switch gears to the big complicated topic of shared state, like how do I take one reactive value and share it throughout the entire component tree? React doesn't really have a primitive way to do this out of the box, and you'll typically need to bring in a state management solution like MobX or Redux, or my personal favorite Jotai, which means state in Japanese.

With Jotai, we create an atom to represent a value. Then, in one or more components, we can use the `useAtom` hook to access that value instead of using the built-in `useState` hook in React. We can now use that state in multiple places because it's been decoupled from the component.

Svelte has a similar mechanism built in called stores, which are very similar to observables in libraries like RxJS. We can create a writable store to represent a value. What's crazy, though, is that we can then subscribe to the value of that store inside of any component, both in the templates and in the JavaScript. All we have to do is put a dollar sign in front of it, thanks to the magic of the compiler. As a Svelte user myself, I can't even begin to tell you how much complexity and code this one little mechanism will eliminate from your codebase. It allows you to use reactive data throughout the entire application with surgical precision and zero boilerplate. On top of that, it knows when to automatically unsubscribe from data when it no longer has any listeners, and that can be extremely important when using real-time data like Firestore, for example.

---

### Promises

Speaking of async data, let's talk about promises. React has a new `use` hook that can be used to unwrap promises directly in a component. It's essentially the equivalent to the `await` keyword, which resolves the value of the promise into the variable. However, you'll also likely want to show a loading state and handle errors. One way to do that is to wrap this component with suspense, which will render this loading spinner as a fallback while the promise is being resolved, and then we could wrap all of that in an error boundary to show an error page if it's rejected. This code is a bit intimidating and requires a lot of knowledge of React to even understand what the hell is going on.

In Svelte, we can actually unwrap promises directly in a template using `await`. While awaiting, show a loading spinner. Then, when the number resolves, show the main UI. Otherwise, if there's an error, show the error UI. It's easily understandable for any JavaScript developer who knows promises.

---

### Outro

And finally, if you want to see some full-stack comparisons on the server, become a Fireship Pro member to get access to these full courses. Huge thanks to everyone who's already supported my work there, and today is the last day to get 35% off a membership using that code below. Thanks for watching, and I will see you in the next one.

---

## React.js versus Svelte.js (According to Code Hub)

So, you're sitting there starting a new project and you've got two tabs open. One says React, the most popular framework. The other says Svelte, the framework you actually enjoy using. And you're thinking, which one do I pick? Well, today we're going to settle this once and for all. No sugar coating, no corporate talk, just pure, unfiltered comparison of React versus Svelte. We'll be talking about performance, developer experience, the ecosystem, and everything in between. By the end of this video, you'll know exactly which one deserves your time. So, let's go.

### The Philosophy War

Before we write a single line of code, we need to talk about philosophy because these two frameworks think about the web in completely different ways. React 19 is still React. It's a library, not a framework. It believes in the virtual DOM and component composition. And now with React 19, they're doubling down on server components and async rendering. React wants you to think in terms of UI as a function of state. Everything is JavaScript. Your HTML? JavaScript. Your styling? Probably JavaScript. Your coffee order might as well be JavaScript at this point.

Svelte 5, on the other hand, says, "You know what? The browser is already pretty good at updating the DOM." So instead of shipping a virtual DOM to the client, Svelte compiles your code at build time into tiny, surgical, vanilla JavaScript. It's a compiler first, framework second. And with Svelte 5, they introduced runes—a new reactivity system that makes state management feel, dare I say, pleasant.

Here's the thing: React is explicit. You see `useState`, `useEffect`, and `useMemo` everywhere. You know exactly what's happening. Svelte is implicit. Variables are just reactive. No hooks, no boilerplate. It feels like magic until you need to debug it.

### Syntax Showdown

All right, let's look at actual code because that's what matters. Here's a simple counter in React 19. Pretty standard; you've seen this a million times. Now, here's the same thing in Svelte 5 with runes. Look at that—no imports, no function wrapper, just code. You can literally write `count++` and it works. In React, you'd need `setCount` like this or like this just to be safe.

Now let's take a look at derived state in React. And this is how it looks in Svelte 5. Both of these work. React is more verbose but explicit. Svelte is cleaner, but you need to learn their syntax. Neither is objectively better; it's preference.

But here's where it gets spicy: effects. Side effects are where both frameworks get messy. Svelte automatically tracks dependencies while React makes you declare them. I've seen senior developers mess up dependency arrays, but I've also seen Svelte's auto-tracking cause unexpected reruns. So, I would say pick your poison carefully.

### Performance Showdown

Let's talk performance because this is where things get interesting. Svelte 5 ships less JavaScript to the client. Period. A basic Svelte app might be just 3 to 5 kilobytes in gzip format. On the other hand, the React runtime alone is around 42 kilobytes in gzip format. Now, React fans will say, "But that's shared across your whole app." Sure, but Svelte doesn't need a runtime at all for basic components.

Benchmarks from JS Framework Benchmark show Svelte 5 is consistently faster at DOM operations. We're talking 10 to 20 times faster in most cases. React 19 with the compiler helps close the gap, but Svelte still wins in raw speed.

But here's the reality check: for most apps, this doesn't matter. Your bottleneck is probably API calls, database queries, or a massive image you might be loading, but not the framework. Where it does matter is the bundle size for initial load. If you're building a marketing site or a small app, Svelte's smaller bundle is a real advantage. Your 3G users will thank you.

React 19 introduced the React Compiler to optimize re-renders automatically. Before this, you had to manually memoize everything with `React.memo`, `useMemo`, and `useCallback`. The compiler does this for you now. It's a game-changer, but Svelte never needed this because it compiles away reactivity.

### Server-Side Rendering

React 19 with Next.js gives you Server Components. These are components that render entirely on the server and ship zero JavaScript to the client. It's powerful but complicated. You have `"use client"` directives, server-client boundaries, and a mental model that takes time to grasp.

SvelteKit has had server-side rendering since day one, and it's beautifully simple. You write `+page.server.js` files for server-only code, and everything else can be universal. Load functions run on the server, and data flows naturally to components. No `"use server"` or `"use client"` confusion.

Here's a hot take: React Server Components are more powerful but way harder to understand. SvelteKit's approach is less magical but more intuitive. If you're building a content-heavy site, SvelteKit is easier. If you're building a complex app with partial interactivity, React Server Components give you more control.

### Ecosystem and Community

This is where React just wins by sheer numbers. React has over 13 million weekly npm downloads; Svelte has around 650,000. That's a 20 times difference. Need a date picker? React has 50 options; Svelte has maybe five. Need a complex data table? React has TanStack Table, AG Grid, and a dozen others battle-tested in production. Svelte? You might be building it yourself.

Job market? React is everywhere. Every company uses React. Svelte jobs exist, but they're rare. If you're learning for career purposes, React is the safer bet.

But here's the counterpoint: Svelte's smaller ecosystem means less decision fatigue. In React, you need to choose a package for everything, like Redux, Zustand, Jotai, or Context for state management; CSS Modules, Styled Components, Tailwind, or CSS-in-JS for styling; Formik or React Hook Form for forms. And believe me, it's exhausting. SvelteKit says, "Here's SvelteKit. Here are stores for state. Here is scoped styling built-in." Less choice, but less headache. The React ecosystem is both a massive strength and a massive weakness. You can build anything, but you'll spend days just picking libraries.

### TypeScript Support

Both support TypeScript, but the experience is different. React 19 with TypeScript is mature. Types for hooks, components, and props are all rock solid. The community has spent years refining these types.

Svelte 5 with TypeScript works well, but it has quirks. The state runes need proper type annotations, and generic components are less elegant, but it's getting better fast. React wins here slightly just because of ecosystem maturity, but Svelte 5's TypeScript support is totally production-ready.

### Developer Experience

Let's talk about actually writing code everyday. Svelte feels faster to write—less boilerplate, less ceremony. You don't think about re-renders or memoization; you just write code and it works.

React makes you think more. *Is this causing unnecessary re-renders? Should I wrap this in useCallback? Is my dependency array correct?* It's mental overhead. But that overhead also means you understand exactly what's happening. React's explicitness is a feature for large teams. When you're debugging a performance issue at 2 a.m., you'll appreciate knowing exactly when and why things re-render. Svelte's magic is beautiful until it's not. When reactivity doesn't trigger or triggers too often, debugging can be confusing, and the compiled output is harder to reason about.

Hot take: Svelte is better for solo developers or small teams who want to move fast. React is better for large teams who need predictability and explicit control.

### Learning Curve

For absolute beginners, Svelte is easier. The syntax is closer to plain HTML, CSS, and JavaScript. You can be productive in hours.

React has a steeper initial learning curve: JSX, hooks, and the component lifecycle. Thinking in React takes days or weeks to feel comfortable. But here's the thing: once you learn React, you understand patterns that apply everywhere—functional programming concepts, immutability, and component composition. These are valuable skills. Svelte is easier to start, but the knowledge is less transferable. Learning Svelte makes you better at Svelte.

For someone new to web development, I'd say start with Svelte to stay motivated. For someone who wants to maximize career options, learn React.

### The Migration Story

Moving to React 19 from React 18 is mostly painless. The ecosystem is mature, migration guides are solid, and breaking changes are minimal.

Moving to Svelte 5 from Svelte 4 is a bit different. They introduced runes, which is a big mental shift. Your old code works, but you'll want to refactor. It's neither terrible nor trivial. Both are great. React 19 is production-ready, and so is Svelte 5.

### Real Talk: When to Use Each

**Use React if:**

* You're building a complex, large-scale application.
* You need a massive ecosystem of libraries.
* You're working with a large team and need hiring to be easy.
* You want Server Components for granular control.
* You're building something that needs to last more than 5 years with guaranteed community support.

**Use Svelte if:**

* You want to ship less JavaScript.
* You value developer happiness and speed.
* You're a solo developer or part of a small team.
* You're building content-heavy sites.
* You want a "batteries-included" experience with SvelteKit.
* Performance and bundle size are critical.
* You want to actually enjoy writing front-end code.

Here's my brutally honest take: React isn't going anywhere. It's the safe choice, the boring choice, the choice your manager will approve. Svelte is the exciting choice, the modern choice, the choice that makes you remember why you liked web development in the first place. Neither is wrong. React has earned its dominance; Svelte has earned its hype.

### Final Thoughts

So, which one should you pick? If you're learning right now and want a job tomorrow, learn React. If you're building a side project and want to have fun, try Svelte. If you're starting a startup, flip a coin. Honestly, both will work. React has more resources when things go wrong; Svelte will get you to an MVP faster.

The real answer? Learn both. Seriously, spend a weekend with each. Build the same app twice. You'll know which one clicks with your brain. The framework wars are dumb. Both React 19 and Svelte 5 are incredible pieces of engineering. We're spoiled for choice. Now, stop watching YouTube and go build something. Whether it's with React or Svelte, just ship it.

If this video helped you decide, smash that like button. Subscribe for more brutally honest developer content, and drop a comment telling me which framework you're picking and why. See you in the next one.

---

## Svelte.js, Solid.js, and Qwik.js

Here is the clean, polished transcript with corrected spelling (like changing "solids wealth" and "zwelt" to **Svelte**, "quick" to **Qwik**, etc.), proper punctuation, and well-structured paragraphing to make it highly readable.

---

If I had a cent for every time somebody asks me what they should choose between Svelte, Solid, and Qwik, I would probably have around four cents.

In all seriousness, now that these frameworks are getting more mainstream, it's only natural for you to wonder what's the best option. After all, most of us can't afford to spend days reading documentation websites and playing around with frameworks just for the fun of it. On top of that, nobody is crazy enough to bet their job or their future project on a new framework which might or might not succeed in the long term.

As developers, we are used to the endless debates of which is the best programming language or the best web framework. After all, the internet is filled with React versus Angular articles, and more often than not, those end up in echo chambers where their preferred tools are the only viable option for any type of problem. However, we probably have around two more good years until coding will become just another automated task, so the answer to the question "Should I learn Svelte, Solid, or Qwik?" is that you should learn all of them. Don't get discouraged, though—this can be easily achieved these days by following a couple of simple steps.

Let me explain. Modern JavaScript frameworks have way more things in common than you would expect. Once you understand the basic concepts, everything else will fall into place. So, we'll spend the next couple of minutes breaking down the core concepts behind all these frameworks. We'll also assess and grade how well they are doing in eight core aspects. So, stick around until the end of the video to find out which one is better: Svelte, Solid, or Qwik.

### Building Components

All modern apps are built using components. At a basic level, components are isolated elements which associate an HTML template to some JavaScript behavior. They manage their own internal state and can communicate with the outside world via properties and events.

Solid and Qwik components are similar in nature since they closely follow the React model, which relies on functions, hooks, and JSX for templating purposes. Svelte follows a single-file component approach made popular by frameworks like Vue, using its own HTML-based templating system. While the approaches might differ visually, the fundamental ideas are still the same, and picking the best approach is mostly a matter of preference.

For grading purposes, we'll use a simple process where a score of 0 represents a subpar performance, a score of 1 is good enough, and a score of 2 signifies great performance. When it comes to building components, I believe that both Solid and Svelte are doing an excellent job. Solid fully relies on the well-known React approach, while Svelte manages to keep things simple and clean. Qwik's approach is good enough for me, but I feel like their heavy use of QRLs and dollar signs (`$`) all over the code is not the best developer experience. QRLs are a very powerful mechanism—and we'll look at them in more detail—but sadly, they come at a price.

### Reactivity

Next, let's look at reactivity—the magic under the hood, the thing that makes our web apps tick. In short, this is a process that ensures changes in your component state are reflected in the DOM and vice versa. Again, this is a core concept and all frameworks follow the same principle. Just remember this: whenever internal state or properties are changed by external events like user actions or server updates, the DOM should be updated in an efficient manner.

I don't think it should come as a surprise when I say that Svelte's reactivity is simply excellent. In all fairness, Svelte is a compiler, so it can leverage this detail to create powerful mechanisms such as reactivity through assignment or reactive statements. The bar is set quite high, so in comparison, the signal architecture used by Solid and Qwik is just good enough.

### State Management

When building web apps, you'll usually encounter the most complexity when managing state. Again, most modern frameworks employ the same mechanism when working with state. Consider here ideas like the flux pattern or the unidirectional data flow. All frameworks are doing a great job on this topic with concepts such as Svelte's readable and writable stores, Solid's immutable stores, or Qwik's recursive stores. So, as you can see, these frameworks share a lot of common ideas.

### Updating the DOM

But there is even more to it. We've discussed reactivity and state; let's now take a quick look at the last piece of the puzzle: updating the DOM. Svelte and Solid are keeping things really simple here. When changes are detected, the DOM is accurately and efficiently updated.

Qwik, on the other hand, relies on a virtual DOM—an in-memory representation of the real DOM used to minimize the number of updates to the real DOM. While this technique was rather popular for a while, recent improvements in both browser performance and algorithms are rendering the virtual DOM obsolete. While still a good enough solution, one has to take into account both the JavaScript overhead and the memory consumption of using a virtual DOM instead of the real DOM directly.

### Meta-Frameworks

Another thing all these tools are sharing is meta-frameworks. Svelte has SvelteKit, Solid has SolidStart, and Qwik has Qwik City. These frameworks are offering a wide range of features on top of the existing UI capabilities. Think here of routing, server rendering support, or full-stack development support. SvelteKit and Qwik City are a blast to work with, but in all fairness, Solid is lagging here with its meta-framework still in beta.

### Performance

Moving forward to everyone's favorite topic: performance. I believe all these libraries are doing extremely well. In my opinion, we are past the point where measuring DOM updates is a relevant metric—and I don't think it ever was, actually. In the modern web, over-the-wire transfers, memory consumption, or time-to-interactive are much more important when quantifying performance.

Again, everybody is doing great here with slight variations that don't really move the needle. The meta-frameworks employ various strategies ranging from the islands architecture to partial hydration, and Qwik deserves a special mention here due to its innovative resumability architecture.

### Experience of Using Them in Developers

When it comes to developer experience, things will get a little bit more subjective. When assessing it, I am always considering things such as ease of development, learning materials, the overall adoption, and the overall ecosystem.

I believe Svelte is offering the cleanest and most streamlined experience, and Solid does a really good job improving the already more than popular React dev experience. Writing Qwik code is a bit more boilerplated, though, especially compared with the alternatives.

### Job Market and Adoption

Finally, whenever looking at a framework, it's always a good idea to evaluate its adoption and possible prospects in the job market. At the end of the day, this is what really matters and what turns a hobby library into a real project. We have to be objective here and consider all the alternatives in the front-end space. With all this in mind, I feel Solid and Qwik are not cutting it yet, and Svelte might be good enough due to its larger adoption rate.

---

So, these are the final results. Do you agree with them? If not, voice your outrage in the comments. And until next time, thank you for watching!

---

## I Build The Same App 10 Times | Which JavaScript Framework is the Best?

Which JavaScript framework is the best? If we go off of downloads, React wins, but based on GitHub stars, Vue is the best. But Svelte is the most loved framework according to the 2021 Stack Overflow survey, and some people out there might even tell you that you don't need a JavaScript framework. Whether you're a new developer or have 20 years of experience, it can be very difficult to choose which framework you want to marry, which is the single most important decision you'll make related to your frontend code. There's no absolute best framework, and the only way to find out which one will make you happy is to build something with all of them.

In today's video, we'll build the same app with 10 different JavaScript frameworks, including Angular, React, Vue, Svelte, Lit, Alpine, Solid, Stencil, Mithril, and Vanilla. In the process, you'll learn the trade-offs between each of these frameworks so you can make the best choice for your next project. This video was a ton of work, so make sure to subscribe and hit the like button, then leave a comment below with your favorite framework and I'll choose a few random ones to win a free t-shirt next week.

---

### Vanilla JavaScript

The first thing we'll do is build a basic to-do app with vanilla JavaScript. About once a year, a hot take will go viral saying that you don't need a JavaScript framework at all. Any expert web developer needs to have a solid understanding of vanilla JS, but even if you're a JavaScript god, attempting to build a non-trivial app with it is a recipe for disaster. What you'll end up doing is building your own shitty JavaScript framework, and the last thing the world needs is another JavaScript framework.

To build an app from scratch, all we have to do is create an HTML file then add a script tag to the body. What we want to build here is a to-do app where the user can write some text into a form input, then submit the form and have that item appear in the list. In addition, we'll save those items to local storage as kind of a mock database so that when the user refreshes the page, those items are still present. Pretty simple concept, but there's actually a lot going on there, like state management, data binding, events, and the application lifecycle to think about.

The one thing that all frameworks do and vanilla JS doesn't is provide a way to bind or connect your HTML to the JavaScript automatically. In vanilla, we need to imperatively grab the HTML elements that we're working with from the DOM, and I can tell you right now this is a very annoying way to build a complex application. As you can see here in the DOM, we have an unordered list for the to-dos, and then below that we have a form with an input and a button to submit the form.

Now, going into the JavaScript, the first thing I'll do is write some code using `document.querySelector` to grab each one of these items from the DOM. Now that we have access to the HTML elements, I'm setting up an empty array here to represent the actual to-do items in the list. In addition to keeping track of the data, we also need to update the actual UI when that data changes. For that, I'm defining a function called `addTodo` that takes a new to-do item as its argument.

Now this is where things start to get ugly with vanilla. In order to update the UI, we need to manually create a new list item element by calling `document.createElement`, then we need to imperatively update its inner HTML to the to-do text, and finally append it to the unordered list in the DOM. As an added touch, I'll save the data to local storage so we can access it when the page is refreshed. The problem with this code is that the application data or state is completely decoupled from the UI itself, and that makes it very hard to keep the data in sync with the UI.

Now that we have this function in place, we need a way to call it when the user submits the form. For that, we need to register an event listener on the form's `onsubmit` event. When that event is fired, we'll first call `preventDefault` to prevent it from refreshing the page, then call the `addTodo` function with the current value in the text input.

At this point, we should have a working to-do list, but one important thing to notice here is that if you look at the HTML markup, you really have no idea what it's doing. There's no way to tell this form has an event listener attached to it unless you go search through the JavaScript code itself, which is extremely difficult in a complex application.

Now, one final thing to think about is the application lifecycle. When the app is first initialized, what we want to do here is grab the existing to-do items from the local storage and render them in the to-do list if they exist. If there are existing to-dos in local storage, we can loop over them with `forEach` and call the `addTodo` function for each one of them.

Congratulations, you just built a to-do app with vanilla JS, but this code is not going to scale complexity very well, and there's likely many other features we'd want to add like routing or animation that we'd have to implement from scratch. And that's why the vast majority of developers choose to build their apps with a framework.

---

### React

First, we have React, which most people would consider the most popular framework. Some people call it a library, but it doesn't really matter because it's a tool that becomes the main driver of your project, requiring you the developer to do everything the React way. I don't mean that in a bad way because React was created by very smart people at Facebook to build complex UIs like the Facebook UI.

React is minimal by design and relies on the open-source community to handle other concerns like routing, animation, state management, and so on. It's not opinionated about how you organize your code, which requires you to make a lot of decisions about which libraries to bring in and how to make things maintainable and scalable.

React is by far the most popular framework with over 10 million weekly downloads on npm and over 170,000 GitHub stars. Its popularity alone makes it a great skill to learn because there are many employers out there looking to hire React developers, and you'll find tons of other React developers in the industry to collaborate with.

React has an official CLI called Create React App. We can create a new React project by running the `create-react-app` command from the terminal. Now it's worth noting that many people opt for other tools when building a React project, like Next.js or Gatsby, that would replace the default CLI. When you generate a new project with Create React App, you'll notice it has a `package.json` in the root of the project, inside of which there's a start script to serve the app locally. Under the hood, it uses a tool called Webpack to bundle all your code together into a single JavaScript file.

In React and most other frameworks, your application is organized as a tree of components. These components encapsulate parts of the UI and have ways to communicate with each other. This allows you to organize your app in a declarative way where, for a given set of application data, the end result of the UI will always be the same.

Now, in the `app.js` file, you'll first notice a function called `App`. That function represents a component in the UI, and personally, I love the simplicity of that. Now, the return value of the function is JSX, which itself looks like HTML but has been extended with an additional syntax allowing you to insert JavaScript into your HTML.

For the to-do list, we can define reactive state on the component with the `useState` hook. The hook is just a function that will return us with two values: the first item is the value of the to-do list as reactive state, which means any time it's updated the UI will re-render to show the latest state, and then the second item is a function to update the state.

Now, if we go back down to the JSX, we can loop over the to-do items in the array and render them out directly in the UI as a list item. Then below that we have an HTML form, but the cool thing about React is that we can bind an event directly to this form using `onSubmit`. Then on the right side of it, we can reference a function that will be called whenever the submit event fires, and that function will update the state and store the result in local storage.

You'll also notice that I'm using the `useRef` hook to grab the current value of the form input. One thing to notice here is that the HTML is a lot more descriptive; we know exactly which elements our data and events are bound to.

Now, the final thing we need to do here is run a lifecycle hook. In React, that can be handled with the `useEffect` hook, which will grab the items from local storage when the component is first initialized. This hook can be really confusing, though, if you're just getting started. To only run it when the component is first initialized, I need to add an array as the second argument, and in my opinion, this code is just really hard to look at unless you really know what's going on with the `useEffect` hook. In any case, React is the gold standard for declarative UI frameworks, but there's more than one way to get the job done.

---

### Angular

Next, we have React's arch-nemesis, Angular, which is developed and maintained by Google and, unlike React, is very opinionated about how to organize and structure a project. It has 75,000 GitHub stars and, as the second most downloaded framework on npm, it comes with officially supported libraries for routing, animation, and server-side rendering. Because it follows a set of predictable conventions, all Angular projects are structured relatively the same and have awesome tooling to go along with them.

In fact, you are actually required to use TypeScript. Google uses it internally to build hundreds of different web apps throughout their product line. It's a great option for big teams but may be a little overwhelming if you're a beginner.

To start an Angular project, run `ng new` from the command line. That'll give us a fairly large project to get started that's already configured with TypeScript. We can build a component in the `app.component.ts` file, or we could use the CLI to generate a brand new component automatically. In fact, Angular has the most powerful CLI of all the frameworks by a pretty wide margin, and you'll notice the component itself is represented as a TypeScript class that has a component decorator on top of it.

Now, it is possible to define an entire component in this `.ts` file; however, most Angular apps break components down into at least three separate files: one for your TypeScript, one for the HTML, and another for the CSS.

To add reactive state to the component, simply define a property on the class. From there, we can define a method on the class to update the state. In addition, we can manage the lifecycle of the component in the class by implementing special methods like `ngOnInit`. This method will be called whenever that component is first initialized.

Now, if we go into the template, you'll notice this looks like HTML but it's been extended or empowered with a special templating language that makes it possible to loop over an array of items using the `*ngFor` directive. Unlike React, which brings HTML into your JavaScript, Angular does the opposite and brings JavaScript into your HTML.

Then in the form itself, we can bind to the submit event and run the `addTodo` method whenever that event is fired. Then to get the actual value from the form input, we can use two-way data binding using the `[(ngModel)]` directive. This binds the form value to the `todoText` property on the class.

However, to use this, we need to go into the app module and import the `FormsModule` there because it's required for that directive to work. For that reason among many others, it tends to have a much higher learning curve than other frameworks, but everything is here for a reason and Angular is very opinionated about how to structure a project that will scale well, and that tends to make it very popular with enterprise applications.

---

### Vue

And that brings me to Vue.js, which is independently developed and maintained by Evan You and feels very similar to Angular but in a package that's more approachable for independent developers. It has official packages for things like routing and state management and a huge ecosystem of third-party packages. It has the most GitHub stars at 187,000 and is basically tied with Angular for second place on npm downloads.

Vue also has a very powerful CLI. For example, we can hit the `vue ui` command, which will bring up an actual browser window and walk us through all the different dependencies and features that we can add when generating the initial app. This creates a really nice developer experience, but it doesn't generate components and is just not quite as powerful as the Angular CLI.

You'll notice it generates a far more simplified project structure, but in the `main.js` file, we can add additional plugins for other functionality like routing or state management as it becomes needed. Components are defined in files that end in `.vue`. The code is organized into three parts: a template, a script, and the styles.

The component itself is represented as a plain JavaScript object, and we can define reactive data or state on it using that `data` property. Now to change the state, we have the `methods` property where we can define our `addTodo` method that can be called when certain events are triggered. Then to tap into the component lifecycle, we have methods like `mounted` that will be called when the component is first initialized—very similar concepts to React and Angular, the main difference being that we're working within the context of a plain JavaScript object instead of a function or class.

In the template, we have a setup that's very similar to Angular that uses directives to handle things like `v-for` to loop over the to-do items or `v-on:submit` to handle the form submission. One thing that's nice here is that you can automatically prevent the default behavior by just adding `.prevent` to this directive instead of implementing that code in the method itself. You'll find a lot of little things like that in Vue that make your life easier. And lastly, we have the `v-model` directive to bind the to-do text to the form input value. Vue is awesome and has a big community, but another independent option is Svelte.

---

### Svelte

It was the most loved framework on the 2021 Stack Overflow survey and has about 50,000 GitHub stars. It's not as common as the other three in the wild but is very well loved by the people who do use it. Like React, it's designed as a minimal library and relies on the open-source community for other features like routing.

One thing that makes it unique from the other frameworks is that it doesn't ship a runtime like a virtual DOM to the browser; instead, it works as a compiler to turn your code into plain JavaScript. When you generate a new project, you'll have a Rollup or Webpack config, if you choose, which is used to bundle your code, and all the other CLI tools attempt to abstract that part away from you. When building a Svelte project, you may need to learn a little bit about module bundlers, whereas the other frameworks try to hide that detail from you.

Components are defined in `.svelte` files and, just like Vue, they have three parts: the script, the template, and the styles. To create reactive state on the component, just declare a variable with the `let` keyword, then to modify the state, define a plain JavaScript function. What I like about this is that it feels very natural; it looks like regular JavaScript with minimal abstractions going on compared to something like React.

Now to deal with lifecycle hooks, we can import the `onMount` function from Svelte and register a callback for when the component is first initialized.

Down in the template, we have a special syntax that makes it easy to loop over things like `{#each}` to loop over each to-do in the array. Then to handle the form submission, we have `on:submit` and we can also add a bar with `preventDefault` to avoid implementing that detail in the function. Lastly, we'll implement two-way data binding using the `bind:` directive with `value` followed by the `todoText` variable.

In my opinion, this is the cleanest implementation that we've looked at. It has the fewest lines of code and is fairly easy to read if you're a JavaScript developer that has never used Svelte before. The drawback, though, is that the community is much smaller than something like React, so if you need to use a supporting library or if you're looking to get a job, you might run into some more roadblocks than if you used a more popular framework. And the same goes for all the other frameworks that we'll look at from here, starting with Lit.

---

### Lit

Lit is a Google-sponsored project that's focused on building web components. If you're not familiar, web components are a browser standard that allows you to create custom elements that can work across multiple frameworks. Sounds great, but the Web Components API is notoriously difficult to work with. The cool thing about Lit is that when you define a component, it's creating a standard custom element under the hood. Now, other frameworks can do that as well, but for most of them, it's just an afterthought and the developer experience is usually not ideal.

If your goal is to build standard web components, Lit doesn't have a CLI of its own, but there is a starter project to get us going. I'm using the TypeScript version here, but that part is optional. Inside the `lit-app.ts` file, you'll notice that it's calling `window.customElements`, which is part of the Web Components API in the browser; that's just a unique point that you won't see in other frameworks by default.

Components themselves are defined as a class that extends `LitElement`. Reactive data can be defined as properties on the class using the `@property` decorator, then methods can be defined on the class to update the state. Lifecycle hooks are based on the ones defined in the actual Web Components API, like `connectedCallback`. By implementing the `connectedCallback` method, we can run code when the component is first initialized.

Now, one thing that's really interesting about Lit is the way that it handles templates. It uses the existing template literals that we have in JavaScript or, in other words, a string that starts with backticks. This allows you to interpolate JavaScript into an HTML string using dollar-sign braces (`${}`).

The end result is something that feels kind of similar to JSX in React, but the HTML can also have directives like `@submit` or `.value` to bind to the form submit event or the input value. As far as I can tell, it doesn't support two-way data binding, so I had to set up an event listener here on the input change event to update the to-do text whenever that event fires. The bottom line with Lit is that you get a much nicer way to build standard web components without having to be an expert on the underlying APIs, and that brings me to an alternative framework that is also focused on web components called Stencil.

---

### Stencil

This one comes from the team behind the Ionic framework, which itself is actually a component library for mobile development that's built with Stencil. They use web components for the purpose of making Ionic compatible with React, Angular, and Vue out of the box.

Create a new app by running `npm init stencil`, and that will give you a TypeScript project to get started. Just like Lit, it will take each component and compile it down to a standard web component.

A component itself is a class with the `@Component` decorator, which looks very similar to Angular. Then reactive data can be defined as properties with the `@State` decorator. Custom methods can be defined to update the state, then we have lifecycle hooks like `componentWillLoad` to run code when the component is first initialized.

At this point, this component looks almost exactly like an Angular component, but for templating, it uses JSX like React. That gives you the best or worst of both worlds, depending on who you ask.

The template looks almost exactly like the React app, but it doesn't appear to support two-way data binding, which means I've also added an extra event listener for `onInput` to update the to-do text when the user types into the form. Stencil is another great option for building web components, but now we're going to move on to a framework that I get a ton of requests for: SolidJS.

---

### Solid

It's a tool for building UI components and feels very inspired by React, but the main difference is that it doesn't use the virtual DOM; instead, it compiles your code down to native DOM nodes similar to Svelte, and because of this, it hits very high performance marks across every benchmark you can think of. Think of it like a faster, more developer-friendly version of React, but the drawback is that it has a smaller community to draw from.

When you generate a new project, it uses Vite as the build tool, which is cool, then you have components defined in JSX files just like React. Components are defined as functions, then to define reactive state on the component, we use something very similar to a React hook called a signal. It returns us with a reactive value and a function to update that value.

We can then define a function to update the state, and if we want to use a lifecycle hook, instead of `useEffect`, we have the much more readable `onMount` hook that will run when the component is first initialized.

For the UI itself, we use JSX. It looks pretty much identical to the React code, but I've noticed that Solid does things to make your life easier. For example, we can bind the form value to a variable using `ref`, and unlike React, we don't need to import the `useRef` hook to do that. Overall, SolidJS feels like a more well-thought-out and faster version of React, but now let's look at something totally different: Alpine.js.

---

### Alpine

It's a tiny library at around 4 kilobytes that allows you to extend your existing HTML with reactive data and many of the features that you would find in the frameworks we've already looked at. Instead of primarily focusing on JavaScript, with Alpine, you generally focus on your HTML. If you've ever used Tailwind for CSS, you can think of Alpine as the equivalent in JavaScript. It has over 17,000 GitHub stars and is a popular replacement for jQuery.

To get started, create an HTML file then add the Alpine script to the head. Reactive data can be stored directly in a DOM node using the `x-data` attribute. That data can then be used in a child element with something like `x-for` to loop over the array of to-dos. Then down in the form, we can use `x-on:submit` and also prevent default, and then bind it to a function in our JavaScript.

The concepts here are very similar to the other frameworks that we've looked at, but in this case, we're working with raw HTML as opposed to some custom templating language or JSX.

Now, if we do want to write some plain JavaScript, we can do that in a script tag, and Alpine actually has a mechanism called Alpine store that allows us to store data and share it between multiple components in the UI. That's what we'll need to do for our to-dos so that we can load them from local storage.

To handle that when the component is first initialized, we can call `document.addEventListener` to the custom `alpine:init` event and then update the data from the store when that event fires. And that gives us a complete app with very minimal code.

In my opinion, Alpine feels like an awesome option when you just want to add a little bit of JavaScript interactivity to an existing HTML page, but at the same time, I don't think Alpine could replace something like React, Vue, or Angular. So if you're building a very complicated single-page application, it might be best to stick with one of those, and that brings us to the final wildcard framework: Mithril.

---

### Mithril

It's also very lightweight and tends to perform better than the big frameworks. It uses a virtual DOM like React and Vue, but the overall developer experience is a lot different.

To get started, create an `index.html` file then add the Mithril script tag to it. You can actually create components from functions, classes, or as we're doing here, a plain JavaScript object. We can add data and methods to the component as properties on the object. There are also special properties like `oninit`, which is the lifecycle hook for when the component is first initialized.

Then we have `view` to define the UI itself. To define a DOM node, we use the `m` function and pass the name of that node as the first argument, then options about the node as the second argument, like the class name for example, or you can pass children as a second argument like we're doing here to map an array of list items. Then down on the form element, we're defining a handler for the `onsubmit` event.

What you have here is something that is kind of similar to JSX, but the UI is truly defined in pure JavaScript. If you hate HTML and never want to touch it, you might like this system, but personally, I found it a bit awkward, and the Mithril app actually took me the longest amount of time to build. But like I said before, it really comes down to personal preference, and I could see why someone would really like this.

---

### Conclusion

And there you have 10 different ways to build the exact same JavaScript app. There are new frameworks popping up every couple of days, so this video will likely be very outdated by the time you finish watching it.

The bottom line is that all these frameworks can do the same basic thing; it's really just a matter of choosing the one that makes you and your teammates happy. If you want to see frameworks like Angular, React, and Vue in action, consider becoming a pro member at fireship.io to get access to my full courses. Thanks for watching, and I will see you in the next one.

---

## Achieving Svelte.js-like Performance in React.js (Part 1)

The structural and architectural differences between Svelte.js and React.js represent two fundamentally opposing design philosophies in modern web development. Svelte operates primarily as a **build-time compiler**, whereas React functions as a **runtime library**.

The comprehensive breakdown below details exactly what Svelte features out of the box that React lacks, along with the technical architectural workarounds the React ecosystem employs to achieve comparable performance and efficiency.

---

### Zero-Runtime Compilation vs. The Virtual DOM (VDOM)

* **What Svelte Has:** Svelte does not use a Virtual DOM. At build time, the compiler analyzes the codebase and generates surgical, vanilla JavaScript DOM manipulation statements that target and update specific text nodes or elements directly when a variable changes. This eliminates runtime VDOM diffing overhead and ensures that a basic initialization bundle is practically non-existent.
* **The React Problem:** React carries a baseline runtime overhead (often around 30–40 KB gzipped, scaling up to 70 KB in full-stack setups like Next.js) because it relies on an in-memory Virtual DOM tree representation to track, diff, and reconcile UI state changes before batching updates to the real browser DOM.
* **React Performance Workarounds:** * **Fiber & Concurrent Rendering (Time Slicing):** React splits rendering work into small chunks. If a heavy re-render occurs, React pauses execution to prioritize urgent browser events (like animations or user clicks), keeping the interface responsive even if raw rendering is slower.
* **React Compiler (Automated Optimization):** Modern versions of React use a build-time compiler to automatically inject optimization structures under the hood, significantly reducing unnecessary component re-renders.
* **Bundle Size Optimization:** Developers rely on aggressive code-splitting (`React.lazy` and dynamic imports), Tree-shaking, and React Server Components (RSC) to keep heavy application logic off the client entirely.

### True Language-Level Reactivity vs. Explicit State Setters

* **What Svelte Has:** Reactivity is baked directly into JavaScript syntax via the compiler. State is created using standard variable declarations, and updating the UI requires only direct mutation. Here is a code snippet:

```javascript
let count = 0;
count += 1;
```

* **The React Problem:** React cannot auto-detect plain variable mutations. Any variable declaration written directly in a component body re-runs on every single render.
* **React Performance Workarounds:** * **`useState` Hook:** React mandates explicit setter functions (`const [count, setCount] = useState(0)`) to schedule re-renders.
* **Manual Memoization Hooks:** To prevent child components from rendering needlessly and avoid expensive calculations re-running on every lifecycle tick, developers must manually wrap code in `useCallback` (to cache function instances) and `useMemo` (to cache computation results) based on an explicit dependency array. Here is a code snippet:

```javascript
const doubledCount = useMemo(() => count * 2, [count]);
```

### Automated Dependency Tracking vs. Manual Dependency Arrays

* **What Svelte Has:** Svelte features **Reactive Declarations** using the `$:` labeled statement syntax (`$: double = count * 2`). The compiler automatically performs a static analysis of the statement, determines the underlying dependency chain, and triggers updates automatically *only* when those specific variables change, eliminating human configuration errors.
* **The React Problem:** React's side effects (`useEffect`) and cached computations (`useMemo`, `useCallback`) require manual tracking via dependency arrays. Omitting a dependency leads to stale data bugs, while adding too many can cause infinite re-render loops that degrade performance.
* **React Performance Workarounds:**
* **Linting Tooling:** The ecosystem relies on strict linting configurations via `eslint-plugin-react-hooks` to analyze dependency arrays and catch missing references.
* **React Compiler:** The modern React Compiler automates this caching layer completely behind the scenes, resolving dependency tracking without forcing developers to sprinkle manual memoization hooks across the codebase.

### Built-in Global State (Stores) vs. Context Re-render Cavats

* **What Svelte Has:** Svelte includes a first-class, built-in global state system called **Stores** (`writable`, `readable`, `derived`). Any component can import a store and subscribe to data updates instantly simply by prepending a `$` sign to the variable. The compiler automatically handles subscribing and unsubscribing when the component unmounts to prevent memory leaks.
* **The React Problem:** React’s built-in mechanism for global state sharing, the **Context API**, possesses a major performance caveat: whenever the context value changes, *every single component consuming that context re-renders*, regardless of whether it consumes the specific slice of data that changed.
* **React Performance Workarounds:**
* **External Micro-State Managers:** To achieve surgical precision outside of the standard component lifecycle, React applications bypass Context for third-party atomic or proxy-based state libraries like **Zustand**, **Jotai**, or **Signals**. These tools allow components to decouple state from the main component tree and subscribe strictly to micro-slices of data, ensuring that changes only re-render the precise elements displaying that exact data.

### Native Template-Level Async Handling vs. Structural Boundaries

* **What Svelte Has:** Svelte's native lifecycle hooks (like `onMount`) natively accept asynchronous callbacks to fetch data cleanly. Furthermore, the templating engine allows developers to unwrap JavaScript Promises right inside the HTML layout using structured structural blocks. Here is a code snippet:

```html
{#await promise}
    <p>loading...</p>
{:then data}
    <p>{data}</p>
{:catch error}
    <p>{error.message}</p>
{/await}

```

* **The React Problem:** React’s `useEffect` callback function cannot accept an `async` signature directly because async functions implicitly return a Promise, whereas `useEffect` expects either nothing or a synchronous cleanup function. JSX also cannot natively pause or structurally branch a layout over an ongoing Promise without manual boilerplate tracking variables (like `isLoading`, `data`, and `error`).
* **React Performance Workarounds:**
* **Inner Async Wrappers:** Developers must declare an internal async function inside the effect and call it immediately. Here is a code snippet:

```javascript
useEffect(() => {
    const fetchData = async () => {
        const data = await fetch('/api');
    };

    fetchData();
}, []);
```

* **Suspense & Error Boundaries:** React relies on structural wrappers like `<Suspense>` to handle loading states and `<ErrorBoundary>` to catch rejections, alongside the experimental `use` hook to unwrap promises. Components throw promises up the component tree to be caught by these boundaries, orchestrating asynchronous loading performance across the application structure.

---

### Structural Trade-Offs

While React uses a large ecosystem of tools, workarounds, and automated runtimes to close the performance gap with Svelte, it maintains a unique structural advantage in its component architecture:

* **Templating vs. Pure JavaScript:** Svelte relies on its own custom HTML templating syntax and uses a rigid layout feature called "slots" to pass UI down to children.
* **JSX Composability:** Because React uses JSX, components are treated as pure JavaScript objects. This grants React developers the ability to pass entire component instances dynamically as props down the tree, offering architectural flexibility that is difficult to replicate in compiler-driven HTML templates.

### Summary Comparison Matrix

| Feature                  | Svelte Compiler Approach                                  | React Runtime Workaround                                                    | Performance Equivalency                                                                          |
| ------------------------ | --------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **DOM Updates**          | Direct DOM manipulation via compiled vanilla JS           | VDOM reconciliation + **Fiber Time Slicing**                                | Equivalent user experience; React carries higher CPU/memory overhead.                            |
| **Bundle Size Baseline** | Ultra-lean; framework code is compiled away               | Code-splitting, tree-shaking, and Server Components (RSC)                   | React remains heavier on initial client load due to the runtime baseline.                        |
| **Computed State**       | Automatic reactive declarations (`$: double = count * 2`) | Manual `useMemo` hooks or automated optimization via the **React Compiler** | Parity achieved through build-time tooling and strict dependency tracking.                       |
| **Global State**         | Native `writable` stores with `$` auto-subscription       | External atomic micro-state managers (**Zustand**, **Jotai**)               | Highly equivalent; external libraries bypass the React Context re-render trap.                   |
| **Async Templates**      | Structural `{#await}` blocks inside the HTML engine       | `<Suspense>` orchestration boundaries + the `use` hook                      | Equivalent visual performance; React splits the layout logic across multiple component wrappers. |

---

## Achieving Svelte.js-like Performance in React.js (Part 2)

What’s up, my friend! It’s great to connect with you again. As someone deep into your IT and CS studies—and with over four years under your belt—you know how much we love efficiency and cutting out unnecessary boilerplate.

Let's dive straight into this battle of the front-end frameworks based on the video: **Svelte.js vs. React.js**. What does Svelte have that React doesn't, and how does React try to bridge that performance gap?

### 1. No Virtual DOM and Surgical Vanilla JS

* **What Svelte Has:** Svelte completely ditches the Virtual DOM. Instead, it acts as a **compiler** that runs at build time, translating your components into tiny, surgical, plain vanilla JavaScript that updates the exact DOM nodes directly.
* **React's Workaround:** React relies heavily on a Virtual DOM, which lives in memory, calculates the difference (diffing), and then updates the real browser DOM. Because this processing happens right in the user's browser, React introduces a massive runtime (around 42 KB gzipped vs. Svelte's tiny 3–5 KB). To match Svelte’s raw execution efficiency, React developers historically had to manually micro-manage renders using tools like `React.memo`, `useMemo`, and `useCallback` to stop components from doing heavy re-renders.

### 2. The Auto-Optimized React Compiler

* **What Svelte Has:** Svelte never needed optimization hooks because reactivity is built straight into its compiled code. It automatically knows what changed and where.
* **React's Workaround:** To close the performance and developer experience gap, **React 19** introduced the **React Compiler**. This new compiler automatically memoizes component structures and values behind the scenes, taking the manual optimization overhead away from the developer. While it significantly narrows the performance gap, Svelte still holds the edge in raw DOM benchmark operations and initial bundle size.

### 3. Zero-Boilerplate Implicit Reactivity (Runes)

* **What Svelte Has:** In Svelte 5, state management is incredibly clean and implicit through "runes". You don't need imports or wrapping wrappers; you can literally just write `count++` or change a variable, and the UI immediately reacts. Side effects also auto-track dependencies perfectly without you lifting a finger.
* **React's Workaround:** React is deeply explicit—you are forced to use hooks like `useState` and state setter functions (like `setCount(count + 1)`) to trigger UI updates. When writing side effects via `useEffect`, you have to explicitly manage a dependency array. Even senior devs mess this up, causing infinite loops or stale data. React’s workaround here is its strong enforcement of functional programming paradigms, ensuring that state transitions are perfectly predictable even if they require a bit more boilerplate code.

### 4. Zero-JavaScript Server Components

* **What Svelte Has:** Through SvelteKit, server-side rendering (SSR) is baked in with beautiful simplicity via standard universal `load` functions and server-only files (`+page.server.js`), making data flow naturally without explicit boundaries.
* **React's Workaround:** React 19 teamed up with meta-frameworks like Next.js to push **React Server Components (RSC)**. These components render entirely on the server and ship absolutely *zero* JavaScript to the client browser for that specific section. To make it work cleanly, React uses explicit boundary directives like `'use client'` and `'use server'`. It has a steeper learning curve, but it gives you incredibly granular control over exactly what gets hydrated in the browser, driving up performance on massive content-heavy platforms.

---

**The Bottom Line:** Svelte wins on bundle sizes, absolute raw speed, and simplicity because it leaves its muscle at the build stage. React works around its structural overhead by optimizing its runtime through compilers, fine-grained server components, and its massive, battle-tested ecosystem of enterprise libraries.

---

## Making React.js Achieve the Performance of Svelte.js, Solid.js, and Qwik.js

Let's break down exactly what Svelte, Solid, and Qwik bring to the table that vanilla React lacks, and look at how the React ecosystem tackles these challenges to stay efficient.

---

### 1. Svelte.js and Solid.js: Eliminating the Virtual DOM

The biggest architectural difference between React and the duo of Svelte and Solid comes down to **how they update the user interface**.

* **What React lacks:** React relies heavily on an in-memory representation of the UI called the **Virtual DOM (VDOM)**. When state changes, React re-renders the component tree, generates a new Virtual DOM, compares it with the old one (a process called "diffing"), and then patches the actual DOM. This brings a JavaScript memory and CPU overhead.
* **What Svelte/Solid have:** * **Svelte** acts as a compiler. It doesn't use a VDOM at all; instead, it compiles your code down to precise, surgical vanilla JavaScript that updates the exact DOM nodes when state changes.
* **Solid.js** also skips the VDOM entirely but uses a concept called **Signals**. Components in Solid only run *once* to set up the DOM. After that, fine-grained reactive signals observe changes and directly push updates to the specific DOM nodes without re-running entire components or diffing a tree.

#### React's Workaround: Fine-Grained Memoization and React Compiler

To achieve similar efficiency and avoid unnecessary re-renders of the component tree, React developers traditionally have to manually wrap components and values using `React.memo`, `useMemo`, and `useCallback`. This acts as a safeguard to prevent downstream components from re-rendering unless their specific props change.

To make this seamless and more efficient without the developer doing the heavy lifting, the React team introduced the **React Compiler** (formerly React Forget). This compiler automatically injects memoization into your React code at build time, optimizing the VDOM diffing process to be as close to fine-grained updates as possible.

---

### 2. Qwik.js: Resumability vs. Hydration

When we look at building full-stack web applications with server-side rendering (SSR), Qwik introduces a paradigm shift.

* **What React lacks:** Traditionally, when a React meta-framework (like Next.js) renders a page on the server, it sends down the HTML along with a giant bundle of JavaScript. Once it hits the browser, React must execute all that JavaScript to recreate the application state and attach event listeners. This process is called **Hydration**, and it can cause a delayed "Time to Interactive" (TTI), especially on slow mobile devices.
* **What Qwik has:** Qwik introduces an innovative **Resumability** architecture. Instead of pausing on the server and restarting execution on the client (hydration), Qwik literally "resumes" exactly where the server left off. It achieves this by serializing the application state into the HTML itself. It ships *zero initial JavaScript* to the browser and uses special optimizer markers (the `$` symbol you see in Qwik code) to lazy-load and execute event listeners only when a user interacts with an element.

#### React's Workaround: Server Components and Streaming

React doesn't have "resumability" natively, but it works around the hydration bottleneck using **React Server Components (RSC)** and **Streaming HTML**.

By splitting components into Server Components (which stay and execute solely on the server and send pure HTML/data to the client) and Client Components (which hydrate), React drastically reduces the initial JavaScript bundle sent over the wire. Combined with architectural patterns like **Selective Hydration** (via `<Suspense>`), React allows critical parts of the page to become interactive before the entire page's JavaScript has finished downloading and executing.

---

At the end of the day, while these newer frameworks introduce incredible innovations under the hood, React's massive ecosystem, huge job market adoption, and continuous architectural upgrades (like Server Components and compilers) keep it incredibly competitive, efficient, and relevant.

---

## Making React.js Achieve the Performance of Other JavaScript Libraries and Frameworks (Part 1)

Ah, the classic JavaScript dependency battle. It’s like standing in the middle of a crowded room where everyone is shouting that their way of handling the DOM is the best. Let's break down what each of these dependencies brings to the table that React.js lacks by default, and how React manages to match their efficiency and performance.

### 1. Angular.js

* **What it has that React doesn't:** Angular is a full-blown batteries-included framework. It provides an official CLI, two-way data binding (`ngModel`), built-in routing, animation, state management, and strict architectural conventions out of the box. React, by contrast, is just a minimal UI library.
* **React's workaround:** React keeps things incredibly lean and relies entirely on its massive open-source ecosystem. Instead of built-in tooling, you bring in standard community packages like **React Router** for routing, **Redux/Zustand** for state management, and **Framer Motion** for animations. Because you only pull in what you actually need, React apps avoid the monolithic bundle sizes of Angular, keeping initial load times snappy and performance highly optimized.

### 2. Vue.js

* **What it has that React doesn't:** Vue offers a clean Single File Component (SFC) structure combining `<template>`, `<script>`, and `<style>` in a single `.vue` file. It features simple built-in directives like `v-model` for effortless two-way data binding and `v-on:submit.prevent` to handle event modifiers directly in the HTML template.
* **React's workaround:** React relies on **JSX**, forcing you to use standard, explicit JavaScript functions to control your UI. To handle form data efficiently without automated two-way binding, React uses **controlled components** (tying input values to local `useState` hooks) or **uncontrolled components** via the `useRef` hook. This manual state management gives you complete control over exactly when a component re-renders, preventing unnecessary layout thrashing.

### 3. Svelte.js

* **What it has that React doesn't:** Svelte has **no runtime Virtual DOM**. It functions purely as a compiler that takes your code during build time and turns it into highly optimized, surgical, vanilla JavaScript DOM updates.
* **React's workaround:** React uses a Virtual DOM memory abstraction. When state changes, it generates a new Virtual DOM tree and matches it against the old one (diffing). To stay as efficient as a compiled framework like Svelte, React utilizes performance hooks like `useMemo` and `useCallback` to prevent expensive re-computations, and `React.memo` to skip rendering subtrees that haven't changed.

### 4. Lit.js

* **What it has that React doesn't:** Lit is built ground-up around the browser's native **Web Components standard**. It uses standard native templates via JavaScript template literals (`html` backticks) and targets native Shadow DOM encapsulation natively.
* **React's workaround:** React creates its own synthetic event system and component model instead of relying on native Web Components. However, React can wrap native Web Components perfectly inside its elements. To match Lit's memory-efficient rendering speed, React uses its fiber reconciliation engine to schedule and batch DOM updates seamlessly behind the scenes.

### 5. Stencil.js

* **What it has that React doesn't:** Stencil is a compiler specifically built to generate standard, frame-independent Web Components. It brings native decorators like `@State` and `@Component` (similar to Angular) but pairs them with JSX for rendering.
* **React's workaround:** Since Stencil compiles down to ultra-lightweight raw Web Components, its initial bundle footprint is tiny. React counters this by supporting **code-splitting** natively using `React.lazy()` and `Suspense`. This ensures that you only ship the exact component chunks required for the immediate page layout, keeping the application highly performant.

### 6. Solid.js

* **What it has that React doesn't:** Solid looks exactly like React (using JSX and fine-grained state hooks called signals), but **it drops the Virtual DOM entirely**. It compiles components down to native DOM nodes, meaning components execute *only once*. Changing a signal updates only the specific text node in the browser, destroying React in pure benchmarks.
* **React's workaround:** React relies heavily on event batching and scheduling algorithms (Concurrent Mode). Instead of updating the DOM node instantly on every tiny tick, React batches multiple state changes into a single paint session. Modern React features like `useTransition` allow you to mark low-priority UI changes, keeping the primary user interactions buttery smooth even under heavy loads.

### 7. Alpine.js

* **What it has that React doesn't:** Alpine is an incredibly micro-sized library (~4KB) designed to add progressive interactivity directly onto raw, server-rendered HTML using custom attributes like `x-data` and `x-for`.
* **React's workaround:** React is intended for heavy, client-side Single Page Applications (SPAs). However, if you want Alpine-like speed and minimal initial payloads, React utilizes **Server-Side Rendering (SSR)** and **React Server Components (RSC)** via frameworks like Next.js. This allows the server to generate the static HTML and pass a minimal JavaScript payload to the client for hydration.

### 8. Mithril.js

* **What it has that React doesn't:** Mithril is a super-lightweight, blazing-fast client-side framework (~8KB) that packs its own ultra-fast Virtual DOM engine, an integrated router, and an HTTP request utility out of the box. Everything is defined in raw, highly optimized pure JavaScript configurations using its custom `m()` hyperscript function.
* **React's workaround:** To combat the overhead of its larger library bundle compared to Mithril, React uses advanced tree-shaking mechanisms during the build step (via bundlers like Webpack or Vite). This strips out any unused code features from your production build. Combined with React's heavily optimized rendering pipeline, it bridges the performance gap beautifully on real-world applications.

---

## Making React.js Achieve the Performance of Other JavaScript Libraries and Frameworks (Part 2)

Looking at the landscape described in the video, React has become the "gold standard" for declarative UI, but it takes a minimal approach. Because it intentionally avoids being "opinionated," it lacks built-in features that other frameworks offer out of the box.

Here is how React compares to the ones you mentioned, and how the community typically fills those gaps.

### Angular.js

* **What it has that React lacks:** It is a "batteries-included" framework. It comes with its own robust router, HTTP client, and form-handling tools. It is strictly opinionated and requires TypeScript.
* **React Workaround:** React relies on the open-source ecosystem. We bring in libraries like `react-router` and `axios` (or `fetch`) to handle these tasks. For structure, we often use frameworks built *on top* of React, like **Next.js**, which provides that "opinionated" structure and tooling React lacks.

### Vue.js

* **What it has that React lacks:** Vue provides an official router and state management library as part of its core ecosystem, plus a CLI that guides you through project setup.
* **React Workaround:** Similar to Angular, React developers use community-standard tools. Because Vue is very approachable, React developers often use similar patterns via tools like Redux Toolkit or React Query to achieve comparable state management and data fetching.

### Svelte.js

* **What it has that React lacks:** Svelte is a compiler. Unlike React, which ships a runtime (the Virtual DOM) to the browser, Svelte converts your code into plain, highly optimized imperative JavaScript at build time.
* **React Workaround:** React uses the Virtual DOM to compare changes and update only what is necessary, which is efficient but adds overhead. React compensates for this by using hooks like `useMemo` and `useCallback` to prevent unnecessary re-renders, ensuring the app remains performant despite the runtime overhead.

### Lit.js

* **What it has that React lacks:** It focuses on **Web Components**—a native browser standard. Components built with Lit are true custom elements that can work in *any* framework, not just React.
* **React Workaround:** React can consume Web Components, but it historically had issues passing data (props) correctly to them. React developers typically wrap Web Components in a standard React component to ensure they play nicely with the React lifecycle and event system.

### Stencil.js

* **What it has that React lacks:** Stencil is a compiler that generates standard Web Components but offers a developer experience similar to Angular (classes and decorators) while using JSX.
* **React Workaround:** React developers build internal component libraries. If we need to share components across different stacks (e.g., if a company uses both Angular and React), we might build with Stencil and export the components as a library that React can consume as standard imports.

### Solid.js

* **What it has that React lacks:** It uses a "fine-grained reactivity" model. Like Svelte, it doesn't use a Virtual DOM. It updates exactly the specific part of the DOM that changed, which is incredibly fast.
* **React Workaround:** React "reacts" to state changes by re-running the component function. To keep this efficient, React developers are careful about component decomposition (breaking things into smaller pieces) and using memoization to ensure that when a state changes, only the smallest possible tree of components re-renders.

### Alpine.js

* **What it has that React lacks:** It is designed to be dropped into existing HTML, similar to how we used to use jQuery but with a modern, declarative syntax. It is incredibly tiny and doesn't require a build step.
* **React Workaround:** React is generally overkill for simple, static pages. If you need that "Alpine-like" feel in a React project, we might just use standard DOM manipulation or small, focused hooks, but usually, we just accept the slight complexity of a React component because we are already committed to the full application lifecycle.

### Mithril.js

* **What it has that React lacks:** It is extremely lightweight and fast, providing a "pure JavaScript" approach to defining UI without the need for a JSX transpilation step.
* **React Workaround:** React developers utilize `React.createElement` (which is what JSX compiles down to) if they want to avoid JSX, though this is rare. React achieves high performance through its mature, highly optimized reconciliation algorithm, which, while different from Mithril’s approach, is battle-tested at the scale of Facebook.

---

At the end of the day, as I tell my students, it’s not about which one is "better"—it’s about which one fits your project's needs. React's strength isn't that it has everything, but that it is simple enough that the community can build anything on top of it.
