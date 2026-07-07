# React.js Efficiency Strategies

## Introduction to React.js

In this video, I want to introduce you to React and go over the core concepts I think every React developer should aim to learn and master. When it came to putting these concepts together, I selected them based on things you'll need to build out most of the functionality that you see in websites today and things somebody interviewing you would probably expect you to know.

But before we get started, I want to quickly mention my React crash course that's linked to the video description. In this course, you will learn more about the concepts I mentioned here while building a fun notes application.

### What is React.js?

React is a JavaScript library for building out user interfaces. When you look at websites like Facebook, Netflix, and Airbnb, you're looking at UIs built in React. React provides us with a set of tools and structure for building out these user interfaces and makes this process much faster and easier.

### Single Page Applications (SPAs)

With React, it's very common to build out single page applications. So before we get into the React concepts, I want to quickly recap single page applications and how they work for anybody that's not familiar with this concept yet.

So in traditional websites, we have a template for each page on our website and return that template back to the user whenever they request it. With single page applications, however, we are working with one single template and are simply updating all the components within the DOM.

Personally, I think the term single page application is a bit misleading, as it makes me think there is only one page in our application, when really we're just using one single template and modifying all the contents within it.

### The Components

Components are what make up the visual layer of our application and let us split up our UI into independent reusable pieces. While how you build and structure your application is completely up to you, traditionally each part of our UI would be built out separately as its own component and then added into a parent component, making up the UI for a specific page.

A component is a JavaScript class or function that returns back some HTML. Well, this is actually something called JSX, but more on that in a second.

One thing to note about components is that they can be nested as deep as you want. A component can hold another component, and that component can hold more components.

While I do think you should learn both class-based components and function-based components at some point, with the addition of React Hooks, the trend is shifting more towards using functional components. So if you're trying to decide which to learn first, you can probably start with functional components.

### JSX (JavaScript XML)

JSX. Instead of writing traditional HTML tags, we're going to be using something called JSX, which stands for "JavaScript XML". JSX actually looks a lot like HTML with some slight syntax differences and also gives us some added functionality.

Take a look at this example and you'll see how you can use the curly braces to pass in variables and add JavaScript logic directly into your HTML.

JSX tags are actually very similar to HTML tags. Some notable differences are things like class declarations, which are written as `className`, and how event handlers are added.

Browsers can't actually read JSX, so this code will actually be run through a compiler and convert it into traditional HTML and JavaScript code once it's output in the browser.

### React Router

Using a React Router is how we can have multiple pages in a single page application. With React, we typically handle URL routing with something called a router that keeps our UI in sync with a URL. Because we're not actually changing pages, the router will take care of rendering out components into the DOM based on the current URL.

### The Props

When you need to pass data down from one component to another, you can pass it down as a prop. A prop can be passed down like a function parameter. Once a prop is passed down into a component, you can now use that prop anywhere in the child component.

Props can be passed down multiple layers if needed. The term for this is called prop drilling. Prop drilling can get messy, so we'll talk about some solutions to this in a minute.

### The State

State is simply a JavaScript object used to represent information in or about a particular component. Traditionally, we use class-based components to set our state and its values, but more modernly we use React Hooks like `useState` to create a component state.

So let's imagine for a second that we have a list of notes that we want to render out in our app. We can set an initial state and then map through that state and output all that data in our component.

We can also update our state. In this example, we can set our initial state as an empty array, then we request some data from our API and update that state with new data. This state update will trigger our component life cycle effect, which we'll talk about next.

### The Component Life Cycle

Understanding the component life cycle is a must for every React developer and is probably one of the most common interview questions for junior developers.

A React component has a life cycle that it goes through, and there are three main phases that we need to know about in this life cycle. Each component has a mounting phase for when it's first being added to the DOM, an updating phase for when we are modifying something and that component needs to update, and an unmounting phase for when this component will be removed from the DOM.

With class components, we have these three methods to take care of these life cycle methods. We have `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`.

With functional components, however, we have a method called `useEffect` that allows us to work with each part of a component life cycle.

### React Hooks

React Hooks only apply to functional components, but due to the popularity of using function-based components, hooks have become essential to learn in this process.

Hooks let us add state and other features without using class-based components. Before hooks, functional components could not hold any state.

Hooks are simply functions that allow us to hook into and manage state.

The two most common hooks that you'll probably use when you first start are going to be `useState`, which lets us set and update our state in a component, and `useEffect`, that is simply a function that allows us to manage our component life cycle.

React gives us a whole list of built-in hooks along with the ability to create our own custom hooks.

### State Management

While we can create and manage state inside of our components, there will likely be a time when we need to create some form of global state to make data available across multiple components.

Think of something like holding data for a logged-in user. You may need this user across multiple components like your header bar or a profile component, and passing this data down through props may not be practical, especially when this information is updated somewhere inside of those components.

We have several options to handle this, like using the built-in Context API or using a third-party package like Redux and many others out there. With these, we are able to create some form of global state and use it across multiple components in our component tree without having to deal with prop drilling.

### The Virtual DOM

At some point in the process of learning React, you will want to have an understanding of how the virtual DOM works. Understanding this will help you understand and make sense of how React builds and updates our DOM and the complete life cycle of a React component.

In short, React creates something called a virtual DOM, which is a virtual representation of the real DOM. When we're updating our components, we're actually updating the virtual DOM and not the real DOM.

Using this method, React can find the most efficient way to update the real DOM by updating only areas where changes have been made without having to update the entire DOM.

### The Key Prop

When it comes to rendering out a list of data in your components, there is one thing you should be aware of, and that is the key prop. Each item in a dynamically rendered list should contain the key prop, or else you'll get this annoying error in the console.

This prop should be unique and helps React identify which items have been changed, added, or removed so React knows which part of the virtual DOM to update.

### Handling Events

Handling events with React is very similar to how we would do this in traditional JavaScript, with a few differences.

In React, we camelCase event names and we pass in the function we want to call directly inline between two curly braces. So there is no need for methods like `addEventListener` because our JavaScript code and HTML are mixed.

### Handling Forms

Together, handling forms with React is a little bit different from the traditional method because we are trying to keep all our information in some form of state inside of our component.

HTML elements such as `input`, `textarea`, and `select` typically maintain their own state and update based on a user's input.

With React, however, we typically add in event listeners to each field and update our component state whenever any one of these inputs change. So methods like `onChange` and `onSubmit` would directly update our state and would be controlled by our own functions instead of letting the form handle all of this on its own.

### Conditional Rendering

Conditional rendering. There is always a chance that you will need to render out some content conditionally depending on other values inside of your application.

Think of something like a user's name inside of a navigation bar. Depending on the user's authentication status, you will either display the user's name or display nothing.

One way we can go about handling this is using the logical `&&` operator. We can also use the inline `if...else` conditional operator if we want to add in some extra logic.

In both of these examples, the rendered output will depend on the conditions we provide.

### Common Commands

Common commands. There are three main commands I want to mention here because these are commands you will use in every project.

We have the Create React App command, which creates the boilerplate files for a React application. We have the `npm start` or `npm run dev` command that starts up our development server so we can view our project right away. And we have the `npm run build` command that builds a directory for a production build of our app for deployment.

Alright, so that's my list of core concepts every React developer should master. Don't forget to subscribe if you enjoyed this video, and make sure to check out the React crash course linked in the video description if you want to learn more.

---

## How Does React.js Work?

For starters, let's understand what React is and what it isn't. React is a library, yes, not a framework, only a library that lets you build user interfaces. In its core, it pretty much just lets you describe the UI you want to show by using components, and it puts out a tree of elements that can be used to render the page. React itself doesn't render the output in the browser; for that you need React to DOM, which used to be part of React but as of right now is its own library. So React doesn't know what the output will be used for, which is why you can take it and render it on mobile apps with React Native, for example, or even create your own library that renders the output wherever you want. React also keeps track of changes to data in your code and updates the output as soon as the data changes using something called State. That's why it's called React: it reacts to the changes and keeps the UI in sync.

### How To Add React?

The most basic way you can add React to a normal HTML page: first we import React and React DOM by using `script` tags. Now we need to tell React where we want to use it. Usually in a React project you send an empty HTML file to the client with only a `div` that is marked as the root, and React inserts all the contents, but that's not the only way – you can use React anywhere you want. Let's create a `div` and give it an ID, then let's create a simple Like component. It has a State of `like` and we set it to `true` if the user clicks on the button. If `liked` is `true` we return a text string, but if `like` is `false`, which is the initial State, we return a Like button. Notice how I'm not writing any JSX, which is the HTML-like looking markup that you would usually see here; this is because React actually doesn't understand JSX or HTML – it's all just JavaScript, so you need to describe what you want to render and pass it to the `createElement` method in React. As you can see, in the first argument I tell it to create a button element, in the second argument I give it an object with props (in this case only one, which is the `onClick` prop), and the third argument are children (in this case just a string with the name of the button). Don't worry, later we'll take a closer look. Now we need to tell React DOM where to insert this React component: we create a root node by grabbing the `div` that we gave an ID earlier and tell it to render our Like component, and finally let's import our Like component using a `script` tag. Now as you can see we have our reactive Like button and our normal HTML page; when we click on it, it changes the `like` State to `true`, which triggers a re-render. React noticed that the output is different and updates that part of the page to display the new state of the component.

### React.js In Combination With Other Tools

Now you understand what React does on a basic level, but most people wouldn't want to use React like that in a normal project. For a good developer experience you need to combine it with a set of other libraries that, for example, give you a live server so that you can see what you're building in real time, including helpful errors and warnings. You likely want to add Babel to be able to use JSX instead of describing the UI with JavaScript objects; you want to have a bundler that bundles all your JavaScript code, and so on. That's why the React team created something called Create React App that you're likely familiar with – it gives you a ready out-of-the-box React project with all these tools configured, which makes setting up a React project a breeze. This could, in fact, be called the framework; however, React itself is just a library, and because of that you can put together your own toolchain or use something other than Create React App. Some popular alternatives are Parcel or my personal favorite, Vite, and then, of course, there is the really popular meta‑framework Next.js. Now let's start diving deeper.

### What is JSX?

