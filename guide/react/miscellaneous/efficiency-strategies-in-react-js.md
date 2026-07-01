# React.js Efficiency Strategies

## Mastering React.js in the Easier Ways

Picture this: It's 2013 and Facebook engineers are drowning in complex code while trying to make the newsfeed faster and more interactive. Enter React, their savior. Designed to make building dynamic user interfaces a breeze, React is all about components. Think of them as Lego bricks. You build a web app by snapping together these reusable pieces, creating a structure that's both strong and flexible.

Why care about React? If you've ever waited for a web page to load, you'll love React's speed. Its Virtual DOM updates only the parts that change, avoiding full-page reloads for lightning-fast updates. Plus, if you wanted to transition into mobile app development, React Native lets you create native iOS and Android apps using the same principles. Companies like Airbnb and Tesla use it for sleek mobile experiences.

Ready to start your React journey? First, you'll need Node.js and npm. Think of npm as your app's personal shopper, fetching all the packages you need. With these tools in hand, creating a new React app is a piece of cake. After that, just open your terminal and type `npx create-react-app` followed by your app's name. This tool provides a boilerplate setup with a standard directory structure and configuration. If you've already created a folder with the name you want, just type `./` to put the boilerplate into the same folder. Voila! You've built your React app from scratch.

Once your app is set up, you'll notice a well-organized folder structure. Understanding this layout is key to mastering React. On the root directory, it contains configuration files and folders that are essential for your project. First, we have the `node_modules` directory. This directory contains all the dependencies and subdependencies a project relies on to function correctly. For example, for React to function correctly, it needs a lot of commands and programming behind the scenes. The `node_modules` directory handles all of that.

After `node_modules` is the `public` folder. This folder contains static assets that will be served directly by the web server. For example, inside this `public` folder is the `index.html`. This file contains a div with an ID of `root` where your React app will be injected. It serves as the entry point for your app; when someone visits your website, the browser loads this file first. We will discuss more about it later. Next, we have the `manifest.json` file. This JSON file provides important metadata about your web application, such as the app name, icons, theme colors, and display settings. Additionally, you'll find the `favicon.ico` file here. This is a small icon associated with your website, displayed by web browsers and other software to help users visually identify your site. You will also see various logos here because the `public` folder serves static assets. Serving static assets makes your website faster, more reliable, and easier to manage. You can create a folder named `images` within the `public` folder to store your images. Similarly, you can create folders named `fonts`, `videos`, and any other static assets you need. And finally, you also have the `robots.txt` file here. This is a valuable tool for controlling how web crawlers interact with your site. It helps you manage crawler traffic, prevent the indexing of sensitive content, and optimize your site's SEO.

After the `public` folder, let's move on to the `src` folder. The `src` folder is like the heart of your React project. It holds all the main code and files you need to create and run your app. The most important file here is `index.js`. This file is where your app starts; it's like the first step in getting your app to show up on the screen. Inside `index.js` is where you render your first component, which is typically `App.js`. This rendering process is handled by `ReactDOM.render`. This process effectively connects the React application to the static HTML structure provided in `index.html`. And finally, we wrap your app component with `React.StrictMode` so that it will highlight potential problems in the application during development, which is good for debugging.

After `index.js`, you'll find `App.js`. This file is like the starting point for your whole application. Here you can build and organize your app's user interface and functionality. It's where you create and arrange all the different parts of your app like buttons, forms, and pages. It's like when you're building with vanilla HTML and CSS, this is your `index.html`. Inside here is the boilerplate code set up by React. You can now run your React app using the command `npm start`.

Inside `App.js`, the code isn't just HTML or JavaScript; it's a unique blend of both. This magical blend is known as JSX, short for JavaScript XML. JSX is where JavaScript's dynamic power meets the simplicity of HTML. For instance, JSX allows you to embed JavaScript expressions within curly braces directly in your HTML-like code. This means you can dynamically insert values or execute JavaScript logic right within your JSX components, or you can write multiple lines of HTML inside parentheses like this one.

But who wants to keep rewriting the same JSX code for every single page? Imagine having to maintain thousands of blog posts; that's enough to drive anyone crazy. So, React introduces what we call function components. If you peek into the `App.js`, you'll find an example of a function component. A function component has four parts. Firstly is the function definition. A function component starts with defining a JavaScript function. This function can have any name, but by convention, it starts with an uppercase letter; in our case, it is named `App`. After that comes the return statement. This statement tells React what to display when the component is used. Here you define the JSX structure and content that will make up your UI when the component is displayed. It's where you assemble the elements to create the visual and interactive experience for your users. And finally, you can export your function component. Why do we do this? We do this so that other components can also use it.

For example, to create a button component, you would create a folder named `components` inside the `src` directory, and then create a file named `Button.jsx`. Inside this file, you define your function component and its JSX structure within the return statement, and then export it. By doing this, we can now access the `Button.jsx` in `App.js` by importing it and including it within our return statement.

But how do we style this button component? As you can see, we have a file called `App.css`. Inside this file is all the boilerplate design we already saw earlier when we ran our React app. For now, let's remove everything and start from scratch. This file is like your ordinary vanilla CSS. Here you can design your HTML as usual, but the difference you'll see is in how we declare the class selector. In React, we don't declare it as `class` in JSX, but as `className`. For example, let's go to our `Button.jsx` and give this button a className of `btn`. And if we go to `App.css`, we can now design this button.

But what if we have a lot of components and pages to design? We can't just keep writing in the same CSS file, right? Well, you can create another CSS file inside the `src` folder and then import it in the component file, which in our case is `Button.jsx`. This is the same case with `index.css`, which is primarily imported in `index.js` to style the body and font family.

After learning how to design your pages and components, let's now move on to `App.test.js` and the other files. Testing is a critical part of software development, which is why React provides tools and Frameworks for testing components. `App.test.js` is a file where we write tests for our App component, usually using the Jest testing framework along with React Testing Library. But this is another topic that we will discuss in the future. For now, let's focus on the basics of React. Finally, there is the `reportWebVitals` file. This is a function that measures and reports the performance metrics of your web application, such as page load times and user interaction timings.

After learning about the `src` folder, we can now move on to the other files like `.gitignore`. The `.gitignore` file is used to prevent certain files from being accidentally committed to Git. For example, leaking an API key, like OpenAI API keys, has become a recent topic. And finally, there is the `package.json` and `package-lock.json`. The `package.json` file holds important information about your project and lists the tools and libraries it needs. And `package-lock.json` is automatically created to make sure everyone who installs your project gets the exact same versions of those tools and libraries, so things work the same way every time.

Now that we understand the folder structure of React, let's move on to components. Earlier we built our first component, which was a button. Components in React are reusable building blocks that encapsulate HTML and JavaScript logic into self-contained units. For example, what we usually do in vanilla HTML and CSS when we have a three-card div inside a card container is that we wrap them in a div container and then hardcode the same card with a different card name and description, right? But what if we can just make a single card and then use it everywhere without writing the same code? That's how components work. For example, we can just create a new JSX file called `Card` inside the components folder, and then write a function component called `Card` with all the HTML for your card, and then export it. Then, in `App.js`, create a div with the class `card-container` and place three `Card` components inside. Now you have three cards without repeating the same code. Want each card to have its own button? Just add a button inside of the card component. Now every card gets its own button automatically.

But wait, we don't want all the cards to look the same. This is where props come to the rescue. Props let you send data from one component to another. So, to customize each card's name and description, use props to make these values dynamic and changeable. Props make it super easy and fun to create unique, reusable components in React. To use props in your card component, just add `props` inside of the parentheses of your function. Then you can get the card's name with `props.cardName` and the description with `props.cardDescription`. Next, in `App.js`, you can customize your card's name and description. Use curly braces to write `cardName` and `cardDescription` as props.

But what if your card description is super long? No problem; use constants to keep your code neat and readable. What if you have tons of data to pass and writing out each prop name feels like a chore? Use an object to pass multiple props at once. For example, if your cards are now employee cards with details like name, age, position, and salary, you can bundle all these into an object. Objects are like boxes that hold multiple pieces of information. The key is the name and the value can be anything: a string, number, array, or even another object. Here's where the spread operator comes in handy. It helps you access all the props in one go. You can use the spread operator to unpack everything inside the object quickly and easily.

After learning about creating components and using props, let's dive into managing state in React. State in React is like a component's memory that keeps track of information. For example, in our earlier card components, the content was fixed, but what if we want a card that updates like a counter? We need the card to remember the current count and update it when needed. Enter `useState`. `useState` gives us two things: the current state and a function to update it. This lets components change what users see based on events or new data.

