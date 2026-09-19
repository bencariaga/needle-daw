# React.js Cheat Sheet

## Version 1

### Master Conditional Rendering in React: 8 Techniques Every Developer Should Know

Stop writing messy nested ternaries and learn the patterns that will make your React code clean, readable, and maintainable.

**om prakash** · Follow

9 min read · Nov 29, 2025

---

Check this: While reviewing a pull request, you come across this monstrosity:

```jsx
{isLoading ? (
  <Spinner />
) : error ? (
  <Error />
) : data ? (
  data.length > 0 ? (
    <List items={data} />
  ) : (
    <Empty />
  )
) : (
  <Nothing />
)}
```

Your eye twitches. You take a deep breath. You leave a comment: "There's a better way to do this."

But… is there? And more importantly, which is the better way?

After reviewing hundreds of React codebases and writing countless conditional renders myself, I've learned that the technique matters less than knowing *when* to use it.

Today, I'm going to show you 8 different conditional rendering techniques, when to use each one, and the gotchas that will save you hours of debugging.

Let's dive in.

---

## Why Conditional Rendering is Harder Than You Think

Here's the thing about JSX: it looks like HTML, but it's actually JavaScript.

That innocent-looking `<div>` tag? It's really `React.createElement('div', null, ...)` under the hood.

This means you can't just throw an `if` statement in the middle of your JSX and expect it to work:

```jsx
// ❌ This won't work
return (
  <div>
    if (isLoggedIn) {
      <Dashboard />
    }
  </div>
);
```

You need to use JavaScript expressions that return values. And that's where our 8 techniques come in.

---

## Technique #1: If/Else Statements — The Classic

Let's start with the most familiar approach:

```jsx
function UserGreeting({ isLoggedIn, userName }) {
  if (isLoggedIn) {
    return <h1>Welcome back, {userName}!</h1>;
  } else {
    return <h1>Please sign in.</h1>;
  }
}
```

Simple. Clear. Boring? Maybe. But boring code is good code.

### When to use it

- ✅ Complex conditions with multiple lines of logic
- ✅ When you need completely different component structures
- ✅ Early returns for guard clauses

### When NOT to use it

- ❌ Simple toggles that could be a ternary
- ❌ When you want to keep everything inline

**Pro tip:** You don't need the `else` if you're returning early:

```jsx
function UserGreeting({ isLoggedIn, userName }) {
  if (isLoggedIn) {
    return <h1>Welcome back, {userName}!</h1>;
  }
  
  return <h1>Please sign in.</h1>;
}
```

Cleaner, right?

---

## Technique #2: Ternary Operator — The Inline Champion

The ternary operator is the workhorse of React conditional rendering:

```jsx
function UserGreeting({ isLoggedIn, userName }) {
  return (
    <div>
      {isLoggedIn ? (
        <h1>Welcome back, {userName}!</h1>
      ) : (
        <h1>Please sign in.</h1>
      )}
    </div>
  );
}
```

It's concise, it stays in your JSX, and it's perfect for simple conditions.

### The Golden Rule
>
> If it fits on one screen without scrolling, use a ternary. If it doesn't, use `if`/`else`.

### The Dark Side of Ternaries

Here's where developers get into trouble — nested ternaries:

```jsx
// 😱 The Pyramid of Doom
{isLoggedIn ? (
  isPremium ? (
    hasAccess ? (
      <Content />
    ) : (
      <UpgradePrompt />
    )
  ) : (
    <PremiumOffer />
  )
) : (
  <LoginForm />
)}
```

If you write code like this, we can't be friends anymore.

Instead, do this:

```jsx
function renderContent() {
  if (!isLoggedIn) return <LoginForm />;
  if (!isPremium) return <PremiumOffer />;
  if (!hasAccess) return <UpgradePrompt />;
  return <Content />;
}

return <div>{renderContent()}</div>;
```

See how much easier that is to read? Each condition is on its own line, following a clear logical flow.

---

## Technique #3: The `&&` Operator — Show or Nothing

This is my most-used conditional rendering technique:

```jsx
function Notifications({ messages }) {
  return (
    <div>
      <h1>Inbox</h1>
      {messages.length > 0 && (
        <p>You have {messages.length} unread messages.</p>
      )}
    </div>
  );
}
```

Perfect for when you want to show something or show nothing at all.

### ⚠️ The Gotcha That Gets Everyone

Here's a mistake I see in almost every codebase:

```jsx
// ❌ WRONG - This will render "0" on your screen!
{messages.length && <p>You have messages</p>}
```

Why? Because `0` is falsy in JavaScript, but React renders it anyway.

Always use an explicit comparison:

```jsx
// ✅ CORRECT
{messages.length > 0 && <p>You have messages</p>}

// ✅ ALSO CORRECT
{!!messages.length && <p>You have messages</p>}

// ✅ MY FAVORITE
{Boolean(messages.length) && <p>You have messages</p>}
```

This single tip will save you from so many production bugs.

---

## Technique #4: IIFE — For When It Gets Complicated

IIFE stands for "Immediately Invoked Function Expression." Fancy name, simple concept:

```jsx
function Dashboard({ user }) {
  return (
    <div>
      {(() => {
        if (user.role === 'admin') {
          return <AdminPanel />;
        } else if (user.role === 'moderator') {
          return <ModeratorPanel />;
        } else if (user.role === 'editor') {
          return <EditorPanel />;
        }
        return <UserPanel />;
      })()}
    </div>
  );
}
```

See those `(() => { ... })()` parentheses? That's an IIFE. You're defining a function and calling it immediately.

### When you use it

- ✅ Multiple conditions that don't fit in a ternary
- ✅ When you need intermediate variables
- ✅ Complex logic that's only used once

### But here's the truth

If you find yourself using IIFEs often, you're probably overcomplicating things. Consider extracting that logic into a separate function or component instead.

```jsx
// Better approach
function Dashboard({ user }) {
  const renderPanel = () => {
    if (user.role === 'admin') return <AdminPanel />;
    if (user.role === 'moderator') return <ModeratorPanel />;
    if (user.role === 'editor') return <EditorPanel />;
    return <UserPanel />;
  };

  return <div>{renderPanel()}</div>;
}
```

More readable? I think so.

---

## Technique #5: Switch Statements — The Underrated Hero

When you have multiple discrete options, `switch` statements are your friend:

```jsx
function PageRenderer({ route }) {
  const renderPage = () => {
    switch(route) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'blog':
        return <BlogPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return <div className="page">{renderPage()}</div>;
}
```

Clean. Organized. Easy to add new cases.

---

## Technique #6: Object Mapping — The Modern Approach

This is my secret weapon for handling multiple conditions:

