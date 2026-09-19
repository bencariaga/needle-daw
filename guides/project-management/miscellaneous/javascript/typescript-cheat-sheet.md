# TypeScript Cheat Sheet

---

## Version 1

**Key points:** A TypeScript class has a few type-specific extensions to ES2015 JavaScript classes, and one or two runtime additions. These features are TypeScript-specific language extensions which may never make it to JavaScript with the current syntax.

---

### Creating an instance

```typescript
class ABC { ... }
const abc = new ABC()
```

### Parameters to the `new` ABC constructor

Parameters to the `new` ABC come from the constructor function.

### `private` x vs `#private`

* The `private` prefix is a type-only addition, and has no effect at runtime. Code outside of the class can reach into the item in the following case:

    ```typescript
    class Bag {
      private item: any
    }
    ```

* Vs `#private` which is runtime private and has enforcement inside the JavaScript engine that it is only accessible inside the class:

    ```typescript
    class Bag {
      #item: any
    }
    ```

### `this` in classes

The value of `this` inside a function depends on how the function is called. It is not guaranteed to always be the class instance which you may be used to in other languages.

You can use `this` parameters, use the bind function, or arrow functions to work around the issue when it occurs.

### Type and Value

Surprise, a class can be used as both a type or a value.

```typescript
const a: Bag = new Bag()
// Type      Value
```

So, be careful to not do this:

```typescript
class C implements Bag { }
```

---

### Common Syntax

```typescript
// Subclasses this class, Ensures that the class conforms to a set of interfaces or types
class User extends Account implements Updatable, Serializable {

  id: string;                       // A field
  displayName?: boolean;            // An optional field
  name!: string;                    // A trust me, it's there' field
  #attributes: Map<any, any>;       // A private field
  roles: ['user'];                  // A field with a default
  readonly createdAt = new Date()   // A readonly field with a default

  // The code called on 'new'
  constructor(id: string, email: string) {
    super(id);
    this.email = email;             // In strict: true this code is checked against the fields to ensure it is set up correctly
    // ...
  }

  // Ways to describe class methods (and arrow function fields)
  setName(name: string) { this.name = name }
  verifyName = (name: string) => { ... }

  // A function with 2 overload definitions
  sync(): Promise<{ ... }>
  sync(cb: (result: string) => void): void
  sync(cb?: (result: string) => void) { Promise<...> } // (Implementation signature)

  // Getters and setters
  get accountID() { ... }
  set accountID(value: string) { ... }

  // Private access is just to this class, protected allows to subclasses. Only used for type checking, public is the default.
  private makeRequest() { ... }
  protected handleRequest() { ... }

  // Static fields / methods
  static userCount = 0;
  static registerUser(user: User) { ... }

  // Static blocks for setting up static vars, 'this' refers to the static class
  static { this.#userCount = -1 }
}
```

### Generics

Declare a type which can change in your class methods.

```typescript
class Box<Type> {          // Class type parameter
  contents: Type
  constructor(value: Type) {
    this.contents = value; // Used here
  }
}

const stringBox = new Box("a package")
```

---

### Parameter Properties

A TypeScript specific extension to classes which automatically set an instance field to the input parameter.

```typescript
class Location {
  constructor(public x: number, public y: number) { }
}

const loc = new Location(20, 40);
loc.x // 20
loc.y // 40
```

### Abstract Classes

A class can be declared as not implementable, but as existing to be subclassed in the type system. As can members of the class.

```typescript
abstract class Animal {
  abstract getName(): string;
  printName() {
    console.log("Hello, " + this.getName());
  }
}

class Dog extends Animal { getName(): { ... } }
```

### Decorators and Attributes

You can use decorators on classes, class methods, accessors, property and parameters to methods.

```typescript
import {
  Syncable, triggersSync, preferCache, required
} from "myLib"

@Syncable
class User {
  @triggersSync()
  save() { ... }

  @preferCache(false)
  get displayName() { ... }

  update(@required info: Partial<User>) { ... }
}
```