React is declarative instead of imperative, which means you don't directly interact with the DOM like appending HTML elements or changing them – you just describe the UI and React does the inserting and updating for you. In the previous example we saw that React uses the `createElement` method and expects a JavaScript object which describes the UI, but that's not very practical, especially if you're building a complex UI with lots of components. Luckily we have something called JSX, which stands for JavaScript XML; it lets you write HTML-like syntax, and this is what you're likely familiar with. Instead of creating this object we can just write it like this – looks like normal HTML, does it? But if we now check our page, the button is nowhere to be found, because React doesn't understand JSX – it expects an object, not some weird HTML-like markup, so we need a step in between to convert it. A library called Babel is used for that; in our basic HTML page we can just add Babel using `script` tags and mark the Like button component (make sure to load Babel before the component). Now as you can see the Like button works again and we can use JSX. So we learned that JSX is cool because you can write HTML-like syntax, but what does "HTML-like" even mean? JSX and HTML are actually not the same. First of all, JSX is more strict: for example, it doesn't allow self-closing tags like image – you have to close them; also, you have to always return exactly one root element (you can't return multiple – if you want to do that you have to either wrap it with, for example, a `div`, or you can use a React Fragment, which will be ignored and not appear in the DOM). And the last thing that makes JSX really powerful is that you can break out of the HTML syntax and insert JavaScript wherever you want – this is really powerful because you can express your UI however you want, and you don't need to learn any new syntax like in Angular or Vue. If you know JavaScript, you can build UIs as complex as you want right away.

### Downside of JSX

But there is a downside to it. The creator of Vue.js held a really great presentation in which he mentioned this, I highly recommend you watch it. He explains that this approach leads to countless different ways the UI can be constructed and changed, so when React needs to re‑render your components, it gets hard to predict what changed and where. Because anything is possible, it's hard to make assumptions, which causes more work and makes this process slower. However, if you have a template‑based syntax like Vue or Angular, you're more restricted. On the other hand, Vue and Angular can make more assumptions because they know what can and what can't change in your component, which leads to better performance. As you can see, JSX's freedom of expression is a double‑edged sword.

### How Does React.js Update The DOM?

Now let's take a look at how React knows when to update the UI and how that process actually works. There are three steps to this: trigger, render, and commit.

#### 1. Trigger

The first step is the trigger. There are two cases which kick off the render process: the first time the component is rendered, which happens in `createRoot`, and then every time one or more States are updated in the component or in a component that is higher up in the tree, its ancestor. Let's see that in action: if we put in a `console.log` here, it will be executed on every render; if we refresh the page, we can see React rendered this component once. If we now click on the button that changes the State of `like` from `false` to `true`, we can see the trigger is a re‑render of the component. Now what if the Like button component is inside a different component? If a State in the component above changes, does it affect it? In this example we have a Card component with a title that comes from a State and changes when we click on this button; I also put in a `console.log` here. Now if I click on this button that updates the title, as you can see it also causes a re‑render of the Like component, which is nested inside of it. Also notice how I said "one or more State changes" – I'll show you what I mean. Let's take a look at this example: here we have two States that are updated at the same time on `onClick`. If we click on this button, we can see that the component was not rendered two times, but once – this is because React doesn't immediately start the rendering process; it batches State updates to avoid too many re‑renders. This can be a bit unintuitive at first and be a common cause for a bug, so here's a bonus tip: let's `console.log` the State value after we update the State. Notice how the value is not the one that we set before the `console.log` – the reason for that is that the changes don't take place immediately; the update of the value happens after the code is executed and it's safe to update the State, which creates a delay. Let's take a look at this example: we have a button that increases the count by one three times in a row, but if we click on it, it only increases the count by one. Why is that? When a render is triggered, React creates something like a snapshot of this component and its State – that means the same snapshot is used in all of these three lines, and the State `count` is zero every time when the code is executed. We're adding one, but basically resetting it again in the next line because we're using the old zero value from the snapshot and adding one to it, so the end result is one. If we want to make sure that the previous State in the queue is passed, instead of giving the setter function only a value, we can pass it a function that has the most recent State, add one to that, and return it – see, now it works. Now let's go back and continue with the rendering process.

#### 2. Render

After the trigger, React calls the component in which the trigger appeared – that means it just calls the functions because components are just functions that return a React element. And this process is recursive: that means if the component contains other nested components, it will call them as well until it reaches the end and nothing is left to call. What we end up with is a lightweight representation of what the UI should look like as a tree of React elements, which is called the Virtual DOM. Since React already created one in the beginning, it now has two: an old one and a new one. Then a diffing algorithm compares these two trees and figures out what has changed.

#### 3. Commit

The last step: React modifies the DOM to reflect the changes using the least amount of necessary operations, and it only touches the DOM nodes that actually have changed. Technically there is actually a fourth step, which is your browser that now has to repaint to reflect the changes. That's the overview of the whole process, but of course there is a lot happening and I skipped over some important details – let's take a closer look.

### Why Do We Need The Virtual DOM?

After hearing all of this, you may ask yourself why this whole process is needed – why not just skip over the whole Virtual DOM part? The answer is performance: creating a few hundred or thousands of JavaScript objects is way faster and cheaper than writing directly to the DOM, which is one of the most expensive things that you can do. So if you have a complex UI, performance will take a hit if every time something changes you directly modify the DOM – that's where React creates this lightweight representation of the DOM using a tree of JavaScript objects, bundles all the changes, and commits them to the DOM in one go. But figuring out the differences between trees is actually really difficult; even with state‑of‑the‑art algorithms, the complexity of calculating the differences is an order of Big O of n cubed, where n is the number of elements in the tree. If we have a tree with a thousand elements, it would require roughly 1 billion comparisons – because that is way too expensive, in order to reduce the number of comparisons, React makes two assumptions.

### React Diffing Algorithm

First, different element types produce different trees, and second, keys stay consistent across re‑renders. Let's check out both of these statements. React's diffing algorithm compares the old and the new trees side by side, line by line, and as soon as it finds a change in the element type, it assumes that the UI will look different from there on – even if the component is high up in the tree, it will rebuild everything that is nested inside of it. Now let's take a look what keys are and what role they play for the diffing algorithm. You might know that you can give keys to React elements; by default it's `null`, but you can pass it a value, which is often used when rendering lists. For example, first let's take a look what happens if you don't do that: here we have an array of items and we use the `map` method to generate a list item for each of them. What happens if we append a list item? React will go line by line, compare them, see that all of these items stay the same, and at the end notice that an item has been added – so there is only one difference here, and all React has to do is append this to the DOM. But what if you prepend a list item? Now React compares the first item of the old tree with a newly added item in the new tree and sees it's different; the second list item is different too because everything is shifted by one – it will have to tear down everything and create the list from scratch, even though that's not really efficient. By providing keys that should stay the same across renders, we can help React understand which items stay and don't need to be rebuilt – ideally you want to use something like an item ID that always stays the same. A common mistake is to use index as a key; in the first case it would work, but in the second case, like here, you can see that the index doesn't stay the same because everything is shifted by one, so the first item in the old list has a different index in the new tree – that's not helpful.

### State Persistence

Another thing worth pointing out is that state is the only thing that persists across renders, if you declare normal variables without using `useState`, they will be reset on each render. Also, changing them doesn't cause a re‑render; they should only be used to store data that doesn't change or for computed values, such as a full name that is constructed from my first and last name, for example.

Now you should have a good idea of what is happening under the hood, and I hope this will help you in your next React project. You might have noticed that I didn't go deep into some topics such as `useState`, `useEffect`, other hooks, React Fiber, and so on. Anyway, that's it for this one. I'll see you in the next one.

---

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

Sometimes we need to store a value that persists across renders, but shouldn't cause a re-render when it changes. The state would re-render. We don't always want that. That's what `useRef` is for. Think of it like a sticky note on your monitor. It's always there. We can read it and change it anytime, but changing what's written on it doesn't trigger any reaction. `useRef` has two common uses. First, accessing a DOM element directly. We attach the `ref` to an element using the `ref` prop. Then `inputRef.current` gives you the real DOM node. We can call methods on it directly, like `focus`. Auto focusing an input. Scrolling to an element. Measuring size. Second, storing a value without triggering re-renders. Assign anything to `timerRef.current`. React won't notice. It won't re-render. Perfect for timer IDs, previous values, or mutable data. The key difference to remember, `state` is reactive. Changing it triggers a re-render. Refs are inert. Changing them doesn't trigger anything. Same concept, very different behavior.

Props are great for passing data from parent to child. But what happens when you need that data five levels deep? You'd pass it through every component in between, even the ones that don't need it. They're just passing it along. This is called prop drilling, and it's painful to maintain. Context solves this. Any component inside the provider can access the value directly, no matter how deep in the tree it lives. Think of context like a Wi-Fi signal. You set up a router, the provider, and any device in the building, any consumer, can connect to it directly. No need to run cables through every room in between. Context has three steps. First, create the context with a default value. Second, wrap your component tree in the provider. Pass the value you want to share. Third, consume it anywhere inside. `useContext` gives you the value directly. No props passed down. No intermediate components. The data jumps straight to where it's needed. Context is perfect for things like the current user, app theme, language settings, or authentication status. Data that many components need, but that doesn't change very often. But, here's the important warning. When the context value changes, every component consuming it re-renders. So, if you're putting fast-changing data into context, like something that updates every second, you're going to have a performance problem. For frequently changing global state, you'll want a dedicated state management library like Zustand or Redux. Context is for slow-moving global data.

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

## Dealing With React.js in General in the Better Ways

Hey guys, how's it going? I'm back here with another video and today I decided to bring this video where I'm going to be giving you guys some pieces of advice and showing you guys some weird tricks in React that you might not know, but if you don't, I'm gonna explain it to you guys and it will definitely improve your set of skills and make you a better React developer. So if you're interested in seeing what I'm going to show you guys, stay tuned and let's get into the video.

Okay guys, so the first topic that I really want to talk about is optional chaining. Now this topic, I've seen some videos around but actually I don't see a lot of beginner developers using it, especially because it is something kind of new and also because people got too used to solving certain problems by using some outdated methods and now that optional chaining can help them solve those issues by using this current method, it's kind of hard to convince people to change the way they code. So for that reason I wanted to show you guys exactly what this is.

So before we actually explain how to use optional chaining, I just want to go over really quick on the difference between a `null` value and an `undefined` value. I want to go over really quick over here just talk about the difference between a variable that has a `null` value and a variable that is `undefined`. So in JavaScript, you know that you could create a variable over here, for example the variable `name`, and set it equal to `null`, right? So think about it this way: `null` is just a variable that has been like you have declared this variable and you have assigned it to have no value. So you have assigned a value to this variable, it's just an empty value, you get what I mean? Undefined is when you declared a variable but you have no, you haven't assigned a value yet. So why am I talking about this? Well because you might have seen in the past some error messages or you might have dealt with `undefined` and `null` variables. So when you see those variables and you're trying to use them in your application you might encounter issues, especially when these variables are objects with specific keys and specific properties inside of it. Now the issue with that is if I came over here and I declared `name` to be equal to, actually I won't call the `name`, I'll call it `person`. It's just an object called `person` and inside of it you have `name` which would be something like "Pedro" and you have `age` which would be something like 21. If you save this and you come over here you would obviously be able to do something like `console.log(person.name)` right? You'll see that in our console we do get "Pedro" right and I could say `console.log(person.age)` and it would say the exact same thing right? But the issue is when you have an object like this called `person` right or any other name and you're accessing a specific property inside of it or a key inside of it, you're assuming that this object is not `null` or `undefined` because if it is then you're trying to access something that doesn't exist inside of a `null` value. So imagine if `person` was `null` so there wouldn't be a `name` or an `age` to access, so the `console.log` would basically just be this which obviously doesn't make sense. It says the above error occurred, it does, you can't read a property of `null`, a property of `age` inside of a `null` value. So what a lot of people end up dealing with is they have this variable or this data that ends up being `null` and they're not handling it correctly because they're just assuming it will always not be `null`, so they just automatically try to access the variable. So one thing you can do is you could do for example an `if` statement right? You can say something like `if (person !== null)` like this, or to shorten this you can just say `if (person)` because `if (person)` just means if it's not `null`, then `console.log(person.age)`. So this won't give us an error as you can see over here because it will never go past this condition over here. But if we went back and set this to have a name of "Pedro" and age of, I don't know 21 and I save this, you'll see now it correctly displays the information, it's passing through this condition. So a lot of people started to use this kind of method of handling when data is `null`. Now there is a different way to do this, we don't need to make it into an `if` statement, JavaScript actually implemented a really cool thing called optional chaining where instead of having to do it like this what we can do is we can come over here instead of having the `if` statement we can just put a question mark before the dot. Now what exactly is this question mark? Well this question mark is just saying okay, only access `age` if this whatever is behind the question mark is not `null`, right? It's pretty simple to understand. So what happens with this is now if we refresh the page it will obviously say 21. But if we set this to `null` it doesn't matter, it won't give us an error, right? It just says `undefined` because this turns out to be `undefined`, it doesn't give us an error, it just defaults to `undefined` and we're `console.log`ging the `undefined` value. So you see how optional chaining can work right? Now there's two major examples of situations where you would do something like this and I'll show you guys really quick.

Right now okay everyone, so the first example that I want to show you guys is this one over here. Imagine that you have an application where you are getting data from an API, right? I'm just using a very like a simple free API that I found which just lists like US holidays as you can see over here and all I'm doing is I'm just getting the data from the API and I'm just setting a state to have the value that I get back from the data which is a list of holidays right? So what I have to do to display the names of each of the holidays is I have to loop through the `data` variable over here and then I have to `map` through each of them and just `return` the name for each of them. Now the issue is before the request is done the `data` has to be `null`, right? That's how it usually works, that this is how you should usually define. So if I don't have this `data &&` double ampersand over here it will break because for a split second before it makes the request and the request gets the data back, the variable will be `null` so it will give us an error and break React. So we do have to have something like this. Now you might argue oh why don't you just, I don't know put a, this thing over here right like an empty array? Well this way it will work because initially we won't have any data right so it will just not show anything and then show the thing. Well the problem with that is that that's not recommended because you're not accurately describing what initially the data is. If like if you're making an API request you should always account for the fact that you might not get back any data so it might be `null`, even if some sort of error occurs or something happens you should start defining your stuff with `null` if you're not sure what you're getting back. So in this case what you would have to do is something like this. However with optional chaining you can very simply just remove that and put a question mark over here. So it's not only for accessing the objects, it helps with arrays and everything possible because you can see over here now if I save this and I refresh it still works because it knows that even though it starts as `null` it won't just do any, it will just ignore it until it is not `null` anymore. So you can see now we're not getting the error.

So the second example I want to show you guys, it's kind of more logical and it's not really applicable like it's not an example that you would obviously see in real world however with what you learn from this you can use whenever you're having components with props for example. So for that reason I came up with this and basically as you can see what I just have is two objects, one called `personA` which is a person called Pedro with an age 9, and the second one is `personB` with a name and an age but this person since they're over 18 they also have this function called `drinkBeer`. Now this can be translated into for example a component because a component might have for example optional props, right? You wouldn't want to pass the `drinkBeer` prop to `personA` because they are nine years old. So that's something you should account for because when you for example create an array with those two people and you're looping through each of them, you only if you're going to call the `drinkBeer` function you want to make sure that first the person exists and then that the function exists inside of the person. And I know it looks kind of weird but in order to call this function we have to put the question mark and a dot right next to the name and before the parentheses because if we don't this is going to happen, it will say `drinkBeer is not a function` because it isn't in one of the people inside of this array, right? The `personA` doesn't have it. But since it might occur that someone has it, you'll have to put this and you'll see that now if I refresh the page we will get a `console.log` saying "beer is nice" because one of the people actually said that. So this is kind of the use case for optional chaining. It is really useful, I use it at all the times especially because I work a lot with data and data is not always consistent, so having this ability is really important and it will help you a lot debugging in the future.

Okay everyone, so the second trick that I want to show you guys is the idea of using composition instead of inheritance in React. Now if you've ever read the React official documentation I wouldn't recommend you doing that because it's really bad, but the thing is they mention this idea of using composition instead of inheritance. So what I want to show you guys is a clear example where composition would be really useful and trust me before I actually understood what composition was I would never use it and now I seem to use it consistently because it just helps make the code look a lot better, it stops you from reusing code like copy and pasting code when you can just use reusable components and it helps a lot overall.

So this example over here, it's pretty good because I feel like it can be used for a lot of different situations. So what we have over here is we have a project right? The `App` component over here and we have this other component called `Card`. Now a `Card` is just a little box and it can have a title, a description, or a footer. And we have two over here on the screen, we have `CardOne` and we have `CardTwo`. Now the difference between them is that you can see that `CardOne` has a title, a description but there's no like footer, there's no button or anything in the footer. Now `CardTwo` there is a title, a description and there is a footer. The way that we differentiate each one of them is on our `Card` component we have our props and we just show the title if we pass in a title, we show a description if we're passing the description, and at the bottom we say `props.footer` because in case we want to display anything in the footer we can pass a whole component like this, like not a component, a whole piece of UI over here and just make it look however you want, we could add more buttons if we want to as well, we can customize it however we want right? And this use case is very important because it happens a lot, right? You have a component where it has a lot of properties but you basically want to show one version of it in a very like similar way to another version of it, however there is a difference and it is hard to keep passing stuff as props like this.

Now there's other ways of doing this, you could for example create a different component, right? You can call this `CardOne` then call this `CardTwo`, I see a lot of people doing this, then just importing them like this and one will be one will have a footer and the other won't, right? So instead of grabbing by titles we could actually just manually put it right, we could grab this one and just put the title as "Card One", then instead of grabbing props we'll just put the same description as we put over here inside of here and now we're not using props, we're just doing them manually. I'll do the exact same thing over here I'll say `CardTwo` and I'll say the auto description over here. Now the thing is we can now manually put this footer directly over here and we're not passing props anymore, all we're doing is we're just calling the components and this whole thing over here of us passing the props it's removed, so it looks fine, right? We still have the same thing but the difference is now we have two components. Now the thing with these two components is it's also kind of bad because we have two components that are very similar to each other, right? The same things over here but they just have a minor difference which is some sort of UI that differentiate them.

Now a way that we can fix this is by using composition instead of having `CardOne` or `CardTwo` or just passing stuff as props, what we can do is we could have some props right we could do that for sure like we could have the props thing over here instead of passing a `CardTwo` we could just delete this and just have one component for each of them. Then again show the title like this, then show the description and now if we want to add anything else because those things are stable right they exist in both cards, we can pass the title for this one I'm just going to pass a random title "Title 1" and this will also have a description like this, and this is something that both of them have right? I'll just copy and paste and do the same thing for both. But based on basically both of them have this exact same thing. Now how do we differentiate them? Well we could actually use composition which means we're going to instead of just self-closing the second card we're going to close it like this, right? And why exactly are we doing this? Because whatever we put inside of this over here will be called the children of this prop. So if we want to display it we could come over here and say something like `props.children` and now if I put some sort of UI over here like we did before like the buttons I'll just put one button for now and say something like "Click here", you'll see that it still works right but we're not passing it as props, we can actually use this to customize as many things as we want. We can do the same thing with `CardOne` right? You can just instead of self-closing it we could do it this way and I'll add an `a` tag saying "Go to website", so it's just a link right? And you'll see now we have this over here, I can put an `href` just as an example, I'll just say google.com and you'll see now they have similar aspects to them which is these two things over here but we have a completely different footer and we're not passing it as props, all we're doing is we're using composition to display the UI that we put over here.

Now this pattern is super useful, I use it a lot of times and I say it's a trick because first of all a lot of beginners don't know that you could just do this, and even if you know you might not find yourself using this consistently, you might be too used to doing either one of the two ways I showed you first. However according to the docs it is best practice to do this, and the React team found no use case where not using composition would be better, so using composition should be the way to go and I would recommend it because it will help increase your code quality by a lot.

So the last piece of advice I want to give you guys is actually kind of a complicated one and I will actually make a longer video, a dedicated video just for this topic because it is something that I really wanted to talk to you guys about. But basically what I'm talking about is not over using the Context API. Now some of you if you've watched previous videos of mine you might be confused because I am, I always recommend using Context API, I always say it's really good, I use it more than I use something like Redux or Recoil, it is a good like a good state management library in my opinion. However it doesn't mean it doesn't have its negatives, right? The Context API basically fails in the sense that it is not that good for high performance. Now what do I mean by that? Well imagine in a large application, right, you have many components that might need to have access to the states and values that you pass through your context provider. I came up with this example over here which obviously isn't a big application but it just shows you how complicated it can get when you have multiple states that need to be accessed and many different components. Right over here I have the `App` component, I have a child component which is called inside of the `App` component that's why it's called `Child` because it's a child of the `App` component, then we have two grandchild components, I have `GrandchildOne` and have `GrandchildTwo`. Now I'm gonna show you right now a little diagram to explain how the tree works: it starts with `App`, then it goes to `Child`, and then it goes to like it branches out to both `GrandchildOne` and `GrandchildTwo`. `GrandchildOne` and `GrandchildTwo` are just siblings, they're not connected right, so but the `Child` and the `App` are connected. So why did I make this example over here? Because I want to explain to you guys what issues Context API brings.

So the main problem with it is the fact that although it is easy to use in the sense that you obviously it prevents you from prop drilling and it allows you to access states directly in their specific components, you'll see that in this example over here we have two grandchild right? We have `GrandchildOne` and `GrandchildTwo`, each of them are using different states where the `GrandchildTwo` is just displaying the state called `word` which basically it's just a word and when I click on the increment word button what it does is it just adds an "a" to the word that is being displayed, so it basically displays you can see a word every time I click on the button right? So it's a state that is constantly changing. And on this one over here `GrandchildOne` it doesn't even touch the `word` state, all it does is it handles a little counter app right? It has `count` which is another state I created over here, so there are unrelated states and when I click on this it will increment the count. So there are completely different states existing in completely different components but both of them are being passed in the context provider. Now why am I saying this? Because it doesn't matter with the Context API, it doesn't matter that `GrandchildTwo` never calls `count` or never uses the `setCount` function, it will be re-rendered if the `count` state changes. So that's an issue, that's a massive issue with the API because we don't want to re-render this component if it doesn't need to, right? It's leading to a lot of unnecessary renders and you can see how this would be horrible at scale because if you have a massive context with states that are changing consistently, every component that uses that context will also update. So if all of your components and imagine you have a lot of components, all of them are using the context in some way or another and the states in the application are constantly changing, even if only one state inside of that context changes, all components will render which is bad, it is really bad for performance at a large scale and you should understand that even if you're a beginner you should be worrying a little bit about how to make your project more performant. So that's the issue with the Context API.

Now doesn't mean you shouldn't use it, no, you should use it for sure depending on what use case you're encountering, right? So I just told you when not to use it. So for example, we know that the issue is that every time a state updates, there is it renders the whole tree of components that use the context. So when would you use the Context API? Well hear me out, the most simple explanation or the most simple example I can give you is I would use context either in a very small tree of components that you really want to use Context API in that case you don't want a prop drill, then yeah go ahead use it. But also in some sort of component tree that have states that are not going to be changing consistently. So what is an example of that? Well imagine we have this context over here and we have a user right and we want to keep track of the username of the user and its ID, right? So those are two pieces of information that won't be changing consistently, right? If a user logs into an application they should have the same username unless they log out which doesn't happen consistently. So throughout using the app that state will be probably, not used that much right? So use that, use a context for that, create a context that just displays that state or just uses that state because it is a state that won't be changing that much meaning you won't be falling into the issue of having a lot of unnecessary rerenders and just put information that won't change a lot inside of that context. Now if you have situations where you need for example a state that will change consistently like the `count` over here because it's changing every time I click on the button, then I would recommend seriously in this case using prop drilling which is something I've criticized in the past but you got to understand that there's no exact answer to certain situations, you have to be obsessed with making your project be more performant. So make sure you're analyzing each situation and understanding where the use case is better.

So this is kind of like a small rant on Context API and prop drilling but it is a piece of advice that I feel like is missing on a lot of videos on YouTube and including my previous videos, because I just explained what it is, I never say exactly the issues with it. So for that reason I wanted to include it in this video and also I'll make a more in-depth video where I'm going to show you guys some really good examples on where and when you might want to use one case or the other. So this is basically it for the three pieces of advices I wanted to give you guys in this video. I really hope you enjoyed the video, if you enjoyed it leave a like down below and comment what you want to see next, subscribe because I'm going to be posting twice a week and I would massively appreciate it. We just hit 70k subs, it's insane, I don't understand what I did to deserve all the support you guys give me but we're aiming for 100k by the end of the year, that would be I don't even know, that would be insane. But yeah, that I really appreciate you guys supporting my video, and yeah that's basically it, really hope you guys enjoyed it and I see you guys next time.

---

## Beginner Mistake You Should Avoid in React.js

Hey guys, how's it going? I'm back here with another video, and today I decided to bring this video where I'm going to be going over three beginner mistakes that I see a lot of beginner `React` developers committing. I'm also going to show you guys how to prevent yourself from committing those mistakes.

Now, this is a continuation from a previous video I made like two weeks ago where I go over some `React` best practices. So I thought it would be good to now show you guys some stuff that you shouldn't be doing and that I see a lot of people doing as well.

So, differently from best practices, this will not be based on opinion. I'm basing this whole video on what I learned from the `React` team and the `React` documentation, so keep that in mind.

Before we get into the video, if you could just leave a like and subscribe, I would massively appreciate it. It would help push my videos to more people, and I would be very grateful if we could do that.

So with that in mind, let's get into the video.

### Correctly Mutating States

Okay everyone, so the first thing I'm going to talk about is actually probably one of the most important ones in this video, which is not actually accessing the current value of a state when mutating a state.

Now, I created this example over here, which is a very simple, very common example when talking about states. It is a counter application.

I'm using CodeSandbox.io. If you want to check it out, I'll leave a link for it in the description. It allows you to just run `React` applications in the browser.

Basically, I created this application, and if I refresh the page, you can see that it's pretty simple. All it does is it has a button which, when you click on it, should increment this value over here by one every single time you click on the button.

I do this by creating a state called `counter` with a function called `setCounter`, and then when you click on the button, you just set the counter to be equal to `counter + 1`.

Now, what is the issue with this?

Well, the issue is that when you have some sort of state that will mutate depending on the previous value of its state itself, `counter`, to add one to it, kind of relies on the previous value. So if it's `0`, we add `0 + 1`, and now `counter` becomes `1`. If it's `1`, we add `1 + 1`, and it becomes `2`. That's how we're incrementing it. So it depends on the previous value.

When something like this happens, when you have a state like this, you shouldn't be accessing the state by using its default value over here. The reason for that is because when you mutate a state like this, when we change the value of a state, it doesn't change it automatically, and a lot of people don't recognize that in the beginning.

It doesn't actually change the value of the state immediately. It waits for all of this to be done so that it will make the change and re-render the component to satisfy that change.

So you will encounter situations where this will completely screw up your application.

A good way to understand this happening is you can actually `alert()` a message over here. Let's `alert()` the value of `counter`.

I'll save it and refresh the page over here.

So `counter` is `0`. If I click increment, it should change the value to `1`.

Theoretically, if the state changes immediately, we should alert `1` because `counter` will be `1`.

But that doesn't happen. It's `0`.

Although this changes to `1`, it says `0` because, like I mentioned, the state will only change after all of this is done.

That's an issue because you might encounter a lot of situations where you need to access the exact current value of the state.

Let me show you guys an example.

For example, if I want to increment this using a `for` loop, if I say:

`for`

`let i = 0`

`i < 5`

`i++`

We're just incrementing whenever we click increment.

We're running a `for` loop which will change the state five times.

Technically, after clicking the increment button, we would expect `counter` to be equal to `5` if it was `0` initially.

Now, what happens is it doesn't happen like that. It will increment by one. It will continuously increment by one because it doesn't matter how many times you call this. `counter` will only change when this function is done.

The previous value won't change five times. It will only change once.

Now, to change this, what we can do is, instead of using this `counter` variable over here, we can access the exact value of the state currently by calling a callback function over here.

We can say `prev` as the argument, and this value over here just represents the previous value of the state.

So instead of saying `setCounter(counter + 1)`, we can grab the updated and real-time value of the state and say `prev + 1`.

Now you'll see that it will actually work. It will increment by `5`.

Not only that, but if we had that previous example, this one over here, let me just delete this, and I just `alert()` a message over here like this.

If I `alert()` the `counter`, it won't work in the sense that if I try to increment it, it will still say `0` instead of `1`, but that is because we're trying to call the `counter`, and the `counter` will still only be changed when this all runs.

However, by using the callback function over here, we're getting the current value in a single operation, as updated as possible.

So whenever you have a situation in `React` where you're updating a state based on its current value, I would use it like this, by accessing the current value like this instead of accessing it through the actual state value.

This is really important, and I see a lot of beginners not doing this.

I know a lot of people who have been coding in `React` for months without actually knowing this is a thing.

So I would definitely recommend researching about it and start implementing this into your code if you are in some application needing to do something like this.

So this is basically it for the first mistake that I see a lot of `React` developers committing.

### Maximizing the Potential of `useEffect`

Okay everyone, so the second mistake that I see a lot of beginners committing is not actually using the `useEffect` hook to its full potential.

I really wanted to point this out because, at least for me in the beginning, I definitely committed this mistake.

I didn't recognize all the different use cases for which the `useEffect` hook could be used.

For that reason, I just wanted to point out some really important use cases for this effect and also mention some mistakes that people make when creating or using a `useEffect` inside of their application.

The first thing I want to talk about really quickly is the fact that some people forget to add a dependency array at the end of their `useEffect`.

We all know that a `useEffect` is a function that, to some extent, will be called after the component is rendered.

What people forget is to add this little array over here at the end, which will basically tell `React` that whenever there's any change in any states in your application, you should call the `useEffect` again.

The issue with that is because, for example, in an application where you have a counter and you alter the value of a state inside of the `useEffect`, then there will be a change in the state, so it will call the `useEffect` again.

So if you don't have this dependency array over here, any change in the state, if you mutate a state inside of the `useEffect`, it will create an infinite loop, which will keep calling the `useEffect` every single time because it will be running every time there's a change in the state, and we're changing state inside of it.

That's a mistake that people commit, and it's actually really important because if you're making some sort of API request inside of the `useEffect`, then you might run into some issues where you make thousands of requests instantly without recognizing it because you just put it inside of an infinite loop.

This is just something I wanted to point out, which I see a lot of people doing, including me when I first started learning `React`.

Now, even if you're the kind of person who already knows this and knows that you need to put this empty array at the end over here, I see a lot of people not actually understanding the use cases of `useEffect` to its full potential.

A lot of people just think that `useEffect` is just a function that is used to be called as an initial function, just something that is called when your website is rendered.

Well, this is one of its use cases, and it's the most common one.

When you put an empty array over here, you can run some sort of logic over here that will be executed right when the website refreshes or when the user enters a certain page.

But there's more to it because this dependency array over here is extremely important in the sense that you can actually trigger events every single time there's a change in a specific state.

That's the main use case for this.

You put the states or functions that, when they are triggered, the `useEffect` over here will be automatically executed again.

As a beginner, you might not recognize a lot of different use cases for this, but I just wanted to point out a couple of them.

For example, if you have a state that is changing when you click on a button and you want to basically check to see if the state changed correctly or just do some sort of check after the state changed, you can put the state over here inside of the dependency array and just write the check or the logic for the check inside of the `useEffect`.

Another use case could be validating inputs.

You can change the values of states based on different inputs in a form and just put those states in the dependency array over here and run some checks to validate the inputs.

So there's thousands of different use cases for this.

The one that I actually find more useful is something like when you have an API and you want to keep checking or fetching data depending on some sort of state.

You just put the state over here, and it will all work because you'll just put the fetching logic inside of here, and the `useEffect` will run again.

I just wanted to point out that this is a mistake a lot of people make, and I feel like it would be important to point out so that you actually spend and set aside some time to learn the `useEffect` hook because of its immense importance in `React`.

Before we go into the third case, I just want to point out two honorable mentions, which I thought would be nice to quickly mention.

### Using Ternary Operators

The first one, as I'm showing you on the screen, is an example of using ternary operators instead of just the double ampersand operators when you need them.

A case would be something like this.

You have some sort of state which is a boolean, and you basically just want to show or display some sort of UI based on whether that state is `true` or `false`.

You really don't need an `else` statement.

So using a ternary operator like this by putting `null` as the `else` statement is completely redundant, and I see a lot of people doing this.

I wouldn't do this.

I would just use the double ampersand, which is basically the same thing, but you don't need to put an `else` case.

It's just an `if` statement instead of an `if`-`else` statement.

### Multiple Components in a File

The next thing that I want to mention as an honorable mention is basically just having multiple components in the same file.

You might see a lot of tutorials for beginners out there, even documentation out there, where they just put a lot of components in the same file, but that's basically for simplicity reasons.

In your actual code, you should rarely do that because it is very confusing, and it makes it very difficult for you to find the components later if you're working on a big project.

Now, should you never do that?

Well, you should if you really need to and you think it's valuable, but I would stay away from it because it definitely incentivizes some bad habits.

So I would stay away from that.

Those were my two honorable mentions.

So now let's get into the third mistake that I see a lot of beginners making.

### Prop Drilling

Okay everyone, so the last thing that I really want to talk about is prop drilling.

Now, I have a whole video on this if you want to see a more in-depth explanation, but I really thought that it would be a really good thing to mention in this video because it is a thing that I didn't even know was that important until way later into my `React` developer journey.

Now I see a lot of beginners making the same mistake, and introducing them to something like state management using the Context API early on can actually be beneficial because it gives you a better idea of how `React` works.

So with that in mind, what exactly is prop drilling?

I created this example over here of a very simple use case.

By the way, yes, ignore what I mentioned in the honorable mention that you shouldn't create multiple components in the same file.

Ignore that for this case because this is one of the only cases in which I feel it would be useful.

I don't want to keep switching files, so I just created all the components in the same file, and it's just for demonstration purposes.

In this example over here, we have a component, the `App` component.

It is the highest-level component.

Below it, there's a `Child` component, which is a child of the `App` because we call the `Child` component inside of the `App`.

Right below it, there's the `Grandchild` component.

It is a grandchild of the `App` component because it is called inside of a child of the `App` component.

So the order of these components is:

`App`

Then `Child`

Then `Grandchild`

Now, in this case over here, the example is not that similar to a real-world scenario, but it's good to illustrate.

We have a prop, or some sort of value, that exists on the `App` component, and we want to pass it to the `Grandchild` component.

But we can't pass it directly through `props` because we don't have access to the `Grandchild` component inside of the `App`.

We only have access to the `Child` component, which then calls the `Grandchild` component.

In order to do that, we have to pass the text over here, which is the value we want to pass to the `Grandchild`, as a prop to the `Child` component, which then does absolutely nothing with it other than just re-passing it back to the `Grandchild` component so that the `Grandchild` component can use it in whatever way it wants to.

Now, the issue with this is because you're drilling this `text` prop through the `Child` component without actually needing to have it passed to it.

We're only passing it as a prop because we want to pass it back to the `Grandchild` component right below it.

Now, the way we're going to fix this is by using some state management using the Context API.

So this is an example of how the Context API would fix this scenario.

Over here, I created a context called `AppContext` and I passed it as a provider throughout our `Child` component.

If you're not familiar with the Context API, I would recommend just watching my video on it.

I have a 12-minute video just explaining exactly what it is.

Basically, it allows us to pass values and states inside of this `AppContext.Provider`.

Then, anywhere inside of this wrapping context provider, any components inside of this will have access to it by using the `useContext` hook.

So we don't have to actually pass anything as `props`.

We just use the `useContext` hook and grab whatever value exists inside of this `value` property directly from the object.

We're now not having to pass any `props` to any of this, but still being able to grab the text passed from the `App` component inside of the `Grandchild` component.

Now, this is a very simplistic explanation of what the Context API is, but if you are encountering a situation where you are drilling some `props` through components, I would recommend taking a look at the Context API and learning exactly how to use it because it is a mistake.

You shouldn't be drilling `props`, and it will cause you some issues later on inside of your project.

So that's basically it for the three different mistakes that I really wanted to mention in this video.

If you enjoyed the video, please leave a like down below and comment what you want to see next.

Subscribe because I'm posting twice a week, and I would massively appreciate it.

This video—I'm sorry if my voice is kind of different from my other videos. It's because I'm pretty sick and just wanted to let you guys know if my voice sounds different, it is because of this.

But yeah, that's basically it.

If you want to support the channel, leave a like and subscribe, and I'll see you guys next time.

---

## 3 Beginner Mistakes That Can Ruin React Applications

I've been teaching React for years now and throughout that entire time I've seen tons of different mistakes that developers have made, but there are three mistakes that stand out above the rest that I see nearly every single beginner React developer make. In this video, I'm going to show you what those are and how you can fix them so you don't run into those same problems.

Welcome back to Web Dev Simplified. My name is Kyle and my job is to simplify the web for you so you can start building your dream project sooner. And to get started, I want to go over the very first mistake which is by far the most common mistake that I see React developers make and it's actually a mistake with how you understand JavaScript. So the code here is quite a bit complicated. There's a lot of code going on right in here. I have three separate functions being defined. We're just going to kind of ignore those for now and move down to the bottom where I have my `jsx` and those three functions are being used inside of three different event handlers. The very first event handler is on our form and it's just passing the function along to `onSubmit`. So `onSubmit` is being set directly to this `handleSubmit` function that I've created down here. We have an `onClick` function event handler and inside of here I'm actually passing it a function which calls my `print` function with some number variable. So this is so far two different ways to pass events and functions along to event listeners. And then finally in this third option I have another `onClick` event handler but this one I'm calling a function and passing that return value along as my `onClick`. So I've used three different ways of passing information onto my different event handlers and the number one mistake I see beginners making is not realizing the difference between these three different techniques and mixing up which one they use inside of different scenarios.

### In Passing Functions to Event Handlers

So just to show you that everything works as we expect, if I click submit you can see it'll print out "submit" as well as whatever is inside my text box. If I click "print one two or three" it just prints the number as well as the text "print". And then if I do "double one two three" you can see it just prints "double" whatever that number is as well as the text "double". So everything is working even though I'm using three different techniques.

The very first technique I want to go over is this one up here where I just pass along the name of the function. If we come up here we have a `handleSubmit` function. It takes in some type of `e` argument which is our event and in here we're just preventing the default and then doing that simple `console.log`. Now the reason that it works when I pass along the function like this where I just pass it the actual name of the function is because `onSubmit` essentially expects you to pass it a function as its argument and `handleSubmit` is a function. So if I pass `handleSubmit` to `onSubmit`, what's going to happen is it's going to call my function `handleSubmit` and it's going to pass along all of the information that you would normally get when you call `onSubmit` which in our case is this `event` argument right here. So if you pass it just the name of a function like this, you're essentially just saying "use this function and call this function as if it was any other function that you passed `onSubmit`".

The concept that confuses a lot of people when first getting started with React or even JavaScript for that matter is that you can pass functions around as if they were anything at all and you just have to realize that functions act just like variables and you can define them as different values, you can pass them to functions, return them from functions, do whatever you want with them. I actually have an entire video covering that concept which really solidifies the mistake that people make in this section. I'll link it in the cards and description if you want to go more in-depth into how function passing works. Also, I'm going to make sure I go through the rest of these two examples then I'm going to go over exactly which ones you would use and when, that way you have a better idea of why you would use specific examples of this.

So we move on to `onClick` here. This one's a little bit different because instead of passing it just our `print` function, instead I'm passing it a function which calls `print`. So the important thing here is that whenever you use an event listener inside of React you need to make sure you pass it a function. In our case up here we're passing it a function because our function is essentially just a variable and we're passing that variable along. Here we're defining a function inline so of course we're passing a function, so we're automatically checking that box — that's the only thing that really matters. And this function is just calling `print` and it's passing along whatever number inside of our array we're in and you can see all that does is log the number. It's super straightforward.

The most confusing of these though is this third example where I have this `doubler` function. I'm calling a function and then passing the return value from that function to `onClick`. This is where most people make mistakes because what they would do is they would do something like this with `print` where they just say `print(number)` like this and they don't actually pass it a function because `print(number)` as you can see returns nothing — it doesn't have any return value. So currently our `onClick` does nothing and when I save you're gonna notice immediately it actually prints out into my console "one two and three" and that's because what happens is when it's going through my `jsx`, it calls `array.map`. It's going to loop through each one of these and then it calls this code and inside the code it's saying "okay set my `key` to this number" and then it's saying "okay `onClick` call this function" so it calls `print` with our number — that's why it's logging out three times in here — and then take the `return` value of that and set it to my `onClick`. So you'll notice when I click it does nothing because `print` doesn't return anything so it means our `onClick` has no value at all. This is the number one mistake that I see people making. So here this just needs to be a function to make sure that this works.

But why does this work down here when I'm passing it the return value of a function? The reason for that is if we look at this function, this function actually returns a function from it — that's why this works. So this is returning to us a function and we're just using that function right here. That's essentially the same as if we just took this code, copied it, and we pasted it right inside of here. These two are exactly the same. You can see they both do the exact same thing and that's because it's just returning a function. So when we call `doubler` like this it's just going to return to us a function which we can use and then that function is just going to `console.log` double whatever the number we passed into it is.

So like I said, the most important thing to understand about this entire section of event handlers inside of React is that you just need to make sure you pass them a function — whether it's a variable like this, a hard-coded function inline, or it's going to be something that returns a function — as long as you're passing a function, that is what matters. And you just need to think: okay, what happens when my code runs? Okay, well it's going to call this function — does this function actually return a function or do I need to wrap it inside of a function like this in the case of `print` up above?

So now, when would you use these different scenarios? The easiest one to understand is passing along a function like this where you just give it the name and pass it along like that. The time that you would want to use this is twofold. The first is going to be: you actually want to use the `event` argument or whatever argument is being returned — it's almost always an event. If you want to use that inside the function you're defining, passing along the function like this works just fine. It's essentially the same thing as if I wrote out this — these two do exactly the same thing, it's just calling one extra function. You can see when I click submit it still works just fine. So if you want to just use that `event` argument, just passing it along like this is perfectly fine.

Now if you don't care about the `event` argument — for example, my function was like this, it didn't take in any arguments at all — well in that case this will work just fine for you as well. If I just get rid of all this code and I just replace it with something that doesn't care about the event, I could just say `console.log("hi")`. When I click submit — oh, of course it's submitting because it doesn't actually `preventDefault` — but as you can see it's calling that function for us, which is all that matters. So if you care about the `event` argument itself or if you don't have any arguments at all, passing along your function like this makes total sense.

Now the other scenario where you're passing it a function which is going to call another function for you — this is really great when you need to pass along custom data. In our case we need to pass along this custom number and this custom number we cannot get in any other way other than by calling a function to pass that along because if we tried to do this — we just passed along our `print` function like this — well that's not going to work because it doesn't have the number that we need. We can't call it like this because as you know this is going to call `print` immediately and then our `onClick` isn't going to have any value. So in our case we need to wrap this inside of a function and all we're essentially saying is "hey, call this function" and all it allows me to do is just make sure I call `print` with the correct number. So if you need to use data that's local to wherever you're calling your function — for example here we have this local data inside of this loop, it's not accessible anywhere else — then generally passing a function along like this is going to be what you want to do.

Now this third example of using a function that returns a function — honestly it's not something you're going to use very much at all. I just put it in here more so for completeness, but there's a couple libraries out there and some niche use cases for why you would actually want to do this. But for 99% of your use cases you're going to be either just passing along a function like this or you're going to be doing an inline function like this. Almost never are you going to be dealing with a function that returns another function for you, but if you are, at least you know that this is something that you can do if you need to.

Now I know that last example took a long time to go through. This one's going to be much quicker and it's actually a mistake that I see all levels of React developer make, not just beginners, and that is not understanding exactly how `jsx` works with falsy values.

### In Rendering Falsy Values in JSX / TSX

So normally if you have a falsy value and you're doing a double ampersand like this, you can do something that's called short circuiting. So what's going to happen is this value is false — it's not going to run the code after it, which just allows you to do essentially an `if` statement inside your `jsx`. If you're not familiar with short circuiting, I'm going to link a video I've done on it in the cards and description for you. But essentially like I've said, if this value comes out as `true` then it's going to evaluate the code afterwards. If it comes out as `false` it's not going to run the code afterwards, which means that this code never gets outputted. So in our case here, as long as our `array.length` is not falsy — which means as long as it's not zero — you can see that it's going to print this out. So you can see our length is two, that's fine. Our length is one, that's fine.

Now when we have a length of zero, you're going to notice something interesting happens. First of all, this does not render out, which is exactly what we expect, but we get this weird zero showing up on our screen. The reason for that is because `array.length` returns zero and zero is considered falsy in JavaScript. So it says "okay, this is a falsy value, I'm done evaluating, don't do anything else, just return whatever I have" — so it's returning zero. Essentially we're just taking all this code and we're replacing it with the text zero. That's what this is doing. And the way that `jsx` works is it'll render anything at all that you put on the screen. So you can see that the zero is being rendered out, but the things it will not render are `false`. So if you pass `false` it renders nothing, if you pass `null` it renders nothing, or if you pass `undefined` you can see that renders nothing. So those are the only three values that render nothing to the screen. If you have any other value it's going to render out to the screen.

So if we go back to our example where we had our `array.length` — our `array.length` is zero, which means it's rendering zero to our screen. This is a mistake I see all the time in code bases and it's actually a really hard one to see and to be able to catch because a lot of times this tiny little zero that shows up is going to be so small you don't even notice it on your page. It'll be like in the footer or something super small, so it's really easy to miss and if you do miss it, it's something that goes along to your users and it's just a bad user experience in general.

Luckily the fix for this is incredibly easy. Anytime that you're using this double ampersand inside your code, you need to make sure that you're only ever returning `false`, `null`, or `undefined`. So in our case we should explicitly say "is this equal to zero?" and in our case we're technically wanting to check if it's not equal to zero. So now you can see that that zero has gone away and as soon as we start adding values into our array they're printing out just fine. But when we have nothing in our array, this actually evaluates to `false` because we're saying "is our length not equal to zero?" — it is equal to zero, so this returns `false` for us. It's essentially the same as just doing this and now if we do that you can see it prints out nothing to our screen.

So anytime that you're doing this short circuiting, make sure you only ever return `null`, `undefined`, or `false` or you could have weird bugs showing up in your code and zero is the main way that you'll do that. This is why — let's say I have a `user` variable, we'll just say `user` is equal to `{ name: "Kyle" }`, just like that. Doesn't really matter. And we just come in here we could say like `user` and then we could just print out for example `user.name` — whatever, it doesn't matter. Save that, you can see that it prints out "Kyle". And if for some reason our user didn't exist like it was `null`, you can see it prints out nothing at all. Now this is technically okay, but if for some reason `user` ever became like a value of `0` or something like this, you're going to notice you get a bug. This is why always when I'm using the ampersand short circuiting, I always like to make sure I check against something like "if it's not equal to `null` then do something" — that way we get rid of that potential zero issue. I just make sure I always do this same thing with like empty strings and other stuff like this. It just makes your code a little bit more robust and it's going to make sure you avoid any potential errors.

Now this next mistake is one that I see people make all the time and it actually sometimes won't even throw any errors for you, so it can become really difficult to debug and you may ingrain this in your code. So even if you're an intermediate or more advanced React developer, you still may be making this mistake and that is not properly understanding how to update state when you're using the existing state.

### In Updating the State

So let's take a really quick look here. I actually have two points that I'm going to make in this tip. This first one is a little bit more beginner focused and the second one is going to be for any skill level. So if we look at this code real quick, you can see here that we just have an array in our state and we have two functions — one to add a number to the start, one to add a number at the end — and I have a button that just adds the number zero to the beginning and the end, and then we're just logging out our array down here so we can really understand how state updates work.

So if I come in here and I click "add 0 to start and end", you'll notice down here in my `console.log` it put the zero at the start and at the end just like I expect. But up here it hasn't actually made any changes or updated in my component. I can keep adding a zero to the beginning and you can see it keeps adding longer and longer arrays here, but it's never updating my state up in the top section. And the reason for that is because of how I'm managing my state. You can see here I'm actually mutating my state and in React this is definitely not allowed. State in React must be immutable, which means you cannot change it in any way at all. That way React knows that you've actually updated your state because the way React actually re-renders your component is based off of the referential value of your thing. I have a whole video on reference versus value — I'll link it in the cards and description if this confuses you. But essentially an array references a specific piece of memory and that piece of memory — you can make changes to your array but it doesn't change that piece of memory that it's actually referencing. So that's always pointing to one particular spot in memory. And if you add or remove a value from your array, it doesn't change where that array points to; it doesn't change what the reference of that array is. So when React looks at this and says "hey, is your array different?" it says "nope, it still points to the exact same place as it did before", so it assumes your array has not changed even though as you can see here we're adding numbers to the beginning and end — but it just doesn't know that those changes are being made.

So the number one thing you need to know for a fact is: do not mutate your state. And here we're obviously doing that. So what we need to do to change this code is we can do something really simple — we can just put this inside of a spread operator. That's going to create a brand new array for us and here you can see I've put my number at the front of the array. I'll just copy this down here and I'm going to move the number to the end of the array for this one. There we go. So now at least I'm properly updating my state, so it should update for me.

So if I click "add 0 to start and end", you're going to notice it's mostly working — you can see I have a zero being added to the end but no zero being added to the start. Also something really important you'll notice is this `console.log` still prints out "one two and three". This is actually going to clue you in on the reason why this doesn't actually work as you expect. So if we look at our code here, what we're doing is we're adding a number to the start, we're adding a number to the end, and then we're logging out our array. Inside of "add number to start" we're not mutating our array — our array never changes. Same thing here — we're not mutating our array; that was what was causing the previous problems. So when we get down here to our `console.log`, our array has not changed at all. That's why it still prints out "one two three" — that makes sense, we didn't mutate it so obviously it's not going to change.

And then what happens with React is after you do all your state changes, it batches them all together and then it re-renders your entire component. So now it's re-rendering my component with the new state value, which in our case is "one two three zero". So now if I were to click "add 0 to start and end", the value it prints out will actually be "one two three zero" and as you can see that's exactly what I get being printed out down here. All of that essentially is to show you that when you call `setArray` like this, it doesn't actually change your `array` variable. This `array` variable never changes at all — it's immutable. So that means when you call `setArray`, it doesn't update your `array` variable and your `array` variable will not change until the next time your component renders.

So when we come through here, we add a number to the start — what I'm saying is I'm saying "set my array to a new value" and that new value is essentially `[0, 1, 2, 3]` — that's what my new array is. But this `array` variable right here — `array` — is still equal to `[1, 2, 3]`. I haven't actually changed it. So when we get down here to "add number to end", which is what we call second, our `array` here is still `[1, 2, 3]`, so we added number to the end. So essentially we're saying our new state should look like this because it's taking our `array` which is `[1, 2, 3]` and adding zero to the end. So what's happening is first React says "okay, change state to `[0, 1, 2, 3]`" and then it's saying "okay, now change it to `[1, 2, 3, 0]`" — and this one happens first so it changes your state to `[0, 1, 2, 3]` and then immediately after that it changes it to `[1, 2, 3, 0]`. And it does both of these at the exact same time before re-rendering your component because you call them one after the other. If you do multiple state calls back to back to back, what happens is React batches them all together and only re-renders your component once. So in the end what happens is this one acts like it never even happened at all and that's because this second state update right here is just overwriting the value entirely, so it's not taking into account any of the changes that we made up here.

So how do we get around this problem? Well, that is by using the function version of `setState`. So whenever you set state, you can either pass it a value which just hard-codes the value to exactly that, or you can use a function which allows you to use the previous value to update the new value. So any time — and I mean any time — that you're updating state where you are using the current value of the state to get the new value of the state, you need to be using the function version instead of this normal version. So right here we're using our current `array` value to get the new one, so we need to pass it a function instead. So here we have a function and inside of this function we get the current value of our array. So we're going to call this `currentArray` and this is whatever the most updated version of our array is. Now what I can do here is `return` just taking our `currentArray` — we'll put the number at the very front of this.

So the way that this function works — we just give this a quick save here — is it takes in whatever my current value is and whatever you `return` is going to be the new value that it's going to be. So it's just saying "I'm using the current value and updating it to this new value". If you're unfamiliar with this function version, I have a full video on this `useState` hook as well as a completely free React Hook Simplified course which covers every hook including `useState` — I'll link them in the cards and description down below for you.

So if we go along and we do the exact same thing for "add number to end" — all you need to do is swap this to put my number at the end here instead. And now when we give this a quick save, give it a refresh, you're going to notice when I click "add 0 to end and start" it puts a zero at the beginning and a zero at the end. And our `array` value still doesn't change until after our component fully re-renders. If I move this log up here for example, give this quick refresh, you can see it says "one two three". If I click "add to zero", you can now see that the zeros have been added to the beginning and the end. And if you're confused why it's logging out twice, this is because of `strict mode` in React — I also have a full video on that, I'll link it in the cards and description for you.

But essentially to explain what's happening real quick in-depth: first we call `setArray` right here and our `currentArray` has a value of `[1, 2, 3]` because it has not been changed yet, so it takes that `[1, 2, 3]` and adds a zero to the beginning of it. Now when we get down to this next function version, it calls this function with the most up-to-date version of our state and in that case our most up-to-date version is `[0, 1, 2, 3]` because we got that value from here. So now it's taking that value from here and is using that new most up-to-date value and it's just putting a zero onto the end of it and that's going to be our newly updated state value. And again, the reason that our old way didn't work when we were doing this is because this `array` value right here is immutable — it never changes, it's always going to be the same until your component re-renders the next time. So no matter how many times we try setting our `array` with `setArray` like we did — this a thousand times — it doesn't matter, the last one is going to overwrite all of the previous ones that you call. Which is why again, if you're using the current state value, you must use the function version instead of this normal version.

If you enjoyed this video, you're going to love my React simplified course. It covers everything you need to know from an absolute beginner in React all the way to more advanced concepts in React. So if you're struggling with any of these beginner mistakes or you just want to make sure you don't make any of these mistakes, you're going to want to check out that course because it covers everything you need to know about React. Also, I have a completely free React Hook Simplified course — I'll link in the description too — it covers every single React hook out there and is great if you have a little bit more experience in React and you're just looking to level up on all the different hooks out there. With that said, thank you very much for watching and have a good day.

---

## Dealing With React.js State in the Better Ways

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

## Handling Derived State and Memoization Inside of React in the Proper Ways

In this video, I'm going to be showing you how to build a simple search bar for filtering list in React, but not only just that, I'm going to show you the proper way to handle derived state and memoization inside of React, and this is the perfect project for doing that. So, if you're unfamiliar with derived state, you definitely want to stick around for this video.

Welcome back to WebDevSimplified. My name's Kyle, and my job is to simplify the web for you, so you can start building your dream project sooner. And to get started, we first need to run `npx create-react-app`, and that's going to create a basic boilerplate React application for us. Now, to explain what we're doing in this application, you can see on the right here the working version of our application. We can add new items to a list right here. You can see they show up down here. And then we most importantly have this search bar at the top, where I can type in any value, and you can see it's going to filter the items in my list to only the items that actually match what I type in this search bar. This is where all the concepts around derived state, memoization, and other state management techniques come in, and that's the most important part of the entire video. We most likely won't get to it till the very end, so I'd recommend sticking around at least until we get to that point in the video. So, once this command finishes running, it's going to create all of our React application code for us, and we can pretty much delete everything that we don't need. So, I'll come back to you as soon as that finishes.

There we go, that just downloaded everything. And if I run `npm start`, you can see that that's going to run the application for us with all the code inside of here. Now, we don't need all of the code that's inside of here, so we can get rid of quite a bit of it. We'll close out of the old version of the application. And inside of here, I want to get rid of all of the CSS files that we have, all the test files, this logo, this stuff with web vitals, as well as my test right here. And inside of my `index.js`, I just want to make sure we get rid of all those things that we removed. So, we essentially just have this very basic version of our app here. And inside of here, get rid of everything, and we're just going to `return` the text "Hi". And now when I save, and this recompiles over here, you'll be able to see that we actually have that information showing up, just the text "Hi".

Now, with that out of the way, the first thing I want to do is just render out the JSX for our form. It's going to be very straightforward because this is not the important part of the video. So, this is just going to say search here, and then we're going to have an input field which is going to have a type of search just like that. We can close that off. So, that's going to give us the search field that we need. The next thing that I'm going to want to do is I'm going to want to have a way to actually get new information. That's going to be inside of a form, and inside this form it's going to say new item just like that, and we'll put a space after that. There we go. And then what I want to do here is have another input, and this input is going to have a type of text for printing out our new item. And then finally, we're going to need a button that says add just like that. So, now we have our new item and we have our add button, and we can just put in a couple line breaks here, so we can say we're going to have a couple line breaks just to give us some space. Let's put inside of here just an `h3` that says items. And then below that is where we're going to render out all of our different items. So, that's our basic boilerplate code.

Now, what we need to do is add the state for our items. So, let's come in here. We're going to use our `useState` hook. So, we're going to have items and set items is equal to `useState`, and by default I want to set that to an empty array. Let's `import` that. So, now we actually have our items. We can render those out to our screen down here by saying `items.map` over each one of our items, and we just want to `return` a single `div` that has the text of our item inside of it. Super straightforward stuff. So, for example, if I had one thing in my list that said hi and now I save, you can see that that's being printed out. And if we have another item, it'll just show up right below that. Super straightforward stuff.

So, now let's add the ability to actually add information to our list. So, we can come in here on our form and we can say `onSubmit` is going to be equal to `onSubmit`. So, whenever we submit our form, which with this button right here, if we give it a type of submit, now that is going to be able to submit our form every time we click the button or we hit Enter inside of this list, it's going to call a function called `onSubmit`. So, let's create that function. Take in that `e` parameter and we're going to make sure we `preventDefault`, and that's just going to make sure that our form doesn't refresh our page. Without this, our code won't work properly.

Next thing we need to do is actually get the information from this input right here. So, I'm going to give it a ref. And a ref just makes it so it's easy for me to access this exact input element. So, we can just say input ref here. And at the top of our page, we can say `const` input ref equals `useRef`. Now, if you're unfamiliar with refs, I have a full React Hooks course that's completely free. I'll link it in the description for you for more information on it. But, essentially it just allows us to access this input element. So, inside of here, we can say `inputRef.current.value`. And that's going to give us the value of the input element. So, let's just say `const` value is equal to that. There we go. And then if our value is equal to an empty string, well, in that case, I just want to `return` because we don't actually have an element. Otherwise, if it's not an empty string, then what I want to do is I want to set our items and I want to add this new item. So, I'm going to get all the previous items, essentially all the items we currently have. And I want to `return` all those items plus the new item, which is just our value added to the end.

Now, if you're unfamiliar with this function version of the `useState` hook, again, that's covered in my free React Hooks course, linked down in the description below for you. So, now if I save that, we can actually add items to our list. For example, if I type in one, hit Enter, you can see that adds it down here. But, it doesn't delete the input element value. So, what I want to do is also delete that value. So, I can just say `inputRef.current.value`, and I'm going to set that to an empty string. So, now if we just refresh our page here and I type in one, hit Enter, you can see it deleted it. So, I can type in two, three, and so on. And it's going to add items to my list every single time I make changes, which is great.

So, now up until this point, all we've done is created essentially a list we can add items to. But, now what happens when we want to filter that list with our search bar up here? I'm going to show you two different approaches to do it. One is like the naive approach that most people do. And the second approach is going to be the correct approach that deals with derived state properly.

So, instead of our input, let's just come in here with an `onChange` event. And this `onChange` event is going to call some kind of function. We'll just call it `onChange`. There we go. Function `onChange` takes in an `e` parameter. And value of our search input. So, we can use that value to filter our list if we want. So, what we could do is we could say set items. Oops, items. Our previous items. And what I want to do in here is just `return` a filtered version of that list. So, I can say `previous.filter`. And I want to `filter` each item where the `item.toLowerCase` includes this `e.target.value`. So, we'll just set this to a variable called value up here. And we'll just say it includes `value.toLowerCase`, just like that.

So, essentially all I've done with this one line of code is I've converted both these values to lower case just to make sure that capital versus lower case letters don't make a difference. And then I'm saying, "Hey, does the thing we typed in, is it included inside of our actual item?" So, does our item have that text inside of it? If so, `return` that item. Otherwise, don't `return` the item.

So, now what I can do is if I come in here and I type in the O character, you can see that one and two both show up on the list because they both have an O inside of them. If I type in O N, you can now see only one shows up. What happens when I delete and go back to just O? You can see that only the item one is in my list. And even when I clear out my search filter, only the item one is in my list. And that's because what we're doing with our code is we're essentially overwriting our list of items with this new list of filtered items. So, every single time we type in our search bar, we're changing our list of items and essentially deleting all the items that don't match our search query, which is obviously not what we want.

So, let's look at a second approach that people may do, which again is a naive approach, but it gets you one step closer to where you want to be. And that is to store your items inside of a separate state. So, we can come in here and say filtered items, and we could say set filtered items, and that's going to both be equal to an array. So, down here instead of setting our items, let's do set filtered items instead. And this set filtered items is going to come from our full list of items. So, we can just change our code slightly. We don't need the function version of this anymore. Instead, we're just going to take all of our items and we're just going to `filter` them like this. So, now if I make sure that I have all my closing brackets in the correct location, there we go. That should work.

And now what we want to do down here instead of listing out all our items, we're just going to list out our filtered items only. Okay? So, what we can do is we can do a simple item adding some items. So, we'll say one, two, and you can see that these are not showing up properly already. So, one thing that we need to do is every time we add an item, we also need to add it to our filtered list of items. So, up here we would need to essentially call set filtered items to add that item in there as well.

So, now if I add an item, you can see that it's being properly added into that thing, and now when I do a search, for example, by typing O, you can see that it's showing all the things that have a zero inside of them. And if I just do a quick refresh, those items are showing up because of some caching that was happening. So, now if I type in O, you can see it's only showing the items with O, O N it's only showing those items, and we delete, now we are back to two, and so on.

Now this looks like it's working fine, but the big problem is that we're now storing the same information in two places in our state. We have our overall list of items right here, and then we have our filtered list of items which has the same items in it as our overall items list. They share the same data between them, which is why we had to do this add twice. And if we, for example, edited information in our items list, well now we would need to edit that same information in our setting of our filtered items. So, every single time we change our items, we need to change our filtered items. And if you have this type of code inside of React, it's almost always a problem that deals with derived state. And essentially what that means is you're storing state that can be derived from other state values, and you should never do that inside of React.

So, now I'm going to show you the final third way to do this, which is the correct way and the way that I would handle this problem. So, let's get rid of this filtered items, get rid of this extra setter, and inside of here on our `onChange`, we can actually completely remove that, too, because what we're going to do is we're going to store the value of our input. So, we're going to have this value. We're going to call it query. And that's going to be its own state value up here. So, we can say query, set query, and that's just going to be equal to an empty string like this. And now down here, I can say `onChange`, get that `e` value, and I can say set query to `e.target.value`.

So, what this little line of code has done is it means every time I type in a value for our query, it's going to show that right here. And down here, let's just print out our list of items for now. So, if I type into this search query, you can see it's working just fine, but it's obviously not doing any searching. For example, if I type O, nothing actually happens, or O N, you can see nothing's happening at all. That's because we're not actually filtering our list of items.

But, we've done something really important. We've stored our overall list of items in our state, and we've stored our query for what we want to search for. So, now with those two pieces of information, we can actually derive our list of filtered items without having to store it in state anywhere. So, I can say `const`—oops—`const` filtered items is equal to, and I can take our items, and I can just `filter` them just like we were doing before with our filtering code. So, I can say for each item, what I want to do is change that item to lower case, and then I want to see if it includes our `query.toLowerCase`, just like that, and that's going to give us our filtered items, and I can use that all the way down here.

So, now let's actually test this. We'll say one, two, and immediately notice it's not quite working. Let me just scroll up here to make sure why. I should make sure I `return` this, and that should be all we need to do. So, now you can see our items are showing. Let's just do a refresh. So, we have item one, two, three. And now, if I type in a zero here, you can see it filtered down the items. If I have O N, you can see it filters them again. And as I remove things, it adds those elements back onto the page. This, in my opinion, is the best way to handle this because you're only storing the least amount of information in your state. None of it overlaps with each other, and then you're just using that state to get the new value that you need.

Now, depending on the size of your list and the other requirements of your application, doing this calculation every single time your page re-renders could be time-consuming and costly on performance. So, you could wrap this inside of a `useMemo`. And by doing that, you're essentially saying that you only want to run this code right here every single time certain parameters change. We can pass those parameters in, so that we can just come in here and say that the parameters that we actually care about are going to be our items and our query. So, now with this one line of code, if I make sure I `import` `useMemo`, it's just saying that only re-update our list of filtered items anytime our overall items or our query changes.

So, now if we have one, two, three, and I just type in, you know, O here, you can see we get one. But now, if I say other, you can see that they get added down here as well. This would work just fine with our old use case. But now, if you have other state in your application besides just these two values, and you update those, it's going to make sure this code doesn't run a second time if it doesn't need to. And if you're confused on why that's working, again, I cover this `useMemo` hook in my free React Hooks course, which will be linked down in the description below.

Really, the key point to take away from this video is how derived state works. If you have state that's stored using a state hook that is derived from other state values or shared between different state values, that's almost always a sign of bad code that is going to be difficult to maintain, which is why you should always take derived state, such as this filtered list of items, move it out of your actual state, and just calculate it based on your state values. This is a skill that's tricky to hone, but with practice, I guarantee you're going to be able to perfect it and write out cleaner code because of it.

Now, as I mentioned multiple times in this video, I have a completely free React Hooks course that's going to be linked down in the description below. I highly recommend you check that out to learn every single React Hook you need to know. And again, it's free, which is amazing. With that said, thank you very much for watching and have a good day.

---

## Error Boundaries in React.js

One of the biggest things that separates a junior developer from a more advanced developer is how they handle errors. Most junior developers don't even think about errors and don't do any error handling at all. And if you do that in React, your application is going to look something like this. As you can see, as soon as you run into your very first error, the entire application goes entirely blank, and that is obviously a terrible user experience. So, in this video, I'm going to show you how easy it is to do error handling in React with error boundaries.

Welcome back to WebDevSimplified. My name's Kyle, and my job is to simplify the web for you, so you can start building your dream project sooner. For this video, we have a really simple application. If I refresh my page in the right, you see we have some loading text, and we're just loading in some information asynchronously in our application. As you can see, really super straightforward what's happening. If we look at the code for it, it's also relatively straightforward. We just have some data components that are rendering different types of data based on the type that I pass in. And inside this component, it's using this brand new `use` hook inside of React to get that data asynchronously. If you're not familiar with the `use` hook, I have an entire video covering it. I'll link in the cards or description. And I even have a completely free React Hook Simplified course that covers every hook in React. I'll link that down in the description as well for you. But essentially, what this does is it gets some data asynchronously for us, and I also added in the ability to simulate what happens in the case of an error. So, if we come in here, we can add that to any of these. We can just say has error, and that's going to simulate what happens if we throw an error from our request because it's a bad request. And now when I save, you can see we're going to get an error, and the entire application goes completely blank. And if I inspect and I look at my console, you can see we obviously have errors inside of here, which is not great.

Now, you already know that there are lots of different ways that I could handle this type of error. For example, if I'm making a fetch request, I could just do a `.catch` on my promise to catch the error that way, or I could do that with any promise really, but a fetch request is kind of the most logical thing you think of. And you can handle the error directly inside the component where you're making that request. But sometimes that's not always the best route because now you have error logic and loading logic and all that inside your component, which really muddies things up a little bit, which is where error boundaries come in. They're really great for catching errors by catching them inside your component without actually being part of your component because they live outside of your component. Now, I know that sounds kind of confusing, but let me show you exactly what an error boundary is.

I actually have one written up here for you so you don't have to watch me type it, but essentially an error boundary is just a component that you create inside of React. So, here's a really simple example of one. You'll notice that this is actually a class component, and that's because to create an error boundary it must be a class component 'cause you need to take advantage of this method right here that's built into a class component. So, before I dive into exactly what this code's doing, let me explain the purpose of an error boundary. An error boundary has this method right here called `getDerivedStateFromError`, and anytime this component or any components that are children of this component throw an error, what's going to happen is instead of, you know, completely wiping out your application as you can see on the right here, what's going to happen is it's going to call this method right here, and it's going to allow you to update the `state` of this component based on the error that happened. In our case, we're not even using the error. All we're doing is we're just moving around a toggle that says, "Do we have an error or not?" That's the only thing in the `state` for this component. We're just saying, "Has there been an error or not?" If this function right here gets called, that means that somewhere in our application, whether it's this component or any of the children of this component, there was an error, so we set this to `true`. And then in our component, the only thing we care about is this `props` for `fallback`. We're just passing a `fallback` component along with it so we can say, "If there's an error, render out this fallback data, otherwise render out the children."

Let me show you how this looks when we actually want to use this. Let's say I come inside of here, and this is the component that I'm having the problems with, so I'm just going to wrap it inside my error boundary. So, I can say `ErrorBoundary`, just like that. Wrap my entire component inside of that, and I need to make sure that I `import` this `ErrorBoundary`, so we can just say `import ErrorBoundary from './ErrorBoundary';`, just like that. So, I give this a quick save, and I refresh my page over here. You're going to see that now it's rendering out the text "error". And that's because what's happening is inside my data component, I have an error being thrown. And my error boundary is actually wrapping that data component. So, what's happening is in my error boundary, if we open that back up here, this `getDerivedStateFromError` is being called with our error, and we're saying, "Hey, there's been an error, so that's set to `true`." Now, our component re-renders 'cause the `state` has changed. It says that if we've had an error is `true`, then it renders this `fallback`, otherwise we're just normally rendering the `children`. So, by default this component does nothing because all it does is render out the `children` until an error happens in your application. And then what's going to happen is it's going to render whatever `fallback` you pass to that actual component.

This is why it's really important that you wrap specific sections of your application in error boundaries. For example, each one of these cards I should wrap inside of its own error boundary. Let me just do that real quick. There we go. So, now no matter what happens, if any of these fail, I'm just going to get the text "error" instead of something else bad happening like my application going entirely blank. Another really good use case for an error boundary is actually to wrap your entire application. So, here where we have our app, it makes a lot of sense to wrap the entire thing inside of this error boundary. Let me just make sure I `import` that, and I close it off. And then you can put something inside of here like, "There was an error." And now no matter what happens in your application, the user will be notified because you're saying, "Hey, there's been some type of error. Let the user know." So, if I remove these other error boundaries, for example, here, and now we have that error that occurs, you're going to see it's going to fall back to that main error boundary that I have wrapping my entire application. And I almost always recommend wrapping your entire application in some type of error boundary just to make sure that people know that there has been an error.

So, that's kind of the main use cases for the error boundary. So, I want to go back into the error boundary to really talk about exactly what's going on inside of here to go a little bit further. So, we already know that this function right here gets called anytime your component in the children has an error. And another method that automatically gets called is this `componentDidCatch`. This will also get called every single time that there's an error the same way that this function right here gets called. But the main difference is while this is for updating your `state`, as the name implies, this function is actually for running specific code. In most cases, this is going to be like sending off a log to your server or making some type of log in your database. Right now, we're just logging out this information to the console. If we inspect the page and we look at the console, you can see that it's printing out here the error message that we're getting, as well as an object that contains the entire stack trace for where that error came from. So, we can see the component stack, so we can see what components actually caused this error to happen. So, the combination of these two different functions is really crucial because this first function allows you to render out some fallback data. Most often, when you create an error boundary, you're just going to give it a simple `true`/`false` state, and then you're going to pass in a prop for the `fallback`. You can obviously make this component as complex or simple as you want. This is probably one of the more simple use cases, but 99% of the time, that's really all you need. Then, this second function right here is really useful for any logging or reporting systems that you have. You can actually make sure you log those errors to your reporting system, and then you can go check those, and you can see exactly what's happening in your application. You'll have the component stack, you'll have the error, it'll give you all the information you need.

And that's all there is to error boundaries in React. If you want to learn more about that `use` hook or any other React hook, I highly recommend checking out my completely free React Hook Simplified course. It'll be linked down in the description for you. With that said, thank you very much for watching, and have a good day.

---

## Using React Hooks in the Right Ways (`useEffect` and `useSyncExternalStore`)

One of the biggest mistakes you can make in React is overusing the `useEffect` hook, which is why in this video I'm going to show you the `useSyncExternalStore` hook, which you've probably never even heard of, but is an incredibly useful hook for managing state in your applications without having to rely on pesky and complicated `useEffect`. I'm not only going to show you what this hook does and how it works, but I'm also going to show you examples of why you want to use this in every single project because I guarantee you it's going to drastically clean up your code. Also, if you want to learn how every single hook in React works, I have a completely free React hook simplified course that goes through every single hook, and it also has 30 different custom hooks that I'm going to show you how to create. It's entirely free, and it's going to be linked down in the description below.

Welcome back to Web Dev Simplified. My name is Kyle, and my job is to simplify the web for you. Here's a really simple example of a perfect use case for `useSyncExternalStore`. As you can see here, we're trying to track the online status of a user. So, if I actually change to be offline, for example, I lose connection, we'll toggle that to offline. You can see it changes my text over here to offline, and while I'm online, you can see my text says online. So, it's properly just showing the toggle between the two.

In order to do this inside of React, it is quite complicated because this `navigator.online` status is handled entirely by the browser, and we essentially just want to listen for when that changes. So, we're hooking up some event listeners inside of a `useEffect`. We're then using this `navigator.online` to be able to toggle whether we're online or offline. Essentially, we have some piece of state, the online status, that is being stored outside of React in our browser, and we want to store it inside of React so we can use it with the rest of our code, such as changing what our text or the other things in our code are doing.

Normally, with `useEffect`, you would essentially wrap a callback inside of a `useEffect` that listens for the changes of this variable, and then you update whatever your state is. You need to make sure that you run cleanups, and then that's how you're going to be handling it. The main problem with doing it this way is I could set my online status elsewhere. For example, I could just come in here and call `setOnlineStatus` to `true` somewhere else in my code, and I would break things because now I'm updating that state variable where I shouldn't be. Also, it's just a lot of code to write, and `useEffect` is kind of a pain to work with.

So, instead, we're going to be swapping this over to `useSyncExternalStore` because anytime you have data stored outside of React and you want to synchronize it with variables inside of React, that's exactly what this custom hook is for.

In order to use this hook, we're just going to replace this with `useSyncExternalStore`. This `useSyncExternalStore` hook takes in two or three parameters, but it's mostly going to be two. The first one is a subscribe function. All this does is it subscribes to some type of callback that's going to be called every single time we update this variable outside of React. So, for example, whenever our status changes from online to offline or from offline to online, we want to subscribe to those callbacks and make sure we listen to the data that's coming in.

The next thing we do is actually get the data, the snapshot of the data in our case. So, this is a function that is just going to `return` to us what the current online status is. So, this is, like I said, a function, and to get the current online status, we can just call `navigator.online`. That gives us the most up-to-date value for our online status.

The subscribe function, like I said, is going to be a function we call to listen for when those changes happen. So, let's create a brand new function. We'll just call it `subscribe`, just like that. The `subscribe` function is actually going to take in a callback. Now, this callback is just a function that doesn't `return` anything. Essentially, every single time that our status changes, we want to call this callback, and behind the scenes, React is going to call this code right here, get whatever that new value is, and set it to our `isOnline` variable.

You can see by using this hook as we are, we're not getting any setter or anything like that to worry about. This entire `useEffect` is actually going to be going away because it's all going to be handled in this subscribe function right here.

The way that this subscribe function works is you want to listen for the events that you're going to be using. So, it's very similar to this entire `useEffect` right here. We'll actually just copy it over because it's almost identical. We'll paste in that `useEffect`. There we go. We'll get rid of everything that we have up here.

Inside this function, essentially, all we need to do is we need to set up our event listeners and our callbacks and everything just like we would inside of a `useEffect`. But instead of directly setting any state variable here, what we can do instead is we can just take our callback function, which we have right here, and we can put that in the place where we'd be updating our state.

Essentially, anytime that our state changes—for example, our online status changes from online to offline or vice versa—anytime that changes and it's not being stored inside of React, I call this callback function. All that callback does is it tells React to call the function we put up here to get the new online status and then `return` that right here. So, anything that triggers the state to change, just make sure you call that callback.

We can actually clean this code up quite a bit by removing all of those right there. Then we can just make it so that down here, we're going to be removing those event listeners. So, we'll say remove event listener for both of those, just like that.

Now we've cleaned everything up in our code. We have this really simple subscribe. We don't need to worry about any dependency arrays or anything like that because it's all handled for us by this `useSyncExternalStore`.

If I go ahead and I actually test this out, it should be working exactly the same as what we had before. So, let's go over to that network tab, and I'll change it to offline. You can see it changes to offline, back to online, and it changes back to online. So, everything is working exactly the same as before, but we are able to clean up that entire `useEffect`, which is really nice.

Now, this example really doesn't save you a ton of code. It's just an alternate way of doing the same thing. So, instead, I want to show you another example where it actually saves you a ton of code. That is with a dialog element or anything else similarly related to this. Again, it's something that interfaces directly with the built-in features of the browser.

Here we just have a simple modal, but I'm using the dialog element from HTML because it's fully accessible from the get-go, and it's very easy to work with and has all those great features built in. If you want to learn more about the dialog element, I have a full video covering it. I'll link it in the cards and description for you.

Essentially, when I click on this open modal button, it opens, and you can see my state right here changes to opened. When I click close, it closes, and you can see my state right here changes to closed.

You can see we're tracking the state inside of a state variable. We have a ref for our modal, and that's because the way the dialog element works, to open it up, all we do is call `showModal` as a function that opens our modal up. In order to close it, we call `close` as a function, and it handles all the other accessibility stuff behind the scenes for us, which is great.

Now, to sync up our state, I'm just setting the open state to `true` and `false` based on when I click my open and close button, and that's how I'm syncing my state between these. As you can see, it looks like it's working fine.

The problem, though, is that it is actually not working fine. By default, to make sure that this is accessible, this modal will close when I click the Escape key on my keyboard. That's built into the browser. When I click Escape, you can see the modal closes, but this open state stays open because the only way I'm changing that state is manually trying to sync it between the two, which is quite difficult to do because you're going to run into places where you forget to sync it in one place, so now it's out of sync, which is obviously not great.

In order to fix this, we could add some event listeners and so on, but it's much easier to use that `useSyncExternalStore` hook. So, we can replace all this with just a simple `isOpen`, and we're going to use that sync external hook right here. We have a subscribe function, and then we have our actual callback to get the open/close state.

Now, we're going to need our modal reference inside of here, so we can just say `modalRef.current`, and we can just get the open status of that. There we go, just like that. Let's make sure that we `return` this, and now we have that entire section set up. We'll just put a little question mark on there, and if for some reason this thing does not exist, we'll say that it's currently not open, so we'll set that to `false`.

Next, we have our subscribe function that we need to set up, so let's go ahead and do that. We'll create that subscribe function. It takes in a callback. Inside the subscribe function, we essentially want to listen to when this is opened and when it is closed.

So, we can really easily do that with our modal ref. We can add an event listener to this. That event listener is just called `toggle`, like this. That's how we listen to that event, and we want to pass in the callback. Then we want to make sure that we clean this up, so we'll just come in here and say that we want to essentially remove the event listener, just like that.

There we go. Now we can get rid of all this `setIsOpen`. We no longer need that.

If we just give this a quick save and a refresh, we should hopefully see everything show up. We're actually getting an error because our modal ref needs to be defined before we try to access it. There we go.

Now, if we give it a save, we can see we can open our modal, we can close our modal, everything's synced up. But the really nice thing is when I click Escape, for example, it still modifies the state because we're syncing it with the subscriber using this `useSyncExternalStore`, which is making sure everything is properly synced up.

Now, I did mention at the beginning of this video that this actually has three parameters that it takes. The first is the subscribe function, the second is that snapshot, and the third is a snapshot as well, but this is only for the server.

So, if you're server-rendering your components, this is like a default state that the server will get back instead. For example, I can say that by default this is going to be set to `false`, so I can make sure it's a function like that. When this gets called from the server, it'll be set to `false` because it doesn't have access to the DOM. Then when it renders on the client, it'll use this snapshot every single time.

If we give that a save, you can see everything's still working exactly the same. I'm not even server-rendering anything, and in that case, this is ignored if you're not server-rendering. But if you are, this is called when you're on the server specifically, which is another reason this is nicer than `useEffect` because `useEffect` never gets run on the server at all, so it can be kind of difficult to sync things up. This just makes it dead simple to do.

Now I've shown how easy it is to use this to sync up existing state to React, and this could be used for many things like caching, web sockets, and so much more. But now I want to show you how you can use it to create your own custom stores similar to something like Zustand, Redux, or Jotai.

So, we're going to come in here with a very basic to-do-based example. You can see here I just have some to-dos inside of here. They're just a string array. I then have an add to-do and remove to-do function. I have an `onSubmit` that's in my form. So, when I type something into this field and I click Enter, it'll add that as a to-do because it's calling add to-do and putting that in the list. Then, anytime I click on one of my to-dos, it's going to remove it by calling remove to-do.

You can see if I click a to-do, it removes it. If I add a bunch of to-dos with different names, when I click on one of them, it'll be removed from the list. Very basic, simple stuff.

But right now, all of my state is local to this component. I could move it onto context to make it global, or at least more global, but then I'd have to deal with wrapping my app in context, and that has tons of different performance considerations to worry about.

So, instead, I just want to create a global store to store all my information, share it throughout my application, and not worry about any performance-related concerns or any context at all. This is super simple to do with this `useSyncExternalStore`.

We'll just create a brand-new file. We're going to call it `todoStore.ts`. Inside this to-do store, we essentially need to take all the code that we have inside of here and move it over into this to-do store minus this `onSubmit`.

We essentially need to have a way to add a to-do. We have to have a way to remove a to-do. Then we need to essentially have a way to have all of our to-dos in a list as well.

The first thing is we can just store all of our to-dos. They're going to be a string array, and that string array by default is just going to be an empty array. That's kind of this first part taken care of.

The next part is we need our add to-do and remove to-do functions. I'm going to put those inside of a variable. So, we'll say `export` `const` `todoStore`. We'll give that all capitals, actually, `TODO_STORE`. What we'll do is make that an object, and in this object, we'll have an add to-do, which takes in all of these different properties. This is going to add a to-do to our list.

So, we can say `todos.push` our name. Since we're not worrying about state or anything like that, we don't have to worry about immutability. We can just mutate this directly, and it's going to work just fine.

I also need to have a way to remove a to-do. So, we can come in here and do the exact same thing with remove to-do. To remove a to-do, again, I can just take my to-dos. I don't have to worry about mutability. I can just directly slice off that one element using `splice`.

So, that's taken care of my remove and add to-dos. At least I have that synced up.

The next thing, since we know that we're dealing with a `useSyncExternalStore`, I need a way to subscribe to this store, and I need a way to get a snapshot.

Snapshot is super easy. I can just say get to-dos. This can be a function, and it can just `return` my to-dos as is. There we go. That is going to be the function we call to get a snapshot of all of our different data.

The next thing I need to do is have a way to subscribe to this function. To subscribe to this, I can just create a function called `subscribe`. We know that this is going to take in a callback, which is essentially a function that returns nothing. All I want to do is set this up as a listener inside of here.

So, I can say I want to get a list of all my listeners. This I'm going to have set to be a set, and this set is just going to be those objects. So, we're going to come in here with those functions that don't `return` anything. By default, we'll set this to a new set, so it's completely empty.

Here, I can just say `listeners.add`. I want to add in my callback. It is now listening for that. To unsubscribe, we can make sure we do that inside of `return`. We can just do `listeners.delete`, and we'll put our callback directly inside of here.

So, now I'm listening, and I'm removing that listener. All I need to do is anytime I update my state, I just need to call that listener. So, I can say `listeners.forEach`, and I can just call those listeners. I can do that in both places. Anytime that I update my state, I just make sure that I call out to all the things that are listening to it.

Now I have a fully functional store set up. You can see it's not very much code to be able to do this.

Inside of here, I can essentially replace my to-dos with that sync external store. I know that I have my `todoStore.subscribe` and my `todoStore.getToDos`; that's my snapshot. Those are the two little listeners I need to set up. So, I'm essentially saying, here's my listening code for my subscribe, and here's my snapshot code right there.

Now I just need to make sure I set everything up like I have before. So, I can get rid of all these functions, and here I can just say `todoStore.addToDo`. That's going to add that to-do to my global store. Same thing down here—I can do `todoStore.removeToDo`, and that's going to remove the to-do from my global store.

Now everything should be stored globally in my application, so I can use this anywhere and not worry about context or anything like that.

Let's test this to make sure it works, though. Unfortunately, it looks like when I try to add a to-do, it's not quite working. The reason for that is because in my to-do store, you can see that my to-dos array is never actually being recreated because of how React works. Essentially, it needs to be a new reference.

So, to make this work, I do kind of actually need to worry about using the correct way of not making this mutable. So, I can say inside of here, take my existing to-dos, and I can add the name onto the end of the list just like that. I can make sure that this is a `let` variable up here, and I can do the exact same thing here but just change it to `toSpliced` and set my to-dos equal to that new variable.

That should clean up all those errors that I had. So now, if we type something in and hit Enter, you can see that gets added. I can enter a new one, enter a new one. All this is going through this global store. I can remove them. That's working just fine.

The really great thing is if I change this in one place, it automatically updates everywhere else in my code, but only in the places that it needs without having to do any cascading or other things that you would normally get by using context.

Now, if you enjoyed this video, you're definitely going to love my full React Hook Simplified course. Again, it's entirely free, covers every single hook you need to know about, and it includes 30 full custom hook implementations so you can really fine-tune and master hooks inside of React. If you want to check this out, it'll be linked down in the description below, and again, it's entirely free. With that said, thank you very much for watching, and have a good day.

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

## Forms in React.js

If your React component is cluttered with a bunch of `useState` hooks when you're dealing with forms, then you're probably doing something wrong. Let me show you the right way of dealing with them.

Alright, so that's gonna be our example, which is basically a couple of input fields. So let's go back to the code and I'm gonna show you the bad way of structuring your React forms. So here we have a registration form component and we have a bunch of useless `useState` declarations, right? Looks kind of weird. And here we have that HTML, so let's take a quick look. First of all, we have a `form` element and inside the `form` element we have form groups, all right? So and yeah, of course we also have a button. Okay, so you might ask, what is this `Form.Control` or `Form.Label`? Well, it's the same thing as an input field, but since I'm using Bootstrap above just to style our form kind of better, here you can see that I'm importing `Form` and importing the `Button` component to make it look a bit better like this and have some colors. I'm using `Form.Control`, but never mind. Alright, what else we have? We have an `onChange` event which is going to be triggered every time a user presses a key and it's gonna have this `e` which is an event, and we're gonna set the value of a state by passing `e.target.value` and it's going to save it on the fly, and I'm doing the same thing for every input field. Okay, one thing to note though: we have this `name` attribute for every input field, but just keep it in mind, it's gonna come into play later. And also we have a button. So how do we send the data to the backend? Okay, how do we submit the form? So I would create an `onClick` event and pass this function called `submitForm`; of course it doesn't exist at the moment, so let's go up and create it. So like this, I'm going to declare a variable with the same name and it's going to be an anonymous function, and inside this anonymous function we can first of all accept a parameter, basically an event, and what we're gonna do first is we're gonna make sure that we `preventDefault` the default behavior of a form, because if you don't do that, the HTML basically the default behavior of the HTML form is actually making a GET request and reloading the page, and we don't want that. And also let's `console.log` our values; these values are coming from the state. Okay, so I'm gonna `console.log` first name, last name, email, and password, and these are going to be in an object and they're coming from here and not from here, okay, just to make it clear. And now let's kind of save the file and go to our app and look at the console log or the console after I fill this out – and this is my email and a password – click submit, and here you can see that it basically outputs the payload that we would send to the backend. Okay, everything's good so far.

But first of all, as I said, this is not the best practice; it's a bad practice to have so many `useState` hooks. What if we have like 10 input fields or even more? Are you gonna declare all of them here? Probably not. The second thing is that we're not utilizing the HTML's default behavior for submitting forms. So putting an `onClick` event on a button is not the right way because we have this `type="submit"` on the button, right? So how do you do it properly? Well, the `form` element itself has a submit event, so but in a TSX world or React world we are declaring it like this: `onSubmit` and we're gonna pass the same function, so nothing changes when it comes to the function calling, but we also need to remove these `onChange` handlers because they are no longer needed. We're gonna have one place where we deal with the form data or with the payload. So I'm gonna delete this one, I'm gonna delete this one too. All right, looks much cleaner. Okay, now let's go back to our `submitForm` function, and just make sure that you remember these you do red – so we're going to grab the values from them next time. So let's create a variable called `formData` and it's going to equal to a new `FormData`. What is this `new FormData`? Well, it's actually kind of a constructor, a JavaScript constructor. I'm gonna hover over it in a second, but first of all we need to pass `e.target` okay so that it takes valid, and it says provides a way to easily construct a set of key/value pairs representing form fields. Okay, and these key/value pairs are going to come from the `name` attribute that you saw before. Now what about `console.log`ging it out? So I'm gonna put `formData` and save it, and let's go to the app. And okay, my values disappeared, so I'm gonna just put my first and last name, click submit, and here we have `formData` but for some reason it's empty. I wonder why. Well, turns out the `FormData` is actually in a different format that it doesn't show up so easily. So let's create another variable called `payload` and what we're going to do is use `Object.fromEntries` and pass the `formData`. What `fromEntries` does is basically – let's hover over it – returns an object created by key/value entries for properties and methods, but it's basically going to construct a JavaScript object from this `FormData`. Okay, now we change it to `payload`, and now let me add my email again and the password and click submit. Now we have the same values again, but now we're using the best practices of HTML forms. So this is very cool.

One limitation though is whenever you want to use controlled inputs in React, for example – and for example let's go back to the app – let's say I'm writing my first name but you want to convert it to lowercase on the fly, right? So this is my name but you want to convert it to lowercase as I'm typing, or let's say you have gaps or spaces between the name and you want to trim them, basically remove them, you still need to fall back to using the `value` attribute coming from React and probably `onChange` so that you can trim them on the fly, and also use `useState`. Okay, so you might ask me: then apparently everything that you told me for the last five minutes is garbage? Well, actually no. The thing is, if you have a simple form you can go without `onChange` and without a state, but if you really need controlled input, then you probably need to use a state, but you can still keep this `submitForm` function and use it on the `form` element. What you're gonna do is basically use native validation attributes of React, for example like `max`, `min`, `pattern`, and you can within JavaScript you can still check for the validity with the help of the `checkValidity` method.

Okay, hey there, it's me again. I just wanted to quickly say thank you very much for watching this video and smashing the like button, and if you want to stay up to date with such cool topics, make sure you subscribe so that you don't miss whenever a new video is out, and I'm gonna see you in the next one.

---

## Writing Abstractions in React.js in the Better Ways

The ability to write high quality clean code is a sign of a great developer. And one of the most common ways of writing clean code is by extracting your code into various different abstractions. But this is a place that you can very easily go wrong, and more junior developers often end up making mistakes that make their code harder to write than if they didn't even try to write clean code to begin with. So in this video, I want to go through various different techniques you can use to make your code cleaner, as well as different pitfalls you need to make sure you avoid.

Welcome back to Web Dev Simplified. My name is Kyle, and my job is to simplify the web for you so you can start building your dream project sooner. And in this video, we're going to be going through a production-sized application on a job board. This is a project I recently just built, and I'm going to be making a video on very soon. But I want to go over the different techniques I used for abstraction, especially around different component abstractions, and most importantly, how I extract out different things related to third-party services, because that's one of the places that a lot of people really mess up on, and it doesn't cause them problems right away, but 6 months, a year down the line, it causes them huge headaches when it comes to refactoring.

Now, the first type of abstraction I want to talk about is an implementation of the facade pattern. If you're unfamiliar with that, I have a full video on it linked in the cards and description for you, but I'm going to explain it in this video as well. Let's take a look at my upload thing components here. I have this upload thing component section, and all this does is it exports an upload button and an upload drop zone. So I have the ability to click on a button to upload files, as well as a drag-and-drop implementation for this as well. And this is using a third-party component from the UploadThing library. And if I look at this particular code here, you can see it has a lot of different stuff in it, and I have, for example, all my different styles already defined here. I have implementations for what happens when I have a success, as well as what happens if an error. You can see I'm sending along a toast message in both cases. So this component has a lot of stuff already built into it for me. You can see I have all my styles already defined. I have my success and my error states already defined. So to actually use this component is rather simple in my application. If I look at all the different places that I actually implemented this component, we can come into here. This is a place that I use this component, and you can see I only need to pass to it my endpoint, and then I optionally am passing along this `onComplete`, because I want to do additional stuff besides just that toast message that's showing up. But, as you can see, the actual way that I use this is very simple, because I don't need to pass along any additional stuff. This is the idea of the facade pattern. Essentially, you take something that requires a lot of different boilerplate and code being passed along to it, and instead you create a much simpler interface to work with that particular object, component, file, it doesn't matter what it is. You take something that's complex with a lot of configuration, and instead you `export` a version of that that requires much less configuration. This is a very common thing that you do without even thinking about it, especially if you work in a component-like framework, such as React, because you're always creating components that encapsulate logic and functionality of other things and make it easier to work with those particular things. Now, if you want to get incredibly technical, there's probably a fine line between what is a facade pattern versus just what's a component wrapping another component, but this idea of taking something that's complex, wrapping it up into a much simpler component, is a very powerful pattern that you should be using everywhere. For example, another place that I use this is in this component section. I have a few components in here that encapsulate a lot of logic and make it really easy to use. For example, this action button is a quite complicated component. What it essentially does is it gives me a button, and when I click on that button, I want to pop up an alert dialog that says, "Hey, are you sure that you want to do this? If so, go ahead and do it." Or, if I don't want to have this alert dialog, I instead want to have it a button that performs some type action in the background, and it's going to have a loading state that you can see here, it's disabling this if it's loading, and so on. So, essentially, this button, when I click on it, will show me a loading state while it does some kind of action. Or, if it's a important action, it'll make sure I pop up an alert that says, "Hey, are you sure you want to do this?" So, it contains all this logic, and if I look at where I use this, you can see the implementations of this are quite simple. We'll just look at this one right here. As you can see, I pass along the thing I want to do, in this case deleting a job listing. I say that I want to require the "Are you sure?" checkbox, and essentially what's going to happen is when I click on this button, it's going to pop up a dialog saying, "Are you sure?" I'll click on that, it'll give me a loading state, it'll perform this action, and when it's done, it'll close that dialogue for me. So, this is a really common use case of me extracting out some type of logic into another component to make it easier to work with because now anywhere that I want to use this type of action button component, I can just put this action button, and I don't need to copy all this different code all over the place. Another advantage of doing something like this is if I want to change, for example, how this alert dialogue logic works, I only have to change it in one place instead of changing it throughout my entire application.

But, this is probably already stuff you're super familiar with if you've worked with a language like React where you're extracting various different things out into components and so on. So, I want to talk about some more advanced features that you can deal with when it comes to extraction, and I specifically want to talk about third-party services in this particular example. So, if we go down, I have a particular folder here called services, and this contains all my third-party services. So, you can see I'm using Clerk, Ingest, Resend, and UploadThing inside of this project. It doesn't matter what these third-party services are. For you, they may be different. They may even be non-paid services. It doesn't matter. They're just third-party services that you're using that are attached to a library that are pretty core to parts of your application. And what I've done is I put all the different things that deal with those inside of these folders. For example, if I go into this Clerk here, you can see I have a lib folder that allows me to, for example, get my current user. And this directly ties into all the different Clerk implementations. You can see I'm importing all the Clerk related code directly into here. I'm getting all the Clerk related stuff, and I'm returning my own version of that from here. So, as you can see, I'm returning my own object with my own user information. Same here. I have this get current organization. It's again tying directly into Clerk, but it's returning my own version of that particular object. No Clerk related stuff is being leaked out of this component. This is really important because essentially what I'm doing is I'm creating an adapter pattern. It may not technically be an adapter pattern, but really what I'm doing is I'm saying, "Okay, I want to create a pattern that my application uses." In this case, it's these four parameter objects. I have a user ID, a user, org permissions, and then a redirect to sign on. These are the only things that are being extracted from this particular Clerk. And what I'm doing is I'm saying, "Hey, my application relies on these things and I want clerk to get whatever this information is and pass it along to me." So, essentially I'm saying, "Okay, I'm adapting my application to use clerk through this particular function." So, this function essentially implements clerk in my own way that my application is used to. And if I wanted to swap clerk out for some other authentication provider, whether it's my own authentication provider or another third-party one, all I would need to do is modify this one function and now everywhere that I'm accessing the current user information, it's just going to work perfectly as long as I make sure I `return` these exact properties in the exact same format, which is not too hard to do. And you'll actually see inside my application, if I were to do a quick search for `@clerk` and I just minimize down the `package.json` stuff, you can see that the only places that clerk is being used is in my middleware to set up my clerk middleware. You can see here I have pages that are specifically for clerk. I actually have them prefixed inside of my application with this clerk parentheses here, so I know that they're clerk-specific pages. I have a few of those, so we'll just minimize those pages down. And then everything else, as you can see here, is directly inside of my services folder for clerk. So, pretty much every single thing inside of my application that touches clerk comes from this services folder. So, if I wanted to swap clerk out for another authentication provider, all I would need to do is go into that particular services folder and re-implement these functions or in our case this particular hook and in this case a couple of these different components and I would automatically have something that would work perfectly fine as long as it had the exact same pattern. So, essentially that's kind of the whole idea behind extracting out your third-party libraries is the more that you can put your third-party code or any library code for that matter inside of its own particular contained section and then use those components and adaptations and so on that you create in your actual application, it makes it much easier to change out these things in the future. And you may be thinking, "Okay, Kyle, I'm never going to change out my auth provider. It's so core to my application." And you may be right, you may never change it out, but in a year or 2 years from now, are you going to be guaranteed that the API returned from Clerk is exactly the same? Clerk may update and change what's returned from its API or change how certain things are implemented, and you're going to need to make sure that you handle those different changes. And it's really hard when every single part of your application has little pieces of Clerk or some other provider sprinkled throughout it. While instead in this case, if they change how this sign-in status works, I can just come in here and change my signed-in component to work with whatever the new way of Clerk doing things is. So, as you can see, it's one single place that I have to change things instead of multiple different places. And this is the whole idea of doing these different abstractions is because now you have one place where you need to change things, and it's going to affect everything in your application. And third-party code from libraries or services is one of the best places to do this because they're the things that are most likely to change outside of your control.

Now, it doesn't always make sense to abstract everything out like I've done here. I'm actually going to show you example of where I extracted something out, but I really didn't need to. It doesn't actually help me. And that's this `useProfileModal` function right here. This is just a custom hook that wraps the `useClerk` hook and returns to me the `openUserProfile` and `openOrganizationProfile` functions. Now, this is a case where wrapping this really doesn't help me much because in the cases where I was using these particular things by just look where I was implementing this, as you can see, all I'm really doing is I'm just getting that `openUserProfile`, and I'm calling that directly. So, it's not really saving me a lot of stuff because essentially all I'm doing is I'm just taking what Clerk returns and using that directly. And sometimes that's fine, but if I want to create an adapter to change from Clerk to maybe my own custom auth, I'm probably not going to have the exact same format of this `openUserProfile` function that Clerk has. So, this is a case where it really doesn't help me to do this abstraction. I just did it in this particular case because I wanted to see what it would look like to extract every single part of Clerk out of my application and put it in the services folder. This is one case where there's really not much benefit to doing this abstraction just because like I said, I'm essentially directly using the Clerk stuff. Even though I may be using my own custom hook, it's essentially just calling the Clerk code, so there's really not any abstraction going on.

Another case where you may get a false sense that you have abstracted things when you really haven't. Let's take a look here at inside of my recent folder. We'll minimize down clerk, and you can see that I have this client section directly inside of here. And in this client section, you can see I'm just calling a new recent object, and I'm returning the recent client, and this allows me to do various different things. So, for example, I can say resend. And I could like send an email, so I could say `emails.send`, and that allows me to send an email, and so on. And I use this inside of my application in a few different locations. If we go ahead, we can look here. I'm just calling resend to send an email here, and I have one other place in my application where I'm sending an email as well. This is a scenario where it may look like I'm abstracting things out, because if we look inside of here, it looks like, "Hey, you know what? I'm not importing this resend library anywhere except for in this services folder, and instead I'm importing my own extracted resend object." But this resend object is just the resend object from the library. I didn't actually abstract any of the logic from it. Instead, you can see how I'm directly calling the resend API, and I'm using the exact format that resend is using. So, if I were to want to rip out resend and replace it with something else, it would be incredibly difficult, because now we need to go into every single place that I use this and change it. Same thing if resend updated and their API changed, I would need to go through and change every single one of these manually. The way that I would get around this is I would essentially create a function called `sendEmail`, and this `sendEmail` function inside of here would use `resend.emails.send`, and it would pass along whatever properties I wanted. So, for example, I'd probably have like a `from`, `to`, `subject`, and `react`. Those are the things that I'm using from this particular library, so that's what I would pass in as my props here. Those would be those particular things, and then I would pass those into this send function here, and that would be how I would extract this out into its own `sendEmail`, because now if I want to replace resend with something else, well, I could just say something change the props to make them work with this new way of doing things, but it's just an adapter that's going from the way my app expects this thing to work to the way that the library expects this thing to work. Now, the reason in this application that I didn't go about extracting this out into its own `sendEmail` function is because creating these abstractions takes time. You have to test them to make sure that they work properly, so it's extra overhead on your part. And in my case, I'm using this Resend function in exactly two places in my application. So, if in the future, a year down the road, Resend changes their API or I change out what service provider I'm using, I need to change it in only two places. So, in my particular case, extracting this out really doesn't save me much time or effort, and instead it just adds extra overhead that I really don't want to worry about. Now, I'm not saying that it's wrong to abstract in this particular case. You could, and it definitely wouldn't be a bad idea, but in my case, it just doesn't really seem like something I need to do, and you could go either way, and both are going to be fine in this particular scenario. But if I was sending emails in 20, 30, 40 different places in my application, that may be a great idea to be like, "Okay, you know what? I'm going to abstract this out into its own individual function. Maybe it's going to have some extra bells and whistles inside of it to make working with that function easier. And now, if I need to change things, I only need to change it in one place instead of 20 or 30."

Now, next I want to talk about when maybe it's not a good idea to create these additional abstractions. Let's go into this app folder here, and we're going to go inside of my way out. So, I have a layout for the employer portion of the site. So, essentially the people that are the organizations that are listing different jobs, they have this section, and they have their own sidebar inside of here with a bunch of different content and links and so on. I also have the job seeker section, the people that are looking for jobs. And if we look at their layout, you can see that they have their own sidebar with their own information. And right now, they are actually both using this app sidebar component. But I originally did not have a shared component between these two layouts because they were different enough that it didn't really make sense to share the same styles and layouts and everything between them. Because as you can see, most of the content inside of these different layouts is completely different inside the sidebar. And if we look at this app sidebar component, it's actually very, very similar between the two of them minus a few very simple things. As you can see here, the sidebar section is the only thing that's shared between them. So, it's just a little bit of boilerplate code that's shared between them, but all of the content, all the footer content, and all the children, all of that stuff is entirely different between these two. So, I originally had these as two separate components, and that was working fine for almost the entirety of my application. But, when I started to deal with mobile responsiveness, I actually needed a specific way to be able to add a navbar on a mobile screen, and then on a non-mobile screen, I had no navbar. And that navbar needed to be directly tied to my sidebar. So, now I not only had this boilerplate of, you know, like my sidebar sections and so on, but I also, more importantly, had this huge navbar section, which if we look inside of here, you can see on a mobile I had this navbar wrapping everything as well. And in this particular case, I had too much code that was dependent on each other that I decided that this would be a good candidate to extract out into a shared component for me to be able to use between these two different things, because the amount of shared code between them started to become so large that it just made sense to extract them out into one individual component to share between both of them. And this is something you need to evaluate case-by-case. Oftentimes, you may run into situations where it seems like things can be shared because they're very, very similar, but you may realize that they actually aren't quite the same, they don't depend on the same particular things.

A great use case of this in this application is actually the search bar. So, inside of the job listing section, we have the ability to do different searching. So, if I come in here, I actually believe it's in my sidebar section, and if I come into here, my job board sidebar, here we go. We have my filter form. And this filter form has a schema defined right here that defines all the different things that we can do for searching. For example, we have a title, city, state, experience, type, and location requirement. So, we can filter on all of these different properties, and we just directly put those into the search params. So, you can see when we submit our page, we're essentially pushing them into our search parameters. Now, if we go ahead and we actually take a look at where this is used, you'll notice we have a completely separate schema that we're using. Remember, we have this job listing filter schema, which is defined here, but we look at where we're using the actual search params whenever we do our page, that's going to be in this file here. You can see I have my own search param schema. And that's because these are actually slightly different from one another. You'll notice if I compare these two items side by side, we'll just go pull this one up here. You can see here I have title, city, state abbreviation, experience level, type, and location requirement. And in here it may look the same. Title, city, state, experience, location requirement, type, and job IDs. There's a few differences. For example, state versus state abbreviation, and job IDs is on this one but not the other one. But overall, they're very, very similar. Even the types here, like this is a Zod string optional. If we look over here, it's a Zod string optional. The big differences is that a some of these have the any type being able to be passed to them. As you can see, four of these have an any type that can be passed, while in here there's no ability for an any type to be passed in because I don't need that inside of my actual search params. So, the filter form itself had different parameters. The select boxes had an any option. But if I was selecting that any option, essentially you can see here, if I'm selecting the any value, I don't do anything with that. I don't pass it into the params. So, the actual search params themselves, they only have specific values. So, really what I'm trying to say here is while these do share almost everything in common, they share the exact same keys for the most part, they even share like the same schema for the most part, there are differences between these two and they don't actually depend on each other. They're both used for very similar things, but they're entirely different from each other. And I originally tried extracting these out into one single schema that would be used between the two, but I realized I had to create so many different caveats and what ifs. For example, in here I had tons of custom code changing the one schema into a new format to make it work with this, that actually having two schemas was easier to work with and easier to understand. Now, this does add extra overhead because now if inside of my filter form I add a brand new field, for example an organization ID, I need to make sure I come into here and use that organization ID here as well. But that's perfectly okay because while they are linked in functionality, they're not linked in implementation, if that makes sense. The implementation of how the search params works on the page that filters versus the page that creates the form, these are two different implementations of essentially the same linked behavior. So, this is why I wanted to make sure I created these things as two separate entities instead of extracting them into one, which is what a lot of people would do, myself included, when I first approached this problem. So, really the important thing to understand here is just because two things share the same shape and they may look like they both fill the same role, they may be used in entirely different ways. So, just because that they look the same does not mean that they implement the same, which means that when one changes, the other one may not change. The best sign of a good abstraction is when one implementation changes, all the other implementations are going to change as well. That's what you generally want. But, if you have an abstraction where 50% of the time when one of them changes, the other one does not change, that means you probably don't have a really good abstraction because it's only partially related between these two components.

Now, the next thing I want to talk about when it comes to abstracting and extracting things out is a little bit to deal with your actual structure of your project. So, for example, inside this project, I have this features folder, which is something I put in pretty much every large-scale application that I have, and that's because this allows me to extract out the different individual features of my application into one place, which makes it easier for me to understand what's going on in my application. For example, if I want to do something with user information, I can just go into this users folder, and now all my user-related code is here. For example, all my actions in here for like updating the user's notifications and so on, directly in here. Any schemas tied to my user, any of my components, for example, my sidebar button for my user, or any database-related stuff, such as like how do I insert a user into my database. All of my user stuff is in this one single folder, so I know if I want to deal with users, I go to this folder. If I want to deal with organizations, I go to this folder, and so on. If I were to add a brand new feature to my application, I would just come in here and create a new feature folder for that brand new feature. I really love creating feature-based folders for putting all of my different code inside of because it makes it easier to understand what goes where, so when you want to create something new, you know exactly where to put that code. It also makes it easier to be able to understand what's going on because all the code related to a particular feature is in one single place instead of spread out throughout your entire application. And if you want to learn more about a feature-based folder system and other things you can do to create a really good folder system, I'm going to link a video right over here where I talk about my favorite folder system that I use in pretty much every single project. Also, if you want to watch the full tutorial for how to build this job board project we talked about, I'm going to link that video right over here as soon as I record it. It should be out in about a week. With that said, thank you very much for watching and have a good day.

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

---

## Abort Controller API (by Web Dev Simplified)

The Abort Controller API (application program interface) is criminally underrated, and I wish I knew 5 years ago what I know now about this API cuz it would have saved me so much time and headache. For example, we've all seen how you can use an Abort Controller like this with a fetch request. But, this is only really 1% of what the Abort Controller can do. And especially if you're a React developer, you really want to watch this video because the way that you can handle event listeners with the Abort Controller is absolutely mind-blowing and makes writing React code so much easier. But, even if you don't care about React at all and have never touched React at all, it doesn't matter because Abort Controller is still incredibly powerful, and the things you can do with it I never even thought would be possible. So, in this video, I'm going to break down exactly everything you need to know about the Abort Controller in depth with code examples and showing you exactly how everything works.

Welcome back to Web Dev Simplified. My name's Kyle, and my job is to simplify the web for you so you can start building your dream projects sooner. Now, before we jump in, I do want to mention that I got the idea from this video by watching one of Theo's videos about Abort Controller. We actually covered this topic based on a blog article by Artem. Artem is one of the best technical writers out there for JavaScript content. I'll link this article in the description. I highly recommend you check it out as well as the rest of his blog because he just writes some of the best content out there. And a lot of what I'm going to be talking about is things that he covered directly in his blog article that really opened my eyes to how awesome Abort Controller can be.

Right now, I have a basic Next.js application started up. It doesn't matter if you're using Next.js, React, plain JavaScript, or some other framework. Everything I teach you is going to work just fine. I just find that this is the easiest way to demonstrate all the really cool beneficial features. Now, first, I just want to cover how Abort Controller works on the most basic things. For example, on a fetch request, you can pass along a signal, which comes from an Abort Controller. So, what you do is you create a brand new Abort Controller, and that gives you a signal property as well as an abort function. And if you pass that signal to a fetch request, it's going to execute your fetch request just fine. But, as soon as you call `controller.abort`, it's going to abort that fetch request, which means it's no longer going to call things like your `dot then` code that comes afterwards. So, for example, when you fetch something, it may take, you know, 500 milliseconds, 100 milliseconds, 5 seconds, it doesn't matter. Let's say it takes 5 seconds to get this resource, and if in the middle of those 5 seconds what it's trying to get that resource, you call `controller.abort`, it's just going to when it gets back that resource after 5 seconds, completely ignore it as if you never even sent out the fetch request at all. So, this is something you've probably seen before and are familiar with. So, I'm just going to remove this code because I want to talk about some of the more advanced features of how we can use this abort controller.

So, to really quickly look at our code, we can come down here and you can see I just have two buttons. The first button is the one I really want to focus on where all it does is when I click on it, it increments my count by one. As you can see here, it's really straightforward. When I refresh, we go back to zero. The second one is going to be for dealing with a database on the back end to show you some more advanced use cases, but for now all I really care about is that count function right here.

Now, the next thing I want to talk about is how we can actually handle event listeners. As you can see here, we have a simple event listener where I have a `document.addEventListener` on click and I'm calling `handleClick`, and then when my `useEffect` is cleaning up, it removes that event listener. And up here, I'm just `console.log`ging click whenever I click on the screen anywhere. This is a very common thing you're going to do in React with event listeners. You need to add the event listener and then you need to remove it. And the annoying thing is is you need to make sure you define that event listener here somewhere that is global so you can use that both in the add and remove. You can no longer just define your event listener in line because you need to reference that to remove it later on. It's a little bit of a pain, but it's not too terrible. And if we actually look at our code and I inspect my page and we go to the console, you can see anytime I click on my page, it logs out click. So, at least we know that this code is working.

Now, we can clean this up drastically by using an abort controller instead. So, let me create that new controller. We'll just call that new abort controller just like that. And the really nice thing here is we have an option that we can pass to this. And this option is a signal. And we can get that from our controller. So, we can say `controller.signal`. Now, anytime that we actually abort this controller, it's going to remove this event listener for us. So, we can do the exact same thing we did down here, but instead we can just say `controller.abort`. And now that's going to remove that event listener completely from our page. To show you this working real quick, let's just save our page and we're going to come over here and we're going to make sure that everything's still working when we click. It's still adding that click event listener. But, to make sure it's properly removing it, let's come in here and say that we're going to rerun this `useEffect` every time our count changes, which means it's going to add and remove and add and remove our event listener a bunch of different times. So, what we can do is we can inspect our page again to make sure everything works as we expect. Go to our console. You can see when we click, it's just logging out one single time. And if I increment my count a bunch of times, and we'll just clear out of this, and we'll click again, you can see it's still only logging one single time, which is exactly what we want. So, it's properly removing and re-adding that event listener. And the really nice thing about doing this is now we can just define our `handleClick` inline if we wanted. We could define it right here inline, and we don't even need this up here.

But, the real power to this is when we have multiple different event listeners we want to add and remove at the exact same time. So, let's take a look at the code for that. We can actually completely remove this. We'll just minimize it down, and we'll pull up this code here, where you can see I'm handling a bunch of different drag-related events. I have drag, drag end, drag start, and drag over. And I need to add and remove all these events at the exact same time. And if I maybe make a typo, for example, here I say drags instead of drag, I now have my code completely broken. So, to prevent the issue of typos or different things like that, I can again use that same abort controller logic. So, let me just come down here. I'm going to copy this down for my different functions. We're going to just directly put them inline, and instead, I can use a controller. We'll get a new abort controller just like that. And again, I can get the signal from that and pass it along. So, I'll just say that our signal is going to be equal to `controller.signal`. And here, I can pass the signal along to every single one of these. So, I can abort all of them at the exact same time. So, let's just make sure we paste that down. And here, all I need to do is just call `controller.abort`, and this code right here does the exact same thing. But, the really nice thing is now, if I want to add new event listeners, or maybe I want to remove some of the event listeners, it doesn't matter because all I need to do is just call abort once, and it's going to abort any of them that I passed the signal to. So, it doesn't matter how many event listeners I have or don't have, it's going to work just fine. And again, I don't have to worry about typos because if I spell drag up here differently than down here, I don't have that issue cuz I only define it in one single place. Now, this is why I was talking about this being so useful for React developers because often times when you're in React, you have `useEffect` like this where you need to actually have a cleanup function right here. And abort controllers with the signals make cleaning up event listeners a lot easier.

But, the real power to this comes in all the additional things you can do with abort controllers cuz right now I've only talked about the basic use case of them. But, the really nice thing is there's a lot of different things you can do with signals. For example, there's an abort signal class inside of JavaScript is essentially the same type of this thing. You can see it's an abort controller signal, which is an abort signal. But, the nice thing is it has a few functions on it. For example, we can call `AbortController.abort`. And what that's going to do is just give us an already aborted signal. That may sound entirely useless, but it actually has some benefits to it. For example, we can give it a reason right here of that we want to abort this particular thing. And now we have a signal like this that is already aborted. If I can spell properly, there we go. So, now I have a signal that's already aborted. I don't have to worry about aborting it. And like I said, that may be something you don't really see the use for, but this is actually somewhat useful for a fetch request, for example, cuz if I have a fetch request to a particular location and I want to pass it a signal that is already aborted like this, it won't even make the fetch request at all. It'll see that I've already aborted the fetch request. So, instead of making the fetch request and wasting resources, it doesn't even send the fetch request at all. Which can be really useful cuz it makes it so you can write certain like debouncing or throttling libraries really easily because if, for example, the user's being throttled, we'll just make sure that you abort the request before it even goes out and is never even going to send that request at all. So, it gives you the same benefits of throttling without writing a lot of custom code for it.

Also, speaking of throttling, often times it's time based. So, what you can do with your abort signals is you can actually create a timeout. And you can essentially say I want this signal to automatically abort after 1 second. So, now what's going to happen is this signal is automatically going to abort after 1 second. So, I can only drag objects around for 1 second and then it removes all the event listeners. But, what if I want to combine together, for example, this timeout of 1 second with my normal ability to abort things manually or by user request? Let's come back in here where we had our controller. That's our new abort controller. So, we have that working, but I want to make sure I use both of these signals together. Well, that is where the actual property of `AbortSignal.any` comes in. That allows me to combine together multiple different abort signals, and when any of them are triggered, it aborts the request. So, we can say `controller.signal` as my very first one, just like this. Make sure we pass this as an array. There we go. And then I can come in here and I can get my `AbortSignal.timeout`, and I can say 1 second. So, now what this is going to do is it's going to say, "Okay, after 1 second, automatically abort all of my different request, or if at any point I call `controller.abort`, also abort all of these different requests and remove all these different event listeners." So, I can really combine together a lot of different things. It makes doing timeout-based stuff incredibly easy cuz it's just built in, and it allows you to have lots of different control over your abort signals. For example, if you're creating a library, you can have your own internal controller that controls how things work, and then you can expose another signal to a user or a controller to a user on the outside that they can use to abort it themselves. So, you can abort things internally, and you can allow users to abort things externally from your function, which gives you more fine-tuned control over how everything works.

Now, this all is great when we have APIs that support the abort controller, which is really common with a lot of built-in APIs, for example, event listeners, streams, fetch requests, and so on. But, what happens if you want to use an API that you've created yourself or is coming from a library that doesn't support the abort controller natively? Well, we can add in our own support for that, which is something I'm going to show you how to do using Drizzle. So, I'm going to clean up this code. We no longer need any of these `useEffect` or this counter, anything like that. All we're going to do is we're just going to have this one single button that all it does is insert some data into the database and log out the result of that. So, let's take a look at what that code looks like by coming into here, and you can see it's a little bit complex to look at, but essentially, I'm just doing a database transaction. All that means is if at any point I call rollback inside of here or an error is thrown or something like that, it's going to make sure to actually revert all these different changes. So, for example, if inserting my second row into the database fails, it's going to un-insert my first row. This is just a safety thing that's really common inside of databases. So, I'm going to insert my first piece of data called root, and then I'm going to insert my second piece of data using the ID from the first one inside of this one. So, that's why they're inside this transaction cuz if this one fails, I want to make sure this one doesn't get created. So, right now I have no ability to abort this because it's not built into Drizzle. And the reason I would want to do an abort is let's say I wanted to make sure if 1 second passed and this didn't finish, I automatically aborted. Well, that'd be a great use case for this abort controller. Or maybe I wanted to build the abort it somewhere outside of here. I wanted to use it to be able to click a button that aborts this transaction for me. There's no way to do that built into Drizzle just because of the way that this works. This transaction object is only available in this function, and I want to be able to abort outside of that function. So, instead what I've done is I've created my very own function called `abortableTransaction`. Now, it looks a little bit confusing mostly because of the TypeScript related stuff, but essentially all I do is pass a callback. It's the exact same callback I passed into here, so that is exactly the same. And then I pass it in a signal, which again is our abort controller related stuff, and I pass it in the database I want to perform this action on. Then all I do is I call that same transaction function I did before. You can see that line of code is exactly the same. And the really important thing is inside of here I'm returning a promise, and that promise is just going to reject anytime either my signal is already aborted or anytime that someone aborts my signal. So, whenever you abort a controller by calling `controller.abort` or you have a signal that times out or anything like that, it's going to call this event listener of abort on the signal, and then you can just make sure you reject anything that happens. So, here we're just throwing an error that's going to roll back our transaction for us. Down here, we're just making sure we pass that information along. Really all this is is just a wrapper around the normal transaction that is going to listen for our abort request. Otherwise, everything else is going to work exactly the same.

So, I can show you how this works. We're just going to come in here and we're going to replace what we have up here with this abortable version of the transaction. And the only difference is we now have some options we can pass down to the very bottom here. Namely, we have a signal that we want to pass along. Just like that. We'll call it `controller.signal`. Make sure I spell that right. There we go. `controller.signal`. And up here I can say `controller = new AbortController`. Let's just make sure that we import this function. And that should be all we need to do to make this work. By default, it's already going to use my built-in database, so I don't even need to pass in that database query. So now, all I did is change one little bit of my code by passing along the signal that I want to use. And now if I actually abort that signal, it's going to make sure that it doesn't actually run the code inside of here, which is exactly what I want.

So by default, you can see I'm not doing any type of aborting at all. So what I can do is I can come into my code and see if this works. We'll come into my console. I'll clear out of this, click insert, and you can see it's returning me to two different things that I created, my first user and the child user of my different things. But now let me see what happens in the situation of abort. So first I'm going to create a simple wait function. Just so we can emulate what happens if we want to do like a timeout. So let's come in here with a number. Return new promise. There we go. This is going to return a timeout that just resolves after whatever our duration is. So now what I can do is I can come inside of here and I can say await. And I want to wait for like 2 seconds, let's say. There we go, 2000. And now what I can do for my controller down here is I can say that I want to have an `AbortSignal.timeout` of 1 second. So now what's going to happen is if this query takes longer than 1 second to execute, it's immediately going to abort it. This is really nice because it's going to take longer than that because of this wait, so we can see what happens. Now let's go in here, I'll inspect my console so we can look at everything. I'm going to click insert into the database, and you're going to notice it's going to throw me an error, and again that's because I'm rolling back that instance. You can see here, uncaught error, we're doing a rollback and all of that different stuff. And again, that's just because I was aborting my request, but I'm not handling the error that happens because I have it. So as you can see with that really simple little bit of code, I was able to add abort capabilities directly into Drizzle, and you can do this in pretty much any application or any library code you want, even the code you write yourself. Essentially, anytime you have some task that is going to be long-running that you want the user or some other action to be able to cancel that event, that is where you're going to want to have the abort signals and the abort controller capability built into that, and it's an API that's already in the browser, it's in Node, it's in every JavaScript instance. So, it's something that's readily available, you don't need to write a bunch of custom code, and it just makes your code so much easier to work with cuz now I have this ability to do this aborting, and all it takes is adding one single line of code, and that's relatively simple.

Now, if you enjoyed this video, I highly recommend you check out Theo's channel cuz that was what introduced me to the blog that Artem actually wrote. And on top of that, I highly, highly recommend you check out Artem's blog. He is one of the best technical writers out there for JavaScript content. I read pretty much every single one of his articles when they come out, and I have no idea how I missed this one. I really wish I didn't cuz I would've known this even sooner. But again, his articles on his blog are amazing, and I highly recommend you check them out.

---

## Abort Controller API (by Theo - t3.gg)

Don't sleep on `AbortController`. This is going to be a fun one. I will admit I have slept on `AbortController` for far too long. I really shouldn't have, especially for React devs. Uh, if you're a React dev, you've used `useEffect`, which means you almost certainly should also be using `AbortController`. If you're a JS dev, this will benefit you, but if you're a React dev, this is almost an essential watch. Trust me, you want to stick this one through to the end. There's so many cool little things I didn't even know when I was originally filming this video that I hope will benefit you as well.

Do you know what else I hope will benefit you? Today's sponsor. Today's sponsor is someone I'm actually really excited to talk about because it's a product that makes this channel possible. It's a bit different from what you might expect, but hear me out because Notion has changed my life. I don't just use it as a random note-taking tool. I use it to run my channel because the database product is actually incredible. In here, I have a Kanban board of all the different things that I cover, all the topics I'm planning on filming. Here's all the ones I just finished filming for today's stream. And when I go to the main view, this is my calendar for what videos come out when, all in one place, with clear tags of who does what and an insane level of customization for whatever my team needs to see or do. And it's not like, "Oh, it's just a table with five views." You can build relations between different boards and different things as well. So if we go in here, I can see who sponsored what video, and I can see we currently plan for the `AbortController` video to be the one that has Notion sponsoring. And I can click there, and it will bring me over to the Notion side where I can see and hear all of the info that we've logged about working with Notion. It's so convenient. I don't know how I would do my job without it. If you haven't looked at Notion's database product, you've not actually used Notion yet. The only tool that I rely on more than Notion is OBS. Everything else I could replace. These guys have made my life so much easier. I highly recommend checking it out if you haven't. Thank you, Notion, for sponsoring today's video. Check them out today at `soydev.link/notion`.

Today, I'd like to talk about one of the standard JS APIs that you're likely sleeping on. It's called `AbortController`, which is a global class in JS that you can use to abort, well, anything. Even after the election? Are we sure about that? That might be illegal in some states. You use it very simply:

```javascript
const controller = new AbortController();
controller.signal;
controller.abort();
```

Once you create a controller instance, you get two things. The `signal` property, which is an instance of `AbortSignal`. This is a pluggable part that you can provide to any API to react to an abort event and implement it accordingly. For example, providing it to a fetch request will abort the request. All of chat catching my joke there. Bro took a second. Time out. This guy. Sorry, I had to, it was too good, I had to do one.

Anyways, the other thing you get from the controller instance is the `abort` method, which will trigger the abort event on the signal. It updates the signal to be marked as aborted. So far so good. Where's the actual abort logic? That's the beauty. It's defined by the consumer. The abort handling comes down to listening to the abort event and implementing the abort in whichever way is suitable for the logic in question. So to be clear, you can build your own `AbortController` logic, but what we care about isn't when you build it yourself. What we care about is how useful it is in already existing JavaScript APIs, and then maybe you can go build it for yourself too.

So how do we actually use it with those? The most common use case, and the one I should probably use it much more often for, are event listeners. You can provide an abort signal when adding an event listener for it to be automatically removed once the abort happens. How many times have you all written this code? Let me show what I'm referring to here quick. I'm sure we've all had to write code pretty much exactly like this before. I know I have far too many times. You might not have noticed something here though. I actually intentionally left a typo, a typo that I've made far too many times. Resize has change, storage resize, hash change, resize. Oh, I removed the wrong event listener here. Very easy to make this type of mistake because when you define things twice, you now have double the surface area to make a mistake. But when you do this with an `AbortController`, as long as you pass the signal to all of these, you don't have to redefine all of the event listeners to remove them here. You can just do it here. And what's even cooler is you don't have to keep track of these function bindings. Like, if I didn't write `resize` here as an existing function, instead I inlined one, how do I unlisten to that? Because this function doesn't exist. I have to define it just in order to be able to unlisten. So I'd have to do something like, I don't know `const handleResize = () => {}` and then pass the `handleResize` function. But now what if I actually want to use something from this? What if I want something from the event, like I want `e` for the resize event and to do something with it? Well, now I have to not only put it here, but I have to define the type correctly. And defining the right types for event handlers is probably my least favorite thing in TypeScript, other than enums. It is hell. It is miserable. So if you want to be able to remove an event listener, you need to have the thing you bound accessible in order to call that. Or you can just use an abort signal. Now you don't have to deal with this anymore. Now you don't have to be careful about how you're defining functions so you can find them in order to unbind them later on. For that reason alone, this is super worth it.

Back to the article quick. In the example above, I'm adding a `useEffect` hook in React that introduces a bunch of event listeners with different purpose and logic. Notice how in the cleanup function I can remove all of the added listeners by calling `controller.abort()` just one time. Neat. And that's not just for event listeners, by the way. Works great for fetch requests as well. To be fair, we handle a lot of these things well in something like React Query. And if you are making fetch calls in your React components, you should probably be using React Query. If you're not, or you're doing fetches in other places or, I don't know, other frameworks, then `AbortController` can be really, really handy to prevent race conditions when variables change and you're using the `onComplete` in order to trigger other things. Ronin just had a really good drop, and I forgot about this entirely. Part of React Query is that you actually can use a signal that they have built in. They already have an `AbortController` signal baked in for you. So if you're writing a custom fetch call here, you can just pass their signal instead, and they'll handle the abort for you. That's so cool. I didn't know they did that. Yeah. Use this.

So here we have an upload file. Oh, obligatory `UploadThing` plug, by the way. If you are doing file uploads in your projects, you should at least check out what we built, `UploadThing`. We put a lot of time into this so you don't have to learn what an `AbortController` is just to do a file upload correctly. We handle all of this stuff for you. But now you know how to do at least this part yourself, right? Good luck making this resume, though. Anyways, file uploads are hard. This helps with a good part of it, though, which is nice because now, since we've returned with this controller, when we call `uploadFile`, we can at any point abort if we need to. So if the user navigates somewhere else or they hit a cancel button, `controller.abort()` is enough to cancel the upload. Now, very, very handy actually. Here, the `uploadFile` function initiates a `POST` file upload request, which returns the associated response promise, but also a controller reference to abort the request at any point. This is handy if I need to cancel the pending upload, for example when the user clicks on a cancel button. I will say I would have written this very, very slightly differently. It's not a big deal. I would have done that because I don't want the consumer of this to have to know anything about what a controller is when they could just call this `abort` function. Small thing. Personal preference. But I would not want you to bind this signal externally without really good reason. I wouldn't even want to expose the potential for someone to do that unless they really, really need to, at which point that should be explicitly called out in the code. Tiny, tiny thing. And this is written this way for a reason, so it's simple in the code example, but that's the one change I would make.

As they say, this is handy if you need to cancel the pending upload, like if the user clicks a cancel button, and even web requests issued by `http` in `Node` support the `signal` property, which is really nice. A lot of things support this. We also have `AbortSignal.timeout`, which is a static method as a shorthand for creating a `signal` that dispatches the `abort` event after a certain timeout duration is passed. No need to create an `abort` controller if all you want is to cancel a request after it exceeds a timeout. I didn't know about this; that's really handy. This lets you add timeouts to anything that takes a `signal`. Huge! My lead researcher Gabriel just dropped the link: add timeout to `fetch` as part of Axiom's `JS` library. That's really cool since they're using `fetch` methods for sending this data to the Axiom servers, which, by the way, Axiom is a logging platform—really cool stuff, great guys over there. Now we can add a timeout for how long this log's allowed to take before we just give up, and that was implemented simply by adding `signal` bound to `AbortSignal.timeout`. That's super, super handy; I had no idea it was that easy to do this. Beautiful, A++. Also, it's a small thing, but the fact the blog doesn't shift where I am when I open and close my sidebar is so nice. Artem, you're killing it!

More abort signals, this time `AbortSignal.any`. Similar to how you can use `Promise.race` to handle multiple promises on a first-come, first-served basis, you can utilize the `AbortSignal.any` static method to group multiple abort signals into one. Interesting! So we have these two signals that could abort, and we can bind them by grouping them with an array like that. I would have been surprised if there wasn't something like this, but it's cool they call that out. As Artem calls out here, they have two abort signals, and the internal one allows them to remove the listener without interfering with the public `abort` controller, but they also have the public one. So the public one could be used by somebody externally; the internal one could be used just inside of this library function, whatever the scope of this is. The value here is if you want to keep this internal one for internal things but also allow for certain things to be aborted with the public `controller`, you can use both. It's really cool, and instead of having to write like `publicController.signal.addEventListener` and then trigger the internal controller abort yourself, you can just use `AbortSignal.any`. That makes a lot more sense; that's a lot more syntactically clear. I much prefer this. Good.

You can also cancel streams, and I knew this because I just covered a very fun thing: this code is how pre-rendering works with Dynamic IO and PPR in `nextjs`, and they use an `abort` controller in order to kill the stream that comes from React's pre-render function after all the synchronous code is executed but before the asynchronous code executes. I have a whole video about this called "The Magic Powering Next.js". It's not out yet, but it probably will be by the time you're watching this video. Phaze, put the thumbnail here if it already is. You know the drill, link in the description. It's probably out by now. Yeah, super useful use case if you want to stop a stream because you got to a value you were looking for, or you're killing it because you want to do something else entirely differently. Super handy stuff. But as Artem mentioned before, you can make anything abortable as long as you're in the right state. My favorite part about the `abort` controller API is that it's extremely versatile—so much so that you can teach your logic to become abortable. Huge! With such a superpower at your fingertips, not only can you ship better experiences yourself, but also enhance how you're using third-party libraries that don't support aborts or cancellations natively. In fact, let's do just that. Apparently Drizzle doesn't have them in transactions, but we can implement it ourselves. Shout out to Drizzle, great ORM (object relational mapper). Artem: `import` `{ TransactionRollbackError }` `from` 'drizzle'; `function` `makeCancelableTransaction(db)` `return` `callback` `options` `db.transaction(async (tx) => {` `return` `new` `Promise((resolve, reject) => {` roll back the transaction if the `abort` event is dispatched. So we add this event listener for if the `options.signal` for our, again, options, we could now pass it a `signal` with the cancelable transaction. So we have `options.signal`, and that's an `AbortSignal` now. If it exists, we add an event listener where we reject the `Promise` and we throw a transaction rollback error; otherwise, we resolve it properly. That's really simple. Mind you, it's three levels of chained returns here with callbacks, which I never love, but it's really easy to write this code and understand what it's doing. And as Artem calls out here, they added the event listener for the `abort` event on the `signal` instance. Now that event listener will be called whenever an `abort` event is emitted. As I said here, `options.signal.addEventListener('abort', ...)` and we then call the `reject`. Does this need to be `async` here? I don't think it does because we're just calling the `reject` from this `Promise`. I don't think that has to be `async`. Small thing.

Will this have saved me work for Ping is a question I just got in chat? If you're not familiar, Ping.gg is my video call app that I built and got through Y Combinator with, that makes it easier to do live collaborations for streamers. If you've watched Primagen's podcast, they're using us; LTT used to use us for a bunch of stuff, still does here and there. Ironmouse, Elgato, and plenty of others use us for their live collabs, and I had to write a lot of code like this throughout my life. And there's one good way to see how much this would have helped me: not that big. I thought I had more `removeEventListener` calls than I do. Good to know. Yeah, it would have helped, but it wouldn't have been a big deal.

Now that we've implemented this `makeCancelableTransaction`, what is consuming it look like? I think I know, but I want to see it. `transaction` = `makeCancelableTransaction(db)`; `await` `transaction`; `await` `tx.update().set().where()`; `await` `tx.update().set().where()`; and then you pass it a `signal` same way you would anything else. That is super, super simple. Love it. I am calling the `makeCancelableTransaction` utility function with the `db` instance to create a custom abortable transaction. From this point on, I can use my custom transaction function as I normally would in Drizzle where I'm performing multiple database operations, but I can also provide it with an `abort` `signal` to cancel all of them at once. Huge! That is super convenient, honestly. Drizzle should probably implement this, but the fact that they haven't and it's still as easy to do, that's really cool.

But where it's even cooler is when you decide to actually handle these errors, because every `abort` event is accompanied with the reason for it. That yields even more customizability as you can react to different abort reasons differently. The `abort` reason is an optional argument to the `controller.abort()` method. You can access the `abort` reason in the `reason` property of an `AbortSignal` instance. So in here, we have `controller.signal.reason` which we can call. Do we not get it as an event here? I would have assumed... let's try this quick actually. Cool, so I just created an `AbortController`. I added an event listener where I just log whatever gets passed to that, and that event type `abort`—does it not have `reason` in here? I guess it has `target` which has the `AbortSignal`, which has `reason`, but I would have guessed that this event would have had it. Yeah, today I learned at least you can get it from `currentTarget` or `target`, but still interesting. Apparently `AbortSignal.any` only got support added in Firefox in March this year—that's terrifying. Here's an example of using an error from an `abort` if you want to see what that looks like. Very cool, because it still will throw when you call the, before, so now you can catch on these different types of errors. Super handy. I didn't realize—I thought `reason` had to be a string; it can be any value, so it can be a string, an error, or even an object. That's actually really cool.

**Conclusion:** if you're creating libraries in `JS` where aborting or cancelling operations make sense, I highly encourage you to look no further than the `AbortController` API. It's incredible. And if you're building applications, you can still utilize the `AbortController` to a great effect when you need to cancel requests, remove event listeners, abort streams, or teach any logic to be abortable. Fantastic blog post, go give [Artem](https://kettanaito.com/) a follow. It's on Bluesky, [Artem Zakharchenko](https://bsky.app/profile/kettanaito.com); and also on X, [@kettanaito](https://x.com/kettanaito). Links to the blog post are in the description, you can find all that there, and until next time, peace nerds.

---

## Abort Controller API (by Artem Zakharchenko)

Today, I'd like to talk about one of the standard JavaScript APIs you are likely sleeping on. It's called `AbortController`.

### What is `AbortController`?

`AbortController` is a global class in JavaScript that you can use to abort, well, anything!

Here's how you use it:

```typescript
const controller = new AbortController()

controller.signal
controller.abort()
```

Once you create a controller instance, you get two things:

* The `signal` property, which is an instance of `AbortSignal`. This is a pluggable part you can provide to any API to react to an abort event, and implement it accordingly. For example, providing it to a `fetch()` request will abort the request;
* The `.abort()` method that, when called, triggers the abort event on the signal. It also updates the signal to be marked as aborted.

So far so good. But where is the actual abort logic? That's the beauty—it's defined by the consumer. The abort handling comes down to listening to the `abort` event and implementing the abort in whichever way is suitable for the logic in question:

```typescript
controller.signal.addEventListener('abort', () => {
  // Implement the abort logic.
})
```

Let's explore the standard JavaScript APIs that support `AbortSignal` out of the box.

### Usage

#### Event Listeners

You can provide an abort signal when adding an event listener for it to be automatically removed once the abort happens.

```typescript
const controller = new AbortController()

window.addEventListener('resize', listener, { signal: controller.signal })

controller.abort()
```

Calling `controller.abort()` removes the `resize` listener from the `window`. That is an extremely elegant way of handling event listeners because you no longer need to abstract the listener function just so you can provide it to `.removeEventListener()`.

```typescript
// const listener = () => {}
// window.addEventListener('resize', listener)
// window.removeEventListener('resize', listener)

const controller = new AbortController()
window.addEventListener('resize', () => {}, { signal: controller.signal })
controller.abort()
```

An `AbortController` instance is also much nicer to pass around if a different part of your application is responsible for removing the listener.

A great "aha" moment for me was when I realized you can use a single signal to remove multiple event listeners!

```tsx
useEffect(() => {
  const controller = new AbortController()

  window.addEventListener('resize', handleResize, {
    signal: controller.signal,
  })
  window.addEventListener('hashchange', handleHashChange, {
    signal: controller.signal,
  })
  window.addEventListener('storage', handleStorageChange, {
    signal: controller.signal,
  })

  return () => {
    // Calling `.abort()` removes ALL event listeners
    // associated with `controller.signal`. Gone!
    controller.abort()
  }
}, [])
```

In the example above, I'm adding a `useEffect()` hook in React that introduces a bunch of event listeners with different purpose and logic. Notice how in the cleanup function I can remove all of the added listeners by calling `controller.abort()` once. Neat!

### Fetch Requests

The `fetch()` function supports `AbortSignal` as well! Once the abort event on the signal is emitted, the request promise returned from the `fetch()` function will reject, aborting the pending request.

```typescript
function uploadFile(file: File) {
  const controller = new AbortController()

  // Provide the abort signal to this fetch request
  // so it can be aborted anytime by calling `controller.abort()`.
  const response = fetch('/upload', {
    method: 'POST',
    body: file,
    signal: controller.signal,
  })

  return { response, controller }
}
```

Here, the `uploadFile()` function initiates a `POST /upload` request, returning the associated response promise but also a controller reference to abort that request at any point. This is handy if I need to cancel that pending upload, for example, when the user clicks on a "Cancel" button.

Requests issued by the `http` module in Node.js also support the `signal` property!

The `AbortSignal` class also comes with a few static methods to simplify request handling in JavaScript.

### `AbortSignal.timeout`

You can use the `AbortSignal.timeout()` static method as a shorthand to create a signal that dispatches the abort event after a certain timeout duration has passed. No need to create an `AbortController` if all you want is to cancel a request after it exceeds a timeout:

```typescript
fetch(url, {
  // Abort this request automatically if it takes
  // more than 3000ms to complete.
  signal: AbortSignal.timeout(3000),
})
```

### `AbortSignal.any`

Similar to how you can use `Promise.race()` to handle multiple promises on a first-come, first-served basis, you can utilize the `AbortSignal.any()` static method to group multiple abort signals into one.

```typescript
const publicController = new AbortController()
const internalController = new AbortController()

channel.addEventListener('message', handleMessage, {
  signal: AbortSignal.any([
    publicController.signal,
    internalController.signal,
  ]),
})
```

In the example above, I am introducing two abort controllers. The public one is exposed to the consumer of my code, allowing them to trigger aborts, resulting in the message event listener being removed. The internal one, however, allows me to also remove that listener without interfering with the public abort controller.

If any of the abort signals provided to the `AbortSignal.any()` dispatch the abort event, that parent signal will also dispatch the abort event. Any other abort events past that point are ignored.

### Streams

You can use `AbortController` and `AbortSignal` to cancel streams as well.

```typescript
const stream = new WritableStream({
  write(chunk, controller) {
    controller.signal.addEventListener('abort', () => {
      // Handle stream abort here.
    })
  },
})

const writer = stream.getWriter()
await writer.abort()
```

The `WritableStream` controller exposes the `signal` property, which is the same old `AbortSignal`. That way, I can call `writer.abort()`, which will bubble up to the abort event on `controller.signal` in the `write()` method in the stream.

## Making Anything Abortable

My favorite part about the `AbortController` API is that it's extremely versatile. So much so, that you can teach any logic to become abortable!

With such a superpower at your fingertips, not only can you ship better experiences yourself, but also enhance how you are using third-party libraries that don't support aborts/cancellations natively. In fact, let's do just that.

Let's add the `AbortController` to Drizzle ORM transactions so we are able to cancel multiple transactions at once.

```typescript
import { TransactionRollbackError } from 'drizzle-orm'

function makeCancelableTransaction(db) {
  return (callback, options = {}) => {
    return db.transaction((tx) => {
      return new Promise((resolve, reject) => {
        // Roll back this transaction if the abort event is dispatched.
        options.signal?.addEventListener('abort', async () => {
          reject(new TransactionRollbackError())
        })

        return Promise.resolve(callback.call(this, tx)).then(resolve, reject)
      })
    })
  }
}
```

The `makeCancelableTransaction()` function accepts a database instance and returns a higher-order transaction function that now accepts an abort signal as an argument.

In order to know when the abort happened, I am adding the event listener for the `"abort"` event on the signal instance. That event listener will be called whenever the abort event is emitted, i.e. when `controller.abort()` is called. So when that happens, I can reject the transaction promise with a `TransactionRollbackError` error to roll back that entire transaction (this is synonymous with calling `tx.rollback()`, which throws the same error).

Now, let's use it with Drizzle.

```typescript
const db = drizzle(options)

const controller = new AbortController()
const transaction = makeCancelableTransaction(db)

await transaction(
  async (tx) => {
    await tx
      .update(accounts)
      .set({ balance: sql`${accounts.balance} - 100.00` })
      .where(eq(users.name, 'Dan'))

    await tx
      .update(accounts)
      .set({ balance: sql`${accounts.balance} + 100.00` })
      .where(eq(users.name, 'Andrew'))
  },
  { signal: controller.signal }
)
```

I am calling the `makeCancelableTransaction()` utility function with the `db` instance to create a custom abortable transaction. From this point on, I can use my custom transaction as I normally would in Drizzle, performing multiple database operations, but I can also provide it with an abort signal to cancel all of them at once.

## Abort Error Handling

Every abort event is accompanied by the reason for that abort. That yields even more customizability, as you can react to different abort reasons differently.

The abort reason is an optional argument to the `controller.abort()` method. You can access the abort reason in the `reason` property of any `AbortSignal` instance.

```typescript
const controller = new AbortController()

controller.signal.addEventListener('abort', () => {
  console.log(controller.signal.reason) // "user cancellation"
})

// Provide a custom reason to this abort.
controller.abort('user cancellation')
```

The `reason` argument can be any JavaScript value, so you can pass strings, errors, or even objects.

If you are creating libraries in JavaScript where aborting or cancelling operations makes sense, I highly encourage you to look no further than the `AbortController` API. It's incredible! And if you are building applications, you can utilize the abort controller to great effect when you need to cancel requests, remove event listeners, abort streams, or teach any logic to be abortable.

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