```jsx
function StatusBadge({ status }) {
  const statusConfig = {
    pending: { 
      color: 'yellow', 
      text: '⏳ Pending', 
      icon: <ClockIcon /> 
    },
    approved: { 
      color: 'green', 
      text: '✓ Approved', 
      icon: <CheckIcon /> 
    },
    rejected: { 
      color: 'red', 
      text: '✗ Rejected', 
      icon: <CrossIcon /> 
    },
    reviewing: { 
      color: 'blue', 
      text: '👀 Under Review', 
      icon: <EyeIcon /> 
    },
  };

  const config = statusConfig[status];

  return (
    <div className={`badge badge-${config.color}`}>
      {config.icon}
      <span>{config.text}</span>
    </div>
  );
}
```

### Why is this better than a switch statement?

- **Data-driven** — Easy to modify without touching logic
- **Scalable** — Add new statuses by adding to the object
- **Type-safe** — Great with TypeScript
- **Testable** — You can test the config separately

This pattern is especially powerful when you need to:

- Map status codes to UI elements
- Render different components based on user roles
- Display different icons based on file types

### Take it further

```jsx
function PageRenderer({ route }) {
  const pages = {
    home: <HomePage />,
    about: <AboutPage />,
    contact: <ContactPage />,
    blog: <BlogPage />,
  };

  return pages[route] || <NotFoundPage />;
}
```

One line of logic. Beautiful.

---

## Technique #7: Early Returns — The Guard Clause Pattern

This is the most important pattern for writing clean components:

```jsx
function UserProfile({ user }) {
  // Guard clauses at the top
  if (!user) return null;
  if (user.isBanned) return <BannedMessage />;
  if (!user.isVerified) return <VerificationPrompt />;
  if (user.isLoading) return <ProfileSkeleton />;

  // Main component logic — only runs if all guards pass
  return (
    <div className="profile">
      <Avatar src={user.avatar} />
      <h1>{user.name}</h1>
      <p>{user.bio}</p>
      <Stats followers={user.followers} following={user.following} />
    </div>
  );
}
```

See how clean that is? All the edge cases are handled first, leaving your main logic uncluttered.

### Why this pattern is magical

- ✅ **Reduced nesting** — No more deeply nested conditions
- ✅ **Clear intent** — Edge cases are obvious
- ✅ **Easy to modify** — Add new guards without touching main logic
- ✅ **Better debugging** — You know exactly which guard failed

Compare that to the alternative:

```jsx
// ❌ The nested nightmare
function UserProfile({ user }) {
  return (
    <div>
      {user ? (
        user.isBanned ? (
          <BannedMessage />
        ) : !user.isVerified ? (
          <VerificationPrompt />
        ) : user.isLoading ? (
          <ProfileSkeleton />
        ) : (
          <div className="profile">
            <Avatar src={user.avatar} />
            <h1>{user.name}</h1>
            <p>{user.bio}</p>
            <Stats followers={user.followers} following={user.following} />
          </div>
        )
      ) : null}
    </div>
  );
}
```

I need a shower just from looking at that code.

---

## Technique #8: Conditional Props — The Subtle Art

Sometimes you don't need to conditionally render components — you need to conditionally render props:

```jsx
function Button({ isPrimary, isDisabled, isLoading, children }) {
  return (
    <button
      className={isPrimary ? 'btn-primary' : 'btn-secondary'}
      disabled={isDisabled || isLoading}
      aria-busy={isLoading}
      {...(isPrimary && { 'data-variant': 'primary' })}
      {...(isLoading && { 'aria-label': 'Loading...' })}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
}
```

That spread operator trick is super powerful:

```jsx
{...(condition && { prop: 'value' })}
```

- When `condition` is `true`, it spreads `{ prop: 'value' }`.
- When `condition` is `false`, it spreads `false`, which does nothing.

---

## Best Practices That Will Save Your Life

### 1. Extract Complex Conditions

Don't do this:

```jsx
// ❌ What does this even mean?
{user.age >= 18 && user.hasLicense && !user.isSuspended && user.insurance && (
  <DriverDashboard />
)}
```

Do this instead:

```jsx
// ✅ Self-documenting code
const canDrive = user.age >= 18 && 
                 user.hasLicense && 
                 !user.isSuspended && 
                 user.insurance;

{canDrive && <DriverDashboard />}
```

Variable names are free. Use them to make your code readable.

### 2. Handle Loading and Error States Consistently

Every component that fetches data should follow this pattern:

```jsx
function DataComponent({ id }) {
  const { data, isLoading, error } = useFetchData(id);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return <EmptyState />;

  return <DataDisplay data={data} />;
}
```

Always in this order:

1. Loading
2. Error
3. Empty/null
4. Success

Why? Because a component can be loading AND have an error (from a previous fetch). Handle loading first.

### 3. Use Fragments for Multiple Elements

When you need to conditionally render multiple elements:

```jsx
{isLoggedIn && (
  <>
    <Header />
    <Navigation />
    <Sidebar />
    <Content />
  </>
)}
```

Don't wrap them in an unnecessary `<div>`. Fragments are your friend.

### 4. Avoid Creating Components Inside Render

This is a performance killer I see all the time:

```jsx
// ❌ BAD - Creates a new component instance on every render
{isActive && (
  <div className="timestamp">
    {new Date().toISOString()}
  </div>
)}
```

Extract it:

```jsx
// ✅ GOOD
const Timestamp = () => <div className="timestamp">{new Date().toISOString()}</div>;

function MyComponent() {
  return (
    <div>
      {isActive && <Timestamp />}
    </div>
  );
}
```

---

## Quick Reference Cheat Sheet

Save this for when you need it:

```jsx
// 1. Show/Hide (no else case)
{condition && <Component />}

// 2. Either/Or (two options)
{condition ? <ComponentA /> : <ComponentB />}

// 3. Show/Nothing (explicit null)
{condition ? <Component /> : null}

// 4. Multiple options (object mapping)
const components = {
  a: <ComponentA />,
  b: <ComponentB />,
  c: <ComponentC />,
};
{components[type] || <DefaultComponent />}

// 5. Guard clauses (early returns)
if (!data) return null;
if (error) return <Error />;
return <Component />

// 6. Complex conditions (extract to variable)
const shouldShow = condition1 && condition2 && !condition3;
{shouldShow && <Component />}

// 7. Conditional props (spread)
<Component {...(condition && { prop: 'value' })} />

// 8. Multiple elements (Fragment)
{condition && (
  <>
    <ComponentA />
    <ComponentB />
  </>
)}
```

---

## The Bottom Line

After 8 different techniques, you might be wondering: "Which one should I use?"

