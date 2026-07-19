# TypeScript Programming Language

## Version 1

This cheat sheet provides a comprehensive overview of TypeScript, from basic types and type inference to advanced concepts like generic, object literal types, and literal types.

---

### 1. What is TypeScript?

TypeScript is a superset of JavaScript that adds static type-checking to the language.

- **Static Type-Checking** – TypeScript checks for type errors during development (compile-time) rather than at runtime.
- **Superset of JS** – All valid JavaScript code is technically valid TypeScript code, but TypeScript adds strictly typed features.
- **Compilation** – The TypeScript compiler (`tsc`) converts TypeScript code down to plain JavaScript, removing all type-related syntax, as browsers only understand JavaScript.
- **Why Use It?**
  - Catches bugs related to type errors early.
  - Makes refactoring code much easier and safer.
  - Provides excellent IntelliSense (autocomplete) in code editors.

---

### 2. Basic Types

TypeScript includes all primitive types from JavaScript, allowing you to explicitly type variables.

- **string** – Text values.
- **number** – Numeric values (integers, floats, etc.).
- **boolean** – `true` or `false`.
- **null** – Represents the intentional absence of any object value.
- **undefined** – Represents a variable that has not been assigned a value.

```typescript
let username: string = "kyle";
let age: number = 25;
let isActive: boolean = true;
```

---

### 3. Type Inference

TypeScript is exceptionally smart and can automatically infer the type of a variable based on the assigned value.

- You don't always need to explicitly declare the type.
- This is useful for writing cleaner code with less overhead.

```typescript
// TypeScript infers 'supportAIlogs' is a string
let supportAIlogs = "Error on line 42";
```

---

### 4. The `any` Type

The `any` type allows a variable to be of literally any type, essentially bypassing the TypeScript compiler.

- **Use Case** – Useful when migrating old JavaScript codebases to TypeScript where types are hard to define immediately.
- *Warning:* Using `any` removes all type safety and confidence in your codebase. Avoid using it when writing new TypeScript code.

```typescript
let systemPrompt: any = "Start sequence";
systemPrompt.someBogusFunction(); // No error thrown, but likely will crash at runtime
```

---

### 5. Functions in TypeScript

Functions are where TypeScript truly shines, allowing you to explicitly type parameters and return values.

#### Typing Parameters

You must always explicitly define the types for function parameters because TypeScript cannot infer them.

```typescript
function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}
```

#### Inferring vs. Explicit Return Types

- **Inferred Returns** – Let TypeScript guess the return type. *Recommended for internal functions.*
- **Explicit Returns** – Explicitly define what the function should return. *Recommended for functions exported for external use (e.g., in libraries) or complex functions.*

#### The `void` Type

The `void` type is specifically used for functions that do not return any value (not even `undefined`).

```typescript
function logMessage(msg: string): void {
    console.log(msg);
}
```

#### Optional Parameters

You can make function parameters optional by adding a `?` after the parameter name.

- Optional parameters must always come *after* required parameters.
- An optional parameter implicitly includes `| undefined` in its type.

```typescript
function greet(name: string, title?: string) {
    if (title) {
        return `Hello, ${title} ${name}`;
    }
    return `Hello, ${name}`;
}
```

#### Default Parameters

Assigning a default value to a parameter automatically makes it optional and allows TypeScript to infer its type.

```typescript
// 'promptLength' is inferred as a number and is optional
function estimateTime(promptLength = 100) {
    return promptLength * 0.001;
}
```

---

### 6. Type Aliases

Type aliases allow you to create custom names for types, making complex types easier to read and reuse.

- Best practice: Use PascalCase (capitalizing every word) for type names.

```typescript
type Name = string;

// Function type alias
type SupportResponse = (name: string) => string;
```

---

### 7. Importing Types

When importing type aliases from other files, use `import type` to ensure the type code is completely removed during compilation, reducing bundle size.

```typescript
import type { UserType } from "./userTypes";
```

---

### 8. Unions

Unions allow a variable to hold more than one specific type. Use the pipe `|` symbol to define multiple types.

