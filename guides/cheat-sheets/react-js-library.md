# React.js Library

## Pure React.js

### Introduction to React

* **React** – A JavaScript library (not a framework) used to easily build and arrange user interfaces for web applications.

* **Components** – Self-contained sections of reusable JavaScript and HTML code that function as building blocks.

* **JSX** – JavaScript XML, which is a syntax extension that allows you to write HTML-like code directly within your JavaScript files.

* **Virtual DOM** – A lightweight version of the real DOM. React keeps track of changes made to the virtual DOM and only applies those specific changes to the real DOM, avoiding full page refreshes and significantly reducing rendering performance overhead.

---

### Project Setup and Structure

To maintain a sustainable development environment, we use Vite, which offers a much faster and modern development experience compared to older tools.

```bash
# We use npm (Node Package Manager) to scaffold a modern Vite project.
# Vite is chosen here because it acts as a much faster development server and is the modern replacement for the outdated Create React App.
npm create vite@latest

# Navigate into the created directory, install dependencies, and start the local dev server.
cd my-react-app
npm install
npm run dev

```

#### Core Folders

* `node_modules` – Contains all external libraries and packages that the project relies on (e.g., build tools, routing libraries).

* `public` – Contains public assets (images, fonts) that are not bundled during the final output and are generally available via a URL.

* `src` – The directory where developers spend 99% of their time; files here are bundled during the final build.

* `package.json` – A metadata file utilizing key-value pairs to store the project name, version, build tools, and React version.

---

### Building Components and JSX

Components should return a single parent element. *Note:* Always capitalize component function names to differentiate them from standard HTML tags.

```jsx
import React from 'react';

function Header() {
    // Why use a Fragment (<></>)? 
    // React strictly requires components to return a single enclosing element. 
    // Using a Fragment avoids injecting unnecessary <div> wrappers into the actual DOM, 
    // which keeps our HTML semantic and improves rendering efficiency.
    return (
        <>
            <header>
                <h1>My Website</h1>
            </header>
            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                </ul>
            </nav>
        </>
    );
}

// Exporting allows this self-contained building block to be imported into other files (like App.jsx).
export default Header; // or you can replace function Header() with export default function Header() above in order not to write export default Header; here below.
```

---

### CSS Styling Strategies

* **External Stylesheets** – Utilizes global CSS files (like `index.css`). This is easy for simple projects but can lead to naming conflicts in large applications because classes might unintentionally overlap.

* **CSS Modules** – Creates a dedicated stylesheet (e.g., `Button.module.css`) for each component. This is preferred for avoiding naming conflicts because it generates unique class names via a hashing algorithm.

* **Inline CSS** – Creates a JavaScript object (using camelCase properties) directly injected into the `style` attribute. This prevents global style conflicts but can reduce code readability and isn't optimal for complex styling like responsive media queries.

```jsx
import styles from './Button.module.css';

export default function Button() {
    // We use a CSS module (styles.button) here instead of a hardcoded string.
    // This design pattern ensures that the 'button' class is hashed uniquely at build time,
    // protecting it from CSS scope bleed if another developer creates a '.button' class elsewhere.
    return (<button className={styles.button}>Click Me</button>);
}
```

---

### Props (Properties)

* **Props** – Read-only properties shared between components, allowing parent components to send key-value data down to child components for dynamic rendering.

* **Prop Types** – A mechanism to validate that the passed data is of the correct data type (e.g., ensuring an `age` is a `number`). This won't stop the app from running but acts as an essential debugging tool by emitting console warnings if types mismatch.

* **Default Props** – Fallback default values applied to a component in case the parent component fails to pass specific data.

```jsx
import PropTypes from 'prop-types';

export default function Student(props) {
    // We dynamically inject props data into the JSX using curly braces.
    // The ternary operator is used for the boolean because booleans do not render directly to the DOM in React.
    return (
        <div className="student">
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.isStudent ? "Yes" : "No"}</p>
        </div>
    );
}

// Why set Prop Types? 
// In large teams, a developer might accidentally pass a string "30" instead of the number 30. 
// This explicitly strictly types our boundaries at runtime, catching bugs early in the console.
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
};

// Default props handle edge cases where API data might be incomplete or missing.
Student.defaultProps = {
    name: "Guest",
    age: 0,
    isStudent: false,
};
```

---

### Conditional Rendering

Conditional rendering controls what elements get rendered onto the screen based on specific conditions.

* **Ternary Operator** – Preferred over traditional `if/else` statements for being concise within JSX `return` statements.

* **Short-circuiting** – Utilizing the logical AND operator (`&&`) to entirely hide components if a condition evaluates to false, which results in cleaner code than rendering `null`.

