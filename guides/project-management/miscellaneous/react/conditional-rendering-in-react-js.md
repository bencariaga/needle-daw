# Conditional Rending In React.js

Conditional rendering is the process of rendering different content according to state and situation. A component can render different JSX elements based on conditions.

---

## Table of Contents

- [Ternary Operator](#ternary-operator)
- [If/Else Statements](#ifelse-statements)

---

## Ternary Operator

### Syntax

```jsx
(condition) ? <Component1 /> : <Component2 />
```

### Example: Conditional Rendering in an Uncontrolled Component

```jsx
import { useState } from "react";

export function ConditionalRendering() {
  const [signedIn, setSignedIn] = useState(false);

  function handleSignIn() {
    setSignedIn(true);
  }

  function handleSignOut() {
    setSignedIn(false);
  }

  return (
    <div className="container-fluid">
      <nav className="d-flex justify-content-between p-2 mt-3">
        <div className="fs-5 fw-bold">Shopper.</div>

        {/* Conditional navigation links */}
        {signedIn === true ? (
          <div className="fs-5">
            <span className="mx-3">Home</span>
            <span className="mx-3">Shop</span>
            <span className="mx-3">Pages</span>
            <span className="mx-3">Blog</span>
          </div>
        ) : (
          <div></div>
        )}

        <div>
          {signedIn === true ? (
            <button onClick={handleSignOut} className="btn btn-danger">
              Signout
            </button>
          ) : (
            <button onClick={handleSignIn} className="btn btn-primary">
              Signin
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
```

---

## If/Else Statements

### Example: Conditional Rendering in a Controlled Component

```jsx
function Component(props) {
  if (props.key === value) {
    return <JSX></JSX>;
  }
  // ... other conditions
}
```

### Data Grid Example – Switching Between Grid and Card Layouts

```jsx
// custom-components/data-grid.jsx

export function DataGrid(props) {
  // GRID LAYOUT
  if (props.layout === "grid") {
    return (
      <div>
        <table className="table table-hover">
          <thead>
            <tr>
              {props.field.map((field) => (
                <th key={field}>{field}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {props.data.map((item) => (
              <tr key={item}>
                {Object.keys(item).map((key) => (
                  <td key={key}>{item[key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // CARD LAYOUT
  else if (props.layout === "card") {
    return (
      <div className="d-flex flex-wrap">
        {props.data.map((item) => (
          <div
            className="card m-2 p-2"
            style={{ width: '200px' }}
            key={item}
          >
            <div className="card-header">
              {item[Object.keys(item)[0]]}
            </div>
            <div className="card-body">
              <dl>
                <dt>{Object.keys(item)[1]}</dt>
                <dd>{item[Object.keys(item)[1]]}</dd>
              </dl>
            </div>
            <div className="card-footer">
              <button className="btn btn-warning bi bi-cart4 w-100">
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }
}
```

### Using the DataGrid Component

```jsx
import { useState } from "react";
import { DataGrid } from "./custom-components/data-grid";

function App() {
  const [layout, setLayout] = useState("grid");

  const data = [
    { Name: "Samsung TV", Price: 45000.44 },
    { Name: "Mobile", Price: 13000.44 }
  ];

  return (
    <div>
      <div>
        <select
          className="form-select w-25"
          onChange={(e) => setLayout(e.target.value)}
        >
          <option>Select Layout</option>
          <option value="grid">Grid</option>
          <option value="card">Card</option>
        </select>
      </div>

      <DataGrid
        layout={layout}
        fields={["Name", "Price"]}
        data={data}
      />
    </div>
  );
}
```

---

## useReducer – Global State

`useReducer` maintains a **global state**, also referred to as **Application State**.

### Key Concepts

- **Store** – The location where data is kept. A global location for the application.
- **State** – Used to access data from the store and provide it to the UI.
- **Reducer** – Comprises actions that identify changes in the UI and update the store.

### Application State Characteristics

Usually contains data from application start to end and is accessible to all sessions.

#### Features for Developers

| Feature            | Description                         |
| ------------------ | ----------------------------------- |
| **Predictable**    | State changes are deterministic     |
| **Extensible**     | Easy to add new features            |
| **Debuggable**     | Clear error tracking and debugging  |
| **Centralized**    | Single source of truth              |
| **Cross‑platform** | Works across different environments |

> **Note:** At large scale, these features are supported by a JavaScript library called **Redux**.

### Basic `useReducer` Setup

```jsx
import { useReducer } from "react";

const initialState = {
  // application-wide state
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'ACTION_TYPE':
      return { ...state, /* updated values */ };
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ...
}
```

---

> **Pro Tip:** For simple state updates, `useState` is sufficient. Use `useReducer` when:
>
> - You have complex state logic with multiple sub‑values.
> - The next state depends on the previous state.
> - You need a predictable state container for your application.