```typescript
let userId: string | number;
userId = 123; // Valid
userId = "user_456"; // Valid
```

---

### 9. Type Narrowing

Type narrowing is the process of reducing a union type to a single, specific type.

- This allows you to safely use methods specific to that type.
- Often done using standard JavaScript checks like `typeof`.

```typescript
function processId(id: string | number) {
    if (typeof id === "string") {
        // id is narrowed to string here
        return id.toLowerCase();
    }
    // id is narrowed to number here
    return id * 2;
}
```

---

### 10. Literal Types

Literal types allow you to define a variable not just by a broad type (like `string`), but by a specific, exact value.

```typescript
let direction: "north";
direction = "north"; // Valid
// direction = "south"; // Error
```

#### Union of Literal Types

Very useful for defining hard-coded sets of allowed values.

```typescript
export type Priority = "low" | "medium" | "high" | "critical";

function setPriority(level: Priority) {
    switch (level) {
        case "low": return 0;
        case "high": return 2;
    }
}
```

#### Template Literal Types

You can combine literal types using template string syntax to create powerful custom unions.

```typescript
type LogLevel = "info" | "warn" | "error";
// Results in: "info: string" | "warn: string" | "error: string"
type LogMessage = `${LogLevel}: string`;
```

*Warning:* Avoid creating overly complex template literal unions (e.g., combinations of many large unions), as this can severely slow down the TypeScript compiler.

---

### 11. Arrays

Defining arrays in TypeScript is straightforward. Add `[]` to the end of a type.

```typescript
let ratings: number[] = [4, 5, 3];
let userNames: string[] = ["Alice", "Bob"];

// Array of strings or numbers
let mixedData: (string | number)[] = [1, "two", 3];
```

#### Heterogeneous Arrays

Arrays can hold multiple types, often relying on unions.

```typescript
let comments: (string | number)[] = ["Great!", 123, "Nice"];
```

#### The Evolving `any` Array

If you initialize an array without defining its type, it starts as an `any[]`. As you push values into it, TypeScript attempts to evolve and infer its type based on those values. *Note:* It's usually better to explicitly type an array upon creation.

```typescript
let data = []; // Type: any[]
data.push(42); // Evolves to: number[]
data.push("test"); // Evolves to: (number | string)[]
```

---

### 12. Rest Parameters

Rest parameters allow a function to accept any number of arguments as an array. In TypeScript, always explicitly type the rest parameter as an array.

```typescript
function formatLabels(...labels: string[]) {
    return `Labels: ${labels.join(", ")}`;
}
```

---

### 13. Object Literal Types

Object types define exactly which properties an object should have and what their types are.

- This provides amazing IntelliSense and error checking for object structures.

```typescript
export type Mail = {
    from: string;
    to: string;
    subject: string;
    body: string;
    urgent: boolean;
};
```

#### Optional Properties

You can mark object properties as optional using a `?`.

```typescript
type User = {
    name: string;
    age: number;
    cape?: boolean; // Type is boolean | undefined
};
```

#### Handling Extra Properties

TypeScript ensures you pass at least the required properties to a function expecting an object.

- However, if you pass an object literal *inline*, TypeScript will throw an error if you include properties not defined in the type, helping catch typos.

```typescript
type Spaceship = { name: string; speed: number };
function fly(ship: Spaceship) { ... }

// Works:
const falcon = { name: "Falcon", speed: 100, weapons: true };
fly(falcon); 

// Error (weapons is an extra property):
fly({ name: "Falcon", speed: 100, weapons: true });
```

---

### 14. Discriminated Unions

A powerful pattern for unions based on objects. Each object in the union must have a hard-coded property (the "discriminant", often named `kind` or `type`) with a unique literal value.

- Allows TypeScript to automatically narrow the type based on the discriminant property.

```typescript
type InternalAddress = { kind: "internal"; firstName: string; lastName: string };
type ExternalAddress = { kind: "external"; username: string; domain: string };

type Address = InternalAddress | ExternalAddress;

function printAddress(addr: Address) {
    if (addr.kind === "internal") {
        // Narrowed to InternalAddress
        console.log(addr.firstName); 
    } else {
        // Narrowed to ExternalAddress
        console.log(addr.username);
    }
}
```