Let's create a simple card counter. Make a new file in the components folder named `CardCounter` and import it into `App.js`. In `CardCounter`, we'll show the card name, the count value, and two buttons. These buttons will have `onClick` events for increment and decrement. First, import `useState` and initialize it with a starting value of zero. The first value from `useState` is the current count, starting at zero. The second value is a function, `setCount`, to update the count. Instead of hardcoding zero, use curly braces to show the current count dynamically. In the increment and decrement functions, use `setCount` to update the count. For example, `setCount` increases the count when the increment button is clicked.

And that's just one simple way to use `useState`. You can also use it for conditional rendering. For example, imagine you start with `useState` with a value of `false`. When you click a button, it toggles the state, acting like an on-and-off switch. Inside the button, you can use a ternary operator to decide what gets shown. If you're not familiar, a ternary operator is a neat way to write conditional statements. It works with three parts: a condition to be validated, and after that, it will execute expression one if true and expression two if false. Ternary operators are super handy in React because they let you write clear and efficient conditional logic right inside your JSX and JavaScript code.

And I know we've discussed a lot of concepts today, which is why we've made a PDF version of this video. It's free, but we would really appreciate any support you give to the channel. For more learning material, check out the PDF file for roadmaps, beginner projects, and more. This is just the basics of React; we will still discuss how routing works and how forms work here in React, so subscribe to stay tuned for that. Well, that's it for now. Thank you for watching!

---

## Every General Concept in React.js Explained

Have you ever walked into a room, flipped the light switch, and expected the light to turn on? You didn't care how the electricity flows through the wires. You just wanted the result. That's exactly how React works. You describe what you want the UI to look like. React figures out how to make it happen. Today, we're covering every core React concept, not just what they are, but why they exist. By the end of this video, React will finally make sense. Let's get started.

Before React existed, building interactive web pages meant doing everything manually. Say you had a counter on a page. Every time a user clicked a button, you had to write code to find the element on the page, update the number inside it, and make sure nothing else broke. For a simple counter, that's fine. But imagine a real app, a shopping cart where the item count in the header, the subtotal in the sidebar, and the checkout button all need to update when you add something to your cart. You'd be writing code to manually update five different places every time something changed. And if you forgot one, bug. If you updated them in the wrong order, bug. If another developer touched the same element, bug. This is the problem React was built to solve.

React's big idea is simple. Instead of telling the browser how to update the page step-by-step, you just describe what the page should look like based on your data. React handles the rest. Think of it like ordering food at a restaurant. You don't go into the kitchen and cook it yourself. You tell the waiter what you want, and the kitchen figures out how to make it happen. That's React. You describe the UI. React figures out the steps.

Now, how does React let you describe a UI? Through components. Think of a component like a LEGO brick. A single brick isn't very impressive on its own, but combine enough of them in the right way, and you can build anything. Every React app is built from components. Your navbar is a component. Your product card is a component. Even a single button can be its own component. And here's the important part. A component is just a JavaScript function. That's it. A function that returns what you want to show on screen. But what makes components truly powerful is that they can receive data. Just like a function can take arguments, a component can take `props`. Now, instead of building a separate button for every situation, you have one reusable component. You pass in different `props`, and it adapts. And components can contain other components. Your product card might contain a button. Your product list might contain many product cards. Your entire app is one big tree of components, each doing one job well. So, when you're building in React, always ask yourself, "What's the smallest piece of UI I can make reusable?"

Now, you've probably noticed something strange in those examples. We're writing what looks like HTML inside a JavaScript function. That's not normal JavaScript. This is called JSX. JSX isn't real HTML. Your browser can't read it directly. Under the hood, React compiles it into regular JavaScript function calls. But you don't need to worry about that. Just think of JSX as a cleaner way to describe your UI. There are three rules to remember. Rule one, use `className` instead of `class`, because `class` is a reserved word in JavaScript. Rule two, every element must be closed. Rule three, a component can only return one root element. If you need to return multiple elements side-by-side, wrap them in an empty tag called a fragment. And here's the most useful part of JSX. Curly braces let you drop any JavaScript expression right into your UI. Whatever is inside those curly braces gets evaluated and displayed. String, number, function call, anything.

So far, our components are static. They display data, but nothing changes. Real apps change. Users click buttons. Forms get filled. Data loads from servers. This is where `state` comes in. Think about your phone's battery percentage. It's a piece of data that lives on your phone, changes over time. And whenever it changes, the display updates to show you the new number. That's exactly what `state` is in React. Data that lives inside a component, and when it changes, the component re-renders to show the new value. Here's the simplest example, a counter. We `import` `useState` from React. `useState` gives you two things, the current value, `count`, and a function to update it, `setCount`. When you call `setCount`, React automatically re-renders the component with the new value. The button calls `setCount` on every click, and the new count shows up immediately. Let's see that in action. Click. The count goes up. Click again. React re-renders with the new value. That's the whole loop. `useState` is the most important hook in React.

So, what exactly triggers a re-render? Whenever you call a state setter function, React schedules a re-render. It runs your component function again, builds a new UI description, compares it with the old one, and updates only what changed. React is surgical. It only touches what needs to change. Nothing more. This is what makes React fast. Now, there are three things that catch people off guard with `state`. First, `state` updates are not immediate. When you call `setCount`, the `count` doesn't change right away. React batches updates and re-renders at the right time. Reading `count` right after `setCount` gives you the old value. If your new `state` depends on the old `state`, use the function form. This guarantees you're always working with the latest value. Second, `state` is isolated per component. If you render three counter components on the same page, each one has its own independent count. They don't share `state`. They don't interfere with each other. Third, never mutate `state` directly. If your `state` is an object or array, you might be tempted to do this. `state.name = newName`. React won't see this. Don't. React won't know anything changed, so it won't re-render. Always create a new value using the spread operator. This creates a new object, and React detects the change and re-renders it.

So, every time `state` changes, React re-renders your component. But if it's rewriting the page every time, wouldn't that be slow? This is where React is clever. React never directly rewrites your whole page. Instead, it keeps a virtual DOM, a lightweight copy of your actual page stored in memory. Here, the virtual DOM and the real DOM side-by-side. When `state` changes, React builds a new virtual DOM tree. Then it compares it with the old one. This comparison is called diffing. React figures out the minimum number of changes needed, and applies only those to the real page. Think of it like a spell checker. Instead of retyping your whole document when you fix a typo, it finds just that one word and changes it. React does exactly that. One highlighted node out of 10. This is why React feels fast even in complex apps. All the heavy comparison work happens in JavaScript memory. The slow part, touching the real DOM, is kept to an absolute minimum. And this is exactly why `key` props matter in lists. Here's a list rendered with `map`. Without a `key`, React can't tell which item is which when the list changes. With a stable `key`, React tracks each item across re-renders, and updates precisely what changed. Always use a stable, unique `key`, like an ID. Never use the array index as a `key`.

Components render, but sometimes after rendering, you need to do something outside of just showing UI. Fetch data from an API, set up a timer, subscribe to an event. These are called side effects. Think about a kitchen timer. Your main job is to cook the meal, but you set a timer as a side effect. Something that runs in the background and influences what happens next. `useEffect` is the hook that handles side effects. Here's what it looks like. The first argument is a function containing your side effect. The second argument is the dependency array. The list of values your effect depends on. When any value in that array changes, the effect runs again. React watches those values for you. You just declare what to run and when. There are three ways to use the dependency array. No array at all. Effect runs after every single render. Empty array. Effect runs once, right after the component first appears on screen. Array with values. Effect runs whenever those specific values change. Most of the time, you want one of these last two. Choose based on what your effect depends on.

Now, here's something important. Some effects need to be cleaned up. Imagine building a stock ticker that fetches new prices every second. You use `setInterval` inside your effect to make that happen. But what if the user navigates away from the page? That interval is still running in the background, fetching data for a component that no longer exists. That's wasted resources. Over time, it causes memory problems. This is exactly the problem `useEffect`'s cleanup function solves. The function you return from your effect is the cleanup. Here, `return` an arrow function that clears the interval. React calls this automatically when the component is removed from the screen, or just before the effect runs again. Think of it as an automatic off switch. Always use it when you set up timers, event listeners, or web sockets.

Sometimes we need to store a value that persists across renders, but shouldn't cause a re-render when it changes. `State` would re-render. We don't always want that. That's what `useRef` is for. Think of it like a sticky note on your monitor. It's always there. We can read it and change it anytime, but changing what's written on it doesn't trigger any reaction. `useRef` has two common uses. First, accessing a DOM element directly. We attach the `ref` to an element using the `ref` prop. Then `inputRef.current` gives you the real DOM node. We can call methods on it directly, like `focus`. Auto focusing an input. Scrolling to an element. Measuring size. Second, storing a value without triggering re-renders. Assign anything to `timerRef.current`. React won't notice. It won't re-render. Perfect for timer IDs, previous values, or mutable data. The key difference to remember, `state` is reactive. Changing it triggers a re-render. Refs are inert. Changing them doesn't trigger anything. Same concept, very different behavior.