### Here's my decision tree

1. **Need to handle loading/error/empty states?** → Use early returns
2. **Simple show/hide?** → Use `&&` operator
3. **Two clear options?** → Use the ternary operator
4. **3+ discrete options?** → Use object mapping or `switch`
5. **Complex multi-step logic?** → Extract to a function
6. **Everything else?** → Use `if`/`else`

But remember: The best technique is the one that makes your code most readable.

Don't use object mapping because it's "cool" if an `if`/`else` statement would be clearer. Don't use early returns everywhere if a simple ternary makes more sense.

**Write code for humans first, computers second.**

---

## Conclusion

Here's what you need to remember: Conditional rendering isn't about memorizing eight different techniques — it's about choosing the right tool for the job.

Think of it like a toolbox. You wouldn't use a sledgehammer to hang a picture frame, right? The same principle applies here:

- **Early returns** are your sledgehammer — powerful for clearing out edge cases
- **Ternary operators** are your screwdriver — perfect for simple two-way decisions
- **`&&` operator** is your hammer — straightforward show/hide scenarios
- **Object mapping** is your power drill — when you need precision and scalability

Thanks for reading!

If you found this useful, hit the share button and leave a comment below.

You can also follow me on [GitHub](https://github.com) and [LinkedIn](https://linkedin.com) for more updates.

Happy coding! 🚀

---

**React** · **Conditional Statements**

---

*Written by om prakash · 9 followers · Full-stack dev | Problem-solver | Tech enthusiast | Passionate about building user-focused web applications and exploring new tools.*

---

## Version 2

### Conditional Rendering Techniques in React

In React, you often need to conditionally render different UI elements based on state or props. Here are three common techniques, each suited for different scenarios.

---

## A. Element Variables (in your JavaScript)

You can use plain JavaScript variables to store elements and then render them conditionally. This approach is helpful when you have complex logic that determines which component to render.

In the example below, a `button` variable is assigned either a `<LogoutButton />` or `<LoginButton />` based on the `isLoggedIn` flag. The variable is then placed inside the JSX.

```jsx
function MyComponent() {
  let button;
  if (isLoggedIn) {
    button = <LogoutButton />;
  } else {
    button = <LoginButton />;
  }

  return (
    <div>
      {button}
    </div>
  );
}
```

**When to use:** When you need to compute the element outside the JSX return statement, or when the condition involves multiple steps.

---

## B. Logical `&&` Operator (in your JSX)

The logical AND (`&&`) operator is perfect for rendering something **only if** a condition is `true`. If the condition is falsy, React ignores it and renders nothing.

**Example:**

```jsx
{errorMessage && <p>{errorMessage}</p>}
```

In this example, if `errorMessage` has a truthy value, the `<p>` element is rendered; otherwise, nothing is displayed.

**Important:** Be careful with falsy values like `0` or an empty string. Use explicit comparisons (e.g., `length > 0`) to avoid rendering unintended values.

**When to use:** For simple show/hide patterns where you don't need an `else` branch.

---

## C. Ternary Operator (in your JSX)

The ternary operator (`condition ? exprIfTrue : exprIfFalse`) is a concise way to choose between two alternatives directly inside JSX.

**Example 1 — Toggle between two components:**

```jsx
{isLoggedIn
  ? <LogoutButton />
  : <LoginButton />
}
```

**Example 2 — Choose between a list and a fallback message:**

```jsx
{recipes.length > 0 
  ? renderRecipes()
  : <p>Sorry, no recipes. Click here to create the first one!</p>
}
```

**When to use:** When you have exactly two possible outcomes and the logic is simple enough to keep inline. Avoid nesting ternaries, as they become hard to read.

---

## Summary

| Technique             | Best For                            |
| --------------------- | ----------------------------------- |
| **Element Variables** | Complex logic, multi‑step decisions |
| **Logical `&&`**      | Simple show/hide (no `else`)        |
| **Ternary `? :`**     | Two‑way branching, inline           |

Choose the technique that makes your code most readable and maintainable. Remember: write for humans first, computers second.

---

## Version 3

React is a popular JavaScript library for building user interfaces with a focus on reusable components, allowing developers to create complex UIs from simple, isolated pieces of code.

---

## Table of Contents

- [Creating a React App](#creating-a-react-app)
- [Folder Structure](#folder-structure)
- [JSX](#jsx)
- [Functional Components](#functional-components)
- [Props](#props)
- [Spread Operator](#spread-operator)
- [useState Hook](#usestate-hook)
- [Ternary Operator](#ternary-operator)
- [More Resources](#more-resources)

---

## Creating a React App

In your VS Code terminal, run:

```bash
npm create-react-app appName
```

This command sets up a new React project with a default configuration.

> **Note:** `node_modules` contains libraries or packages of reusable JavaScript code that provide specific functionality.

---

## Folder Structure

### Public Folder

Stores static assets like images, fonts, and HTML files that are directly accessible to the client without server‑side processing.

- **`manifest.json`** – Defines metadata and settings for a web application (name, icons, start URL).
- **`robots.txt`** – Instructs search engines which parts of the website they are allowed or disallowed to crawl and index.
- **`favicon.ico`** – The icon that appears in the browser tab or bookmark bar.

### Source Folder (`src`)

Contains the source code of your application, including JavaScript, CSS, and other files that are processed and bundled for the final build.

---

## JSX

JSX is a syntax extension for JavaScript that allows you to write HTML‑like code directly within JavaScript, making it easier to create and manage UIs in React.

```jsx
const name = "John";
const element = <h1>Hello, {name}</h1>;
```

**Output:** `Hello, John`

Use **curly braces `{}`** to embed JavaScript expressions inside JSX.

---

## Functional Components

A simple way to create components using a JavaScript function that returns JSX.

```jsx
function ComponentName() {
  return (
    <div>You can write JSX here.</div>
  );
}

export default ComponentName;
```

### Key Points

- **Function Definition** – A JavaScript function that defines the component.
- **Return Statement** – JSX that renders the component’s UI.
- **Function Name** – Must start with an **uppercase letter** (PascalCase) to represent the component.
- **Export Default** – The component is exported so it can be imported and used elsewhere.

---

## Props

Props (short for "properties") allow you to customize and configure how a component behaves and appears.

A typical component receives props as an argument and uses them inside the JSX:

```jsx
function Card(props) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      <p>{props.content}</p>
    </div>
  );
}

export default Card;
```

You can also destructure props directly:

```jsx
function Card({ title, content }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{content}</p>
    </div>
  );
}
```

---

## Spread Operator

The spread operator (`...`) allows you to expand elements from an iterable (like an array) or spread properties from one object into another.

### Arrays

```javascript
const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5]; // [1, 2, 3, 4, 5]
```

### Objects

```javascript
const person = { name: "Alice", age: 25 };
const updatedPerson = { ...person, age: 26 }; // { name: 'Alice', age: 26 }
```

### In React – Passing Props

```jsx
const buttonProps = { type: "button", className: "btn" };
<Button {...buttonProps} />  // Renders <Button type="button" className="btn" />
```

---

## useState Hook

`useState` is a React Hook that lets you add and manage state in a functional component. It returns an array with the current state value and a function to update it.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}
```

- `count` – Current state value.
- `setCount` – Function to update the state.

---

## Ternary Operator

A shorthand way to write simple `if‑else` statements in JavaScript.

```jsx
{condition ? "Expression 1" : "Expression 2"}
```

- **`condition`** – An expression that evaluates to `true` or `false`.
- **`Expression 1`** – Executed when the condition is `true`.
- **`Expression 2`** – Executed when the condition is `false`.

**Example in JSX:**

```jsx
<div>{isLoggedIn ? "Welcome back!" : "Please sign in."}</div>
```

---

## More Resources

### React Roadmap

[roadmap.sh/react](https://roadmap.sh/react)

### React Projects

**Master React JS by Building Real Projects** – JavaScript Mastery (YouTube)

---

> **Subscribe to NOVA DESIGNS for more info!**

---

## Version 4

A comprehensive guide to React concepts, from JSX to hooks and class components.

---

### Table of Contents (1)

- [JSX](#jsx)
  - [React Elements](#react-elements)
  - [Element Tags](#element-tags)
  - [Element Attributes](#element-attributes)
  - [Embedded JavaScript](#embedded-javascript)
  - [Inline Styles](#inline-styles)
  - [Fragments](#fragments)
- [React Components](#react-components)
  - [Functional Components](#functional-components)
  - [Props](#props)
  - [The Children Prop](#the-children-prop)
  - [Conditional Rendering](#conditional-rendering)
  - [Lists in Components](#lists-in-components)
  - [Context](#context)
- [Hooks](#hooks)
  - [useState](#usestate)
  - [useEffect](#useeffect)
  - [useLayoutEffect](#uselayouteffect)
  - [useRef](#useref)
  - [useCallback](#usecallback)
  - [useMemo](#usememo)
  - [useContext](#usecontext)
- [Class Components](#class-components)
  - [Constructor](#constructor)
  - [State](#state)
  - [Lifecycle Methods](#lifecycle-methods)
    - [componentDidMount](#componentdidmount)
    - [componentWillUnmount](#componentwillunmount)
    - [componentDidUpdate](#componentdidupdate)
- [Error Boundaries](#error-boundaries)
  - [getDerivedStateFromError](#getderivedstatefromerror)
  - [componentDidCatch](#componentdidcatch)
- [Useful Links](#useful-links)

---

## JavaScript XML

Almost all React code is written in **JSX** – a syntax extension of JavaScript that allows us to write HTML‑like syntax inside JavaScript.

---

### React Elements

#### Element Tags

React elements look just like HTML and render the same equivalent HTML elements.

```jsx
<h1>My Header</h1>
<button>My Button</button>
<ul>
  <li>list item 1</li>
  <li>list item 2</li>
  <li>list item 3</li>
</ul>
```

Single‑tag elements (like `<img>` and `<br>`) must be self‑closed:

```jsx
<img src="my-image-source.jpeg" />
<br />
```

#### Element Attributes

React elements use **camelCase** for attribute names. The `class` attribute becomes `className` because `class` is a reserved word in JavaScript.

```jsx
<div className="my-container">
  <img className="my-container-image" src="my-image.jpeg" />
</div>
```

#### Embedded JavaScript

You can embed JavaScript expressions inside JSX using curly braces `{}`.

```jsx
const divClass = "my-div-class";
<div className={divClass}></div>
```

#### Inline Styles

Styles are passed as JavaScript objects instead of double‑quoted strings.

**In HTML:**

```html
<h1 style="color:blue;text-align:center">This is a header</h1>
```

**In JSX:**

```jsx
<h1 style={{ color: 'blue', textAlign: 'center' }}>This is a header</h1>
```

#### Fragments

React provides a special element called a **fragment** – it doesn't render to the DOM but can act as a parent for a group of elements.

```jsx
import { Fragment } from 'react';

<Fragment>
  <h1>My H1</h1>
  <p>My Paragraph</p>
</Fragment>
```

You can also use the shorthand `<> </>`:

```jsx
<>
  <h1>My H1</h1>
  <p>My Paragraph</p>
</>
```

Fragments are useful because components must return a single parent element; using a fragment avoids adding unnecessary nodes to the DOM.

---

## React Components

Components are the building blocks of your application. They organize groups of React elements into reusable pieces.

**Two rules for components:**

1. Component names must be **capitalised** (e.g., `MyComponent`, not `myComponent`).
2. They must return **one parent‑level JSX element**.

---

### Functional Components in React

Functional components are simply JavaScript functions that return JSX.

**Function declaration:**

```jsx
function MyComponent() {
  return <h1>My Component</h1>;
}
```

**Arrow function:**

```jsx
const MyComponent = () => {
  return <h1>My Component</h1>;
};
```

They can be used like any React element:

```jsx
const MyComponent = () => <h1>My Component</h1>;

const MyOtherComponent = () => {
  return (
    <div>
      <MyComponent />
      <p>Sample Text</p>
    </div>
  );
};
```

---

### Props in React

Props (short for "properties") allow you to pass data from a parent component to a child. They are received as an object argument in the function.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// Usage
<Greeting name="Alice" />
```

You can pass any JavaScript value as a prop – arrays, objects, other elements, or even components.

---

### The Children Prop

Every component has a special prop called `children`. Any content placed between the opening and closing tags of a component is passed as `children`.

```jsx
const Greeting = ({ children }) => {
  return children; // renders the children
};

const App = () => {
  return (
    <Greeting>
      <h1>Hello World!</h1>
    </Greeting>
  );
};
```

You can render `children` anywhere inside your component. Remember it's a JavaScript variable, so wrap it in `{}`.

```jsx
const GreetingCard = ({ children }) => {
  return (
    <div>
      <h1>Greetings!</h1>
      {children}
    </div>
  );
};

const App = () => {
  return (
    <GreetingCard>
      <p>Example Children Paragraph</p>
      <button>Example Children Button</button>
    </GreetingCard>
  );
};
```

---

### Conditional Rendering

Since JSX is JavaScript, you can conditionally render content using `if` statements or ternary operators.

**Using `if`:**

```jsx
const Greeting = ({ large }) => {
  if (large) {
    return <h1>Hello World!</h1>;
  }
  return <p>Hello World!</p>;
};
```

**Using a ternary:**

```jsx
const Greeting = ({ large }) => {
  return large ? <h1>Hello World!</h1> : <p>Hello World!</p>;
};
```

**Rendering nothing with `null`:**

```jsx
const Greeting = ({ display, message }) => {
  return display ? <h1>{message}</h1> : null;
};
```

---

### Lists in Components

To render a list of items, use `Array.map()` and return JSX for each item. **Always include a `key` prop** with a unique value on the top‑level element.

```jsx
const ShoppingList = ({ items }) => {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
};

const App = () => {
  const groceries = ['broccoli', 'carrots', 'chicken', 'garlic'];
  return <ShoppingList items={groceries} />;
};
```

**Important:** Do not use the array index as the key unless the list is static and never changes. Using indexes can cause issues with re‑rendering and state updates. Always use a stable unique identifier.

---

### Context

Context solves **prop drilling** – passing data through many levels of components that don't need it.

**Without Context (prop drilling):**

```jsx
const GrandChildA = ({ text }) => <p>{text}</p>;
const ChildA = ({ text }) => <GrandChildA text={text} />;
const ParentA = ({ text }) => <ChildA text={text} />;

const ChildB = ({ text }) => <p>{text}</p>;
const ParentB = ({ text }) => <ChildB text={text} />;

const App = () => {
  const text = "Hello World";
  return (
    <div>
      <ParentA text={text} />
      <ParentB text={text} />
    </div>
  );
};
```

**With Context:**

1. Create a context with `createContext()`.
2. Wrap the tree with a `Provider` and pass a `value`.
3. Use a `Consumer` or the `useContext` hook to access the value.

```jsx
import { createContext } from 'react';

const TextContext = createContext('');

// Components that need the value use the Consumer:
const GrandChildA = () => (
  <TextContext.Consumer>
    {text => <p>{text}</p>}
  </TextContext.Consumer>
);

const ChildA = () => <GrandChildA />;  // no prop passing
const ParentA = () => <ChildA />;

const ChildB = () => (
  <TextContext.Consumer>
    {text => <p>{text}</p>}
  </TextContext.Consumer>
);
const ParentB = () => <ChildB />;

const App = () => (
  <TextContext.Provider value="Hello World">
    <ParentA />
    <ParentB />
  </TextContext.Provider>
);
```

> **Note:** The `useContext` hook (covered later) provides a cleaner way to consume context.

---

## Hooks

Hooks were introduced in React 16.8 to add state and lifecycle features to functional components.

**Component Lifecycle Overview:**

1. **Mounting** – component is created and inserted into the DOM (once).
2. **Updating** – component re‑renders due to prop or state changes.
3. **Unmounting** – component is removed from the DOM.

Hooks are normally called at the top level of a component.

---

### useState

`useState` allows you to store state in a functional component. Changing the state triggers a re‑render.

```jsx
import { useState } from 'react';

const MyComponent = () => {
  const [value, setValue] = useState(initialValue);
  // ...
};
```

**Example – Counter:**

```jsx
import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div>
      {count}
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
};
```

> **Note:** The setter (`setCount`) is asynchronous; the state may not update immediately after calling it.

---

### useEffect

`useEffect` lets you perform side effects (data fetching, subscriptions, DOM updates) in functional components.

**Signature:**

```jsx
useEffect(() => {
  // side effect code
}, [dependencies]);
```

- The effect runs **after** the component renders.
- If the dependency array is empty (`[]`), the effect runs only **once** (on mount).
- If dependencies are provided, the effect runs whenever any of them change.

**Example – Data Fetching:**

```jsx
import { useState, useEffect } from 'react';

const UserList = () => {
  const [userList, setUserList] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(users => setUserList(users));
  }, []); // empty array – runs only on mount

  return (
    <div>
      {userList.map(user => (
        <h2 key={user.id}>{user.name}</h2>
      ))}
    </div>
  );
};
```

**With dependencies:**

```jsx
const UserList = ({ sourceURL }) => {
  const [userList, setUserList] = useState([]);

  useEffect(() => {
    fetch(sourceURL)
      .then(response => response.json())
      .then(users => setUserList(users));
  }, [sourceURL]); // re‑fetch when sourceURL changes

  // ...
};
```

**Cleanup on unmount:**
Return a function from the effect – it runs when the component unmounts.

```jsx
useEffect(() => {
  ChatAPI.subscribeToUser(userID);
  return () => {
    ChatAPI.unsubscribeFromUser(userID);
  };
}, [userID]);
```

---

### useLayoutEffect

`useLayoutEffect` is similar to `useEffect`, but it runs **synchronously** immediately after all DOM mutations, **before** the browser paints. Use this if you need to read layout or make DOM changes that should not cause visual flicker.

```jsx
import { useLayoutEffect } from 'react';

useLayoutEffect(() => {
  // side effect code (runs synchronously after DOM changes)
}, [dependencies]);
```

---

### useRef

`useRef` stores a mutable value that persists across re‑renders **without** triggering a re‑render when it changes.

```jsx
import { useRef } from 'react';

const ref = useRef(initialValue);
// ref.current holds the value
```

**Example – storing a value without re‑rendering:**

```jsx
import { useRef } from 'react';

export default function Counter() {
  let ref = useRef(0);

  function handleClick() {
    ref.current = ref.current + 1;
    // no re‑render, so the DOM won't update automatically
  }

  return (
    <>
      <h1>count: {ref.current}</h1>
      <button onClick={handleClick}>Click me!</button>
    </>
  );
}
```

**Accessing DOM nodes:**

```jsx
import { useEffect, useRef } from 'react';

function InputFocus() {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus(); // focus the input on mount
  }, []);

  return <input ref={inputRef} type="text" />;
}
```

---

### useCallback

`useCallback` memoizes a function so that it isn't recreated on every render unless its dependencies change. This is useful for performance when passing callbacks to child components that rely on reference equality.

```jsx
import { useCallback } from 'react';

const memoizedCallback = useCallback(
  () => {
    // function body
  },
  [dependencies]
);
```

**Example – hiding a user:**

```jsx
import { useState, useCallback } from 'react';

const UserList = ({ users = [] }) => {
  const [shownUsers, setShownUsers] = useState(users);

  const hideUser = useCallback((userID) => {
    const newUsers = users.filter(user => user.id !== userID);
    setShownUsers(newUsers);
  }, [users]); // only recreates when `users` changes

  return (
    <div>
      {shownUsers.map(user => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <button onClick={() => hideUser(user.id)}>Hide user</button>
        </div>
      ))}
    </div>
  );
};
```

---

### useMemo

`useMemo` memoizes the **result** of a computation. It recalculates only when dependencies change, saving expensive calculations.

```jsx
import { useMemo } from 'react';

const computedValue = useMemo(
  () => {
    // computationally expensive function
    return result;
  },
  [dependencies]
);
```

**Example – factorial:**

```jsx
import { useState, useMemo } from 'react';

const factorialOf = (num) => {
  if (num < 0) return -1;
  if (num === 0) return 1;
  return num * factorialOf(num - 1);
};

const Factorial = () => {
  const [number, setNumber] = useState(0);
  const [bool, setBool] = useState(true);

  const factorialNumber = useMemo(() => factorialOf(number), [number]);

  return (
    <div>
      <input type="text" onChange={(e) => setNumber(Number(e.target.value))} />
      <h2>{factorialNumber}</h2>
      <button onClick={() => setBool(!bool)}>Re‑render</button>
    </div>
  );
};
```

Now `factorialNumber` is only recalculated when `number` changes, not on every re‑render.

---

### useContext

`useContext` is a hook that lets you consume context without using the `Consumer` component.

```jsx
import { createContext, useContext } from 'react';

const TextContext = createContext('');

const ChildA = () => {
  const text = useContext(TextContext);
  return <p>{text}</p>;
};

const ParentA = () => <ChildA />;

const App = () => (
  <TextContext.Provider value="Hello World">
    <ParentA />
  </TextContext.Provider>
);
```

---

## Class Components

Class components are an alternative to functional components. They are still used in older codebases.

---

### Constructor

The constructor runs before the component mounts. It is typically used to initialize state and bind methods.

**With constructor:**

```jsx
import { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { counter: 0 };
    this.increment = this.increment.bind(this);
  }

  increment() {
    // increment logic
  }

  // ...
}
```

**Modern alternative (class fields):**

```jsx
class Counter extends Component {
  state = { counter: 0 };

  increment = () => {
    // increment logic
  };

  // ...
}
```

Access props, state, and methods via `this`.

---

### State

Update state using `this.setState()`. Do **not** mutate state directly.

**`setState` signature:**

```jsx
setState(nextState, callback?)
```

- `nextState` can be an object (shallow merged) or a function that receives `prevState` and `props`.

**Object update:**

```jsx
class Form extends Component {
  state = { name: '', address: '' };

  handleNameChange = (e) => {
    this.setState({ name: e.target.value });
  };

  // ...
}
```

**Functional update (for dependent state):**

```jsx
class Counter extends Component {
  state = { count: 0 };

  increment = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };
}
```

**Optional callback:** runs after state is updated.

```jsx
this.setState({ name: newName }, () => {
  console.log('state updated!');
});
```

---

### Lifecycle Methods

Class components have lifecycle methods that hook into React's rendering cycles.

#### componentDidMount

Called after the component is mounted (inserted into the DOM). Great for data fetching, subscriptions, etc.

```jsx
import { Component } from 'react';

class UserList extends Component {
  state = { users: [] };

  componentDidMount() {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(users => this.setState({ users }));
  }

  render() {
    // ...
  }
}
```

#### componentWillUnmount

Called immediately before the component is unmounted and destroyed. Use for cleanup (unsubscribe, clear timers).

```jsx
import { Component } from 'react';

class ChatWindow extends Component {
  componentDidMount() {
    ChatAPI.subscribeToUser(this.props.userID);
  }

  componentWillUnmount() {
    ChatAPI.unsubscribeFromUser(this.props.userID);
  }

  render() { /* ... */ }
}
```

#### componentDidUpdate

Called after a component re‑renders (ignoring the initial render). Useful for reacting to prop/state changes.

```jsx
componentDidUpdate(prevProps, prevState) {
  if (this.props.roomID !== prevProps.roomID) {
    // handle room change
  }
}
```

**Example:**

```jsx
class ChatWindow extends Component {
  componentDidMount() {
    chatAPI.subscribe(this.state.serverURL, this.props.roomID);
  }

  componentDidUpdate(prevProps, prevState) {
    if (
      this.props.roomID !== prevProps.roomID ||
      this.state.serverURL !== prevState.serverURL
    ) {
      chatAPI.unsubscribe(prevState.serverURL, prevProps.roomID);
      chatAPI.subscribe(this.state.serverURL, this.props.roomID);
    }
  }

  componentWillUnmount() {
    chatAPI.unsubscribeAll();
  }

  render() { /* ... */ }
}
```

---

## Error Boundaries

Error boundaries are class components that catch JavaScript errors in their child component tree, log them, and display a fallback UI.

They implement one or both of `getDerivedStateFromError` and `componentDidCatch`.

### getDerivedStateFromError

A static method that updates state in response to an error. It runs during the render phase, so side effects are not allowed.

```jsx
import React, { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}
```

### componentDidCatch

A lifecycle method that runs after an error is thrown in a child component. It receives the error and error info, and is used for logging (side effects allowed).

```jsx
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.log(error, errorInfo);
    // Send to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}
```

**Usage:**

```jsx
const ChildComponent = () => {
  throw new Error('Oops!'); // simulate error
  return <h1>Hello</h1>;
};

const App = () => (
  <ErrorBoundary>
    <ChildComponent />
  </ErrorBoundary>
);
```

---

## Useful Links

- [React Official Documentation](https://reactjs.org/)
- [React Hooks API Reference](https://reactjs.org/docs/hooks-reference.html)
- [React Context](https://reactjs.org/docs/context.html)
- [Error Boundaries](https://reactjs.org/docs/error-boundaries.html)

---

## Version 5

A comprehensive guide to React fundamentals, from setup to advanced hooks.

---

### Table of Contents (2)

- [React Home](#react-home)
  - [What is ReactJS?](#what-is-reactjs)
  - [Creating a React App](#creating-a-react-app)
  - [Hello World](#hello-world)
- [React ES6](#react-es6)
  - [What is ES6?](#what-is-es6)
  - [Features of ES6](#features-of-es6)
- [React Render HTML](#react-render-html)
  - [ReactDOM.render()](#reactdomrender)
- [React JSX](#react-jsx)
  - [What is JSX?](#what-is-jsx)
  - [Coding in JSX](#coding-in-jsx)
- [React Components](#react-components)
  - [Class Based Components](#class-based-components)
  - [Function Based Components](#function-based-components)
  - [Rendering a Component](#rendering-a-component)
  - [Components in Files](#components-in-files)
  - [Props](#props)
- [React Class Components](#react-class-components)
  - [Class Based Components](#class-based-components)
  - [Component Constructor](#component-constructor)
- [React Events](#react-events)
  - [Events](#events)
  - [Arguments in Events](#arguments-in-events)
  - [React Event Object](#react-event-object)
- [React Conditional Rendering](#react-conditional-rendering)
  - [&& Operator](#-operator)
  - [Ternary Operator](#ternary-operator)
- [React Lists](#react-lists)
- [React Forms](#react-forms)
  - [Handling Forms](#handling-forms)
  - [Submitting Forms](#submitting-forms)
  - [Multiple Inputs](#multiple-inputs)
- [React Router](#react-router)
  - [Adding React Router](#adding-react-router)
  - [Creating Multiple Routes](#creating-multiple-routes)
- [React Memo](#react-memo)
- [React CSS Styling](#react-css-styling)
  - [Inline Styling](#inline-styling)
  - [CSS Stylesheets](#css-stylesheets)
  - [CSS Modules](#css-modules)
- [React Hooks](#react-hooks)
  - [useState](#usestate)
  - [useEffect](#useeffect)
  - [useContext](#usecontext)
  - [useRef](#useref)
  - [useReducer](#usereducer)
  - [useCallback](#usecallback)
  - [useMemo](#usememo)

---

## React Home

### What is ReactJS?

ReactJS is a JavaScript library used to build User Interfaces (UI). It significantly decreases the code with its components, states (hooks), etc.

---

### How to Create a React App?

Open your terminal in the directory where you want to create your application.

**Create a React app with a specific name:**

```bash
npx create-react-app my-react-app
```

**Create a React app in the current directory:**

```bash
npx create-react-app .
```

> **Note:** When choosing a folder name, make sure there are no spaces or capital letters because of npm naming restrictions.

**Navigate to the project folder:**

```bash
cd directory-name
```

**Start the application:**

```bash
npm start
```

---

### Hello World

```jsx
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<h1>Hello, world!</h1>);
```

This renders an `<h1>` tag inside the `div` with id `'root'`. Everything will be rendered inside that container.

---

## React ES6

### What is ES6?

ES6 stands for ECMAScript 6. ECMAScript is a JavaScript standard intended to ensure a common language across different browsers. ES6 is the 6th version of ECMAScript.

### Features of ES6

React uses ES6 features that make coding easier and more efficient:

#### Arrow Functions

```jsx
const hello = () => {
  return "Hello World!";
};

// Shorter syntax:
const hello = () => "Hello World!";
```

#### .map()

Use `.map()` to loop through data and generate JSX:

```jsx
const data = ['title', 'title2', 'title3'];
let cards = data.map((item) => <card>{item}</card>);
```

#### Destructuring

**Old way:**

```jsx
const languages = ['JS', 'Python', 'Java'];
const js = languages[0];
const python = languages[1];
const java = languages[2];
```

**New way:**

```jsx
const languages = ['JS', 'Python', 'Java'];
const [js, python, java] = languages;
```

#### Ternary Operator in React

```jsx
condition ? <expression if true> : <expression if false>
```

**Example:**

```jsx
const loading = false;
const data = loading ? <div>Loading...</div> : <div>Data</div>;
```

#### Spread Operator in React

```jsx
const languages = ['JS', 'Python', 'Java'];
const moreLanguages = ['C', 'C++', 'C#'];
const allLanguages = [...languages, ...moreLanguages];
// Output: ["JS", "Python", "Java", "C", "C++", "C#"]
```

---

## React Render HTML

### ReactDOM.render()

React renders HTML to the web page using `ReactDOM.render()`. It takes two arguments:

1. HTML content to display
2. HTML element where to put the content

The target element is found inside `index.html` in the `public` folder (a `div` with id `"root"`).

```jsx
ReactDOM.render(<p>Hello</p>, document.getElementById('root'));
```

---

## React JSX

### What is JSX?

JSX stands for JavaScript XML. It allows you to write HTML-like code directly in JavaScript.

### Coding in JSX

**Before JSX:**

```jsx
const elem = React.createElement('h1', {}, 'Hello World!');
```

**With JSX:**

```jsx
const elem = <h1>Hello World!</h1>;
```

You can embed JavaScript expressions inside `{}`:

**Mathematical operations:**

```jsx
const elem = <h1>React was released in {2010 + 3}</h1>;
```

**Variables/State:**

```jsx
const name = "CWH";
const elem = <h1>My name is {name}</h1>;
```

**Ternary operators:**

```jsx
const elem = <h1>Hello {name ? name : 'World'}</h1>;
```

---

## Components in React

There are two types of components:

1. **Class Based Components**
2. **Function Based Components**

### Class Based Components

Must inherit from `React.Component` using `extends` and include a `render()` method:

```jsx
class Cat extends React.Component {
  render() {
    return <h1>Meow</h1>;
  }
}
```

### Function Based Components

Simply return HTML:

```jsx
function Cat() {
  return <h1>Meow</h1>;
}
```

> **Note:** Component names must start with an uppercase letter.

### Rendering a Component

```jsx
<Cat />
```

### Components in Files

Create a separate file (e.g., `Cat.js`), make the component, and export it:

```jsx
function Cat() {
  return <h1>Meow</h1>;
}

export default Cat;
```

> **Note:** File names must start with an uppercase letter.

### Props in React.js

Props allow you to pass data to components:

```jsx
// Component
function Cat(props) {
  return <h1>Meow's color is {props.color}</h1>;
}

// Main file
<Cat color="purple" />
```

---

## React Class Components

### Class Based Components in React

```jsx
class Cat extends React.Component {
  render() {
    return <h1>Meow</h1>;
  }
}
```

### Component Constructor

The constructor is called when the component is initiated. Use it to set up state:

```jsx
class Cat extends React.Component {
  constructor(props) {
    super(props);
    this.state = { color: "purple" };
  }

  render() {
    return <h1>Meow's color is {this.state.color}</h1>;
  }
}
```

`super()` executes the parent component's constructor, giving access to all parent functions.

---

## React Events

### Events

Events in React are written in camelCase:

```jsx
<button onClick={show}>Show</button>
```

### Arguments in Events

Use an arrow function to pass arguments:

```jsx
<button onClick={() => show('true')}>Show</button>
```

### React Event Object

Pass the event object to the handler:

```jsx
<button onClick={(event) => show('true', event)}>Show</button>
```

---

## React Conditional Rendering

### && Operator

```jsx
function App() {
  const loading = true;

  return (
    <div className="App">
      {loading && <LoadingGif />}
      {!loading && <Content />}
    </div>
  );
}
```

### Ternary Operator in React.js

```jsx
function App() {
  const loading = true;

  return (
    <div className="App">
      {loading ? <LoadingGif /> : <Content />}
    </div>
  );
}
```

**Syntax:** `condition ? true : false`

---

## React Lists

Use `.map()` to render lists:

```jsx
function App() {
  const languages = ['JS', 'Python', 'Java', 'C', 'C++', 'C#'];

  return (
    <div className="App">
      {languages.map((language) => (
        <div key={language}>I love {language}</div>
      ))}
    </div>
  );
}
```

> **Always include a `key` prop** with a unique value when rendering lists.

---

## React Forms

### Handling Forms

Store form data in component state:

```jsx
import { useState } from 'react';

function Form() {
  const [email, setEmail] = useState('');

  return (
    <form>
      <label>
        Enter your email:
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
    </form>
  );
}

export default Form;
```

### Submitting Forms

Use the `onSubmit` attribute on the `<form>`:

```jsx
import { useState } from 'react';

function Form() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Your email is: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Enter your email:
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <input type="submit" />
    </form>
  );
}

export default Form;
```

### Multiple Inputs

Use a single state object for multiple inputs:

```jsx
import { useState } from 'react';

function Form() {
  const [data, setData] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Your email is: ${data.email} and your name is: ${data.name}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Enter your email:
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleChange}
        />
      </label>
      <label>
        Enter your name:
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={handleChange}
        />
      </label>
      <input type="submit" />
    </form>
  );
}

export default Form;
```

---

## React Router

React Router is used for page routing as React doesn't include it by default.

### Adding React Router

```bash
npm i -D react-router-dom
```

### Creating Multiple Routes

**Folder structure:**

```txt
src/pages/
  Home.js
  Blogs.js
  Contact.js
  NoPage.js
```

**Set up routes in `src/index.js`:**

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import NoPage from "./pages/NoPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**Navigation links (Home.js):**

```jsx
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/blogs">Blogs</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Home;
```

---

## React Memo

`memo` prevents re-rendering if props haven't changed.

**Problem:** Components like Navbar re-render even when there's no change.

**Solution – Import and use `memo`:**

```jsx
import { memo } from 'react';

function Navbar() {
  // component code
}

export default memo(Navbar);
```

---

## React CSS Styling

Three ways to style in React:

### Inline Styling

```jsx
const App = () => {
  const h1Style = {
    backgroundColor: 'purple',
    color: 'white'
  };

  return <h1 style={h1Style}>CodeWithHarry</h1>;
};
```

> **Note:** CSS property names must be camelCase (`backgroundColor`, not `background-color`).

### CSS Stylesheets

Save CSS in a `.css` file and import it:

**App.css:**

```css
.h1 {
  background-color: purple;
  color: white;
}
```

**App.js:**

```jsx
import './App.css';

const App = () => {
  return <h1 className="h1">CodeWithHarry</h1>;
};
```

### CSS Modules

Create a `.module.css` file to scope styles locally:

**Home.module.css:**

```css
.button {
  background-color: purple;
  color: white;
}
```

**Home.js:**

```jsx
import styles from './Home.module.css';

const Home = () => {
  return <button className={styles.button}>Click me!</button>;
};

export default Home;
```

---

## React Hooks

Hooks were added in React 16.8. They let you use state and other React features without writing classes.

**Rules for hooks:**

- Must import hooks from `react`
- Hooks can only be called in React function components
- Hooks cannot be conditional
- Hooks cannot be called inside class components
- Hooks must be called at the top level (not inside `if`, loops, or blocks)

---

### `useState`

`useState` adds state to function components.

**Importing and initializing:**

```jsx
import { useState } from "react";

const App = () => {
  const [name, setName] = useState('');

  return <h1>My name is {name}</h1>;
};
```

**Updating state:**

```jsx
setName('Lovish');
```

**State can hold any data type:**

```jsx
const [data, setData] = useState({
  name: 'Lovish',
  age: 21
});

// Updating objects:
setData({ ...data, name: 'CWH' });
```

---

### `useEffect`

`useEffect` performs side effects in components.

**Runs on every render:**

```jsx
useEffect(() => {
  // runs on every render
});
```

**Runs only on first render (empty dependency array):**

```jsx
useEffect(() => {
  setTimeout(() => {
    setCount((count) => count + 1);
  }, 1000);
}, []);
```

**Runs when data changes:**

```jsx
useEffect(() => {
  setCount((count) => count + 1);
}, [data]);
```

---

### `useContext`

`useContext` manages state globally across components.

**Create context:**

```jsx
import { createContext } from "react";

const StateContext = createContext();
```

**Provide context:**

```jsx
function App() {
  const [state, setState] = useState('true');

  return (
    <StateContext.Provider value={state}>
      <Home />
    </StateContext.Provider>
  );
}
```

**Consume context:**

```jsx
import { useContext } from "react";

function Home() {
  const state = useContext(StateContext);
  return <h2>My state is {state}!</h2>;
}
```

---

### `useRef`

`useRef` keeps a value between renders without causing re‑renders. It can also access DOM elements directly.

```jsx
import { useRef } from "react";

function App() {
  const refValue = useRef("");

  return (
    <>
      <button onClick={() => { refValue.current = Math.random(); }}>
        ref
      </button>
      {refValue.current}
    </>
  );
}
```

**Accessing DOM elements:**

```jsx
import { useRef, useEffect } from "react";

function App() {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} type="text" />;
}
```

---

### `useReducer`

`useReducer` is similar to `useState` but better for complex state logic.

**Syntax:**

```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

**Example:**

```jsx
const initialData = { Lowercase: "", uppercase: "", spaces: 0 };

const reducer = (state, action) => {
  switch (action.type) {
    case 'LOWERCASE':
      return { ...state, [action.payload.name]: action.payload.value.toLowerCase() };
    case 'UPPERCASE':
      // handle uppercase
    default:
      return state;
  }
};
```

---

### `useCallback`

`useCallback` returns a memoized callback function that only changes when dependencies update.

```jsx
const handleState = useCallback(() => {
  setState({ ...state, type: 'CONFIRMED' });
}, [state]);
```

This prevents functions from being recreated on every render, improving performance when passing callbacks to child components.

---

### `useMemo`

`useMemo` returns a memoized value that only changes when dependencies update.

```jsx
const expensiveFunction = (num) => {
  console.log("Calculating...");
  for (let i = 0; i < 100000000; i++) {
    num += 1;
  }
  return num;
};

const App = () => {
  const [number, setNumber] = useState(0);
  const calculation = useMemo(() => expensiveFunction(number), [number]);

  return <div>{calculation}</div>;
};
```

The function only recalculates when `number` changes.

---

> **Note:** This cheat sheet is based on React fundamentals and covers the most commonly used features.