---

## Version 2

### Key points

* CFA nearly always takes a union and reduces the number of types inside the union based on logic in your code.
* Most of the time CFA works inside natural JavaScript boolean logic, but there are ways to define your own functions which affect how TypeScript narrows types.

---

## If Statements

Most narrowing comes from expressions inside `if` statements, where different type operators narrow inside the new scope.

**`typeof` (for primitives)**

```typescript
const input = getUserInput() // input : string | number
if (typeof input === "string") {
  input // string
}
```

**`'property' in object` (for objects)**

```typescript
const input = getUserInput() // input : string | { error: ... }
if ("error" in input) {
  input // { error: ... }
}
```

**`instanceof` (for classes)**

```typescript
const input = getUserInput() // input : number | number[]
if (input instanceof Array) {
  input // number[]
}
```

**`type-guard` functions (for anything)**

```typescript
const input = getUserInput() // input : number | number[]
if (Array.isArray(input)) {
  input // number[]
}
```

---

## Expressions

Narrowing also occurs on the same line as code, when doing boolean operations.

```typescript
const input = getUserInput() // input : string | number
```

```typescript
const inputLength = (typeof input === "string" && input.length) || input
// input: string
```

---

## Discriminated Unions

> *Note: All members of the union have the same property name, CFA can discriminate on that.*

```typescript
type Responses =
  | { status: 200, data: any }
  | { status: 301, to: string }
  | { status: 400, error: Error }
```

**Usage:**

```typescript
const response = getResponse() // response: Responses
switch(response.status) {
  case 200: return response.data
  case 301: return redirect(response.to)
  case 400: return response.error
}
```

---

## Assignment

**Narrowing types using `as const`**

Subfields in objects are treated as though they can be mutated, and during assignment the type will be 'widened' to a non-literal version. The prefix `as const` locks all types to their literal versions.

```typescript
const data1 = {
  name: "Zagreus"
} // typeof data1 = { name: string }
```

```typescript
const data2 = {
  name: "Zagreus"
} as const // typeof data2 = { name: "Zagreus" }
```

### Tracks through related variables

```typescript
const response = getResponse() 
const isSuccessResponse = res instanceof SuccessResponse

if (isSuccessResponse) {
  res.data // SuccessResponse
}
```

### Re-assignment updates types

```typescript
let data: string | number = ...
data // string | number
data = "Hello"
data // string
```

---

## Type Guards

A function with a return type describing the CFA change for a new scope when it is true.

> *Note: Return type position describes what the assertion is.*

```typescript
function isErrorResponse(obj: Response): obj is APIErrorResponse {
  return obj instanceof APIErrorResponse
}
```

**Usage:**

```typescript
const response = getResponse() // response: Response | APIErrorResponse
if (isErrorResponse(response)) {
  response // APIErrorResponse
}
```

---

## Assertion Functions

A function describing CFA changes affecting the current scope, because it throws instead of returning false.

```typescript
function assertResponse(obj: any): asserts obj is SuccessResponse {
  if (!(obj instanceof SuccessResponse)) {
    throw new Error("Not a success!")
  }
}
```

**Usage:**

```typescript
const res = getResponse() // res: SuccessResponse | ErrorResponse
assertResponse(res) // Assertion functions change the current scope or throw
res // SuccessResponse
```

---

## Version 3

### Key Points

* Used to describe the shape of objects, and can be extended by others.
* Almost everything in JavaScript is an object and `interface` is built to match their runtime behavior.

---

### Built-in Type Primitives

`boolean`, `string`, `number`, `undefined`, `null`, `any`, `unknown`, `never`, `void`, `bigint`, `symbol`

### Common Built-in JS Objects

`Date`, `Error`, `Array`, `Map`, `Set`, `RegExp`, `Promise`