`Props` are great for passing data from parent to child. But what happens when you need that data five levels deep? You'd pass it through every component in between, even the ones that don't need it. They're just passing it along. This is called prop drilling, and it's painful to maintain. Context solves this. Any component inside the provider can access the value directly, no matter how deep in the tree it lives. Think of context like a Wi-Fi signal. You set up a router, the provider, and any device in the building, any consumer, can connect to it directly. No need to run cables through every room in between. Context has three steps. First, create the context with a default value. Second, wrap your component tree in the provider. Pass the value you want to share. Third, consume it anywhere inside. `useContext` gives you the value directly. No props passed down. No intermediate components. The data jumps straight to where it's needed. Context is perfect for things like the current user, app theme, language settings, or authentication status. Data that many components need, but that doesn't change very often. But, here's the important warning. When the context value changes, every component consuming it re-renders. So, if you're putting fast-changing data into context, like something that updates every second, you're going to have a performance problem. For frequently changing global state, you'll want a dedicated state management library like Zustand or Redux. Context is for slow-moving global data.

Every time a component re-renders, everything inside it runs again. Every variable is recalculated. Every function is recreated. Most of the time, that's perfectly fine, but sometimes it's expensive. Imagine filtering a list of 10,000 products every time anything on the page changes. That's a lot of unnecessary work. `useMemo` lets you cache the result of an expensive calculation. Here in the example, we are filtering products by price. Without `useMemo`, this runs on every single render. With `useMemo`, the result is cached. It only recalculates when `products` actually changes. Not on every render, only when the dependency changes. Same dependency array pattern as `useEffect`. Declare what it depends on. React handles the rest. `useCallback` does the same thing, but for functions. Why does this matter for functions? Because in JavaScript, a function created on one render is not equal to the same function created on the next render, even if the code is identical. So, if you pass a function as a prop to a child component, the child thinks it received new props every render and re-renders unnecessarily. `useCallback` keeps the function reference stable across renders. This works hand in hand with `React.memo`, a wrapper that tells React to skip re-rendering a component if its props haven't changed. Combined with `useCallback`, the child only re-renders when it actually needs to. Stable function reference plus memoized component, a powerful combination for performance-critical trees. But, here's the honest advice. Don't reach for these by default. Memoization adds complexity. Only use it when you've actually measured a performance problem. Premature optimization is one of the most common mistakes React developers make.

Let's say you're building a weather app, a news app, and a user profile page. All three need to fetch data from an API, show a loading spinner while waiting, and handle errors. You could copy-paste the same logic three times, but that's messy and hard to maintain. There's a better way to solve this problem. This is where custom hooks shine. A custom hook is just a function that starts with the word `use` and can call other hooks inside it. Here's `useFetch`, a custom hook for data fetching. It manages three pieces of state, `data`, `loading`, and `error`. A `useEffect` runs whenever the URL changes. It fetches the data, parses the JSON, and updates the state. It also handles any errors along the way. Finally, it returns all three values, `data`, `loading`, and `error`, packaged up and ready to use. And that's it. That's the entire hook. Reusable fetch logic in just 20 lines. Now, any component in your app can use this. One piece of logic used everywhere. No duplication. The hook handles the complexity, so your components stay clean. This is how experienced React developers think. The component only worries about rendering UI. The hook handles all the logic. Separation of concerns. Built right into your functions. Whenever you find yourself copying the same stateful logic between components, that's your signal to extract it into a custom hook.

So, let's bring it all together. React apps are trees of components. Components describe UI using JSX. They receive data through `props` and manage changing data through `state`. When `state` changes, React re-renders the component, uses the virtual DOM to find what changed, and updates only that part of the real page. `useEffect` handles side effects after rendering. `useRef` stores values without causing re-renders. Context shares data across the tree without prop drilling. `useMemo` and `useCallback` optimize expensive re-renders. And custom hooks let you share logic across components cleanly. That's the complete picture. If you want to go deeper on any of these concepts, especially `useEffect`, which has a lot more nuance, let me know in the comments what you'd like to see next. Subscribe so you don't miss upcoming videos where we break down more React concepts like this. Thanks for watching.

---

## Every React 19 Feature Explained

React has got a major update in version 19. But before you get alarmed about how much time it'll take to learn a new version of React, I want to give you some good news: React 19 is less about the code you have to write and more about the code you don't have to write anymore. Let's take a look at what React code you'll be able to remove in React 19, plus some new features it offers to help you build your React projects faster.

---

### React compiler

The biggest part of this new version is the React compiler. Most of the features that are in React 19 are due to the compiler. So, what does it do? The React compiler will convert your React code into regular JavaScript. The main benefit of this is to improve your overall app performance, but what's even better is that it removes the need for you to think as much about performance.

---

### No memoization hooks

That means you no longer have to use manual memoization tools like `useCallback`, `useMemo`, and `memo`. These tools were necessary to prevent unnecessary renders, but they are hard to use properly, even with React reminding you to use them in the console.

In this code, for example, `useCallback` prevents the `increment` function from being recreated on each render, and `useMemo` is used to recompute the `doubleCount` value only when `count` changes. But now, the new compiler optimizes your React code automatically, so you can completely remove any performance hooks you previously had.

---

### No forwardRef

And it gets even better! In React 19, you also no longer need to use the `forwardRef` function. Up until now, if you wanted to pass a ref to a child component, you would first create a ref, then pass that ref as a prop to your child component. But to access it, you had to use `forwardRef`. Now, without `forwardRef`, take a look at the difference: we can pass `ref` as a prop and use it just like we would any other prop, which is a really nice improvement.

---

### use() hook

But there's even more React code to remove. You can do that with the new `use` hook, which lets us load a number of different resources asynchronously. `use` can resolve promises or context. It's a multi-purpose hook, which means it can effectively replace two major hooks: it can replace `useEffect` for things like data fetching, and it can replace `useContext` for reading context data.

---

### Fetch data with useEffect/use

In the past, if you wanted to fetch data from an API with `useEffect`, you first needed to make the API request inside `useEffect`, then put that return data somewhere (usually in a state variable with `useState`), and finally display that updated state in the UI after handling loading and error cases.

Fetching data with the `use` hook, on the other hand, involves resolving the fetch function, which returns a promise. While fetching data, you use the React `Suspense` component to show a fallback UI, and once the promise is resolved, we can show the fetched data in the UI. And all this is a lot cleaner and easier to read than with `useEffect`.

---

### Use context with useContext/use

To read data from React context before React 19, you used the `useContext` hook like in this example where we're displaying the user's name. You first create your context, then wrap the context provider around the components that will use the context data, and then read that data with `useContext` by giving it the context object. But now, `use` can consume context for us as well. Just replace `useContext` with `use` and you're done.

---

### Directives

Directives are another big but simple change to React. If you've used Next.js lately, you've probably already seen them. Directives are just strings which we can add to the top of component files. Directives let us tell React where we want to run a React component: on the client with `'use client'` or on the server with `'use server'`.

---

### Actions

Now, actions are a great new feature that make working with forms a lot easier. Actions are just functions that are called when a form is submitted. These functions are connected to the action prop of any form element, and with React 19, actions can now be executed on the server or client.

---

### Client Actions

Here's a simple client action example where we're alerting the user what they typed into an input. For this example, you first write `'use client'` at the top of your file to make sure it runs on the client, then connect the form action function to the action prop of the form. And if you name the input, you can access the input's value by writing `formData.get('name')`.

---

### useFormStatus() hook

However, if your action is asynchronous, you won't know exactly when your form submission will finish. To prevent the form from being submitted again before it finishes, you can use the `useFormStatus` hook from React DOM. It'll give you information about when the submission is pending, and this is helpful for doing things like disabling the submit button during a form submission.

Here's how it works: you'll first create a nested component inside your form. Inside that component, you'll call `useFormStatus` to get the `pending` property, and finally pass the `pending` property to the `disabled` prop.

---

### useFormState() hook

But what if you want the data returned from an action function? For that, you can use a new stateful action hook called `useFormState`. It's pretty similar to the `useState` hook, except it uses an action function to set the new state.

To make a simple counter using a form, you first give `useFormState` an action function to call and an initial state value. When the action is called, you can access both the previous state value and the form data that was submitted. Finally, to set state, you return the new state from the action and use it in your component.

A more advanced use case for `useFormState` is an "add to cart" button for an e-commerce app. To set this up, you pass an `addToCart` action to `useFormState`. The product ID is on a hidden input, which is passed to `formData` when the form is submitted. Within the `addToCart` function, you use that ID to check if the product can be added to the cart, and finally return a message to the user telling them whether the operation was successful or not.

---

### useOptimistic() hook

