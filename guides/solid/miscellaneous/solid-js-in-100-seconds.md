# Solid.js in 100 Seconds

Solid is a declarative JavaScript framework for building fast UIs with maximum control over reactivity. It was created by Ryan Carniato in 2018 and is loved by developers because it's both pragmatic and extremely performant.

On the surface, it shares many similarities with React. Components are JavaScript functions that return JSX for the UI. However, unlike React, there's no Virtual DOM. It uses a compiler, more like Svelte, that converts your code into vanilla JavaScript to bring you as close to the DOM as possible. The framework itself only weighs 7 kilobytes and it completely crushes runtime performance benchmarks without the need for any extra magic or weird hacks in your code.

But most importantly, it's truly reactive. A function component is only called once, which means you can do unheard-of things like use `setInterval` predictably at the top level. Data that changes, or state, is managed with the `createSignal` primitive, which returns a getter and setter. The framework will observe this data and surgically update its exact location in the DOM when it changes, instead of re-rendering the entire component again. It's truly reactive.

To get started, generate a new Solid project. It uses Vite as the build tool and should look very familiar if you've ever used React. Define a component as a plain JavaScript function. Now, when you define the UI with JSX, you actually get a real DOM element instead of some weird framework abstraction.

To add reactive state to a component, use the `createSignal` function. It provides a getter and setter, and notice how the getter is a function—this allows the framework to observe the current value reactively. We can easily create derived state by simply defining another function based on the original signal, and it also provides a function to memoize the return value of expensive computations.

In some cases, you may want to run code when your data changes. For that, `createEffect` allows you to run side effects. Any signals referenced in the body of the function will automatically be subscribed to, to rerun the side effect whenever the value changes. Solid also provides `onMount` and `onCleanup` functions that tap into the beginning and end of the component lifecycle.

The framework also goes out of its way to make JSX more developer-friendly. For example, it has a `<Show>` component to handle conditional logic, and the `<For>` component to simplify loops over a collection of items. When it comes to collections, it also provides a `createStore` function that can easily handle nested reactivity. It supports custom directives with the `use` keyword, which is a highly efficient way to attach custom behaviors to different elements. Plus, it has everything else you would expect in a modern framework, like lazy loading, context, SSR support, and so on.

This has been Solid in 100 seconds. Hit the like button and subscribe if you want to see more short videos like this. Thanks for watching, and I will see you in the next one.