### Object Literals / Functions

* Object: `{ field: string }`
* Function: `(arg: number) => string`
* Arrays: `string[]` or `Array<string>`
* Tuple: `[string, number]`

### ❌ Avoid

Avoid `Object`, `String`, `Number`, `Boolean` as types.

---

### Syntax

```typescript
// Optionally take properties from existing interface or type
interface JSONResponse extends Response, HTTPable {

  // JSDoc comment attached to show in editors
  version: number;

  /** In bytes */
  payloadSize: number; // This property might not be on the object

  outOfStock?: boolean;

  // These are two ways to describe a property which is a function
  update: (retryTimes: number) => void;
  update(retryTimes: number): void;

  // You can call this object via () (functions in JS objects which can be called)
  (): JSONResponse;

  // You can use new on the object this interface describes
  new(s: string): JSONResponse;

  // Any property not described already is assumed to exist, and all properties must be numbers
  [key: string]: number;

  // Tells TypeScript that a property can not be changed
  readonly body: string;
}
```

### Generics in JavaScript

Declare a type which can change in your interface.

```typescript
// Type parameter
interface APICall<Response> {
  data: Response // Used here
}
```

**Usage:**

```typescript
const api: APICall<ArtworkCall> = ...
api.data // Artwork
```

**Constraints:**
You can constrain what types are accepted into the generic parameter via the `extends` keyword.

```typescript
// Sets a constraint on the type which means only types with a 'status' property can be used
interface APICall<Response extends { status: number }> {
  data: Response
}

const api: APICall<ArtworkCall> = ...
api.data.status
```

---

### Overloads

A callable interface can have multiple definitions for different sets of parameters.

```typescript
interface Expect {
  (matcher: boolean): string;
  (matcher: string): boolean;
}
```

### Get & Set

Objects can have custom getters or setters.

```typescript
interface Ruler {
  get size(): number;
  set size(value: number | string);
}
```

**Usage:**

```typescript
const r: Ruler = ...
r.size = 12
r.size = "36"
```

### Extension via merging

Interfaces are merged, so multiple declarations will add new fields to the type definition.

```typescript
interface APICall {
  data: Response
}

interface APICall {
  error?: Error
}
```

### Class conformance

You can ensure a class conforms to an interface via `implements`.

```typescript
interface Syncable {
  sync(): void
}

class Account implements Syncable { ... }
```

---

## Version 4

### TypeScript Type System

> **Key Points:** Full name is "type alias" and are used to provide names to type literals. Supports more rich type-system features than interfaces.
>
> *These features are great for building libraries, describing existing JavaScript code and you may find you rarely reach for them in mostly TypeScript applications.*
> **Type vs Interface**
>
> * Interfaces can only describe object shapes.
> * Interfaces can be extended by declaring it multiple times.
> * In performance critical types, interface comparison checks can be faster.
> * **Think of Types Like Variables:** Much like how you can create variables with the same name in different scopes, a type has similar semantics.
> * **Build with Utility Types:** TypeScript includes a lot of global types which will help you do common tasks in the type system. Check the site for them.

---

### Object Literal Syntax

```typescript
type JSONResponse = {
  version: number;         // Field
  /** In bytes */
  payloadSize: number;     // Attached docs
  outOfStock?: boolean;    // Optional
  update: (retryTimes: number) => void; // Arrow func field
  update(retryTimes: number): void;     // Function
  (): JSONResponse;        // Type is callable
  [key: string]: number;   // Accepts any index
  new (s: string): JSONResponse; // Newable
  readonly body: string;   // Readonly property
}

// Terser for saving space, see Interface Cheat Sheet for more info, everything but 'static' matches.
```

---

### Mapped Types

Acts like a map statement for the type system, allowing an input type to change the structure of the new type.