But making the user wait for the result of an action isn't a great experience for them, so what can you do to fix it? This is a great use case for the new `useOptimistic` hook, which performs an optimistic update. It's ideal for real-time apps, such as a chat app, to immediately update the user interface with what the user submitted.

If a user submits a message, you could perform an optimistic update and tell the user the message is being sent, and afterwards update it with the server state when it is actually added to the database. To add this functionality, you would first create a separate piece of state for your messages and then pass that state to the `useOptimistic` hook.

Within the action, you then perform an optimistic update, and this is a temporary update to add the new message to state while you're waiting on the server's response. And when it comes back, you can replace the temporary client state with your actual server state.

---

And that is React 19 in a nutshell! Now, if you want to lock in everything in React 19, I've made a complete guide that covers everything you need to know with a complete cheat sheet of all the concepts, all the code in this video, plus live examples for you to use right now. You can grab all that for free at reactbootcamp.com. I hope you learned a lot in this video, and I'll see you in the next one!

---

## Every Concept in React.js

React is a JavaScript library full of fancy terms like reconciliation, composition, and error boundaries. What do all these terms actually mean? Let's start from the beginning with components.

---

### Components

Components are the building blocks of every React app. They allow us to make all the visible parts of our applications like buttons, inputs, or even entire pages. Just like Legos, you can use components as many times as you want. Every React component is a JavaScript function that returns markup.

### JSX

But since React is a JavaScript library, React components don't return HTML markup—they actually return something called JSX, which is JavaScript in disguise. JSX is optional, but the alternative way to make user interfaces is with the function `createElement`, which gets annoying to write pretty fast, so everyone just uses JSX. Since JSX is JavaScript, you can't write attributes like you would in HTML; you have to write them in the camelCase style. That means HTML attributes like `class` become `className`.

### Curly Braces

Unlike HTML, which is static and unchanging, the benefit of using React is that you can use dynamic JavaScript values in your JSX. If you have data, you can display it in your JSX using curly braces. Curly braces accept values like strings and numbers directly. You can use them to make your attributes dynamic, and you can style React elements using a JavaScript object within the curly braces.

### Fragments

Since JavaScript functions can only return one thing, in React, you can only return one parent element from a component. So you can't do this without getting a big error. We could fix this by wrapping these components in a `div`, but maybe you don't want to add another element to the page. Instead, you can use an empty component called a React fragment.

### Props

Okay, but what if I want to pass data into another component? For that, you use something called props. To make a prop, create a name on the component you want to pass data to and set it equal to some value, and that's it. You can then use that prop in the component you passed it to. Props refers to properties on an object, which is what you get in the parameters of each component. To use the prop, take it from the object like a normal JavaScript property. Think of them like custom attributes you can add to any component.

So wait, can you pass anything as a prop?

### Children

Yes, you can. You can even pass other components as props using the `children` prop. If you make opening and closing tags for a component, you can pass other components in between them. These passed components are called children, and you can access them on the `children` prop of the parent component. And it's great for something called composition, which is about organizing our React components in the most optimal way. The `children` prop is really useful for creating layout components when you want your children to have the same common layout.

### Keys

The `key` prop is another built-in prop to React, and no, unlike the name implies, it doesn't unlock anything interesting. The `key` prop is used so React can tell one component apart from another, usually when you're creating a list with the `map` function. A key is just a unique string or number to identify a component. You'll usually know when you need to add a key because React will warn you in the console. Fortunately, if you don't have a unique value for each item, you can always use the current index from the `map` function.

### Rendering

But how does React take all my amazing code and make it display something in the browser? That process is called rendering. React does this for us, but it's important to know how it works because sometimes we can do a bad thing and cause it to infinitely rerender, which crashes our app.

The way React knows how and when to render our application is using something called the virtual DOM, also known as the VDOM. Okay, but what does DOM mean? DOM stands for Document Object Model, which is what every browser uses to model all the HTML elements on a web page, and when you draw it out, it kind of looks like a tree.

Here's the complete rendering process in React: If the state of our React app changes, then React updates the virtual DOM, which is quicker to update than the real DOM. Then React uses a process called diffing to compare the updated virtual DOM to a previous version to see what's changed. Once it sees what's different, React uses a process called reconciliation to update the real DOM with the changes that it found.

### Event Handling

Whenever someone uses our app, tons of events take place like clicks, mouse movements, and key presses, many of which we need to detect. Event handling is how we take those user events and do something with them. React has a lot of built-in events such as `onClick`, `onChange`, and `onSubmit`. These three events are ones you'll probably use the most. If we want to alert users when a button is clicked, we would add the `onClick` prop to the button and connect it to a function that would show that alert.

### State

To manage data in our React apps, we need to use state—not that kind of state, though. State is like a snapshot from a camera; it's a picture of our app at any given time. To manage state, we also can't use regular JavaScript variables because they don't cause our app to render. Instead, we use special functions like `useState` and `useReducer`.

`useState` takes an argument that serves as the starting value of the state variable, which is like 0 in this example, and returns an array containing the state variable and a function to update that state. Using our button example, we could also update the number of times the button's been clicked with the update function `setClicks` and display it in the button with the state variable `clicks`.

### Controlled Components

Controlled components use state values to have more predictable behavior. Here's an example of a controlled component where the value typed into the input is being put into state and controlled by the state variable `value`. Here's how it works: The user types, and `setValue` puts what the user typed into state. The state value is then updated, and finally, the input uses that updated state as its value. Controlled components are a great pattern to use because if we want to change the component's behavior, we just need to change the state that controls it.

### Hooks

`useState` is an example of a React hook, which allows us to hook into features such as state within function components. There are five main types of hooks:

* **State hooks** like `useState` and `useReducer` help you manage state within React components.
* **Context hooks** such as `useContext` let you use data passed through React context.
* **Ref hooks** such as `useRef` let you reference things like HTML elements.
* **Effect hooks** like `useEffect` let you connect with external systems like browser APIs.
* **Performance hooks** like `useMemo` and `useCallback` can improve performance by preventing unnecessary work.

You'll use all of these hooks at some point, but the majority of the time, you'll likely use just three hooks in your React components: `useState`, `useEffect`, and `useRef`.

### Purity

When you think of the word purity, you might think of something like purified water. Purity is a term used to describe how React components should work, but this type of purity is more like how mathematical formulas are pure. Pure React components mean that the same input should always return the same output. To keep a React component pure, they should only return their JSX and not change any objects or variables that existed before rendering. The cup component in this example is impure because it changes the variable `count` during render, which exists outside the component. This leads to the JSX having the wrong output when it is used more than once.

### Strict Mode

To help make sure we don't run into errors like this, we can use something called strict mode. Strict mode is a special component which tells us about mistakes as we develop our React apps. It's really convenient because it's just a component we usually wrap around our root App component, and it'll tell us when we really shouldn't do something.

### Effects

But what if we need to do something outside our React app? Your app might need to talk with a browser API or make a request to a server. If you do have an external system, you're going to need a way to step outside of React. Effects are code that reach outside of our React application. Usually, effects—also known as side effects—can be done within event handlers, for example, to make an HTTP request when you submit a form or click on a button. If you can't run your effects within an event handler, then you can run them using the `useEffect` hook. For example, a common pattern is to fetch data when components first load with the `useEffect` hook.

### Refs

Like effects, sometimes you want to step outside React and work directly with the DOM. To reference an actual DOM element, you can use what's called a ref. You can create a ref with the `useRef` hook, and to get access to a DOM element, use the `ref` prop on any React element. For some tasks, such as focusing an input, it's much easier to reference the actual DOM element instead of attempting to do it the React way.

### Context

Context is a powerful way to pass prop data through your app's components. Most React apps have tons of nested components. To get data down multiple levels involves passing the same props through components that don't actually need it. Context lets us jump through the component tree and use data at any level without making props. To use context, you first create context in a parent component, then wrap your parent component in a special context component called a context provider. Put the data you want to pass down on the provider, and finally, access that data in any child component with the `useContext` hook.

### Portals

Portals, on the other hand, are kind of like context but for components. Portals let you move React components into any HTML element you select. Portals are great for components that can't be displayed properly because of their parent component's styles—for example, for displaying modals, dropdown menus, and tooltips. To create a portal, just use the `createPortal` function, pass your component to it, and choose the HTML element where you'd like your React component to appear.

### Suspense

Suspense is a special component that helps you handle loading a component or its data. Suspense is helpful for components that take some time to fetch data. It provides a better user experience to show a fallback component like a loading spinner until the data is available, instead of nothing. Suspense is also useful if you're lazily loading a component, which lets us load a component only when it's needed.

### Error Boundaries