---

### 15. Dynamic Object Keys

Sometimes you want an object to allow any string as a key, but strictly enforce the type of the value.

#### Index Signature Syntax

```typescript
// Keys must be strings, values must be booleans
type MailPreferences = {
    [key: string]: boolean; 
};
```

#### Record Utility Type

The `Record` type is an alternative, often cleaner, way to define dynamic object keys.

```typescript
// Exactly the same as the Index Signature above
type MailPreferences2 = Record<string, boolean>;
```

#### Combining Required and Dynamic Keys

You can enforce specific required properties alongside dynamic ones.

```typescript
type FormData = {
    email: string;
    password: string;
    // Any other string key maps to a boolean or string
    [key: string]: boolean | string; 
};
```

---

### 16. Sets and Maps

TypeScript supports typing JavaScript's `Set` and `Map` collections using angle brackets `<Type>`.

#### Sets

A collection of unique values.

```typescript
// Explicitly typed Set
const uniqueNames = new Set<string>();
uniqueNames.add("Alice");

// Inferred Set
const numbers = new Set([1, 2, 3]); // Type: Set<number>
```

#### Maps

A collection of key-value pairs where keys can be of any type.

```typescript
// explicitly defined map: Key is string, Value is number
const fileSizes = new Map<string, number>();
fileSizes.set("document.txt", 1024);
```

---

## Version 2

Hey there, my friend! Welcome to the TypeScript side of things. When we're deep in the trenches debugging full-time and building lightning-fast GUIs for systems written in Rust—whether that's with React, Svelte, or Tauri—efficiency is everything. Having a rock-solid type system makes that sustainable development loop so much smoother. It's honestly just like watching the World Cup finals this weekend; a team needs a solid defense to win, and TypeScript is exactly that defensive line for your web stack. Let's dive right into this comprehensive TypeScript guide so you can stay as productive as possible.

---

### Introduction to TypeScript

- **TypeScript** – A superset of JavaScript that includes all JavaScript features while adding static typing on top.

- **Compilation** – TypeScript uses a compiler (`tsc`) to check for correctness and strip out all type-related code, outputting standard JavaScript that browsers can understand.

- **Runtime Behavior** – TypeScript is a static type-checking language and does not actually do anything at runtime.

- **Primary Benefit** – Beyond catching type errors, it makes refactoring large codebases significantly easier and provides excellent IntelliSense autocomplete in the editor.

Note: All TypeScript code is not inherently valid JavaScript code since the types must be compiled away first, but all JavaScript code is valid TypeScript code.

---

### Basic Types and Inference

- **Primitive Types** – Built-in types include `string`, `number`, `boolean`, `null`, and `undefined`.

- **Type Inference** – TypeScript is smart enough to automatically assume the correct type for a variable 95 to 99% of the time based on its value without needing explicit declarations.

- **The `any` Type** – A type that can literally be anything, essentially skipping type checking entirely and treating the variable exactly like loosely typed JavaScript.

- Using `any` removes type safety and should generally be avoided when writing new code from scratch.

- It is primarily useful when incrementally migrating an older JavaScript codebase to TypeScript.

```typescript
let supportAILogs = "Server started";
```

---

### Functions

- **Parameters** – You must explicitly type function parameters because TypeScript has no way to infer them automatically.

- **Return Types** – You define the return type immediately after the parameter parentheses using a colon.

- TypeScript can usually infer function return types automatically based on what the function returns.

- Inferred return types are often more accurate and specific, leading to less typing.

- Explicit return types are best when writing exported library code or complex functions to ensure strict, unbreakable contracts.

- **The `void` Type** – Specifically used for functions that return absolutely nothing at all.

- **Optional Parameters** – Added using a question mark `?` after the variable name, allowing the function to be called without providing that specific argument.

- Optional parameters will automatically have `undefined` added to their union type.

- They must always be placed at the very end of the function definition.

- **Default Parameters** – Values directly provided in the parameter list.