```typescript
type Artist = { name: string, bio: string }

// Loop through each field in the type generic parameter 'Type'
// Sets type as a function with original type as param
type Subscriber<Type> = {
  [Property in keyof Type]:
    (newValue: Type[Property]) => void
}

type ArtistSub = Subscriber<Artist>
// {
//   name: (nv: string) => void,
//   bio: (nv: string) => void
// }
```

---

### Conditional Types

Acts as "if statements" inside the type system. Created via generics, and then commonly used to reduce the number of options in a type union.

```typescript
type HasFourLegs<Animal> =
  Animal extends { legs: 4 } ? Animal : never

type Animals = Bird | Dog | Ant | Wolf;
type FourLegs = HasFourLegs<Animals>
// Dog | Wolf
```

---

### Type Utility Comparisons

#### Basic & Object Types

##### Primitive Type

Useful for documentation mainly.

```typescript
type SanitizedInput = string;
type MissingNo = 404;

```

##### Object Literal Type

```typescript
type Location = {
  x: number;
  y: number;
};

```

##### Tuple Type

A tuple is a special-cased array with known types at specific indexes.

```typescript
type Data = [location: Location, timestamp: string];

```

---

#### Combining & Extracting Types

##### Union Type

Describes a type which is one of many options.

```typescript
type Size = "small" | "medium" | "large";

```

##### Intersection Types

A way to merge or extend types.

```typescript
type Location = { x: number } & { y: number };
// Result: { x: number, y: number }

```

##### Type Indexing

A way to extract and name a subset of a type.

```typescript
type Response = { data: { id: string } };
type Data = Response["data"];
// Result: { id: string }

```

---

#### Utility & Advanced Types

##### Type from Value

Re-use the type from an existing JavaScript runtime value via the `typeof` operator.

```typescript
const data = { id: 1, name: "Item" };
type Data = typeof data;

```

##### Type from Function Return

Re-use the return value from a function as a type.

```typescript
function test(fixture: string) {
  return { id: 1, name: fixture };
}

type Fixtures = ReturnType<typeof test>;

```

##### Type from Module

```typescript
const data: import("./data").data;

```

##### Template Union Types

A template string can be used to combine and manipulate text inside the type system.

```typescript
type SupportedLangs = "en" | "pt" | "zh";
type FooterLocaleIDs = "header" | "footer";

type AllLocaleIDs = `${SupportedLangs}_${FooterLocaleIDs}_id`;
// "en_header_id" | "en_footer_id" | "pt_header_id" | ...

```

---

## Version 5

A comprehensive reference for TypeScript syntax and concepts.

---

## Table of Contents