Since React apps are all JavaScript, errors that happen during rendering can totally break your app. Error boundaries are components that let you catch app-breaking errors and show a fallback component to tell the user about what happened. For example, our app will crash if we run this code because it throws an error when there's no user. To prevent our app from crashing, we'll first add an error boundary to display a fallback component with a more helpful error message to be displayed to the user.

---

## 7 React Lessons

### React State Must Be Immutable

React seems to come with its own dictionary of terms for you to remember. One term I really didn't understand as a beginner was immutable. Not like muting a remote; immutable like you can't change React state by mutating it. But that's weird because we mutate data all the time in JavaScript. We do a lot of mutations with objects and arrays in particular. We mutate objects by adding or removing properties, and we mutate arrays by adding or removing array items. There's nothing wrong with mutations, so why does React try to tell us we can't mutate data?

If state is immutable, it doesn't mean it never changes, but you avoid mutations by replacing old data with new data that includes the changes you want it to have. To do that, you have to follow the basic steps of: make a copy of the old data, make the changes you want, and replace the original with the copy.

So now you can see why this code won't work. We're adding a new user to state and then showing that user, but adding a new user won't cause our component to rerender. This is because the `push` method performs a mutation; it doesn't create a copy of the original users array. This won't cause an error, but nothing's going to happen. To fix this, you have to update your state immutably by using a method that copies the original array before applying changes. You can also use the spread operator to copy the previous items into a new array.

---

### Don't Use State for Everything

It's also important to realize a lot of stuff doesn't need to be put in a state hook. When I first started using React, I used `useState` for everything, but after building some projects, I found that a lot of state shouldn't be put in `useState` or `useReducer`. You've got lots of types of state in your React app. State can come from your server, from your URL, and there's state that lives inside local storage, to name a few examples.

If you've been a React noob, you probably recognize this code: we're trying to manage server state by fetching it in `useEffect` and putting it in state. But you're way better off using a dedicated library like React Query for this, as I'll explain later. As for URL state, you might have tried to put it in local state like this, but if you're using Next.js or React Router, you've already got a dedicated hook like `usePathname` or `useLocation` that gives you all that data.

Notice that we're using `useEffect` to try to synchronize some state, but when you know what doesn't need to live in state, you can get rid of `useEffect` entirely. So before you reach for a state hook, just go through this simple checklist:

* Is this a simple value that can be computed each render?
* Is there a library in my app that's already holding this state?
* Does it need to be rendered?

And if the answer to all these is no, then you can consider putting that data in state.

---

### Derive Values Without State

I used `useEffect` and `useState` all the time when first getting started with React, and a lot of the time it was for a type of value called a derived value. Derived values are data that are created from other state or props data. When I was new to React hooks, I thought I needed to listen for changes in data with `useEffect`, like I'm doing here with the `date` prop. But the cool thing about React is most derived values, like this formatted date, can be used right inside your component with no hooks needed. If that data can be derived from another state or prop value, just do that during render. That component is going to rerender anyway when props change. This is one of the most common mistakes React devs make, even if you're not a beginner. Recognizing this new type of data will let you remove a lot of unnecessary code.

---

### Compute Values Without Effects

Another very similar concept that will radically simplify your code is computable values. You might be computing some value within `useEffect` based off of state or props, but if that computation doesn't require an actual side effect like a network request, you don't need `useEffect` at all. Like derived values, just perform your calculation directly inside your component. If it's an expensive calculation, you can always wrap it in `useMemo` to recompute it only when its dependencies change. At most, you're only using one hook, and you have one less state variable to think about.

---

### Keys Should Actually Be Unique

Now be honest, how many times have you written code like this as a React developer? I've done it too many times to count, but this is a big no-no. Indexes that we get from the `map` function are not unique. Using non-unique indexes can come back to bite you because unique values are the only way for React to tell list items apart.

Fortunately, there's a really easy way to create a unique ID in the browser with the `crypto.randomUUID()` function, but you should never call it like this. Doing this will create the ID on every render, which tells React to destroy and recreate your list items every time the key value changes. Make sure to generate the ID only when your state is updated. If you have an array of objects, it's a great pattern to add the ID as a separate property on each element.

---

### Don't Leave Out Dependencies

Dependencies in React can be annoying. Dependencies are values that hooks need, and these have to be manually written out in an array. What's worse is that these hooks will punish you if you don't add them. This cruel and unusual punishment is known as a stale closure. It causes weird behavior such as your UI not displaying the correct data, like in this simple timer component that uses `setInterval` to count up from zero every second.

This looks fine, right? Well, by not including `count` in the dependency array of `useEffect`, it won't rerun when `count` changes. The closure inside `useEffect` only captures the value of `count` in that first render, which is zero. And because it stays the same, the `count` value is stale and our timer won't count higher than one. Make sure to always include your dependencies, and if things aren't updating like they should in your UI, check the dependencies array of hooks like `useEffect`, `useMemo`, and `useCallback`.

---

### Use useEffect Last

Out of all of these lessons, the one I wish I knew years ago was that you're not a bad developer for disliking `useEffect`. In fact, I try to avoid it as much as possible. There's a good reason why React frameworks have created solutions to keep you from using it. `useEffect` is hard because it only specifies *when* code should run; it doesn't tell you *why* it should run or what it should do. There are ways you can improve this slightly, such as naming your `useEffect` function, but this doesn't fix `useEffect`—it just aids your understanding.

But I need `useEffect` to fetch data, right? If you're still fetching data in `useEffect`, do yourself a favor and replace it with TanStack Query or SWR. `useEffect` is probably the worst place to fetch data because of how the hook works. Fetching in `useEffect` means you're always requesting data after the component is rendered, which leads to a far worse user experience as compared to tools that allow you to render as you fetch.

Here are a few tips to keep `useEffect` out of your code:

* Derive your values in render.
* Respond to events with event handlers.
* Fetch your component data with React Query or on the server.

---

## Dealing With React.js State in the Better Way

By far the biggest mistake that I see React developers make, especially beginner React developers, is that they store the wrong information in state. Now, this won't actually break your application, but it'll lead to lots of problems and bugs in the future that are really hard to find the root of unless you understand the proper way to store state. And today we're going to talk about derived state and how to handle it because most beginner developers do it wrong.

Welcome back to WebDevSimplified. My name is Kyle and my job is to simplify the web for you so you can start building your dream projects sooner. And today we're going to be talking about derived state in React. And this is actually based on a blog article I wrote a couple years ago. All the concepts are still completely up-to-date. So, if you prefer like a written version of this, you can check out this article right here. But today I'm going to show you an actual video version of what I'm talking about.

So, first you can see we have quite a bit of code to start out this project. I'm going to explain exactly what's going on so you understand it. It's just going to help explain the point that I'm talking about. So, on the left here all of our code is in this one single function `App` component here. And all we have in this `App` component is two pieces of state. We have a `users` array and this contains all of our users which have an ID, a name, and an age. And then we have this `selectedUser`. So, over on the right-hand side here you can see we have an increment and a select button. So, when I click select, all it does is selects a user and it puts it at the top just like that.

Now, if we scroll down a little ways you can see the HTML for that. We have our `H3` at the top for our selected user. And then we're just looping through our users, printing out a row that has their name, age, and then a button for incrementing them and selecting them. If we go to this increment function, all it does is add one to their age. So, if I come over here for Kyle, click increment, you can see the age increases by one every time. And then select user is super straightforward. It just takes the ID, finds the user in the array with that ID, and uses that as our selected user.

So, let's just refresh our page over here so we have the blank default data. And as you can see, when I was playing around with the app it looked like everything was working fine, but there's actually one huge bug with this application that's really hard to see unless you know what's going on. And that's that we're storing our user, our selected user here, which is derived state. So, when we update our user in our array, we're not actually updating this selected user. Take for example Mike here, he's 54 years old when I selected him, and if I click increment, you can see his age is increasing down here, but the age up here is not increasing – sorry, not increasing – until I click the select button again. And that's because whenever I select a user, I'm storing the user here as our selected user, and that user is not the same user that's in our array. They are two different instances of data that are supposed to both be referencing the same thing, but they're referencing different things.

Now, there's lots of different ways where you could be storing derived state. This is probably one of the most common where you're trying to take a single element out of an array, such as a selected element, but there's tons of other examples where, for example, you have like a filtered list of items, and you have a search query that you need to store. Instead of storing the filtered list, you would want to store the search query. In our example, we don't want to store this full user, because if the name changes in our user array, we want to make sure we take that into account, or if the age changes, for example. All we want to do is store a reference to that user by storing the actual ID of the user.