- When a default value is set, the parameter becomes optional implicitly, and TypeScript can automatically infer the variable's type.

- **Rest Parameters** – A JavaScript feature that gathers multiple arguments into an array, which in TypeScript must always explicitly be typed as an array.

```typescript
function calculateCost(requests: number, tier?: string): number {
    if (tier === "pro") return requests * 0.05;
    if (tier === "enterprise") return requests * 0.03;
    return requests * 0.1;
}
```

---

### Custom Types and Aliases

- **Type Alias** – Created using the `type` keyword followed by a capitalized name, storing specific type information for easy reuse.

- **Type Imports** – When importing types from other files, use `import type` to ensure the imported code is completely removed from the final compiled JavaScript bundle.

- **Function Types** – Written using an arrow syntax, mapping parameter types to a specific return type.

```typescript
export type SupportResponse = (name: string) => string;
```

---

### Unions and Narrowing

- **Union Types** – Created using the pipe symbol `|`, allowing a variable to hold one of multiple different specified types.

- **Type Narrowing** – The practice of checking a union's `typeof` value inside an `if` block to narrow it down to a specific type, allowing safe access to type-specific methods like `.toLowerCase()`.

- **Literal Types** – Defining a type as an exact, specific value rather than a generic primitive.

- **Literal Unions** – Combining multiple literal types together, which is incredibly useful for switch cases.

- **Superset Unions** – Combining specific literal types with their wider primitive type, which retains editor autocomplete for the specific values while accepting any value of the base type.

- **Template Literal Types** – Creating dynamic string types by combining template literals with other unions, automatically mapping out every possible permutation.

Note: Creating excessively large or hyperspecific template literal unions with infinite combinations can negatively impact your editor's performance.

```typescript
type Priority = "low" | "medium" | "high" | "critical";
type LogLevel = "info" | "warn" | "error";
type LogMessage = `${LogLevel}: ${string}`;
```

---

### Arrays, Sets, and Maps

- **Array Syntax** – Defined by appending brackets to a type or by using the built-in generic syntax.

- **Heterogeneous Arrays** – Arrays that hold multiple different types, defined by wrapping a union in parentheses before the array brackets.

- **Evolving Arrays** – An un-typed empty array defaults to an `any` array, but its type will dynamically evolve and narrow based on the actual values pushed into it over time.

- **Sets** – Defined using generic syntax to hold unique values of a specific type, automatically preventing duplicates.

- **Maps** – Defined using generic syntax with two specific types to enforce structures for both keys and values.

```typescript
const ratings: (string | number)[] = [1, "five", 3];
const uniqueNames = new Set<string>();
const userMap = new Map<string, number>();
```

---

### Objects

- **Object Literal Types** – Defined with brackets containing strict key-type pairs to enable robust autocomplete across the codebase.

- **Excess Property Checks** – TypeScript allows passing objects with extra properties to a function provided the minimum required properties exist, but if the object is passed as an inline literal, strict checking will trigger an error to catch potential typos.

- **Optional Properties** – Added with a `?`, meaning the key can be entirely omitted from the object.

- **Empty Objects** – An empty object type represents any value except `null` and `undefined`, meaning it almost always must be explicitly typed to be useful.

- **Discriminated Unions** – A powerful union of multiple objects where each object contains a hard-coded literal property used as a discriminator, allowing TypeScript to instantly narrow down the object's shape based on that single key.

- **Dynamic Properties** – Defined with an index signature to allow any dynamic key of a certain type to map to a specific value type.

- The utility `Record<string, boolean>` is an alternative generic definition that accomplishes the exact same thing.

- **PropertyKey** – A built-in TypeScript type representing all valid standard object keys, specifically `string | number | symbol`.

```typescript
export type Mail = {
    from: string;
    to: string;
    subject: string;
    body: string;
    urgent: boolean;
    cc?: string[];
};

type MailPreferences = {
    [key: string]: boolean;
};
```

---

### Immutability and Modifiers

- **Readonly Modifier** – Placed directly before an object property declaration to prevent its value from ever being reassigned.

