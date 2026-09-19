# Hooks in React.js

---

## Version 1

* **useState**
  * Adds state to functional components.
  * Storing and updating component-level state (e.g., form inputs, toggle buttons).

* **useEffect**
  * Performs side effects (data fetching, subscriptions, DOM updates).
  * Fetching data from an API, setting up event listeners, cleaning up subscriptions.

* **useContext**
  * Passes data through the component tree without props drilling.
  * Managing global state (e.g., theme, user authentication, language).

* **useReducer**
  * Manages complex state logic with a reducer function.
  * Complex state management (e.g., shopping carts, todo lists, form wizards).

* **useCallback**
  * Memoizes callbacks to prevent unnecessary re-renders.
  * Optimizing performance by memoizing callbacks passed as props to child components.

* **useMemo**
  * Memoizes expensive function calls to avoid re-computations.
  * Optimizing performance by memoizing expensive calculations or transformations.

* **useRef**
  * Creates a mutable reference that persists across re-renders.
  * Accessing DOM elements, storing mutable values that don't trigger re-renders.

* **useLayoutEffect**
  * Like useEffect, but fires synchronously after DOM mutations.
  * Working with DOM elements immediately after they're rendered (e.g., measuring, positioning).

* **useDebugValue**
  * Adds labels to custom hooks in React DevTools for debugging.
  * Improving the debugging experience for custom hooks.

---

*Chetan Mahajan* (<www.developerupdates.com>)

**Are you looking for Frontend Developer Job?**
If yes, Check the link in bio to get Interview kit.

---

## Version 2

Created by Zee Dzirimal | Senior Staff Frontend Developer

Here is the complete list of React hooks from the cheatsheet:

| Hook Name                  | Description                                                                                  |
| :------------------------- | :------------------------------------------------------------------------------------------- |
| **`useState`**             | – Stores and updates local component state.                                                  |
| **`useEffect`**            | – Runs side effects after rendering (e.g., fetching data, setting up listeners).             |
| **`useContext`**           | – Consumes a value from a React Context without a `<Context.Consumer>`.                      |
| **`useReducer`**           | – Manages complex state logic using a reducer function.                                      |
| **`useCallback`**          | – Memoizes a function so it's stable between renders unless dependencies change.             |
| **`useMemo`**              | – Memoizes a computed value (for expensive calculations).                                    |
| **`useRef`**               | – Keeps a mutable reference (often for DOM nodes or previous values).                        |
| **`useImperativeHandle`**  | – Customizes what a parent gets when it uses a ref with `forwardRef`.                        |
| **`useLayoutEffect`**      | – Like useEffect, but runs synchronously after the DOM updates (for measurements or layout). |
| **`useDebugValue`**        | – Labels custom hook values in React DevTools for easier debugging.                          |
| **`useId`**                | – Creates a unique, stable ID, great for accessibility or keys.                              |
| **`useTransition`**        | – Marks a state update as non-urgent to keep the UI responsive.                              |
| **`useDeferredValue`**     | – Defers updating a slow or expensive value to improve responsiveness.                       |
| **`useSyncExternalStore`** | – Safely reads and subscribes to external stores (Redux, Zustand, etc.).                     |
| **`useInsertionEffect`**   | – Runs before DOM mutations, mainly for injecting styles in CSS-in-JS libraries.             |
| **`use`**                  | – Suspends while reading async values, contexts, or promises directly.                       |
| **`useActionState`**       | – Handles state updates from React 19 server actions (e.g., form submissions).               |
| **`useOptimistic`**        | – Temporarily shows optimistic UI before the real server response arrives.                   |
| **`useFormStatus`**        | – Provides live form status (`pending`, `success`, etc.) during submission.                  |
| **`useFollowMe`**          | – Follow me for more custom hooks, tips, and React learning! *(Promotional/Self-reference)*  |

---

## Version 3

**Version:** v1.0.0  
**By:** Oliver ALR

> Hooks are the modern way we write components and state management. This allows us to build and architect modern and faster applications based completely on functional components.

---

## React.useState()

**Description:** Change the state of the initial value.

```jsx
const Component = () => {
  const [number, setNumber] = useState(1);

  return(
    <div>
      <h1>{number}</h1>
      <button onClick={(actual) => setNumber((actual + 1))}>
        Increase
      </button>
    </div>
  );
};
```

## React.useEffect()

**Description:** Runs as a side effect after DOM rendering. An array of dependencies is needed as a parameter.