So, to change our code, it's really easy. Instead of storing a selected user, we're going to store a selected user ID. So, I'm going to change both of these to say ID here. Down here, I'm going to store the selected user ID, which is just the ID we pass in right here. And then if we just scroll down a little ways, this will just say `selectedUser.name`, `selectedUser.age`. We don't have this `selectedUser` variable yet. When I save, we're going to get a bunch of errors, as you can see. So, what I need to do is I need to come up here and I need to get our selected user. So, we can just say `const selectedUser = users.find` where the `user.ID` is equal to our `selectedUserID`. There we go. Now, if I save, that'll get rid of those errors, and if I select Kyle, for example, and click increment, you can see both of these numbers are updating at the exact same time.

And that's because this selected user right here is a piece of state or piece of data that we need to have for our application, but this piece of data can be derived from our state. For example, it can be derived from this selected user ID and our `users` array right here. So, we don't want to store this selected user in state because it should be derived from our other pieces of state. Anytime you have state that can be derived from other pieces of state such as this selected user here, you want to make sure you do not store that in state. Otherwise, you're going to have two pieces of data that both need to update at the exact same time and that's really difficult to keep track of in React. So, a lot of times you're going to run into bugs which are hard to find. And then those bugs often times get pushed up to production where your users have to deal with them. So, this is a great way of avoiding that problem.

Now, there is one minor problem with this though is that there's a small performance impact because now every single time our `App` component re-renders, we need to filter our list of users to find the correct one. And if our list here had thousands and thousands of users, that would be very slow to perform. So, this is where you can actually take this one step further and use the `useMemo` hook to memoize this and make it more performant. So, if you're unfamiliar with the `useMemo` hook or really any other React hook, I have a completely free React Hooks course linked down in the description you can check out that'll cover this hook for you. But for example here, we just need to import that `useMemo` hook and we want to wrap our selected user in that `useMemo`. So, we can say `useMemo` and this `useMemo` is going to get this value right here and we want to update this anytime our `users` array changes or anytime our selected user ID changes. So now, essentially all this `useMemo` does is say, "Hey, every single time our `users` array or our selected user ID changes, rerun this function and get us a new selected user." Like I said, this is really important if our user list is really long for example or if we have a bunch of other state in our application that's changing. For example, if we had like a theme variable that's changing, we don't want our entire selected user to get updated every time our theme changes. We just want to use the same one from the last render.

So, the best way for you to find this particular bug is just look at your state and ask yourself: is any of my state storing the same information twice? In our case, this `users` array was storing our users and our selected user was storing a user as well and they were both storing the exact same information. So, when we upgraded our age here, when we incremented it, we needed to increment the age of two pieces of state instead of just one. So, this is where you can run into that derived state bug. So, if you see that, just realize that this is your problem and try to think: what can I store in my state that is going to make it so that I don't have that duplicate information stored and instead I can just derive that information every time my component renders. And if need be, I can wrap it in a `useMemo` if it's got some type of performance problems.

And that's all it takes to drastically improve the quality of your React code. Now, if you want to take your React skills to the next level, again, I highly recommend you check out my completely free React Hooks course. It's going to be linked down in the description below and covers every single React Hook you need to know. With that said, thank you very much for watching and have a good day.

---

## Error Boundaries in React.js

One of the biggest things that separates a junior developer from a more advanced developer is how they handle errors. Most junior developers don't even think about errors and don't do any error handling at all. And if you do that in React, your application is going to look something like this. As you can see, as soon as you run into your very first error, the entire application goes entirely blank, and that is obviously a terrible user experience. So, in this video, I'm going to show you how easy it is to do error handling in React with error boundaries.

Welcome back to WebDevSimplified. My name's Kyle, and my job is to simplify the web for you, so you can start building your dream project sooner. For this video, we have a really simple application. If I refresh my page in the right, you see we have some loading text, and we're just loading in some information asynchronously in our application. As you can see, really super straightforward what's happening. If we look at the code for it, it's also relatively straightforward. We just have some data components that are rendering different types of data based on the type that I pass in. And inside this component, it's using this brand new `use` hook inside of React to get that data asynchronously. If you're not familiar with the `use` hook, I have an entire video covering it. I'll link in the cards or description. And I even have a completely free React Hook Simplified course that covers every hook in React. I'll link that down in the description as well for you. But essentially, what this does is it gets some data asynchronously for us, and I also added in the ability to simulate what happens in the case of an error. So, if we come in here, we can add that to any of these. We can just say has error, and that's going to simulate what happens if we throw an error from our request because it's a bad request. And now when I save, you can see we're going to get an error, and the entire application goes completely blank. And if I inspect and I look at my console, you can see we obviously have errors inside of here, which is not great.

Now, you already know that there are lots of different ways that I could handle this type of error. For example, if I'm making a fetch request, I could just do a `.catch` on my promise to catch the error that way, or I could do that with any promise really, but a fetch request is kind of the most logical thing you think of. And you can handle the error directly inside the component where you're making that request. But sometimes that's not always the best route because now you have error logic and loading logic and all that inside your component, which really muddies things up a little bit, which is where error boundaries come in. They're really great for catching errors by catching them inside your component without actually being part of your component because they live outside of your component. Now, I know that sounds kind of confusing, but let me show you exactly what an error boundary is.

I actually have one written up here for you so you don't have to watch me type it, but essentially an error boundary is just a component that you create inside of React. So, here's a really simple example of one. You'll notice that this is actually a class component, and that's because to create an error boundary it must be a class component 'cause you need to take advantage of this method right here that's built into a class component. So, before I dive into exactly what this code's doing, let me explain the purpose of an error boundary. An error boundary has this method right here called `getDerivedStateFromError`, and anytime this component or any components that are children of this component throw an error, what's going to happen is instead of, you know, completely wiping out your application as you can see on the right here, what's going to happen is it's going to call this method right here, and it's going to allow you to update the `state` of this component based on the error that happened. In our case, we're not even using the error. All we're doing is we're just moving around a toggle that says, "Do we have an error or not?" That's the only thing in the `state` for this component. We're just saying, "Has there been an error or not?" If this function right here gets called, that means that somewhere in our application, whether it's this component or any of the children of this component, there was an error, so we set this to `true`. And then in our component, the only thing we care about is this `props` for `fallback`. We're just passing a `fallback` component along with it so we can say, "If there's an error, render out this fallback data, otherwise render out the children."

Let me show you how this looks when we actually want to use this. Let's say I come inside of here, and this is the component that I'm having the problems with, so I'm just going to wrap it inside my error boundary. So, I can say `ErrorBoundary`, just like that. Wrap my entire component inside of that, and I need to make sure that I `import` this error boundary, so we can just say `import ErrorBoundary from` and I want to get it from `./ErrorBoundary`, just like that. So, I give this a quick save, and I refresh my page over here. You're going to see that now it's rendering out the text "error". And that's because what's happening is inside my data component, I have an error being thrown. And my error boundary is actually wrapping that data component. So, what's happening is in my error boundary, if we open that back up here, this `getDerivedStateFromError` is being called with our error, and we're saying, "Hey, there's been an error, so that's set to `true`." Now, our component re-renders 'cause the `state` has changed. It says that if we've had an error is `true`, then it renders this `fallback`, otherwise we're just normally rendering the `children`. So, by default this component does nothing because all it does is render out the `children` until an error happens in your application. And then what's going to happen is it's going to render whatever `fallback` you pass to that actual component.

This is why it's really important that you wrap specific sections of your application in error boundaries. For example, each one of these cards I should wrap inside of its own error boundary. Let me just do that real quick. There we go. So, now no matter what happens, if any of these fail, I'm just going to get the text "error" instead of something else bad happening like my application going entirely blank. Another really good use case for an error boundary is actually to wrap your entire application. So, here where we have our app, it makes a lot of sense to wrap the entire thing inside of this error boundary. Let me just make sure I `import` that, and I close it off. And then you can put something inside of here like, "There was an error." And now no matter what happens in your application, the user will be notified because you're saying, "Hey, there's been some type of error. Let the user know." So, if I remove these other error boundaries, for example, here, and now we have that error that occurs, you're going to see it's going to fall back to that main error boundary that I have wrapping my entire application. And I almost always recommend wrapping your entire application in some type of error boundary just to make sure that people know that there has been an error.

So, that's kind of the main use cases for the error boundary. So, I want to go back into the error boundary to really talk about exactly what's going on inside of here to go a little bit further. So, we already know that this function right here gets called anytime your component in the children has an error. And another method that automatically gets called is this `componentDidCatch`. This will also get called every single time that there's an error the same way that this function right here gets called. But the main difference is while this is for updating your `state`, as the name implies, this function is actually for running specific code. In most cases, this is going to be like sending off a log to your server or making some type of log in your database. Right now, we're just logging out this information to the console. If we inspect the page and we look at the console, you can see that it's printing out here the error message that we're getting, as well as an object that contains the entire stack trace for where that error came from. So, we can see the component stack, so we can see what components actually caused this error to happen. So, the combination of these two different functions is really crucial because this first function allows you to render out some fallback data. Most often, when you create an error boundary, you're just going to give it a simple `true`/`false` state, and then you're going to pass in a prop for the `fallback`. You can obviously make this component as complex or simple as you want. This is probably one of the more simple use cases, but 99% of the time, that's really all you need. Then, this second function right here is really useful for any logging or reporting systems that you have. You can actually make sure you log those errors to your reporting system, and then you can go check those, and you can see exactly what's happening in your application. You'll have the component stack, you'll have the error, it'll give you all the information you need.