```jsx
function UserGreeting(props) {
    // Why extract these into constants? 
    // It keeps the return statement clean and readable, especially if the JSX structure grows complex.
    const welcomeMessage = <h2 className="welcome-message">Welcome {props.username}</h2>;
    const loginPrompt = <h2 className="login-prompt">Please log in to continue</h2>;

    // The ternary operator elegantly handles our UI state routing in a single line.
    return (props.isLoggedIn ? welcomeMessage : loginPrompt);
}
```

---

### Rendering and Filtering Lists

* **Map Method** – Used to iterate over arrays and return a new array of JSX list items.

* **Unique Keys** – React strictly requires a unique `key` prop on every mapped list item. This allows the Virtual DOM to efficiently keep track of items being inserted or removed without re-rendering the entire list.

```jsx
function List(props) {
    const itemList = props.items;
    
    // Why use a unique ID instead of the item's name?
    // If two items share the exact same name, React's rendering engine gets confused. 
    // Real-world database entries always have unique IDs, which is the most resilient design pattern.
    const listItems = itemList.map(item => (<li key={item.id}>{item.name}: &nbsp; <b>{item.calories}</b></li>));

    // We use short-circuiting (itemList.length > 0 &&) as an edge case guardrail.
    // This prevents React from rendering an empty HTML structure if the passed array is totally empty.
    return (itemList.length > 0 && 
        (
            <>
                <h3 className="list-category">{props.category}</h3>
                <ul className="list-items">{listItems}</ul>
            </>
        ));
}
```

---

### Click Events

* **Synthetic Events** – React automatically generates an event object (`e`) on user interactions, which describes the event and normalizes its properties across all web browsers.

* **Event Callbacks** – When passing arguments to a click handler, the callback must be wrapped in an arrow function (e.g., `onClick={() => handleClick(name)}`). If you simply append parentheses directly inside the JSX, the function will execute immediately upon rendering instead of waiting for the click.

```jsx
function ProfilePicture() {
    const imageUrl = "./src/assets/profile.jpeg";

    // The 'e' object provides powerful metadata about the interaction.
    const handleClick = (e) => {
        // Here, we manipulate the target element directly to hide it upon a click.
        e.target.style.display = "none";
    };

    // We wrap the callback in an arrow function to securely pass the event argument 
    // without triggering an infinite re-render loop on load.
    return (<img onClick={(e) => handleClick(e)} src={imageUrl} alt="Profile" />);
}
```

---

### The `useState` Hook

* **State Variables** – `useState` allows functional components to retain state across renders. It provides an array containing the stateful variable and a setter function.

* **Render Trigger** – Using the setter function instructs React's Virtual DOM to trigger a re-render. Simply mutating a standard variable will not reflect updates in the UI.

* **Updater Functions** – React intentionally batches state updates together for optimal performance. If multiple state updates rely on each other in the same cycle, you must pass an updater function (e.g., `c => c + 1`) to the setter. This ensures the calculation safely relies on the *pending* state in the queue, rather than the current stale state.

```jsx
import { useState } from 'react';

function Counter() {
    // Array destructuring provides us the readable variable and its strict mutator.
    const [count, setCount] = useState(0);

    const increment = () => {
        // Why use `c => c + 1` instead of `count + 1`?
        // If we fired this setter three times sequentially, standard updates would batch 
        // and only increment by 1. By utilizing the pending state 'c', React guarantees 
        // the state updates safely and accurately in sequence. 
        setCount(c => c + 1);
    };

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>Increment</button>
        </div>
    );
}

```

---

### Form Handling with `onChange`

The `onChange` handler is critical for reading user inputs in real-time across elements like `<input>`, `<textarea>`, `<select>`, and radio buttons.

```jsx
import { useState } from 'react';

function FormElements() {
    const [name, setName] = useState('Guest');
    const [shipping, setShipping] = useState('delivery');

    // We rely on the event object to strictly extract the payload typed by the user.
    function handleNameChange(event) {
        setName(event.target.value);
    }

    function handleShippingChange(event) {
        setShipping(event.target.value);
    }

    return (
        <div>
            {/* The value attribute is hard-bound to our state, making React the "single source of truth". */}
            <input type="text" value={name} onChange={handleNameChange} />
            <p>Name: {name}</p>

            <label>
                {/* Radio buttons rely on evaluating a boolean for the 'checked' attribute. */}
                <input 
                    type="radio" 
                    value="pickup" 
                    checked={shipping === "pickup"} 
                    onChange={handleShippingChange} 
                />
                Pickup
            </label>
        </div>
    );
}

```

---

### Updating Objects in State

When dealing with complex state structures, direct mutation causes data loss.