```jsx
const Component = () => {
  const [number, setNumber] = useState(1);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    setLoad(false);
  }, [load, setLoad]);

  return(
    <div>
      <span> {load ? "Loading..." : ""} </span>
      <div>
        <h1>{number}</h1>
        <button onClick={(actual) => setNumber((actual + 1))}>
          Increase
        </button>
      </div>
    </div>
  );
};
```

## React.useReducer()

**Description:** Receives a state and an action in order to return any of the expected state changes.

```jsx
const reducer = (state, action) => {
  if (action.state == 'increase') {
    return state + 1;
  } else if (action.state == 'decrease') {
    return state - 1;
  } else {
    return state;
  }
}
```

*Main component dispatches the status object and calls the reducer.*

```jsx
const Component = () => {
  const [value, dispatch] = useReducer(reducer, 1);

  return(
    <div>
      <h1>{value}</h1>
      <button onClick={() => dispatch({ state: 'increase' })}>
        Click to Add
      </button>
    </div>
  );
};
```

## React.useContext()

**Description:** It's used for prop drilling purposes, this helps us to pass any value through the entire component tree.

```jsx
import colors from "./colors.json";
import App from "./App";

const ColorContext = createContext();

export const GlobalTheme = () => {
  return(
    <ColorContext.Provider value={colors}>
      <App />
    </ColorContext.Provider>
  )
}
```

```jsx
export const SomeHome = () => {
  const context = useContext(colors);

  return(
    <div>
      <header />
      { context.img ? <img src={colors.img} /> : <h1>No colors</h1> }
      <main />
      <body />
    </div>
  );
};
```

---

## React.useMemo()

**Description:** Will only recompute the memoized value when one of the dependencies has changed. This optimization helps to avoid expensive calculations on every render.

```jsx
const fibonacci = n => {
  if (n <= 1) {
    return 1;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const MemoComponent = () => {
  const [num, setNum] = useState(1);
  const fib = useMemo(() => fibonacci(num), [num]);

  return(
    <div>
      <h1>useMemo Example </h1>
      <h2>
        Fibonacci of {num} is {fib}
      </h2>
      <button onClick={() => setNum(num + 1)}>++</button>
    </div>
  );
};
```

## React.useCallback()

**Description:** Will return a memoized version of the callback that only changes if one of the dependencies has changed. This is useful when passing callbacks to optimized child components that rely on reference equality to prevent unnecessary renders.

```jsx
const FunctionsCounter = new Set()

const Counter = () => {
  const [count, setCount] = useState(0);
  const [otherCounter, setOtherCounter] = useState(0);

  // useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)

  const increment = useCallback(() => {
    setCount(count + 1)
  }, [count])

  const decrement = useCallback(() => {
    setCount(count - 1)
  }, [count])

  const incrementOtherCounter = useCallback(() => {
    setOtherCounter(otherCounter + 1)
  }, [otherCounter])

  FunctionsCounter.add(increment)
  FunctionsCounter.add(decrement)
  FunctionsCounter.add(incrementOtherCounter)

  console.log(FunctionsCounter.size)

  return (
    <div>
      Count: {count}
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={incrementOtherCounter}>Increase Other Counter</button>
    </div>
  )
}
```

## React.useRef()

**Description:** Allow us to hold an actual value called "reference value" and would be used later inside a component.

```jsx
const Component = () => {
  const [value, setValue] = useState(5);
  const { element } = useRef();

  element.current = value;

  return(
    <div>
      <h1>{value}</h1>
    </div>
  );
};
```

---

## Tips for custom Hooks

### Use the basic theory

Build a new entire hook using basic components like `useState`, `useEffect` and `useContext`.

### Build on top of your state architecture

Create it just if you have in mind which states and components need it.

### Wrap everything inside a function

It's easier to export and import through the entire application.