And that's all there is to error boundaries in React. If you want to learn more about that `use` hook or any other React hook, I highly recommend checking out my completely free React Hook Simplified course. It'll be linked down in the description for you. With that said, thank you very much for watching, and have a good day.

---

## React Query

React Query is a React library that simplifies the way we fetch, cache, and synchronize data from a server. React itself has no opinions about how you fetch data from the frontend. The most basic approach is to use the browser Fetch API when a component first mounts in `useEffect`, then manage the response with `useState`. That works, but becomes increasingly difficult when requirements like caching, retries, and deduping come into play.

### Features

React Query not only simplifies your data fetching code but also handles these complex requirements out of the box. For example, you might want to refetch data when the user leaves and then comes back to the same window; fetch-on-window-focus handles that for you. If you're building an infinite scroll feature, the `useInfiniteQuery` hook will make your life much easier. Or, if you're writing data to the server, you can make changes appear instantly in the UI with optimistic updates. And you can debug all your data fetching logic with its integrated DevTools. They've thought of pretty much everything, and it's so good at what it does that it might even eliminate your need for a global state management solution.

### Code

To get started, install it with NPM, then instantiate the query client and provide it somewhere in your component tree. Now, every child component will be able to fetch data like a pro. Also, add the React Query DevTools here to debug in development.

Now, define a function anywhere you'd like to fetch data from your server, and in the component that consumes that data, add the `useQuery` hook. It takes a key that allows React Query to manage this data efficiently, then the data fetching function as the second argument. It will make the request, then return the data and also the status of the request. If it's loading, we show a loading screen. If the request fails, it will actually retry the request three times, and if it still fails at that point, the status will change to error. Now, if it was a success, we can render out the data in the UI. And that's a lot of functionality with not a lot of code.

But you might be wondering what this key is all about. Well, now let's imagine that we want to update this data on the server. To handle that, we can bring in the `useMutation` hook. When data is written to the server, we can hook into it with the `onSuccess` function and automatically invalidate the query we already made based on its key. This tells React Query to invalidate and refetch the original request, and we can even tap into the state of this process by referencing `isFetching` from `useQuery` to keep tabs on the loading state.

Now, if you want to run multiple queries in the same component, you can easily do that and it will automatically run them in parallel to ensure optimal performance. But sometimes one query might depend on data from another, like all the cars owned by a user. That's also made easy with the `enabled` option. Like I said before, they've thought of everything.

This has been React Query. If you want to see more content like this, enroll in my full React course on fireship.io that breaks down a ton of React concepts in 100 seconds or less. Thanks for watching, and I will see you in the next one.

---

## Making React.js Great Again

A shocking new blog post from the ReactJS team dropped. As a React hater, I hate to say it, but they fixed React. I tried to let the hate flow through me, but the React team made some brilliant moves that will dramatically improve the developer experience. Just when you thought React had become the new jQuery and the JavaScript framework wars were coming to an end, the React team has unleashed their secret weapon: a compiler. And in today's video, we'll find out what that word means.

### jQuery 4.0

Speaking of jQuery, one thing that you may have missed is that after nearly a decade of anticipation, jQuery just announced version 4.0. It got rid of a bunch of stuff made obsolete by the JavaScript language itself, dropped IE11 support, and migrated to ES modules. Most frontend developers nowadays are too smug and arrogant to use jQuery, but this is great news for the millions of websites out there that still use it.

### The React Compiler

The big news, though, is that ReactJS is getting a compiler. Meta is already using this compiler in production to power Instagram and will likely bring solid performance improvements, but most importantly, it will simplify the code we write as developers.

React code is pretty ridiculous compared to frameworks like Vue, Svelte, and Solid. Like, imagine we have some state that needs to be computed into another value. We can do it like this in React, but that value will be unnecessarily recomputed every time the component rerenders. It's inefficient. To address this, React provides a hook called `useMemo`. Memo means memoization, which itself means remember. It wraps the computation in another function which will only run when the state that it's dependent on changes, which has to be explicitly put in this array.

If we look at all the other frameworks, though, they don't do stuff like this. Like in Vue, we have this `computed` function, but there's no need to include that dependency array. And in Svelte 3, it's even more simple with the dollar sign syntax, although it's being replaced with a rune in Svelte 5. The reason these frameworks can let you write more simplified code is because they have a compiler. Unlike React, which is purely runtime-based, they look at your code in advance to figure out where the reactivity is and bundle that into the final product that goes to the browser.

But now that React is getting its own compiler, it means hooks like `useMemo` and `useCallback` are a thing of the past. And that's huge, because not only is the code ugly as hell, but it also removes the mental boilerplate of asking the question: to memoize or not to memoize? And they confirmed my conspiracy theory that React intentionally adds bad APIs like this just to look like geniuses when they remove them later on.

### React 19 Improvements

But `useMemo` is not the only bad feature going away. Another thing you won't need in the future is `forwardRef`, which creates a higher-order component when you need to expose a DOM node to the parent. Instead, `ref` will just be a prop, so you can easily access it without having to wrap another function. That's an easy win.

But a more controversial feature is Server Actions. You can already use actions in Next.js, and many have described the developer experience as being like PHP but without Lambos. The general idea, though, is that React handles the data submission cycle for you from client to server and then back again. What's cool about this is React provides hooks like `useFormStatus` or `useFormState` to easily handle the data in a form, but then alongside that, you have hooks like `useOptimistic` to get that ultra-fast, Firebase-like feel on any backend database. The UI updates instantly based on the expected change, then in the rare case it fails, it reverts back.

But another thing that sucks about React is working with promises in React Server Components. Like in Next.js, you can use async/await to fetch data directly in a component—that's awesome. But you can't do it in a client-side component, and you still can't in React 19, but you can use the `use` hook, which is the next best thing. It works on both promises and React context, which means it makes the `useContext` hook obsolete because unlike `useContext`, `use` can also be used inside of loops and conditionals. But using `use` allows you to use the value of a resolved promise directly in the UI.

Now, a promise is asynchronous and its value is initially pending, so you can handle the loading state by wrapping it in a suspense boundary. And it might also reject and throw an error, in which case you can wrap it in an error boundary. I don't really love this code myself, but it's way better than the common approach of resolving a promise with the `useEffect` hook.

Bottom line is that these are some huge improvements for React. What's funny, though, is that if we take a step back, all the major frameworks are starting to look identical and have all copied each other's abstractions, leading to nearly identical APIs just with things named slightly different. As a civilized society, it's about time we decide on the one true framework, then we build that framework into the browser to put an end to this bloodshed once and for all. Thanks for watching, and I will see you in the next one.

---

## React Virtual DOM Diffing and Reconciliation

All right, today we are diving into the secret sauce that makes so many modern websites feel incredibly fast and responsive. We're talking about a core concept in React, the virtual DOM. So, you know that feeling when you're using a web app and it's just snappy? You click and things update instantly. Everything just feels fluid and seamless. Ever wonder how they do that? Well, turns out the secret isn't really about what's on the screen. The real magic is happening behind the scenes in a place you can't even see.

To get why this is such a big deal, you first have to understand the problem. See, every web page has this underlying structure, right? It's called the DOM. And for a browser, making changes directly to that structure is frankly a really slow and clunky process. It's kind of like wanting to change a single window on a skyscraper and having to redraw the entire building's blueprints. It's just inefficient.

And this is where React's brilliant solution comes in, the virtual DOM. The best way to think about it is like a lightweight blueprint of the real user interface. It's just a copy that lives in memory, which means changing it is super super fast. This is where that analogy really clicks, right? The real DOM is the actual building. It's heavy, it's costly, and making changes is a big project. But the virtual DOM, that's just the blueprint. It's lightweight and you can scribble on it, erase things, and redraw it in a split second with almost zero effort.

Okay, so that's the big question then. If you have this fast, cheap blueprint, how do you actually use it to update the slow, expensive building without slowing everything down? Well, it all happens in this super clever process called reconciliation. It's basically four steps. First, something happens. You click a button, let's say. Then React instantly creates a new virtual DOM blueprint that shows what the page should look like. After that, it compares the old blueprint to the new one to see exactly what changed. And here's the key. Finally, it takes only those precise changes and applies them to the real web page.