* **Spread Operator (`...`)** – Because JavaScript does not allow duplicate keys in an object, passing the spread operator with the previous object unpackages all existing properties. Appending the newly updated property overrides only that specific key while safely retaining the rest of the object structure.

```jsx
import { useState } from 'react';

function CarUpdater() {
    const [car, setCar] = useState({ year: 2024, make: "Ford", model: "Mustang" });

    function handleYearChange(event) {
        // Why use the spread operator (`...c`)?
        // If we just passed { year: event.target.value }, the 'make' and 'model' properties 
        // would be entirely wiped out of the object. We unpack the previous state ('c') 
        // and overwrite *only* the year to guarantee data integrity.
        setCar(c => ({ ...c, year: event.target.value }));
    }

    return (
        <div>
            <p>Your favorite car is a {car.year} {car.make} {car.model}</p>
            <input type="number" value={car.year} onChange={handleYearChange} />
        </div>
    );
}
```

---

## React.js + TypeScript

* **Purpose** – A guide for developers familiar with React who want to begin transitioning to TypeScript.

* **Core Topics** – The core concepts cover integrating and checking component props, utilizing TypeScript with React hooks, and creating type-safe render prop components.

### Project Initialization

* **Prerequisites** – Before writing any code, you must deliberately set up a project capable of handling and compiling TypeScript.

* You can manually configure Webpack and a `tsconfig` file, but utilizing a boilerplate is heavily recommended for beginners.

* **Create React App** – A highly popular boilerplate tool that successfully configures TypeScript out of the box.

* To generate the boilerplate project, strictly run the following command in your terminal using the `--typescript` flag:

```bash
create-react-app my-project --typescript
```

> **NOTE:** Utilizing this flag automatically generates and fills out the `tsconfig` for you, so you do not have to worry about manually configuring Webpack and background build systems.

---

## Components and Props

### Component Declaration

* **React.FC** – A specific type provided natively by React that stands for "function component".

* By intentionally assigning this precise type to a variable, you officially declare it as a functional React component.

* **Props Definition** – You can specify the exact props a component strictly accepts by passing them directly inside angle brackets immediately after the component type declaration.

* **Inline Objects** – You can blindly pass an object directly into the angle brackets to explicitly specify prop types (e.g., declaring `text` as a `string`).

* **Interfaces** – A much more common practice is to formally declare an `interface`, typically simply named `Props`, to structurally hold all property information.

* Passing the interface name into the angle brackets cleanly ensures the target component inherently requires those exact properties.

```tsx
// TextField Props Interface
// Defines the required props for the TextField component.
interface Props {
    text: string;
}

// TextField Component
// A functional React component that accepts a text prop and renders an input field.
const TextField: React.FC<Props> = () => {
    return <input type="text" />;
}
```

### Prop Validation and Tooling

* **Compilation Errors** – When you attempt to blindly render a component like `TextField` without explicitly providing its required props, the editor will display visual squiggly lines.

* Hovering directly over the active error will explicitly warn you that a specifically required property (like `text`) is completely missing.

* **Editor Features** – Using `Control + Space` directly inside a component tag in editors like VS Code forces an autocomplete window to open.

* This helper window conveniently displays all the possible properties you can effectively pass to the component based strictly on its formally defined types.

### Standard Data Types

* **Primitive Types** – TypeScript natively allows you to safely enforce standard primitive data types on your incoming React props.

* **string** – Used for enforcing standard text data inputs.

* **boolean** – Used for enforcing strict true or false logical values.

* **number** – Represents both standard integer and double numerical values interchangeably.

* **Functions** – You can actively define function props utilizing a standard arrow syntax to dictate required parameters and exact return types.

* Functions that intrinsically do not return anything should be explicitly typed as returning `void`.

* You can also rigidly specify functions to strictly return a `number` or a `string`.

### Complex Data Types

* **Objects** – You can forcefully pass complex, multi-layered object structures as props.

* Objects can be quickly defined inline utilizing standard curly braces (e.g., specifying `fieldOne` as a `string`).

* **Custom Interfaces** – You can effectively create distinct, dedicated interfaces, such as a `Person` interface purposefully containing `firstName` and `lastName` strings, and safely assign that entire interface as the target data type.

```tsx
// Person Interface
// Defines the structure for a user object with first and last name properties.
interface Person {
    firstName: string;
    lastName: string;
}

// Component Props Interface
// Specifies both primitive and complex data types required by the parent component.
interface Props {
    text: string;
    isActive: boolean;
    age: number;
    onClick: () => void;
    user: Person;
    config: { fieldOne: string };
}
```

* *Note:* Adding all of these as props directly to your component interface makes them strictly required, fundamentally forcing you to pass them in during UI rendering to successfully avoid compilation errors.

---