---
**Follow on:**  
🐦 [@theoliveralr](https://twitter.com/theoliveralr)  
🐙 [OliverALR](https://github.com/OliverALR)

---

## Version 4

A concise reference for the most common React Hooks and patterns.

---

## Table of Contents

* [Hooks in React.js](#hooks-in-reactjs)
  * [Version 1](#version-1)
  * [Version 2](#version-2)
  * [Version 3](#version-3)
  * [React.useState()](#reactusestate)
  * [React.useEffect()](#reactuseeffect)
  * [React.useReducer()](#reactusereducer)
  * [React.useContext()](#reactusecontext)
  * [React.useMemo()](#reactusememo)
  * [React.useCallback()](#reactusecallback)
  * [React.useRef()](#reactuseref)
  * [Tips for custom Hooks](#tips-for-custom-hooks)
    * [Use the basic theory](#use-the-basic-theory)
    * [Build on top of your state architecture](#build-on-top-of-your-state-architecture)
    * [Wrap everything inside a function](#wrap-everything-inside-a-function)
  * [Version 4](#version-4)
  * [Table of Contents](#table-of-contents)
  * [Rules When Using Hooks](#rules-when-using-hooks)
  * [useState – Local State](#usestate--local-state)
  * [useEffect – Side Effects](#useeffect--side-effects)
  * [Solving Infinite Loops with useEffect](#solving-infinite-loops-with-useeffect)
    * [Cause 1: No dependency array](#cause-1-no-dependency-array)
    * [Cause 2: States updating each other](#cause-2-states-updating-each-other)
    * [Cause 3: Using an object state](#cause-3-using-an-object-state)
  * [useMemo – Memoize a Value](#usememo--memoize-a-value)
  * [useCallback – Memoize a Callback](#usecallback--memoize-a-callback)
  * [useContext – Context \& Provider/Consumer](#usecontext--context--providerconsumer)
  * [useReducer – Reducers to Manage State](#usereducer--reducers-to-manage-state)
  * [Custom Hooks](#custom-hooks)
  * [Examples of Hooks to Access the Browser API](#examples-of-hooks-to-access-the-browser-api)
    * [Persist a State in Local Storage](#persist-a-state-in-local-storage)
    * [Get an Element's Size](#get-an-elements-size)
    * [Get the User's Geolocation](#get-the-users-geolocation)
  * [Common Problems \& Solutions](#common-problems--solutions)
    * [Getting the current state in async code](#getting-the-current-state-in-async-code)

---

## Rules When Using Hooks

* Must only be used in **function components**.
* Only at component **top-level** (not inside `if`, loops, or nested functions).
* No `return` before any hook.
* Custom hooks **must start with `use`**.

---

## useState – Local State

```jsx
const [name, setName] = useState('initial value');

// Update with a new value
setName('new value');

// Or using a function that receives the previous value
setName((value) => 'new ' + value);
```

**Lazy initialization** – the initializer is evaluated only on the first render:

```jsx
const [value, setValue] = useState(() => computeValue());
```

---

## useEffect – Side Effects

```jsx
// Runs only once when the component mounts (empty dependencies)
useEffect(() => {
  doSomething();
}, []);

// Runs whenever `value` changes
useEffect(() => {
  doSomethingWith(value);
}, [value]);

// Cleanup (runs on unmount or before the next effect)
useEffect(() => {
  let timeout = setTimeout(doSomething, 5000);
  return () => clearTimeout(timeout);
}, []);
```

---

## Solving Infinite Loops with useEffect

### Cause 1: No dependency array

```jsx
// ❌ Runs on every render – infinite loop if it updates state
useEffect(() => {
  asyncFunction().then((res) => setValue(res));
});
```

**Solution:** always pass an array as the second parameter.

```jsx
useEffect(() => {
  // ...
}, []); // or with dependencies
```

### Cause 2: States updating each other

```jsx
// ❌ Infinite loop: first updates second, second updates first
useEffect(() => {
  setSecond(first * 3);
}, [first]);

useEffect(() => {
  setFirst(second / 2);
}, [second]);
```

**Solution:** track which value was updated by the user.

```jsx
const [updating, setUpdating] = useState(null);

useEffect(() => {
  if (updating === 'first') setSecond(first * 3);
}, [first, updating]);

useEffect(() => {
  if (updating === 'second') setFirst(second / 2);
}, [second, updating]);

// Usage
<button onClick={() => {
  setUpdating('first');
  setFirst(5);
}} />
```

### Cause 3: Using an object state

```jsx
// ❌ object changes on every effect trigger
const [object, setObject] = useState({ value: 'aaa', changes: 0 });

useEffect(() => {
  setObject({ ...object, changes: object.changes + 1 });
}, [object]); // depends on the whole object
```

**Solution:** watch only specific attributes.

```jsx
useEffect(() => {
  setObject({ ...object, changes: object.changes + 1 });
}, [object.value]); // watch only `value`
```

---

## useMemo – Memoize a Value

```jsx
const value = useMemo(() => {
  // Re-evaluated only when `param1` or `param2` change
  return expensiveOperation(param1, param2);
}, [param1, param2]);
```

---

## useCallback – Memoize a Callback

```jsx
// Returns a new function only when `param1` or `param2` change
const handleClick = useCallback(() => {
  doSomethingWith(param1, param2);
}, [param1, param2]);
```

**For dynamic lists – keep the same function reference:**

```jsx
const handleClick = useCallback((event) => {
  const button = event.target;
  const value = button.getAttribute('data-value');
  doSomethingWith(value);
}, []); // no dependencies → stable function

<ul>
  {objects.map((obj) => (
    <li key={obj.id}>
      <button data-value={obj.value} onClick={handleClick}>
        {obj.value}
      </button>
    </li>
  ))}
</ul>
```

---

## useContext – Context & Provider/Consumer

```jsx
const themeContext = createContext();

const ThemeProvider = ({ children, initialTheme = 'light' }) => {
  const [theme, setTheme] = useState(initialTheme);
  return (
    <themeContext.Provider value={[theme, setTheme]}>
      {children}
    </themeContext.Provider>
  );
};

// Usage
;<ThemeProvider initialTheme="dark">
  <Label>Hello</Label>
</ThemeProvider>
```

**Custom hook to consume context:**

```jsx
const useTheme = () => {
  const [theme, setTheme] = useContext(themeContext);
  // Add additional logic if needed
  return [theme, setTheme];
};

// Usage
const [theme, setTheme] = useTheme();
```

---

## useReducer – Reducers to Manage State

```jsx
const initialState = { value: 0 };

const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      // Must create a new state, not modify the current one!
      return { ...state, value: state.value + 1 };
    case 'set_to':
      return { ...state, value: action.value };
    default:
      throw new Error('Unhandled action');
  }
};

const [state, dispatch] = useReducer(reducer, initialState);

// Usage
<span>{state.value}</span>
<button onClick={() => dispatch({ type: 'increment' })} />
<button onClick={() => dispatch({ type: 'set_to', value: 42 })} />
```

---

## Custom Hooks

Used to extract common behavior (e.g., async requests):

```jsx
const useApiResult = (param) => {
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch('http://your.api?param=' + param)
      .then((res) => res.json())
      .then((result) => setResult(result));
  }, [param]); // add param as dependency

  return { result };
};

// Usage
const { result } = useApiResult('some-param');
```

---

## Examples of Hooks to Access the Browser API

### Persist a State in Local Storage

```jsx
const usePersistedState = (key, initialValue) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const existingValue = localStorage.getItem(key);
    if (existingValue !== null) {
      setValue(existingValue);
    }
  }, [key]);

  const setAndPersistValue = (newValue) => {
    setValue(newValue);
    localStorage.setItem(key, newValue);
  };

  return [value, setAndPersistValue];
};

// Usage
const [name, setName] = usePersistedState('name', 'John Doe');
```

### Get an Element's Size

```jsx
const useElementSize = (elementRef) => {
  const [width, setWidth] = useState(undefined);
  const [height, setHeight] = useState(undefined);

  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (entry.contentRect) {
          setWidth(entry.contentRect.width);
          setHeight(entry.contentRect.height);
        }
      }
    });

    resizeObserver.observe(elementRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [elementRef]);

  return [width, height];
};

// Usage
const div = useRef();
const [width, height] = useElementSize(div);

<div style={{ resize: 'both' }} ref={div} />
```

### Get the User's Geolocation

```jsx
const useGeolocation = () => {
  const [status, setStatus] = useState('pending');
  const [latitude, setLatitude] = useState(undefined);
  const [longitude, setLongitude] = useState(undefined);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (res) => {
        setStatus('success');
        setLatitude(res.coords.latitude);
        setLongitude(res.coords.longitude);
      },
      (err) => {
        console.log(err);
        setStatus('error');
      }
    );
  }, []);

  return { status, latitude, longitude };
};

// Usage
const { status, latitude, longitude } = useGeolocation();
```

---

## Common Problems & Solutions

### Getting the current state in async code

**Problem:** inside `setInterval`, the state value is stale.

```jsx
const [val, setVal] = useState(0);

useEffect(() => {
  setInterval(() => {
    setVal(val + 1); // val is always 0
  }, 1000);
}, []);
```

**Solution 1:** use the functional update form.

```jsx
useEffect(() => {
  setInterval(() => {
    setVal((val) => val + 1); // val always holds the current value
  }, 1000);
}, []);
```

**Solution 2:** use a ref to store the current value.

```jsx
const [val, setVal] = useState(0);
const valRef = useRef(val);

useEffect(() => {
  valRef.current = val;
}, [val]);

useEffect(() => {
  setInterval(() => {
    setVal(valRef.current + 1);
  }, 1000);
}, []);
```

---

> **Struggling with hooks?**  
> This cheat sheet summarises the most important patterns. Practice by building small projects and refer to the official React documentation for deeper explanations.

*Created by [@scastiel](https://twitter.com/scastiel)*