* [Variables](#variables)
* [Functions](#functions)
* [Arithmetic](#arithmetic)
* [Arrays](#arrays)
* [Tuples](#tuples)
* [Control Flow](#control-flow)
  * [if..else](#ifelse)
  * [switch](#switch)
* [Repetition](#repetition)
  * [for loop](#for-loop)
  * [while loop](#while-loop)
  * [for..of loop](#forof-loop)
* [Classes](#classes)
* [Interfaces](#interfaces)
* [Maps](#maps)
* [Exceptions](#exceptions)
* [Unions](#unions)
* [Type Predicates](#type-predicates)
* [Optional Chaining](#optional-chaining)
* [Utility Types](#utility-types)
* [Async/Await](#asyncawait)
* [Generic Functions](#generic-functions)
* [Generic Classes](#generic-classes)

---

## Variables

```typescript
// Uninitialized variable
let name: string;
name = "Harry";

// Initialized variable
let name2: string = "Bob";

// const cannot be reassigned
const name3: string = "Carol";
name3 = "Dan"; // ERROR: cannot reassign
```

**Type annotations** are not always required – TypeScript infers types:

```typescript
let count = 5; // inferred as number
let result = someFunc(); // unknown
let result: QueryResult = someFunc(); // explicit annotation
```

---

## Functions

Always include a return type annotation for clarity.

```typescript
function sum(lhs: number, rhs: number): number {
  return lhs + rhs;
}
```

**Function expressions** – two forms:

```typescript
// using function keyword
const sum = function sum(lhs: number, rhs: number): number {
  return lhs + rhs;
};

// arrow syntax
const sum = (lhs: number, rhs: number): number => {
  return lhs + rhs;
};
```

---

## Arithmetic

```typescript
const add = 1 + 1;        // 2
const subtract = 2 - 1;   // 1
const multiply = 3 * 3;   // 9
const divide = 8 / 2;     // 4

const infinity = 1 / 0;   // Infinity
const notANumber = 0 / 0; // NaN
const remainder = 10 % 3; // 1
const negate = -remainder; // -1
const exponent = 2 ** 3;  // 8
```

---

## Arrays

```typescript
const numbers: number[] = [1, 2, 3];
let letters: string[] = ["a", "b", "c"];

// Iteration
for (let n of numbers) {
  // ...
}

// Methods
numbers.pop();                 // remove last
const doubled = numbers.map(n => n * 2);
```

---

## Tuples

Fixed‑length arrays with different types.

```typescript
type Title = string;
type PublishYear = number;

// declare tuple type
let book: [Title, PublishYear];
book = ["sample", 1980];

// return tuple from function
function newBook(): [Title, PublishYear] {
  return ["test", 1999];
}

// destructuring
const [title, published] = newBook(); // "test", 1999
```

---

## Control Flow

### if..else

```typescript
const age = 20;

if (age === 20) {
  // execute when true
} else if (age < 20) {
  // execute when age < 20
} else {
  // execute otherwise
}
```

### switch

```typescript
const n = 3;
switch (n) {
  case 1:
    // execute when n is 1
    break;
  case 2:
    // execute when n is 2
    break;
  case 3:
    // fall through
  case 4:
    // execute when n is 3 or 4
    break;
  default:
    // execute for all other numbers
}
```

---

## Repetition

### for loop

```typescript
for (let i = 1; i <= 5; i++) {
  console.log(`${i}`);
}
```

### while loop

```typescript
let i = 1;
while (i <= 5) {
  console.log(`${i}`);
  i++;
}
```

### for..of loop

```typescript
const abc = ["a", "b", "c"];

for (const letter of abc) {
  console.log(letter); // 'a', 'b', 'c'
}
```

---

## Classes

```typescript
class Dimension {
  private length: number;
  protected width: number;
  public height: number;

  constructor(l: number, w: number, h: number) {
    this.length = l;
    this.width = w;
    this.height = h;
  }

  getLength(): number {
    return this.length;
  }
}

const box = new Dimension(3, 2, 1);
box.getLength(); // 3
```

**Shorthand constructor** (less boilerplate):

```typescript
class Dimension {
  constructor(
    private length: number,
    protected width: number,
    public height: number,
  ) {}

  getLength(): number {
    return this.length;
  }
}
```

---

## Interfaces

```typescript
interface Area {
  area(): number;
}

interface Perimeter {
  perimeter(): number;
}

class Rectangle implements Area, Perimeter {
  constructor(public length: number, public width: number) {}

  area(): number {
    return this.length * this.width;
  }

  perimeter(): number {
    return 2 * (this.length + this.width);
  }
}
```

**Combining interfaces**:

```typescript
type AreaAndPerimeter = Area & Perimeter;

class Circle implements AreaAndPerimeter {
  constructor(public radius: number) {}

  area(): number {
    return Math.PI * this.radius * 2;
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}
```

---

## Maps

```typescript
type Name = string;
type Score = number;

const testScores: Map<Name, Score> = new Map();

testScores.set("Alice", 96);
testScores.set("Bob", 88);
testScores.delete("Bob");

for (const [name, score] of testScores) {
  console.log(`${name} score is ${score}`);
}

testScores.clear();
```

---

## Exceptions

```typescript
function divide(lhs: number, rhs: number): number {
  if (rhs === 0) {
    throw new Error("unable to divide by zero");
  }
  return lhs / rhs;
}

try {
  const num = divide(10, 0);
} catch (e) {
  console.log(`an error occurred: ${e}`);
  console.log("try a different number next time");
} finally {
  console.log("this block will execute no matter what");
}
```

---

## Unions

```typescript
type Color = "red" | "green" | "blue";

const r: Color = "red"; // OK
// const r2: Color = "yellow"; // ERROR

function setBgColor(c: Color) {
  switch (c) {
    case "red": break;
    case "green": break;
    case "blue": break;
  }
}
```

---

## Type Predicates

Narrow types with custom type guards.

```typescript
interface Square {
  kind: "square";
  size: number;
}

interface Circle {
  kind: "circle";
  radius: number;
}

type Shape = Square | Circle;

function isSquare(shape: Shape): shape is Square {
  return shape.kind === "square";
}

function isCircle(shape: Shape): shape is Circle {
  return "radius" in shape;
}

function calculateArea(shape: Shape): number {
  if (isSquare(shape)) {
    return shape.size ** 2;
  }
  if (isCircle(shape)) {
    return Math.PI * shape.radius * 2;
  }
  throw "unknown shape";
}
```

---

## Optional Chaining

```typescript
type Pii = {
  age?: number;
  address?: string;
};

type SearchResult = {
  name: string;
  pii?: Pii;
};

const result: SearchResult = { name: "Alice", pii: { age: 25 } };

if (result?.pii?.age) {
  console.log(`${result.name} age is ${result.pii.age}`);
}
```

---

## Utility Types

```typescript
interface UserForm {
  email: string;
  password: string;
  passwordConfirmation: string;
  phoneNumber?: string;
  address?: string;
  agreedToMarketingEmails: boolean;
}

// Pick only specific properties
type LoginForm = Pick<UserForm, "email" | "password" | "passwordConfirmation">;

// Omit properties
type LoginForm2 = Omit<UserForm, "phoneNumber" | "address" | "agreedToMarketingEmails">;

// Make all properties required
type SignupForm = Required<UserForm>;

// Make all properties read‑only
type SubmittedForm = Readonly<UserForm>;
```

---

## Async/Await

```typescript
// async function
async function fetchUserDataAsync(userId: number): Promise<{ name: string }> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  const data = await response.json();
  return { name: data.name };
}

// using async/await
(async () => {
  try {
    const userData = await fetchUserDataAsync(1);
    console.log(userData.name);
  } catch (error) {
    console.error(error);
  }
})();

// Promise API equivalent
fetchUserDataAsync(1)
  .then((userData) => console.log(userData.name))
  .catch((error) => console.error(error));
```

---

## Generic Functions

```typescript
function getFirst<T>(arr: T[]): T | undefined {
  if (arr.length > 0) {
    return arr[0];
  }
  return undefined;
}

const nums = [1, 2, 3];
const one = getFirst(nums); // T is number

const letters = ["a", "b", "c"];
const a = getFirst(letters); // T is string

const objects = [{ first: 1 }, { second: 2 }];
const first = getFirst(objects); // T is object
```

---

## Generic Classes

```typescript
class Stack<T> {
  private elements: T[] = [];

  public push(element: T): void {
    this.elements.push(element);
  }

  public pop(): T | undefined {
    return this.elements.pop();
  }

  public peek(): T | undefined {
    return this.elements[this.elements.length - 1];
  }

  public isEmpty(): boolean {
    return this.elements.length === 0;
  }
}

const strings = new Stack<string>();
strings.push("hello");
// strings.push(1); // ERROR – only string allowed

const nums = new Stack<number>();
const bools = new Stack<boolean>();
```

---

> **Thanks for reading!**  
> *Cheat sheet courtesy of @coding_knowledge*

---
