# Application Performance Enhancer

Welcome to the **Application Performance Enhancer** collection. This directory contains detailed guides and reference documentation covering web performance, JavaScript/TypeScript execution, React optimizations, memory management, and low-level systems engineering.

---

## Performance Guides & Reference Material

### 1. [Web Performance & Bundle Size Optimization](file:///c:/code-projects/needle-daw/guides/application-performance-enhancer/web-performance-and-bundle-optimization.md)

Focuses on front-end web loading speed, Core Web Vitals, prefetching, assets caching, and application bundle size minimization.

- **Core Web Vitals & Auditing**: Largest Contentful Paint (LCP), First Input Delay (FID), Cumulative Layout Shift (CLS), Web Vitals Chrome extension, Unlighthouse.
- **Real-World Case Study (McMaster-Carr)**: Server-rendered HTML, prefetching HTML, CDN & Service Worker caching, inline critical CSS, fixed-size images, dependency injection.
- **Lazy Loading**: Delaying offscreen asset loads with native HTML `loading="lazy"`.
- **Bundle Size Minimization**: 14kB TCP rule, route-based code-splitting, Preact substitution, tree-shaking, Vite/Rollup minification, Electron executable bloat reduction.

---

### 2. [JavaScript & TypeScript Runtime Performance](file:///c:/code-projects/needle-daw/guides/application-performance-enhancer/javascript-and-typescript-performance.md)

Focuses on runtime execution speed, V8 engine internals, object creation overhead vs memory pooling, multi-threading, and benchmarking.

- **TypeScript Type Performance**: Avoiding slow recursive types (`DeepPartial`), tuple length decrement trick.
- **High-Performance JavaScript**: Object creation vs Object Store pooling, V8 Mark & Sweep GC.
- **Server & Game Loop Optimization**: Flame graphs, $O(n^2)$ collision algorithm optimization, allocation sampling, object pooling with ring buffers.
- **Multi-Threaded JavaScript**: Concurrency vs Parallelism, Node.js `worker_threads`, chunkifying CPU-bound workloads.
- **Shared Memory in Node.js**: CPU-bound worker threads, `SharedArrayBuffer` zero-copy memory sharing.
- **Benchmarking**: Scientifically measuring JavaScript performance.
- **Avoiding Premature Optimization**: Pragmatic optimization principles.

---

### 3. [React Performance & Optimization](file:///c:/code-projects/needle-daw/guides/application-performance-enhancer/react-performance-and-optimization.md)

Focuses on React rendering performance, state management, context optimizations, DevTools profiling, and the React Compiler.

- **Increasing Performance in React Apps**: `useRef` for mutable values across re-renders, dependency footprint auditing, list virtualization, React Profiler.
- **Maximizing Performance in React**: React DevTools Profiler deep-dive, Flamegraph vs Ranked chart, CPU throttling.
- **React Context Optimization**: `useCallback` & `useMemo` for context values, context splitting.
- **Fast React Context**: Ref-based fast context, pub/sub architecture, `useSyncExternalStore`, selector support, generic context creation.
- **Rendering Performance**: Parent-child re-render prevention with `React.memo` & `useCallback`.
- **React Compiler**: Fine-grained reactivity, automatic memoization, comparison with Svelte/Solid signals, enforcement of React rules.
- **List Optimization**: Key props, profiler analysis, `React.memo` shallow comparison, pure callbacks, virtualization.
- **React Profiler & React Scan**: Debugging Redux/component re-renders with DevTools Profiler, React Scan over-render monitoring tool.
- **Framework Benchmarks**: Actix + Yew (WASM) vs Express + React (Node/TS) SSR performance benchmark.

---

### 4. [Memory Management & Memory Leaks in JavaScript](file:///c:/code-projects/needle-daw/guides/application-performance-enhancer/memory-management-and-memory-leaks.md)

Focuses on JavaScript memory architecture, garbage collection, and diagnosing/fixing memory leaks.

- **Garbage Collection Fundamentals**: Primitive vs reference types, heap memory allocation, Chrome DevTools heap snapshots.
- **WeakMap and WeakSet**: Automatic key garbage collection in JavaScript.
- **Memory Leaks Explained**: System RAM allocation, reserved heap memory, browser tab leaks, DevTools heap sampling.
- **Memory Leaks in JavaScript (Part 1 & 2)**: Variable scoping, closure memory leaks, event listener cleanup, global variables, `setTimeout`/`setInterval` leaks, dangling DOM references.
- **Lexical Environment / Scope Sharing Leaks**: Lexical environment capture issues (`ArrayBuffer`), manual nullification, scope isolation, `WeakRef`.

---

### 5. [Algorithms, CPU & Systems Optimization](file:///c:/code-projects/needle-daw/guides/application-performance-enhancer/algorithms-cpu-and-systems-optimization.md)

Focuses on low-level systems engineering, algorithmic complexity, hardware cache alignment, and case studies.

- **Dynamic Programming**: Memoization (top-down) vs tabulation (bottom-up), overlapping subproblems, optimal substructure.
- **Timsort Algorithm**: Merge sort vs insertion sort, natural runs, merge space overhead, galloping mode, minrun calculation, formal verification 2015 bug.
- **Windows Task Manager Engineering**: Dave's Garage Win32 Task Manager design, paranoid singletons, CRT-free instant launch, single-trip kernel queries, flicker-free region clipping, low-memory mode.
- **CPU Alignment & Cache Lines**: Matrix row-major vs column-major traversal, cache hits vs cache misses.
- **GTA V Loading Time Reverse Engineering**: Reverse engineering GTA V 6-minute load time, single-thread CPU bottleneck, `strlen` inside `sscanf`, 63,000 item $O(n^2)$ deduplication array vs hash map, DLL injection hooks.