That all sounds a bit abstract, I know. So, let's actually walk through a real example. We'll start with the before state. This is our old virtual DOM. What the user interface looks like before anything happens. So our original UI blueprint is a simple tree. We've got a root component and seven different child elements. This is our starting point.

Okay. Now let's say the user does something that triggers a big change. React immediately creates a whole new blueprint that represents this new desired state. We call that the new virtual doll. And check it out. Our new blueprint is way simpler. The UI is supposed to have only three child elements. Now it's a totally different layout.

Now, this is where the magic happens. Instead of just tearing down the old UI and building a new one from scratch, React runs a special comparison process called diffing to analyze the two blueprints. So, what is diffing? It's basically an algorithm that compares the old and new blueprint to figure out the absolute minimum number of changes needed to make the old one look like the new one.

Once that diff is done and React has its list of changes, it starts reconciliation. It takes that list and like a surgeon applies only those specific changes to the real visible web page. It's all about being precise and efficient. So what's the end result of all this? Well, get this. The punchline is that instead of messing with all seven of the original elements, React knows it only needs to perform three updates to get the job done. I mean, that is a huge performance win.

And that right there is the secret to the speed we were talking about at the beginning. It's the difference between renovating an entire building and just sending in a specialist to swap out a couple of things. React always chooses the small surgical update over the big costly overhaul.

So why does all this matter? Well, it means way faster rendering which gives us that super smooth user experience we love. It also makes life so much easier for developers, letting them build really complex apps that don't feel slow and clunky. The virtual DOM is no joke the engine behind so many of the web apps we use every single day.

And that brings up a pretty interesting thought, right? This whole concept of using a fast virtual copy to optimize a slow real system is just so powerful. So I'll leave you with this question to chew on. If a virtual blueprint can completely change web development, where else could an idea like this be used?

---

## Code Splitting in React.js

Hey guys, how's it going? I'm back here with another video and today I decided to bring this video where I'm going to be explaining to you guys a very important concept in React, which is the concept of splitting your code, um, in order to improve performance, which is something a lot of React developers use in order to increase performance in projects that are big enough to require such thing. So before we get into the video, if you guys could leave a like and subscribe, I would massively appreciate it. It will help push my videos to more people and I would be really grateful if you guys could do so. With that in mind, let's get into the video.

Okay everyone, so in order to explain to you guys what code splitting is and when you should use it, I decided to utilize a project that I've already built. It's a pretty big project as you can see, um, it's also kind of beginner to intermediate like that kind of project, it's not too big, um, in a sense that I don't think I would need to implement code splitting in this case. However, I feel like using a small project is also really good to explain it to you guys. So the idea of code splitting is basically, um, getting a large file, uh, which has a bunch of code and splitting the code into different bundles so that you don't have to load everything at once. So if you have a big React project, um, that has, I don't know, a lot of different components, a lot of different pages, a lot of different routes, um, it might be advisable to do so because you really don't want a user who is just loading the website to have to wait for, um, the whole project to load in order to start using it.

So an example would be something like this. In this project right here we have three routes, so it isn't a lot of routes, um, to not over complicate stuff, but, um, when you go into the website you can see, uh, you can log in, log out, there's like a lot of different routes over here that you can use. Um, I'm going to log in again just so you guys can see, um, but basically, uh, we have three routes in total, right, that you can navigate. However, if you are, if you just got into this website and you are in the homepage, there's no reason for, um, the other like the create post, uh, component over here or this route to load, or even the login route to load as well, because you're not using it. Um, obviously, uh, there are some use cases in which just, uh, leaving it the way it is is good. However, um, if you have a lot of components and you know that users might not use all of those components, you can actually specify which components you want to load initially or which ones you want to wait for it to be active in order to start loading.

So the example is as follows: uh, we have this three routes right, and imagine I want to basically, um, load the components that exist inside of these routes depending on if we need it or not. By default, what React does is it basically looks at all of this code over here, it sees that you're importing all of these routes, all of these files over here, and it will load all of that at once. It will bundle all of the imports and just load them at once, which is not what we want because, uh, we want to lazily load them depending on if we're going to use them or not. And obviously I need to reiterate that this isn't the what you want to do at every single time. And what you want is to lazily load the components you want to use depending on if the user is actively using them or not.

So the way you do that is, first of all, um, you grab a component like this one. This is the main component which represents the main page over here, the home page, and we import it just like this, right? But we're actually going to import it a little bit differently now. We're going to say `const`, then we're going to give a name to the component, we're just going to call it main just as it was before, then we want to set it equal to, um, something that we can import from, uh, React actually. So I'm going to come over here at the top, you see we have `import React` and we want `import` something called `lazy`, and this is a function that can be used to lazily load the components you want to use. So I'll come over here, um, and I'll just separate this and say `const main = lazy` and inside of here we can actually put a callback function that will specify which component we want to `import`. So we'll just grab this whole thing over here, um, `import` from Main, uh, SL main something like this, and remove this and just put a parenthesis around this so the `import` is actually a function as well that you can specify what you want to `import`. And now we can delete this, the other, the older `import`, and we have our component being lazily loaded.

So we can do the same thing for the login. I'll just copy this and I'll come over here and just say login and, um, copy this route and put it over here, and now our login is being lazily loaded as well. Now there is a thing, we have our third one over here, the create post route, um, in this case there's a difference because in the other two, uh, components we are `export default` as you can see, this is how we are exporting the component from this file. But the difference is that with, uh, the create post we're not doing that. We're just exporting and using the arrow notation, um, just like this, um, directly from the component. But to make this work we actually have to `export default`. So we're going to remove this, and I left this one like this just so guys, just to show this example to you guys, uh, because it won't work if you don't. So you have to say create post just like this, and now it will work. So we'll do the same thing with the create post, we'll just copy this, paste it over here, grab this route, paste it over here, and delete this and just change this to create post.

Now, um, what happens is our project is running as normal, just like how it was before, but what it's doing now, it's basically instead of downloading all the JavaScript and the whole thing as a bundle initially, it will actually load stuff depending on, uh, when we click on the link that directs us towards that component. But there's a caveat. You'll see that when I click on it right now it will actually error to us. If I refresh the page it will not work, but navigating through them is actually not working because what it requires is that we actually suspend the routes that are lazily loaded. So `Suspense` is something I've talked about in a couple of videos, um, it is a component provided, um, and mainly used after React 18, and it allows us to provide something like this. Right, we'll wrap the components we want to lazily load with the `Suspense`, and, um, over here what we'll do is we'll put a fallback to this component initially. I'll just put a very simple fallback, and a fallback is just a, like a piece of UI that will load while these components are not loading. Because remember, now since we're lazily loading these components, they won't load immediately when you navigate throughout the routes. It would actually wait a little bit to download the JavaScript bundle and then display it. So we need to put a fallback for this, for that little period of time where it is loading the component. So the fallback for now would just be an `H1` tag saying "loading" just like this, and we'll see that now it should work.

I'll refresh the page, um, let me see why it's not working. Oh yeah, I forgot. Basically when you put the `Suspense` inside of routes, you actually need to put it outside of the routes. The reason for that is because every component inside of the routes from `react-router-dom` has to be a route component, so putting the `Suspense` there wouldn't work. So all you have to do is put it outside and wrap everything around with a `Suspense` component, and you'll see now that if I go to the homepage right, I'm inside of the homepage over here, when I navigate to the create post for like a small second, it will actually display our fallback component, the loading thing, right? And if I try to go back now it doesn't because it's already loaded. It will only display the fallback and only load once when you click on that. Right, I'm in the create post, I'll go to the home and it took a little bit but then it loaded. Right, I'm in the home now, I'll click on create post, it says loading, but now if I go back to home and go to create post, it's not loading anymore, just like it would in a normal component. So this is basically the whole concept behind this.

So overall, the point of this is that you understand that in large projects there are different ways to improve performance and this can be a really good method. Um, a lot of big projects use this or something similar to this because they need to, right? You're not going to wait for, I don't know, a thousand JavaScript files to load if you're a user just to access one specific part of the website. You need to lazily load parts because it provides a better user experience. And, um, there are a couple of stuff that I would like to mention. For example, uh, the fact that you can do this in different ways. You can do this using configuring `webpack`, for example. But the reason why I like to use, um, the `lazy` function and, um, the `Suspense` component from React is that although it only works with client side rendering, which is what we're doing over here, it actually allows us to, um, like choose which components we want to lazily load because we don't need to actually lazily load everything, right? We just do this for which ones we want, um, because, uh, that's how it was designed. And honestly I like this a lot because it is very easy to use and learn as well.

So this is basically it for the video. If you enjoyed the video, please leave a like down below and comment what you want to see next. Subscribe 'cause I'm posting two to three times a week and I would massively appreciate it again. Thank you so much for watching the video and yeah, that's basically it. Really hope you guys enjoyed it and I see you guys next time.
