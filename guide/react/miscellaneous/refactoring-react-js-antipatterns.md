# React.js Antipatterns

React.js is elegant and minimal on the surface. Just write a JavaScript function to represent a component that automatically renders when your data changes. It's simple, but also misleading. In reality, React is a highly complex UI library with a good amount of technical baggage that has accumulated over the last decade. Many newer frameworks attempt to do things better, but React is still the king, and if you want to be a web developer in 2026, it's a very good idea to learn it.

The problem is that React is unopinionated, yet provides many different ways to solve the same problems. That leaves us developers with plenty of room to screw things up with our own stupid ideas. In today's episode of Code This Not That, we'll look at 10 anti-patterns in React, along with tips and tricks to improve our code and also prepare for a front-end technical interview.

Before we get started, I have an announcement. I'm working on a brand new course for Pro members that teaches the fundamentals of React in my "100 Seconds of Code" format, then puts those concepts to use by building multiple full-stack applications from scratch. The course is not finished yet, but I'll be releasing new videos for it every couple of days on fireship.io.

---

## 1. Big Components

When I initially started building a React app, I usually start by writing one big giant component, often in the App component provided by Create React App. And that's intentional, because I usually don't know how I want my code to be organized initially, and I don't want to waste my time over-organizing things before I even know what I want to do. However, this results in an anti-pattern of having one overly large, deeply nested component. A component like this is hard to understand, refactor, and test.

We can improve this code by refactoring into reusable components. Like, this Navbar could easily be broken down into one or more components that better represent what it does. Now, that may sound like a lot of work, but luckily there's a VS Code extension called Glean that can leverage the IDE to do this work for us. Install it, then highlight the code you want to extract into its own component. Click the light bulb and you'll see a bunch of options to refactor, like "render conditionally" or "extract component." Give it a name, then it will automatically move the code while including the required props. It's a massive timesaver that I couldn't imagine living without.

---

## 2. Nesting Gotchas

Now, when you start refactoring a large component, you might be tempted into another anti-pattern of nesting components. In this example, we've defined a child component that lives inside the parent component. The child uses a function defined in the parent, and by defining it here, we don't need to provide a prop for that function. It feels very intuitive and it works perfectly fine, but there's a major problem here. Every time the parent component is rendered, it will also redefine the child component, which means it gets a new memory address, and that could lead to performance issues and unpredictable behavior.

The solution is to either not define a child component at all, or to move the child component out of the parent and pass the function in as a prop. This example demonstrates how React is very simple on the surface, but if you don't know exactly what's going on, it's easy to shoot yourself in the foot.

---

## 3. Failure to Memoize

Here's a similar example of a component that does too much work and might end up causing performance issues. Let's imagine we have a component with two different pieces of state. On one piece of state, we need to run an expensive calculation anytime the value changes. The problem with our current implementation is that anytime the state changes on this component, it will rerun the expensive calculation even though it only depends on the one count value. It's not very obvious, but you have a potential performance bottleneck here.

In a situation like this, you'll want to use the `useMemo` hook. What it will do is remember the last value and only run the actual function when its dependent data changes. You might also run into this situation when working with functions, and for that, React provides a `useCallback` hook.

---

## 4. Useless Divs

Now, another thing you might run into is that when defining a brand new component, you get an error when trying to return two sibling elements together. That's because every component can have only one root element. So what you might do is wrap it with a `div`. That works perfectly fine, but it leads to a bunch of unnecessary `div`s in your markup, and that can cause issues with accessibility and CSS styling.

To address this concern, React has a built-in Fragment component, or better yet, you can use the shorthand syntax of an empty element, which tells React to render nothing as the parent element.

---

## 5. Messy Files

Now, as your app grows in complexity and you start creating more and more components, you'll want to have an opinionated way to organize them. A good rule to follow is one component per file. It can be tempting to export multiple components from a single file, but things will get pretty complicated quickly. If a component is going to be exported, it's generally best that it lives in its own file.

Now, in larger projects, I would take things one step further and give every component its own directory. If you name the file `index`, then you can easily export it from that directory. But inside the directory, you can add other files like a CSS module, for example, or anything else you might need for testing, Storybook, TypeScript, and so on. This is how they do things by default in Angular, and I find it works really well for large projects.