- **`as const`** – Applied to the end of a value, it instantly converts generic primitive types to exact literal types and permanently freezes arrays or nested objects so they become completely immutable and deeply read-only.

- **`Object.freeze`** – A built-in JavaScript method that makes an object compile-time immutable at the top level, though it is not as powerful as `as const` for deep, nested immutability.

- **`satisfies` Operator** – Ensures an object strictly matches a specific type structure without actually changing or artificially widening its inferred literal type.

```typescript
type Person = { name: string };
const admin = { name: "Kyle", age: 30 } as const satisfies Person;
```

---

## Version 3

### TypeScript

#### INTRODUCTION & CONCEPTS

##### The Superset Philosophy

- **TypeScript** – A programming language that is fundamentally based on JavaScript and is continuously growing in massive popularity.

- **Superset** – TypeScript is often described accurately as a superset of JavaScript, meaning every valid piece of JavaScript code you write is already inherently available and valid in TypeScript.

- **No Reinvention** – TypeScript does not reinvent the core JavaScript language; it does not magically introduce new native features like new loops, classes, modules, callbacks, or arrow functions.

- **Precise Development** – The primary goal is to allow developers to write JavaScript in a much more precise manner, drastically reducing the amount of errors encountered natively during runtime.

- *Note:* It is highly recommended to build a solid foundation in standard JavaScript before jumping headfirst into TypeScript.

##### The Type System & Catching Errors

- **Editor Integration** – By declaring strict types, errors are caught and displayed immediately via squiggly lines in your favorite editor (like VS Code) while you are actively typing out the code.

- **The `any` Keyword** – A special, highly permissive type that effectively disables type checking for a specific variable.

- Using `any` on absolutely everything defeats the entire purpose of adopting the language, much like wrapping all your Rust code in an `unsafe` block without a good reason.

```typescript
// We explicitly type the 'user' parameter using an interface to guarantee the structure of our incoming data.
// Why: If this were plain JS, passing a string or a partial object would fail silently 
// at compile time and inevitably cause a runtime crash. TypeScript catches this directly in the editor.
interface User {
    id: number;
    username: string;
    isActive: boolean;
}

function authenticateUser(user: User): void {
    if (user.isActive) {
        console.log(`Authenticating ${user.username}...`);
    }
}

// Using 'any' is generally considered an anti-pattern unless you are rapidly migrating 
// un-typed legacy code or dealing with completely unpredictable third-party API payloads.
// Why: It turns off the compiler's strict safety checks, removing the core benefits of TypeScript.
let legacyData: any = "This could be anything";
legacyData = 42;
```

---

#### COMPILATION & EXECUTION

##### The Compilation Process

- **Transpilation** – All the code that you write in TypeScript is eventually compiled directly down into standard JavaScript.

- **Error Forgiveness** – Even if your editor is yelling at you with aggressive squiggly lines indicating TypeScript errors, you are still actively allowed to compile that code into JavaScript.

- **Execution** – The resulting compiled JavaScript code might inherently run with errors, but it will still attempt to execute in the environment.

- **Project Scale** – TypeScript is not strictly compulsory or necessary if your project is incredibly small or if individual files only contain five to ten lines of code.

- *Warning:* While TypeScript adds a rigorous safety net, it is not the ultimate way to completely remove JavaScript's quirky behaviors; your compiled output might still throw you off if you willfully ignore the compiler's warnings.

```typescript
// We define a strict return type of 'number' to ensure the function contract is permanently upheld.
// Why: In larger UI frameworks like React or Svelte, ensuring component props or state derivations 
// return exact types prevents cascading layout or logical failures down the component tree.
function calculateUIOffset(padding: number, margin: number): number {
    return padding + margin;
}

// Example of TypeScript's error forgiveness philosophy:
// If you intentionally wrote: calculateUIOffset("10", 5); 
// The editor immediately throws a type error, but the TS compiler will STILL emit the JS file by default.
// Why: TypeScript assumes you might be incrementally migrating an old JavaScript codebase and doesn't 
// hard-block your build process unless you explicitly configure your 'tsconfig.json' to prevent it 
// (e.g., by enabling the 'noEmitOnError' flag).
```

---