Now, there is one drawback when naming your component `index`, and that's the fact that it's kind of confusing when working with tabs in your IDE. What you can do is give your component file a regular name, then use the `index` file to export it. That's called a barrel, and it will keep your imports nice and concise while also providing a readable file name for the IDE.

---

## 6. Big Bundles

One of the biggest problems with big, complex apps, though, is that they're big. And what that means is that when you ship your app to production, it'll have a slow initial page load because it takes a long time for the browser to download the JavaScript bundle. So what can we do about that?

If you're using a tool like Next.js or Create React App, which are built on top of webpack, it's very easy to implement code splitting. Normally, to import code, you use an import statement. However, browsers now support dynamic imports, which allows you to load a module asynchronously using the `import()` function. When webpack sees that code, it automatically knows to split that code into a different bundle, which won't be required until after the initial page load.

That works fine for plain JavaScript, but not so much when it comes to React components. However, React has a feature to support lazy loading, which allows you to use dynamic imports on React components. Once a component is dynamically imported, you can then wrap it in the `Suspense` component to show a fallback UI when it's loading.

---

## 7. Prop Drilling

Now, another problem you might run into with big projects is that you might have one component at the very top that holds your state, but then you have a deeply nested component that also needs to use that state. What you have to do is then pass that state as a prop to a bunch of intermediate components that don't actually need it, until it finally gets to that child. This is known as prop drilling because it makes you want to drill a hole into your brain.

One solution is to bring in a state management library like Redux, but that's a heavy-handed approach. When you have global data that's used everywhere, like an authenticated user, for example, you can share it everywhere with the Context API. You first provide the data at a certain point in the component tree, then any component nested under it at any level can access that data.

Sounds awesome, but it does come at a cost. The Context API is something that you should use sparingly because it makes your components impossible to reuse without having that provider as a parent. Most apps only have a handful of values that are truly global. That stuff can go into context, while everything else should be more localized.

---

## 8. Prop Plowing

Prop drilling is a vertical problem, but you might also end up with a horizontal problem called prop plowing, which is a term I just made up. What might happen is that you end up with components that have a lot of different props, and you end up with this long, repetitive code where each prop has the same name as the variable passed to it.

When you have an object that contains all the props that you're passing to the child, you can use the spread syntax to pass them all at the same time. That makes your code much more concise, and personally, I'm a big fan of this. However, it does make your code less explicit, so I typically only recommend using it when you have a component with a ton of props that really justifies its use.

---

## 9. Currying

Another area where your React code can get pretty messy is with event handlers in JSX. What happens is you might have a function that takes the event as its first argument, but one or more other values as secondary arguments. That means to call it, you'll need to break out an arrow function, and this can get pretty messy if used in multiple places.

A cool little JavaScript trick here is to create a curried function. Basically, it's just a function that returns another function. The outer function takes our custom arguments, while the inner function handles the event that's passed by default. This eliminates the need to define an arrow function for each event. Not only does that make your code look a lot cleaner, but it also gives you a legitimate use case for currying, which will impress your friends and family.

---

## 10. Code Smarter

And that brings us to anti-pattern number 10. When working with the `useState` hook in a component, it's tempting to put all of your data in a single object. It makes the code look cleaner and may also seem more performant because you only need to call `setState` once. However, what you should know is that React 18 will do automatic batching whenever you update the state. That means calling `setState` multiple times in the same function will not trigger multiple renders. Therefore, it's not a big deal for performance, but more importantly, it makes your code difficult to extract into a custom hook.

In the olden days with React class components, it was common to organize your code into smart components and dumb components, where the smart components control the data and the dumb components just render UI with props. There's nothing wrong with this pattern, but nowadays it's easier to just extract your logic into a custom hook. What I like to do is build my component with a bunch of different stateful values at first, then if things get too complex or I want to use that code in a different component, I extract it into my own custom hook, which itself is just a JavaScript function. And this allows you to treat virtually all your components as dumb components while your custom hooks handle the more complex business logic.

---

And with that, we've looked at a small preview of the different things you can screw up in React. Check out my full course if you want to learn more about React, and here's a special discount for making it all the way to the end of this video. Thanks for watching, and I will see you in the next one.
