# Efficiency Strategies in TypeScript

## TypeScript, the Superset of JavaScript

TypeScript: validate your JavaScript ahead of time with static type checking.

JavaScript is a dynamic language where we can do all kinds of crazy things like reference variables that don't exist or work with objects of an unknown shape. The code is interpreted by a browser, but if your code is broken, you won't catch it until runtime when the browser throws an error.

TypeScript prevents errors like this from ever happening by extending JavaScript with types. The language is a strict superset of JavaScript, which means when you open up a TS file, you can write plain JavaScript with all of its extra features being completely optional. But notice in the code here how the IDE is providing feedback about using a variable that doesn't exist. Instead of fixing this issue weeks later in a stack trace after the company has lost millions of dollars, we can fix it right here, right now.

The reason we get this instant feedback is because TypeScript behaves like a compiled language where JavaScript is the compilation target. You can run the TypeScript compiler using the `tsc` command. It will take the TS file and transpile it into vanilla JavaScript, and you can choose any flavor of JavaScript you want if you need to target ancient browsers. And that means you can use the latest and greatest syntax features of JavaScript without having to worry if they'll be supported in an older environment.

Your TypeScript project will likely have a `tsconfig` file, which provides an infinite number of ways to customize the behavior of the compiler. But the primary goal of TypeScript is to enable static typing. One way it achieves that is by allowing you to annotate your code with types. We can strongly type a variable using a colon followed by its type, like a string, boolean, or number. That's known as an explicit type. If we then try to assign its value as the wrong type, we get an error. Alternatively, if we set an initial value, it will implicitly infer the type.

However, there may be cases where you want to opt out of this behavior, in which case you can annotate with the `any` type. That allows you to loosely type or opt out of type checking. When working with an array, use brackets to strongly type a list. In addition, you can define your own custom types and interfaces, which is especially powerful when working with objects. The car interface here defines various types of the properties on an object. We can then apply the interface to a plain JavaScript object.

The beauty of having strongly typed code is that we get autocomplete everywhere in our IDE. We don't have to jump back and forth to documentation or dig through stack traces to figure out why our code's not working.

I can pretty easily say that the one tool that's had the biggest impact on my productivity as a web developer is TypeScript, and that's pretty amazing considering a few years ago I had no interest in learning it and was only exposed to it because I had a client that required an Angular app. In today's video, I'm gonna show you all the basic concepts needed to be successful with TypeScript, and I'll throw in a few pro tips here and there that I find especially useful.

If you're new here, like and subscribe, and there will be a t-shirt giveaway with this video. All you have to do is leave a comment below and we'll pick a random winner next week.

I want to start with a shout-out to Basarat Ali Syed, who is the author of the *TypeScript Deep Dive* book. It's my go-to resource for advanced concepts, and it's free and open source.

So originally, I was resistant to even learn TypeScript because I wasn't super comfortable with strong-typed languages and I really tried to avoid writing any more code than I have to. But this is the situation where writing a little more code upfront will pay big dividends as your project grows. The biggest benefit is actually just tooling—what you get in your IDE like VS Code when you use type annotations or work with libraries that are strong-typed. Your code will be automatically documented in the IDE, so you rarely have to refer back to online documentation for the libraries that you use. In addition, the compiler can catch bugs in advance, which is a far more efficient way to refactor code. I think this Reddit post says it best: "Would you rather have silly errors during development or insanity-inducing errors in production?"

Another cool benefit of TypeScript is that there's virtually no learning curve if you know JavaScript. That's because it's a superset of JavaScript, so any valid JS is also valid in TypeScript. So you can learn it incrementally as you go. And it also allows us to write our code with future JavaScript features without having to worry about whether or not this code will be supported in our environment, because we can transpile it to multiple JavaScript flavors.

Now that you know TypeScript is awesome, let's go ahead and get started.

The first thing you want to do is install TypeScript globally with NPM. Doing this will give you access to the `tsc` command, which will run the TypeScript compiler.

So the first thing we'll do is create an `index.ts` file. TypeScript code on its own can't run anywhere. It won't work in the browser, or Node.js, or anything like that. What we do is use the TypeScript compiler to convert that TypeScript code to vanilla JavaScript. Let's start by writing some plain JavaScript in our TypeScript file and then compile it. So we'll just say `console.log('Hello world');`. Then we'll go down here to the command line and run `tsc index.ts`. You'll notice that creates an `index.js` file; that's our actual JavaScript code that we can run in the browser or Node. And because we just wrote plain JavaScript, that code is identical to what's in the `index.ts` file.

By default, TypeScript will compile to ES3, which doesn't have support for async/await. So let's see what happens when we write an async function in our TSC file and then compile it. So you'll notice here that our code gets transpiled to this crazy-looking JavaScript just so we can use async/await in our main TypeScript code.

The compiler is actually very sophisticated, and there's a ton of different options that you can pass to it to customize its behavior. You could pass these options in from the command line, but the standard way to do it is to create a `tsconfig.json` which will automatically get picked up when you run `tsc`. The `tsconfig` can seem pretty overwhelming at first, but there are usually only a few options that you have to think about for the most part. The first one is the `target`, and this is the flavor of JavaScript that your code will be compiled to. So if we set our target to `esnext` and then run `tsc`, you'll see that it compiles our code with async/await natively because it's targeting the latest version of JavaScript which supports that syntax.

Another option that we'll want to set right away is `"watch": true`, which will just recompile our code every time we save the file. That'll just save us from rerunning that `tsc` command after every change.

The next option we'll look at is `lib`, which allows us to automatically include typings for certain environments such as the DOM or ES2017. So if you're building a web application, you'd want to include that DOM library, which allows TypeScript to compile your code with all the native DOM classes without any compilation errors. For example, if we go back to our code, we can use the `URL` class, which is part of the DOM, and we'll get autocomplete and IntelliSense on this class. So this is where the incredible tone of TypeScript starts to come in. If we hover over the class, we have integrated documentation as well as an error message telling us exactly why this code won't run. And if we want a really explicit view of the interface, we can right-click and go to the typings, then we'll have a view of every property and method that exists on this class. But usually that's not necessary because the stuff will just autocomplete for you as you start typing.

The next thing we'll look at is the use of third-party libraries. So let's go ahead and install `lodash` with NPM, and you'll see that creates a `node_modules` folder with the source code for lodash. A lot of mainstream libraries like Firebase, for example, ship with type declarations automatically, but lodash is not one of them. So if we go into our `index.ts` and import lodash, we'll get a warning from TypeScript saying that there are no declarations found, which means we're not going to get any autocomplete or IntelliSense in the IDE. But the good news is there's a giant monorepo out there with community-maintained types. If we go ahead and install the types in our development environment, we'll have autocomplete and IntelliSense for every lodash function.

Now that we know how the TypeScript compiler works, let's go ahead and write some code that uses type annotations. There are two ways you can strong-type your code: implicitly or explicitly.

So let's say we have a variable that should be a number. If we assign a value to this variable when it's declared, its type will automatically be inferred. As you can see here, it's a primitive number type. Then if we go down here and try to assign a string value to this variable, it's going to give us an error because a string is not assignable to a number. If this code were vanilla JavaScript, we wouldn't catch this bug until we actually run our code somewhere, but with TypeScript, we know about it right away. Unlike languages like C# or Java, we can actually opt out of the type system by annotating our variable with `any`. This just means that this variable can be assigned any value and the compiler won't type-check it. Ideally, you want to avoid doing things like this when possible, but it does give TypeScript a ton of flexibility.

In the last example, we gave our variable an implicit number type, but what if we don't have a value to assign to it upfront? If we don't add any type annotations to it, it's going to be inferred as an `any` type, so we can assign both a string and a number to it. If we want to annotate it with a type, we can just do a colon followed by `number`, which is one of the built-in primitive types in JavaScript. When we do that, we get an error under the string value because we can't assign it as that type. One tip that I'll give you here is that if you have an implicit type, don't bother explicitly strong-typing it. For example, here we're assigning a value that's a number, so adding the `number` annotation is really just redundant.

So we've looked at some of the built-in types in JavaScript, but you can also create your own types from scratch. First, you'll give the type a name, which is typically in PascalCase, and for right now, we'll just go ahead and arbitrarily assign our `Style` type to a string. Then we can declare a variable that's annotated with this `Style` type, and then we'll get feedback for this custom type instead of just a regular string. Right now this is super redundant, but let's say our `Style` type can only be `'bold'` or `'italic'`. We can create a union type by separating them with a pipe, and now we can only assign this variable to these two specific values. And we're not limited to just strings; we could even extend this custom type with a number, so that's pretty cool.

But more often than not, you'll be strong-typing objects that have multiple properties with multiple different types. Let's imagine we have two objects and we want to enforce that this object shape has a first and last name with string types. Composing objects or class instances that don't have the correct shape is an easy way to create bugs in your program, but with TypeScript, we can enforce the shape of an object with an interface. If we know that the shape of the person object will always be the same, then we can define an interface that defines the types on each property. Now we can use this interface to strong-type these objects directly, or we could use it as the return value from a function, or as an argument, or anywhere else in our code. Now sometimes an interface like this can be a little too restrictive, but you can actually maintain the required properties and then add any additional properties to be added by creating a key with a type of string with a value type of `any`. So now a first and last name will be required, but you can also add any additional property that you want to this object.

Now let's go ahead and switch gears to functions. Strong-typing a function can be a little more complex because you have types for the arguments and also the return value. So here we just have a plain JavaScript function without any types that raises $X$ to the power of $Y$. Currently, we could pass string values as the arguments here and we wouldn't get any error from the compiler, but obviously this function is going to fail if we try to pass it any non-number value. You can annotate arguments the same way we do with variables by just adding a colon and then the type after it, and that will ensure that only numbers can be passed to this function. So the function implicitly has a number return value because we're using the native JavaScript Math library, but we can annotate a specific return value type after the parentheses and before the brackets. So if we set that type to a string, you'll see it's underlined in red because it's returning a number. To implement this function correctly, we can call `toString()`, which will then clear out that underlined error. And in many cases, you might have functions that don't return a value or create some kind of side effect. In that case, you can type your function return value to `void`. So you'll commonly see the `void` type on functions like event listeners or side effects that just don't return a value.

The next thing we'll look at is how to strong-type an array. So we'll start by creating an empty array and then pushing a few different values to it with different types. We can force this array to only have number types by doing a `number` type followed by brackets, signifying that it's an array. Now you can see we get an error every time we try to push a value that's not a number. This is especially useful when you're working with an array of objects and you want to get some IntelliSense as you're iterating over those objects. For example, if we retrieved an array of people from our database, we could use our `Person` interface to know the exact shape of those objects as they're retrieved.

TypeScript also opens the door to a new data structure called a tuple. These are found in other programming languages like Python, and basically they're just a fixed-length array where each item in that array has its own type. So we can name our type `MyList`, and then we'll give each of its values a different type. Currently this is giving us an error because we're initializing this array as an empty array, but the compiler is expecting all these values to be defined upfront. So one thing you can do is make these values optional by putting a question mark after the type, and you can also use this question mark syntax in other places in TypeScript—for example, to make function arguments optional.

The last thing I want to show you is TypeScript generics. You may run into situations where you want to use a type internally inside of a class or function. A good example is an RxJS Observable, which itself is just a class that has an internal value that you can observe. So the capital $T$ in this code represents a variable type that we can pass in to strong-type this Observable's internal value. So this allows us to specify the internal type at some later point in our code. For example, we might have an Observable of a number, or maybe we have an Observable of our `Person` interface, and we can also do this implicitly. If we create a new Observable of a number, it's going to implicitly have that internal number type. So more often than not, you'll be using generics rather than creating them, but it's definitely an important thing to know.

I'm gonna go ahead and wrap things up there. Hopefully this video gave you an idea of why TypeScript is so powerful, but we really only scratched the surface here. I'd like to do a video on object-oriented versus functional programming in TypeScript or possibly decorators, so let me know what you want to see next in the comments. If this video helped you, please like and subscribe, and if you want to learn more, consider becoming a pro member at angularfirebase.com. You'll get unlimited access to my following courses as well as project support on Slack, and of course, I will mail you this laptop sticker that you see on the screen now. Thanks for watching, and I will talk to you soon.

---

## Mastering TypeScript In An Easy Way

TypeScript is a syntactic superset of JavaScript which adds static typing. In simple terms, it prevents our dumb asses from shooting ourselves in the foot while writing code by catching errors during development that JavaScript wouldn't warn us about. It's like having a buddy who double-checks your work and stops you from doing something dumb, like passing a string to a function expecting a number, or accessing a property that doesn't exist. Imagine you're a freelance developer hired by a startup to fix their buggy e-commerce site. Frustrated, you decide to introduce TypeScript to the project.

---

### Installation

First, you install TypeScript by typing the following in the terminal:

```bash
npm install typescript --save-dev
```

Then, you initialize a configuration file for TypeScript by typing:

```bash
npx tsc --init
```

After that, you open your `tsconfig.json` file and see a bunch of lines in there. Among these lines, you'll find the `compilerOptions` field, which specifies options for the TypeScript compiler. It's like having customizable settings for TypeScript.

In the `target` field, TypeScript automatically selects the JavaScript version you want to use, but you can also choose to work with a more modern version, such as `ES2020` or `ESNext`. Think of it like choosing a car model: older models work everywhere, but newer ones come with more features.

Next is the `module` field. By default, it is set to `commonjs`, which specifies the module system for the generated JavaScript files. Modules are chunks of code that you can import and export between files. CommonJS is a module system mostly used in Node.js; it lets you use the `require` keyword to import and `module.exports` to export. Alternatively, you can work with modern module systems like `ESNext` or `ES6` to use the `import` and `export` syntax.

Next is `esModuleInterop`, which acts as a bridge, smoothing out compatibility issues between the two module systems we discussed earlier.

The `forceConsistentCasingInFileNames` option, as the name suggests, ensures that imports match the exact case of the file names, preventing errors on case-sensitive file systems.

The `strict` field enables strict type checking for your code, which is critical when using TypeScript.

Lastly, `skipLibCheck` skips type checking for declaration files (`.d.ts`). This speeds up compilation by assuming that the external library code is already correct.

Once you're done with the `tsconfig.json` file, you tackle your first task.

---

### Type Annotations

You're tasked with creating a user registration form where users must enter their name, so you create a variable for it and add `"John Doe"` as an example. This works well usually, but what if someone tries to input an invalid value, like mistakenly putting their phone number instead of a name? Well, TypeScript will save you from that mistake. You just need to specify which type of value you want to let the variable accept. In our case, anything that is not a string will result in an error, which lets us handle it correctly.

This also works for other types, like numbers. For example, here we have a variable for a discount. This should take in a number, right? But what if someone typed the word `"20"` as a string instead of a numerical value? This could accidentally lead to a loss of revenue, and we definitely don't want that. So let's make sure the `discount` variable will only take a number as a value by using TypeScript.

How about a boolean? For example, let's say we created a feature toggle for our beta users. We have a variable that checks whether a user is a beta user. If it's true, we assign it accordingly. To ensure type safety and prevent accidental misuse, we can secure this variable using TypeScript.

Once that's done, you're assigned another task. This time, the marketing team wants to keep track of top-selling products. You decide to create an array for the top sellers, like `"laptop"` or `"phone"`. This works well initially, but what if your team accidentally adds a non-product value, like a number or a boolean? To ensure our array only accepts string values, we can secure it by adding a string type with square brackets at the end (`string[]`). This restricts the array to accept only strings as its values.

However, your marketing team insists that they need to add numbers, as some top products are represented as IDs or numbers for some reason. To handle this, you can adjust the string type to also accept numbers. This is achieved using a union type.

---

### TypeScript Unions

Here's how you can solve it: let's use a union operator to combine the types you want to allow, like a `string` and a `number`. Then, let's enclose the union type in parentheses to group it properly, and last, let's add square brackets afterward to indicate that this is an array:

```typescript
const topSellers: (string | number)[] = ['laptop', 101, 'phone'];
```

This allows `topSellers` to accept both strings and numbers, ensuring flexibility while still being type-safe.

Union operators can also be used with regular variables. For example, you are building a user management system where the user can be identified by either a numeric `userId` or a `username` which is a string. By using a union type (`string | number`), you can let the variable accept both types while still ensuring type safety.

---

### TypeScript with Functions

After you're done learning type annotations and unions, let's move on to using TypeScript with functions.

Imagine you're building a loan calculation system. The function requires two number inputs: the loan amount and the interest rate, and the output should also be a number. Without TypeScript, passing a string or an object could break the function calculations entirely.

Now, let's ensure that both the `amount` and `rate` parameters only accept values as numbers. But we also have the return statement, right? How can we make sure it only returns a number? To enforce this, let's add the `number` type annotation after the function signature's parameter list:

```typescript
const calculateLoan = (amount: number, rate: number): number => amount * rate;
```

Now, even if we accidentally change the return value to a string, TypeScript will give us an error. This ensures that only valid values are passed to and returned from the function, preventing bugs in financial calculations.

---

### TypeScript Interfaces

After learning how to use TypeScript with functions, let's now learn how to work with objects.

Imagine you're building an HR system to track employees, and you want to ensure that the data about each employee is structured correctly. Without TypeScript, this object could easily become inconsistent. For example, we might accidentally forget to include a field like `id`, or add an invalid field like `age`. To prevent these issues, we use interfaces to define the structure of the employee object, ensuring consistency across the codebase.

An interface in TypeScript acts as a template for objects. By defining an `Employee` interface, TypeScript makes sure that every employee object must follow this exact structure, preventing missing or incorrect fields. If you accidentally leave out a property or add a wrong one, TypeScript will give you an error.

However, sometimes employees don't have a position yet because they might still be in a pending onboarding process, but they already have an ID. We can make interfaces flexible by providing optional properties. To do this, you simply add a question mark (`?`) to the field. In our case, this applies to the `position` field. This way, even if we create a new employee object without a `position` field, it will still be completely valid in TypeScript since the field is marked as optional.

---

### TypeScript Type Aliases

You can also customize the name of your types in TypeScript. A type alias is a way to give a type a new, reusable name. It allows you to define a custom type configuration that can be used like any other type in your code.

When you're working with primitive types like `string`, `number`, or `boolean`, you can use type aliases to create more specific and meaningful names for those types. This can make your code significantly more readable and descriptive.

Normally, you would define a primitive type like this: `const username: string = "John";`. There's nothing special about the string type there; it's just a general primitive. However, you can create a type alias to make the type more descriptive or tailored to your use case. You can define a type alias for a string that specifically represents a `Username`. This gives the plain string a more specific semantic meaning in your code.

If you want to go further, you can define a more restrictive alias using literal types. For instance, if you want to restrict the username to specific values—like only certain strings—you can use literal unions. In this case, the type alias `AllowedUser` is restricted to only `'John'`, `'Jane'`, or `'Alex'`.

This kind of type alias is particularly useful when you're working with a set of predefined values, like roles or application states. For example, user roles often determine what actions a user can perform in an application. You might have roles like `admin`, `moderator`, and `user`. You can use a type alias to restrict these roles to specific values:

```typescript
type Role = 'admin' | 'moderator' | 'user';
```

In this example, the `Role` type alias restricts the value of a role variable to one of those three exact options. If you try to assign an invalid role like `'guest'`, TypeScript will raise an error, ensuring that only valid roles are used. Type aliases in TypeScript play a crucial role in ensuring that your code is both robust and maintainable.

---

### TypeScript Enums

After learning how to work with type aliases, let's dive into enums in TypeScript.

Enums are a way to define a set of named constants. They make your code more readable and maintainable by providing descriptive names for a collection of numeric or string values.

For example, imagine you're building a subscription system where users can choose from different subscription tiers. Instead of passing around raw strings like `'free'`, `'basic'`, and `'premium'`, we can use an enum to ensure consistency and avoid typos. So, even if we accidentally try to assign something other than a valid enum value, TypeScript will give us an error. Enums are great for improving code readability and making it easier to manage sets of related constants.

You can also use numbers for enums. For example, we can create an enum that handles HTTP status codes, with different fields corresponding to various numerical status codes, like `200` for `OK` or `404` for `NotFound`. This makes your code much more secure and significantly easier to handle inside conditional functions with `switch` statements.

---

### TypeScript Generics

Lastly, let's talk about generics in TypeScript. A generic is a way to create a reusable component that can work across multiple data types. It is simply a type-level placeholder for a data type that gets specified when the component is used.

For example, imagine we have a function called `identity`, where we don't know upfront what type of data will be passed to it. We need to ensure that the type of the argument passed into the function is exactly the same as the type of the return value.

In vanilla JavaScript, there is no type enforcement, and JavaScript won't prevent us from accidentally treating the return value as a different data type. However, this can lead to runtime issues. If we want to be absolutely sure that the type of the input argument strictly matches the type of the output return value, we use generics.

The generic acts as a placeholder for the type, ensuring end-to-end type safety. In TypeScript, we define a generic placeholder using angle brackets, typically using the letter `T`, which represents any data type. The argument type and the return type both use `T`, ensuring they are perfectly synchronized:

```typescript
const identity = <T,>(arg: T): T => arg;
```

If we pass a number to the `identity` function, TypeScript automatically infers that both the argument and the return value are of type `number`. Similarly, if we pass a string, both the argument and the return value are treated as type `string`. The function guarantees that the type of the input matches the type of the output, which completely prevents the type-mismatch bugs that could occur in un-enforced JavaScript.

I know it can be a bit hard to fully wrap your head around generics at first, so we will definitely explore them more deeply in another video, explaining exactly how they work under the hood and when and how to use them efficiently in your projects.

---

Well, that's it! This covers the core basics of TypeScript. We also have a PDF text version of this video guide which is completely free, though we would highly appreciate it if you could support the channel. We still need to learn how to handle more advanced features of TypeScript, so make sure to subscribe to stay tuned for future videos. Well, that's it for now, fellas! Thank you for watching.

---

## TypeScript Programming Approaches: Functional Programming and Object-Oriented Programming

### Introduction

Which is better: object-oriented or functional programming? How about composition or inheritance? Semicolons or no semicolons? Is it pronounced "Jif" or "Gif"? And is a hot dog a sandwich?

Today you'll get all the answers, and I encourage you to just accept these as the facts and not try out anything on your own. There's only one correct way to write code, and if there's one thing that employers hate, it's creative problem-solving skills from their programmers.

If you're new here, like and subscribe, and congrats to Alexander Torres here, the random t-shirt winner from last week. And a huge thank you to Patrick Neal Lou; he contributed to the content of this video and has helped out hundreds, if not thousands, of developers on our Slack channel, so make sure to spam him with a thank you message.

Let's go ahead and take care of the easy ones first. When writing your code, you should leave semicolons out and then have Prettier add them back when you save the file. GIF stands for Graphics Interchange Format, so it's obviously pronounced "Gif," following the first word in the acronym itself. Is a hot dog a sandwich? Well, that one's a little more complex, so let's wait till the end of the video.

---

### Functional Programming

How about object-oriented versus functional programming? If you guessed object-oriented is better, you're completely wrong. And if you guessed functional programming, you're way off base. Debating programming paradigms at this level is like debating art. There is always more than one way to solve a problem, especially in JavaScript, and it's great to debate these things, but there are no absolutes. There's going to be a trade-off for every decision that you make.

Let's start by taking a look at some functional TypeScript code. The most important concept in functional programming is the concept of pure functions. This means that the output of your function should only depend on its inputs. For example, here we have a function called `toString` which takes a value as its argument and then returns that value formatted as a string. We can make this an impure function by mutating a number variable directly; this would be considered a side effect, and functional code should produce no side effects. In addition, they should not rely on any outside value to produce a return value. Pure functions are easier to test and also easier to reason about because you don't have to think about anything happening outside of the function itself.

Another core principle of functional programming is immutable data. Functional code is stateless, meaning that when data is created, it is never mutated. For example, we can simulate this in JavaScript by using `Object.freeze` on this array of numbers. We could hack around this, but it prevents us from doing things like an array `push`, which you wouldn't do in a functional program.

So obviously, our data has to change somehow if we have a dynamic software application. So you'll often be passing functions as arguments to other functions. So here we have a typical first-order function which takes a value and returns a different value, in this case just appending an emoji to a string.

Now, a higher-order function is one that either takes a function as an argument or returns a function itself. JavaScript has some really nice built-in higher-order functions for arrays, such as `map`. So instead of using a `for` loop, we can just pass in our function to `map`, which will run our `addEmoji` function on every element in the array and transform the value. So that gives us a very concise and elegant way to transform the values in an array.

Another cool thing we can do is create functions that return functions. This is very useful when you want to start with some base functionality and then extend it with some dynamic data. Let's imagine we're building a weather app and we need to append strings with certain emojis. We'll start with a base function called `appendEmoji` and then use it to compose more complex functions. So in this case, the inner function takes both of the arguments and adds them together. We can use this to create more specialized functions that point to a specific emoji; for example, we'll have a `rain` function and a `sun` function. Then we can call this function with the string that we want the emoji appended to. The end result is some concise and readable code that doesn't rely on any shared state that would make it difficult to test.

That's about as basic as it gets for functional programming, and things get a lot more interesting when you have asynchronous data and side effects and things like that.

---

### Object-Oriented Programming

So now let's go ahead and compare this to object-oriented programming. The best comparison I've seen is to a baking recipe—I'll have a link to that in the description. The object-oriented or imperative approach on the top gives you a clear set of statements to follow to get the cake to its final state. The functional or declarative approach on the bottom describes the state and logic involved but has no opinion on the actual control flow.

Now let's go ahead and look at some object-oriented TypeScript code. The first thing we'll do is define a class, which itself doesn't really do anything, but rather it serves as a blueprint for instantiating objects. So an instance of this `Emoji` class will be an object with an `icon` property. Then the `constructor` method is special because it runs once when the object is instantiated. We'll pass an argument to the constructor with the actual emoji icon and then we'll set that equal to the property on this object. And the `Emoji` class works similar to a function, but we use the `new` keyword in front of it. As you can see, when we do that, it creates an emoji object with an icon property of "sun".

In TypeScript, there's an easier way to do this because we have the concept of public and private members. So if we use the `public` keyword in front of the argument in the constructor, TypeScript will automatically know to set that as a public property on each object. When you declare a property or method public, it means it's available to the class itself and any instances of the class. That can be both a good and a bad thing. For example, we can simply change the icon by just mutating the value on its object. On one hand it's very convenient, but on the other hand, if you have a lot of code doing this, it can be hard to keep track of and hard to test effectively.

I'd like to point out at this point that classes in JavaScript are actually just syntactic sugar for functions and prototype inheritance. If we compile our code to ES3, you can see that it's just a function with a closure that prevents the local variables from bleeding out into the global scope. That's just something to be aware of.

But TypeScript also provides some tools for us to improve the tone that we have when writing object-oriented code. For example, we can mark members as private so that they can only be used inside of this class definition. This means that we can separate our public API from internal logic for this class. For example, if we want to make this icon value immutable, we can make it private and we'll define a getter so the user can read the value but not change the value.

Another important thing to point out here is that class instances can have their own internal state. Let's imagine we have a button where the user can toggle the emoji and maybe go back and forth between different states. This is a really simple thing to implement in object-oriented programming. We'll add another private property to this class called `previous` and then use a getter to retrieve that value. Then we'll define a `change` method which will mutate the actual icon value on this instance. When that happens, we'll first change the previous value to the current icon and then update the current icon to the new value. On the first console log we get the sun icon and `undefined`, and if we mutate the state a couple times, you can see that our internal values on this class instance have changed. So the end result is that we have a class that's encapsulated all the logic for how an emoji should work, and with TypeScript, we automatically have an interface and documentation for this class.

Another cool thing you can do with classes is define static methods. The unique thing about a static method is that it's on the class itself and not an instance of a class. So we'll just go ahead and define a static method here, which itself is actually a pure function, and its job is simply to add one to the input argument. The cool thing is that we can now use the `Emoji` class as a namespace to run this function.

Now we're going to switch gears and talk about composition versus inheritance for code reusability. This is an area where people tend to get very strong opinions, and the actual definition of composition tends to be a little convoluted, but the whole thing really just boils down to this: with inheritance, you start with a larger base class then have child classes inherit all of this functionality and override or extend it with whatever custom behaviors that they need. Composition, on the other hand, breaks apart the interfaces and logic into a lot of small pieces then builds up larger functions or objects by combining these pieces together.

Let's go ahead and take a look at an example of inheritance. We start with the class of `Human` that has a public property of `name` and has the ability to say hi. But what if we have a lot of other objects in our program that are similar but implement slightly different features based on what they're designed to do? For example, in a video game you might have a human character and then a superhuman character that has all the human abilities but with a little something extra. In TypeScript, we can simply inherit all the functionality from the human class by saying `SuperHuman extends Human`. We do have an argument in the constructor, so we'll also need to add that to the constructor without private or public. Then we call `super()`, which will execute the code in the constructor of the parent class, which in our case is just initializing this name property. At this point, we'll go ahead and define an additional method called `superPower`. Then we'll create an instance of the `SuperHuman` class, and what you'll see here is that it has this superpower method whereas the regular human does not, but the superhuman can still call all the methods that were defined in the parent class. Inheritance can be great in the right situation, but you want to avoid creating really deeply nested classes because it becomes very hard to debug when things go wrong somewhere in the middle.

As an alternative, we can use composition, and there are actually multiple different ways we can apply this pattern. In Angular, we can do it by injecting services into our components, and also at the template level by creating directives. I'm not going to cover that here, but it's just one of the awesome things about Angular that I've covered in many other videos.

Another alternative is to concatenate objects together, which I've seen covered in several different articles on the web. The idea here is that you decouple your properties or behaviors into objects or functions that return objects. We can then merge all these objects together into a final function that does everything that we need it to. This is usually referred to as a mixin pattern, and it's just a certain type of multiple inheritance. So the terminology between composition and inheritance is sort of convoluted. In any case, this mixin pattern can be very powerful, but in its current form, we lose all of the ergonomics of class-based object-oriented programming. That might be a good or bad thing depending on who you ask.

---

### Mixin Patterns

But TypeScript actually gives us the flexibility to use mixins in a class-based format. First, I'm going to pull in this really ugly function from the TypeScript Docs, which we'll see in use here in just a minute. From there, I'm going to create a couple of small behavior classes that define the individual behaviors instead of trying to encapsulate everything in a single class. So these classes are more concerned with what something does instead of what something is.

Now, in the `SuperHero` class, there's a very subtle difference from the previous example. Instead of extending the class, we are going to implement multiple classes. When you implement something, you're only concerned about its interface and not its underlying code. It's the `applyMixins` function that we defined at the very beginning that will actually take these interfaces and apply their code to this class. That does leave us with some extra boilerplate code where we have to actually type the return values on the methods for this class. In this case, we have two methods: `sayHi` and `superPower`, both of which return strings. And the final step is the requirement to call that `applyMixins` function with the base class as the first argument and the mixed-in classes as the second argument.

Now we can finally answer the question: is a hot dog a sandwich? If you use inheritance, then you're going to have to inherit from some base sandwich class, which means it is a sandwich. But if you use composition, then you can just pull in the hot dog and the bun, meaning that it is not a sandwich.

I'm gonna go ahead and wrap things up there. If this video helped you, please like and subscribe, and I just want to say thank you to everybody for an amazing 2026. I'm super grateful for the community around this channel, and I look forward to pushing things even further in the future. I'm going to be taking a short break for the next couple of weeks, and then I have a video planned for the future, so stay tuned for that. I hope everybody has an awesome end of the year, and you can still find me on other platforms if you have any questions or need anything at all. Thanks for watching, and I'll talk to you soon!

---

## Writing Better Code in TypeScript

One of the best features of TypeScript is their inference, and specifically when it comes to return types where they're just automatically inferred for you without you having to manually specify them. This is great because manually specifying return types could be quite long and convoluted. But there are also many scenarios where you need to specify a return type to have good, high-quality code. In this video, I want to talk about all the scenarios where specifying a return type will give you better code so that way you can make sure you're writing the best possible TypeScript code.

Also, if you're interested in really taking your TypeScript skills to the next level, I recommend checking out my TypeScript utility types cheat sheet. It'll be linked down in the description for you. It's completely free, in light and dark mode, and can really help take your TypeScript code to the next level.

Welcome back to [Web Dev Simplified](https://www.youtube.com/@WebDevSimplified). My job is to simplify the web for you so you can start building your dream project sooner.

---

### Recursive Functions

And before we dive into some of the more opinionated nuance, I do want to talk about one scenario where you are required to use return types in TypeScript. And that is anytime you have a recursive function.

For example, I have this Fibonacci function which takes in a number, and it's going to calculate the Fibonacci sequence for that number specifically, and it calls itself because that's the recursive version of this function. And anytime a function calls itself, TypeScript doesn't know what the inferred return type is because, obviously, it doesn't know what the return type of Fibonacci is. So anytime you have a recursive function, you need to make sure you specifically type the return type. In our case, this is a `number`.

And that'll actually show us that we had errors in our code down here, because if you don't type the return type of a function, it defaults to a return type of `any`, which is obviously not very useful. So I just wanted to get this out of the way quickly because this is the one time where a return type is required.

---

### Catching Errors

Now next, I want to talk about some of the advantages or disadvantages of using a return type. Let's take this very simple example. You can see here I have this `saveUserService` which we can call and validate some user input, like making sure the age is a proper number and so on. And we call out to this save user database. You can just imagine that this is calling out to like Drizzle or some other database client. In our example, all it's doing is it's just either returning `null` if it's unable to save the user, or it returns us the user object. A relatively simple function. You can see here we have that save user function. It returns user or `null`.

Now in our case, we want to add our validation to this save user service. So to do this is rather straightforward. We can just say if our age is less than zero, we have some type of problem. So if we have some type of problem, maybe we want to log out some error that we have some issue with our code. And otherwise, we may just want to return that we don't have a data value here. So we'll just return `undefined`, saying that we don't have a particular user for this.

It seems like everything's perfectly fine because, you know, that's kind of how our save user DB works. If we have some type of error or something goes wrong, we just return no data. In this case, we return `null`. The issue is, though, is that now we are returning either a user or `null`, or here we're returning `undefined` because that's the default if you don't actually return a value. So our function now returns a user, `null`, or `undefined`—one of those three values—while before we added this code, it only actually returned `null` or a user. And by adding this little bit of code, other places where we used the save user service are now broken because it only expected us to return `null`. And now you can see down here, this new user could be user or `undefined` because we're not actually checking for it.

This is a bit of a contrived example, but you can see how easy it is to make a mistake like this where you modify your code and the inferred return type from TypeScript changes because your code changes, but it actually impacts the rest of your code in a non-trivial way. This is an instance where having a return type may be useful. For example, if you know the return type of this needs to either be user or `null`, you could specifically say that. And if we just make sure we export this user type up here and we import that user type here, we're now going to get an error inside the function saying, "Hey, we can't return undefined because it's not of the type user or null, and we need to make sure we return null instead here, which now fixes the errors in the rest of our code."

So having return types can help you when you're modifying a function to make sure it still sticks to the exact same signature that you expect that function to have. Obviously, the downside of doing a return type like this, though, is that you essentially are duplicating a little bit of code. You're specifying what the return type looks like here, and then you're specifying often a very similar shape inside of your function.

---

### When to Use or When Not to Use Return Types?

So when is it time to use a return type and when is it time not to? In my opinion, by default, I would recommend not using return types for any of your functions. Just by default, leave off return types. And for the most part, that's going to work fine for many projects.

As your project starts to get larger, though, there are specific scenarios where a return type makes sense. And one of those scenarios is if you're writing a library. Obviously, if you're writing a library that other people are going to use, having these hard-coded signatures that say exactly what something is going to return makes it so that as you update that library, you don't accidentally change the return type of a function, which may break other people's code, even if it doesn't break the code that you're currently working on. So, if you're creating a library to use by other people, obviously, use return types for your functions that are exposed in that library.

But even if you're not creating your own library, let's just say you're creating a helper function inside of a large project. For example, this `saveUserService` function is a function that's going to be used many places in our application, everywhere we're saving a user. So, this is something that is almost akin to library code. It's not technically a library, but in our particular application, it works as a library in our code. That's a scenario where it may make sense to add on a return type because our code is kind of acting in the capacity of a library. And when we update this code, we want to make sure that it still conforms to this return type and that we don't accidentally make a mistake by returning `undefined` instead of `null` or some other thing in that similar vein. And the main reason why I do recommend a return type for this style of code is because this thing is going to be used throughout your entire application in many different places. So you're not always able to see the exact impacts that changing the code in this function may make on the rest of your codebase.

While if, for example, we had a simple function, let's just come down here and we're going to create a simple function. It's just going to be a random helper function that is only useful for this file. We're not even exporting or anything like that. This type of function where it's just a small helper that you're using in one-off type of scenarios—this does not make any sense to write a return type for, because if you mess up the type inside this function, accidentally return the wrong thing, it's only going to affect the local file you're inside or maybe a very small subset of files, which is easy for you to see because it's essentially a locally scoped function which you're really only using in a few places.

It's pretty much the exact same thing with helper functions that are arrow functions as well. Let's just say we had like an `addEventListener` on here and we wanted to write out a function like this that's going to return something if this function actually did return something. It doesn't make sense to add return types for this type of function or any other type of small one-off function, especially if you're writing like a constant variable like this that's just going to be a simple function. Again, it doesn't make sense to write return types for this because it's a very simple and straightforward function.

Now, another scenario that a lot of people don't really talk about is a great use case for a return type is actually if you're using AI inside your code. If you're using AI to write a lot of your code, having those return types can actually help the AI understand what different parts of your code does. So having more return types in your code can make it easier for your AI to parse the code instead of having to also infer the types just like TypeScript. It can essentially look at the code and say, "Oh, I know what that type is based on what the actual function definition is cuz it's set there right in the return type."

---

### Optionally Very Useful Return Types

Now, another instance where you can or cannot use return types, and I think return types are really useful, is when you're trying to return very specific values.

Let's just say that we have a simple function here. It doesn't really matter what this function does. And inside this function, we're trying to return an array where the first value is a number and let's say the second value is a string. When I hover over this function, you're going to notice that it returns to me a string or a number array. So, it doesn't actually know that the first value is always a number and that the second value is always a string. It just assumes it's an array with strings and numbers in there mixed about. One thing you could do to fix this is you could put an `as const` after this. Now, if I hover over this, you can see that it's a readonly array where always the first value is the number one and the second value is the string "k". So at least we now know the first value is a number and the second value is a string. But by adding `as const`, we have marked this as read-only, which may not be what you want. And since we have hard-coded values, it's using the values of one and a string directly.

Another way to get around this is instead to use a return type. Here I can say that I'm going to return an array, or a tuple in this particular case, that starts with a `number` and the second value is a `string`. Now when I hover over this, you can see I get an array where the first value is a number and the second value is a string. And if I were to call this function and try to get the data out of that, you can see if I destructure this, the very first value I get out of here, if I hover over it, is a number, while the second value is a string. And again, if I don't have that hard-coded return type, the first value could be a string or a number, and the second value could be a string or a number. So, anytime you want to kind of restrict what the return type of something is, adding that specific return type is really helpful.

This also works even with like a string. Let's say I want to return the string "left", for example. From here, we'll get rid of the hard-coded return type. If I hover over this `T`, you can see it just returns a type of `string`. It doesn't know if it's the string "left", "right", and so on. But if I know I always want this to return either the string "left" or the string "right", I can just come in here and I can say that it's either going to be the value `"left"` or it's going to be the value `"right"`. This is another use case where having hard-coded return types is really useful. Or you can do the exact same thing by using `as const` here, and now you can see the only return for this is `"left"` because that's the only value I'm returning.

Another very useful case for specific return types is when you want to return two different sets of data based on whatever you pass in. Let's just say we pass in a boolean here. And if the boolean is true, I want to return one thing. So if `B`, then I want to come in here and we'll just return an object that says `error: true` with a message that's just whatever my error message is. But if I don't have an error—I don't have that boolean set to true, but it's set to false—instead, I want to return something entirely separate. It doesn't matter what it is. Let's just say I return a string. So when I look at the return type of this function, you can see that it is this string or it's going to be that error boolean type right here. Now this works because our object and our string are two different types.

But what happens if we return things that are quite similar here? I'm going to return something that, instead of having an error and a message, is going to have data, which we'll just set to whatever—it doesn't really matter, we'll make it a string. And we'll just put some other property on here as well. And then finally, we'll put a message on this one as well. So now we have a bunch of different properties being defined on this object, and we hover over this type `T`, you can see we get kind of an interesting object. You can see `error` and `boolean` are required here. `data` and `other` are kind of this undefined thing that is not required. Same thing here. We have some weird different types going on inside this thing because it doesn't quite know how to narrow this down. This gets even more complicated when you have bigger objects or more complex `if` conditions.

So, this is a type of scenario where it may make sense to actually add a hard-coded return type where in one case you're going to have an error which is going to be `true` in our case, because it's always true, and you're going to have a message which is going to be a `string`. And then we can specify our second return type which is going to be very similar to the return type up here. We have data which is a `string` in our particular case, we always have a message of `string`, and then finally we have our other value which is also a `string`. Now when I hover over this type `T`, you can see we don't get those weird additional extra undefined types being added on because they don't actually make sense in our particular scenario.

And if we try to use this by just getting a variable back by calling `D`, we'll just pass it in true here. If I try to look at my value of `A`, you can see `message` is the only thing being defined on this particular object because it's essentially one of these two different types and I need to narrow it down further from there if I needed to. And again, the reason `message` is the only thing that shows up is because it's the only thing that's shared between these two. Usually when you do these types of returns, you may have a specific key that's different. So in our case, this one may say `error: false`, and then we could specify an `error: false` here. And now down here, I can essentially do a check where if my error is true, then I get one particular type of object—so you can see I get error and message—and if it's not true, you can see I get different data being returned to me. So it's an easy way for me to narrow that down. And this is usually done best when I have a hard-coded return type.

If I actually remove this hard-coded return type, I get interesting stuff. You can see here it doesn't matter if my error is true or not, I still get the exact same data being returned where I have this weird string or undefined for this one. Same thing with our other here; this is a string or undefined. So without those hard-coded return types, I get really interesting data being returned which is harder for me to use.

Now this is just one of many different things to learn about TypeScript. If you want to go deep into how the different TypeScript utility types work, I have a full cheat sheet. It's in light and dark mode that you can download. I'll link it in the description for you. It covers every single custom type that's a utility type in TypeScript that you need to know to really write senior-level TypeScript code.

---

## TypeScript Antipatterns

This is seven mistakes TypeScript developers make. All based on my professional experience on many successful teams, projects, and products. I bet my life at least one of them applies to 90% of the programmers, even more senior ones.

---

### Stringly-Typed

Number one: stringly typed codebase, which is using string even though better types are available. And obviously this is a wordplay on strongly typed, which is what you would expect from using TypeScript.

What is a string? We can think about it as a union type of all the possible character combinations, and this will go on forever. In other words, it represents an infinite set of values. In fact, any value can be encoded with a string by definition. So, it's not far away from `any` or `unknown`, which we demonize much more often.

If our variable holds only a finite number of possible values, let's say the following subset of string: `"aa"`, `"B"`, `"ABA"`, then a much better type considers just these three as a union type.

Let's look at the following extreme example. We have a type `Product` which holds `id`, `name`, `isValid`, `category`, `status`, and all these properties are typed as `string`. Obviously, the `id` can be just a `number`, though it matters the least because we rarely process IDs anyway. `name` as `string` is totally fine. `isValid` can naturally be a `boolean`, and then `category` and `status`—the most interesting ones here—probably can be represented with finite union types.

So if we wanted to improve it, this is what it would look like. Now every single type is as specific as possible, and `name` rightfully remains a `string` because it's just text.

---

### Type Narrowing

Mistake number two is not embracing type narrowing even though it's so simple, even with the most basic control flow statements such as `if`, `else`, `return`, `switch`, `case`.

If we have a type $A$ representing six different values and we want to exclude these three values from it, then we get a new type $B$ which holds just these three original values. This is precisely what type narrowing is.

In this example, we have five possible statuses that the task may have, and we want to write a function `getTaskDescription` which returns a description based on the task status. Let's say `deleted` and `rejected` are special statuses that we handle with a generic message. All the other statuses are mapped to specific strings. So here, by targeting these two values with `if` and `return`, TypeScript automatically narrows down the original type into a new one. Inside of the `switch case`, it already knows that `taskStatus` is either `pending`, `inProgress`, or `rejected`, and so handling these values is very simple and TypeScript knows we covered every possible scenario.

Let's say we want to extract the `switch case` into a function that handles only these valid statuses. This is precisely where many developers commit a huge sin. They use the original broader type, and now TypeScript believes we have to handle five possible status values even though there are just three of them. So for TS not to complain, we have to somehow return a string also for invalid task statuses.

A diligent TypeScript user will name two status types properly: `ValidStatus` and `InvalidStatus`, and then define a general status as a union of the two. We can then use the narrower type `ValidStatus` and tell TypeScript, "Hey, here are only these three values possible." And so we preserve the type narrowing.

There is another common mistake developers make. Let's say we don't want to have a condition for each invalid status because there can be a hundred of them, and instead we store them in an array or a set like so and check for the invalid status with just one condition. We can also define the type `InvalidStatus` out of the array with this simple trick.

Now, here's the problem. TypeScript isn't perfect, and type narrowing no longer works here. According to TS, our task status can still hold all the five values. To fix this, we have to manually narrow down the type. The simplest way is to extract the check to a function and use type guards. Now, our `if` statements once again properly narrow down the status to just three possible values.

---

### Autocomplete (Interactivity)

Mistake number three is developers not embracing autocomplete or, in general, interactive features of TypeScript. I'll never get it. If we model reality around types, then the code follows naturally. But I keep seeing folks going the other way around. They write JavaScript and then hope TypeScript passes, as if it's some type annotation system like in Python.

Here's the simplest example I could come up with. I got five statuses and want to map each to a string message in an object. The way many devs go about it is either not specifying the type at all or marking it with `as const`. With both, not only autocomplete doesn't work, we also get the error about missing statuses only in the dependents. In this case, our function, which could be in a completely different file.

Another case I saw was people using `satisfies` with a proper type, even though it kind of enables autocomplete. Why use `satisfies` instead of the explicit type? And why even specify the type after the completed object?

Lastly, sometimes people just use an incorrect, more general type. In this case, `Record<string, string>`. Now, we both lose autocomplete and the type is invalid and could cause a runtime error because TypeScript doesn't check if the property is there or not.

Ironically, the fix to all of this is the simplest expression, just specifying the exact type at the very beginning: `Record<Status, string>`. As you can see, my editor will happily generate the code for me automatically. Until I miss any property or add an extra one, I'm going to get immediate feedback.

So, the gist is: if you already use TypeScript, use it to your benefit. Specify types explicitly as soon as possible and enjoy the interactive experience.

---

### Redundancy and Invalid States

Mistake four: not counting properly, as I like to call it. This is when types unnecessarily express invalid and redundant states, adding overhead and possibly allowing runtime errors.

Suppose our application stores animal data. The animal is either healthy, sick, or in treatment. An initial type looks as follows: there is a boolean `isHealthy` and a boolean `isInTreatment`. How many possible scenarios do these two variables represent? Of course, it's four. Now, our animal can be both healthy and in treatment even though we didn't intend to support this case originally. This means there's an invalid state we unnecessarily support.

An improved type would assume an animal is either healthy or sick, and only in the latter case it can be in treatment or not. How many cases do we support now? Of course, it's just three, which is what we intended. An animal that would be both healthy and in treatment now throws a TypeScript error, which is good.

Naturally, we can clean it up a little bit and extract the common properties such as `name` to a shared interface. This is the final version of a base interface and our two variants, `Healthy` and `Sick`, extending from it.

I want to finish up this example by saying that most likely a more natural type for our animal is just using one variable `status` with a union type or an enum. All three cases are stated explicitly, and you can always create helper functions like `isHealthy` or `isInTreatment`.

A general idea behind the topic of counting is the Cartesian product. Anytime you have an object or a tuple of many values, you can calculate the total number of possible states by multiplying the size of each set the types represent. So for two properties with types $A$ and $B$, having three and two possible values respectively, you're going to get six possible states your application supports according to your type.

To sum it up, remember to count properly and consider only the valid states next time you define a type.

---

### Naming Conventions

Mistake five is poor naming conventions. Again, good names go a long way because they promote proper TypeScript usage.

For starters, if you consider prefixing interfaces with an "I" like in Java, don't. It doesn't add clarity. In fact, the opposite. And Java interfaces are something different anyway.

Similarly, if you add these meta-descriptions of an object structure in a suffix such as `Data`, `Props`, or `Info`, don't, don't do it. We know it's always data, props, and info because that's what an object is by definition. What about the `Object` suffix? Don't, don't, don't, don't do it.

Now, let's talk about plurals. When we consider a type to be a set of possible values, a plural, such as `Animals`, makes sense. Unfortunately, this idea falls short immediately in practical use. "An animal is an Animals"—that sounds horrible. Let's drop this idea forever and always, always, always, always use singulars for the type names. "An animal is of type `Animal`"—that's perfect, isn't it?

With more complex types, for instance, a record of animals, you may be tempted again to use a plural, but that just makes it confusing. Again, for such key-value maps, consider something along `AnimalToName` or `AnimalNameMap`. Or maybe just don't alias this name at all because it's already a pretty common high-level abstraction anyway. So consider these options next time because things get messier and messier as you combine complex types into more complex types.

Let's consider the following generic type. It's a common convention from Java to name type parameters with `T`, `U`, `V`, `W`, and so on. Sometimes it's the way to go because of how abstract our generics are. But if I asked you what exactly this type does, you may not know the answer immediately.

Let's consider an alternative where each type parameter has a more human-friendly name. Now, if I saw it for the first time, I think: "Okay, this type operates on an object and a string path to it. Then I notice the path is broken down to a key, a dot, and the rest—probably the rest of the keys. The type is called recursively with the value of `Object[Key]` and the rest of the path. Oh, and the base case when the answer is already at `Object[Key]`." Okay, so 10 seconds in and I can already guess the type allows me to get the type of the value hidden in a nested object given the path of keys separated by a dot.

But it's not just about the early discovery. It's also following all the uses of `Object` and `Key` inside of the type definition. So to sum it up, sometimes it's very beneficial to use more descriptive names in generics.

---

### Top-Down Type Design

Mistake six: top-down type design, which is defining complex types and then extracting simpler ones from them. So unnatural, counterintuitive, and as I will show, troublesome.

When I say top-down type design, I mean defining a complex type and then simpler types by referring to it. Conversely, bottom-up design starts from atom types and then the more advanced types are built on top of them, just like most things are built.

Suppose in our application we want to have different types of table data and a function that can render any of them. As you can see, if there are two columns, `id` and `name`, then this must be reflected in the data. Each row includes an `id` and a `name`. Of course, any table can have a different set of columns.

In a top-down approach, we start from the generic table type. We need two type parameters: `Columns` contain string IDs, and `Rows` are of a record type where the keys are determined by the column IDs. As you can tell, already quite messy. Even worse, how do we now go about the table type in the `renderTable` function? Like, do we say we support any table that extends from our generic? That's a horrible use of `any`. Or maybe we diligently use the original type, so now we have to copy-paste all the generic parameters and constraints they must meet. All of this is such an avoidable mess we caused because we rushed into the table type definition.

Let's compare it with a bottom-up approach. We start with just a column type and realize its ID is a generic string parameter. Then we realize the same is true for our row type: its data is purely determined by the columns, so it also takes a string column ID parameter. Now, what is a table? A table is columns and rows. And as we just saw, both are determined by some parameterized column ID. So our table type requires just one type parameter, `ColumnId`, and it also must conform to `string`.

Now how do we use this type? Well, any function operating on it must simply be generic and support our one and only type parameter, `string ColumnId`. Can you appreciate how simple and intuitive it is compared to the previous example?

Some other common cases in both approaches. In top-down design, we have a super type and we extract a simpler type from it with `Exclude`. In bottom-up design, you have simpler types $A$ and $B$, and the super type is just a union. Now in any part of our codebase, we can just use $A$, $B$, or $S$ directly.

Similarly, we have an object $A$ and an extended object $S$ with the property $B$. To get the object with just the property $B$, we use `Omit`. But why not just start with simple objects $A$ and $B$ and use type intersection to get the super type $S$?

And when we have a nested structure and want to extract a value from it, TypeScript allows it with the indexed access type. Again, why not just start from the simpler type and create a more complex one out of it?

To be clear, I'm not advocating for never using `Exclude`, `Omit`, indexed access types, and other wonderful TypeScript features. But I highly encourage you to try to maximize the bottom-up approach because, from my experience, it means less code churn, less trouble, and fair type names from the very beginning.

---

### Advanced TypeScript

The final mistake is fearing advanced TypeScript. I see it all the time. Developers open their favorite library, such as React, and panic when they see the types. They may look like this, or this, or this.

But seriously, generic types, mapped types, conditional types—they are not that hard. And once you embrace TypeScript and change your attitude towards "How do I model this reality in TypeScript?", many of these seemingly complicated types will become much more natural.

---

To wrap it up, here are all the seven tips I have for you:

* Don't use string when better types are available.
* Embrace type narrowing. Keep your types specific even when TypeScript doesn't help.
* Make TypeScript an interactive experience where JavaScript code follows the reality modeled in TypeScript.
* Eliminate redundant and invalid states by counting properly.
* Use solid naming and be consistent with it.
* Define types bottom-up, from simple to complex.
* And lastly, learn advanced TypeScript.

What's the best way to learn it? Watch my videos. As always, thank you very much and best of luck. See you next time.

---

## Deep Dive Into Advanced TypeScript (Part 1)

This video serves a simple purpose: I want to demystify the most advanced TypeScript and show you that it can come quite naturally. So next time you see this type or that type, I promise you won't get overwhelmed. The only prerequisite is being comfortable with JavaScript and, ideally, knowing TypeScript generics, which you can learn quickly from my other video.

The central topic we will cover is a JavaScript function called `pick`. It takes two parameters: an object and a string path to a property anywhere deep within it. So if I say `pick(object, 'a')`, I'm going to get `1`. And if I say `pick(object, 'd.f.g')`, I'm going to get `30`. Do you know how to implement it?

Here's an example: split the path by the dot into an array of segments. Start with the object passed and, for each segment, keep digging into the object so that we go from `object.a` to `object.a.b` to `object.a.b.c`. Finally, return the value. And this is JavaScript code doing all that.

But here's the TypeScript question: how can we type the path? It cannot be just any string. As you can see, it should support and even autocomplete only the paths that are valid for the given object. If I pass an unrecognizable path, I'd expect TypeScript to complain about it before I get a runtime error.

We accept only string literals that represent the possible paths in the object, such as `'a'`, `'b'`, `'c'`, `'d'`, and then `'d.e'`, `'d.f'`, and then `'d.f.g'`. The proper type, given this object, would be as follows: it's a set of values represented with a union type. Any other type isn't as precise.

Now, we've just defined our TypeScript problem: given an object type, find the type of all the possible paths within it. How do we go about it? Let's say our TypeScript isn't perfect just yet and change the question a little bit. Forget the TypeScript problem for a moment—but in JavaScript, can you return an array of all the possible paths to its properties?

So, given this object, we want our function `findPaths` to return such an array. Notice that we support string and number keys but nothing else, so we can ignore symbols or other objects. Here's a simple implementation of `findPaths`: we go through every object key. If we meet an object, we recursively call `findPaths` to keep digging. If not, we reach the end of the path, and now we can add the key to the result.

So we get `a`, `b`, `c`, `d`. Then at `d`, we meet an object. We get `e` and `f` from it. At `f`, we meet another object, and there we get the final key `g`. Concatenate keys with a dot, and there's the expected function result with all the possible paths.

Let's summarize the specific JavaScript features we just used:

* `Object.keys` to get keys as strings.
* `flatMap` to get many paths from a single key.
* A ternary operator.
* A condition to check if the value at a key is an object.
* String concatenation.
* Recursion.

Why all the fuss about the function `getPaths`? Because the JavaScript function and our TypeScript type `Path` are the same computational problem: finding a set of all the possible values a valid path can take. In JavaScript, the result is a JavaScript array of JavaScript strings. In TypeScript, the result is a TypeScript type, which is a set of all possible string literals. This analogy would have been even more precise with a JavaScript `Set` instead of an array, but I intentionally chose an array for simplicity, and the paths we generate will always be unique anyway.

Now, let's talk about JavaScript features versus their TypeScript equivalents:

* In TypeScript, to get the object keys, we use the `keyof` operator. That works, but alone it doesn't help us address each individual key and decide what to do with it.
* To get our `flatMap` equivalent, we use mapped types. Just like in `flatMap`, you can map a single value (an object key) into a set of many values (a union type).
* The ternary operator in TypeScript is known as a conditional type and has exactly the same syntax, except its condition must be based on `extends`. With `extends`, you can check if a type is assignable to another type. So, for instance, you can check if our value type is an object, just like we did in JavaScript.
* For string concatenation, template literal strings give you exactly that with types.
* In JavaScript, if we have an array of strings, we have to map them. But in TypeScript, a single type can represent many values, yet we use the same syntax, and TypeScript will distribute all the possibilities for us.
* For recursion, just like we call the JavaScript function by its name in the function body, we call the TypeScript type by its name in its type definition.
* Lastly, for merging results, in JavaScript it's array concatenation, while in TypeScript, a union type merges two sets into one.

These are all the features we compared between the two languages. I hope you can appreciate how similar the syntax is between most of them.

---

### Solution

Okay, now for the finale. I'll prove to you that I can directly convert our JavaScript function `getPaths` (returning an array of JavaScript values) into a TypeScript type `Path` (computing types).

First, let's get the object keys with the `keyof` operator. It works, but it isn't of much use if we cannot target an individual key like in `flatMap`. So, let's use a mapped type. If I leave it like this, I get just the object type. But the trick is to get its value type, so I need to access the object by the very keys we just saw. Voila!

Unfortunately, `keyof` doesn't filter out keys such as symbols as we had it in JavaScript's `Object.keys`. We need to do it manually. We can use a conditional type to check if the key is a string or a number; if not, we return `never`. Think about it as an empty set.

Okay, we already got something. Time to tackle the deeply hidden keys. Just like in JavaScript, if we meet an object at the key, we go deeper. If not, the key itself is the result. As you can see, the check works. Our nested object at `D` is detected properly.

Finally, let's use recursion to handle the case with an object. Just like in JavaScript, we combine the current key and all the recursive paths from it with a template literal. And that's it! Our TypeScript code, mimicking our JavaScript code, finds all the possible paths given an object type. Once again, I hope you can really appreciate how similar both of the solutions are.

---

### Return Type

Okay, so we tackled our main quest, the path type, but we completely ignored the return type of the function `pick`. Because if I specify the key `'a'`, I would expect TypeScript to know that the return value is of type `1`. And if I specify the key `'d.f.g'`, I would expect TypeScript to know it's precisely `30`.

I'm going to leave this as a challenge for you and share a couple of tips on how to accomplish it exactly as we did for the path.

First, you have to realize that this problem is the same as what the function `pick` does: given an object and a path, find the value at the path. However, our function uses a `for` loop instead of recursion. So to convert it to TypeScript, you need to rewrite it using recursion.

Next tip: we need to capture the specific path passed to the function, so it must become a generic type parameter of the function.

And lastly, to break down a string into two strings in TypeScript, use the template literal syntax with the `infer` keyword. If you want to inspire yourself, a partial solution was shown at the beginning of the video.

---

I want to conclude this video with the following: we touched upon the most hardcore TypeScript features—generics, indexed access types, mapped types, conditional types, recursive types, and the `infer` keyword. Obviously, I highly encourage you to learn all of them. But most importantly, with just one example, we showcased why we want all these features and that any TypeScript problem is just a programming problem. So, if you know JavaScript, even that can be a great bridge to advanced TypeScript. And I hope next time you work with complex types, you're not going to fear them anymore. As always, thank you very much for watching and I wish you the best of luck. To learn TypeScript or JavaScript, subscribe and watch my other videos.

---

## Deep Dive Into Advanced TypeScript (Part 2)

By the end of this video, you're not only going to understand how to read complicated types like this, but I'm also going to teach you the skills you need to know to actually be able to write these types yourself.

I'm going to be going over the advanced use cases for `extends`, how `infer` works, as well as many other advanced features in TypeScript.

I'm going to be starting with the most basic, moving all the way up to super advanced stuff at the end, so that you can be confident in writing these really complicated TypeScript types in your own project.

Welcome back to WebDev Simplified. My name is Kyle, and my job is to simplify the web for you, so you can start building your dream project sooner.

And the first thing I want to talk about is the `extends` keyword, because this is a keyword that has lots of different meanings through JavaScript and TypeScript, and we need to kind of clear up what all those different meanings are.

So, the first thing most people think of when they think of `extends`, which is probably something you're used to, is `extends` in the form of classes.

I have an animal class, and I have a dog class, and this dog class `extends` my animal class.

And essentially, all that means is that my dog contains all the same stuff that my animal contains, because it is an animal.

So, you can see here, I can have dog, which has this name that is part of it.

I can say dog.name to get the name of the dog, and it has this constructor that takes a name, because it's inheriting that from the animal.

This is kind of the normal use case of `extends` that you see in JavaScript, as well as many other languages.

But, this is only one aspect of how the `extends` keyword works.

You can also use it when dealing with specific types, as well.

So, what I can do is I can create two different types, and in our case, we're going to be using `interfaces`, because `interfaces` allow you to extend, while actual types don't.

I'll show you the difference between them in a second. So, we can say `interface` `A` right here, and this is just going to have a name, which is a `string`.

And we'll say `interface` `B`. This one right here is going to have an age, which is a `number`.
There we go.

So, now I have two different things, `interface` `B` and `interface` `A`. And what I can do is I can say that `interface` `B` is going to extend `interface` `A`. So, now `B` contains everything from `A`, as well as its own age.

So, we can see here that `B` essentially is a `string` and a `number`.

So, to really show what that's like, I can just say const `B`, type that as `B`.
And now you can see age and name are the only two properties that I am able to define on this particular thing because it contains both all of the properties from `A` and all of the properties from `B`.
So, in this case, `extends` work very similar to how it did with classes.

Essentially, I'm saying `B` is an extension of `A`. It contains everything inside of `A`. If you want to think mathematically, you can essentially say that `B` is a super set of `A`. It contains everything inside of `A` plus potentially more things on top of it.

And you can extend multiple different things. For example, I can have another `interface`.

I can call this `interface` `C` with another name property. And now I can extend both of these different properties.

You can see I extend `A` and `C`. And now I need to define this name two property as well because that's coming from `C`. So, now I'm saying that `B` is a super set of `A` and `C`. It contains everything from `A`, everything from `C`, and then potentially other things on top of that.

Now, if you were using `types` instead of `interfaces`, so for example, I just change all these `interfaces` to `types` and I change up my code so it's actually valid code.

Instead of doing `extends` here, I need to do something slightly different.

I just use the ampersand symbol cuz I'm saying that `B` is a combination of `A` and `C` and this `number` section down here.

And you can see I get the exact same result. Everything is working just fine as before.

So, the ampersand symbol essentially replaces `extends` when you're using `types`. And this is where a lot of the confusion comes in when people start dealing with `extends` in the more advanced use cases we're going to be talking about cuz they think of `extends` as like an ampersand symbol.

But it doesn't really mean and. Instead, it means a super set. `B` contains everything from these two elements.

It doesn't necessarily mean it's `B` and `A`. It's saying `B` is equal to all of the things from `A`, all of the things from `C`, and then anything in addition on top of that.

So, one place where this distinction is really important is when you're dealing with generics because this is kind of the first advanced use case for `extends`.

So, let me just create a type here. We're just going to call it generic.

And this generic type is going to take in a parameter `T`. Now, if you're not familiar with generic types, I have a full video I'll link in the cards in the description for you to check out.

And if you want to really learn everything there is to learn about TypeScript from absolute beginner to all the way super advanced stuff, I have a full TypeScript course I'll link down in the description for you as well.

We have this generic type `T`, and we can just come in here and we'll say that the name is type of `T`. So, whatever this `T` type is is going to be the same type as my name property down here.

Now, often times something that you'll see inside of these generics is they'll have an `extends` keyword after them as well as some type.

So, in this case we'll say `extends` `string`. And we're not necessarily saying that `T` is `T` and `string` because that doesn't really make sense cuz `T` is not a value, it's whatever it wants to be.

What we're saying in this case is that `T` is a super set of `string`.

It contains everything that `string` contains and then potentially more stuff on top of that.

That essentially means that `T` is a `string` or something that essentially `extends` a `string`. It is a `string` plus more.

So, to use this particular thing we can say here that we want to have a variable, we'll say const `A`, we'll give it that generic type.

And for this generic type we need to make sure that we pass in a `string` as whatever that generic type is.

So, it could be a hard-coded string like this. It could be the type `string` like this.

I could even take this a step further by creating my own custom type.

And this custom type is essentially going to have some properties. We'll say that it's going to have a name property on it.

Actually, let's make it age so it's a little bit more clear what's going on.

And then we're going to say that this is also going to be a `string`.

So, essentially this custom type is everything that a `string` is plus it has an age property.

So, I can actually use that inside of here because it is essentially a super set of `string` cuz I'm taking everything from `string` and putting that inside my custom type.

So, this `extends` keyword when used inside of a generic like this where you have it inside these angle brackets, what that means is `T` is a super set of `string`.

And essentially that just means when you pass in your generic value of `T` or whatever it's going to be, it needs to at least contain all the properties of the thing that it's extending.

This is really useful to essentially narrow down and say, "You know what? This must be a `string` or this must be an object or this must be a function."

Cuz if I type in something like `number` here, I'm going to get an error because now I'm passing in `number`, which does not satisfy the constraint of being a `string`.

Now, this is again something you've probably already seen before, but this final kind of way that you can use `extends` is the complicated way that we saw used all over the place in here.

And that is essentially by doing ternary if statements. So, essentially the ability to do a conditional type or an if statement inside of TypeScript is also managed by this exact same `extends` keyword.

So, generally this is again something you're going to do with generic types. So, we'll use this exact same generic here.

And what I specifically want to do is I want this generic to return `true` if I have a `string` passed in, I want it to return `false` otherwise.

So, we can say `T` `extends` and I'm going to say `string`.

So, again, I'm saying does `T` is it a super set of `string`?

Is it at least as big as my `string` if not it includes additional things. So, is this of type `string` or beyond?

If so, then what I do is return whatever comes after my question mark, a normal ternary.

So, in our case, we'll say `true`. Otherwise, if this `extends` statement is `false`, it's going to do whatever is after this colon right here.

So, in our case, we will say `false`. So, now we're not specifically saying that this `T` must extend a `string`.

That what we would do instead of here. If we said this, then `T` must extend a `string`.

What we're essentially saying is `T` can be anything. We don't care what it is.

If it does extend a `string`, then we're going to return `true` as our type, otherwise we return `false` as our type.

If we hover over `A`, you can see that `A` is typed as `false`.

Well, if I pass in a `string` here, you can see that `A` has been typed to `true`.

And if I go back to where I had my custom string here real quick, here we go, and I pass in my custom string, since that is an extension of a `string`, it's still going to return `true` as the type for `A`. This ability to essentially perform if statements and conditionally choose one type versus another type is really powerful inside of TypeScript.

If we take a look at this other file, you'll notice that we use this all over the place.

You can see here, I'm doing an extension, and then I'm doing some code, otherwise I'm doing another extension.

I'm nesting my ternaries and then doing something else. And again, nesting my ternaries further and further.

And that is one downside to TypeScript, there's are no way to write your if checks without using a ternary.

So, you often end up with many, many levels of nested ternaries in TypeScript, which makes the code more intimidating and difficult to read.

But, if you realize that all this is essentially saying is, if param type is a `number`, do this code.

Otherwise, if param type is a plural, do this code. Otherwise, if it's a date, do this.

If it's a list, do this. If it's enum, do this, and so on.

All we're doing is just one single if check at a time, do one thing, otherwise do something else.

Do one thing, otherwise do something else. It's a very common pattern that you're going to see inside of TypeScript.

And we don't have to return `true` `false` here. We can return whatever we want.

For example, let's say that we're going to have an object, and this is going to have a property on it, and the property of this is going to depend on the type of this `T` here.

So, if `T` `extends` a `string`, then we want the property here to be a value of `string`.

Otherwise, what we want is the property value to be `number`. Now, what happens inside of here is my property value is a `string` right now because this `extends` a `string`.

If I type in something else, for example, `void`, it's not a `string`. This is not a `string` at all.

So, now you can see this is giving me an error because this should be a `number`, and now it's successfully working.

So, you can see here I can use that to define different types based on different things, and I can even nest this further if I wanted to.

For example, I want to check to see if it `extends` a `number`, and then I'm going to use a `number` type.

Otherwise, I'm going to use some other type. So, let me just come in here, fix that bracket, and let's say that we're going to set `undefined` as the final type for this property.

So, now you can see here, if I pass in a `number`, this correctly is a `number`.

If I pass in a `string`, this is going to ask me for a `string`.

If I pass in something other than those, for example, `null`, it's going to expect this to be `undefined` is the only value that allows me to pass to it.

So, I can do multiple different layers of nesting as deeply as I want or shallowly as I want.

But, again, that just makes your code harder to read. But, unfortunately, inside of TypeScript, there's no way to do these if checks without these question mark syntaxes.

Now, the next thing that I want to talk about is the `infer` keyword, which essentially `extends` upon the `extends` keyword, no pun intended.

But, the `infer` keyword is, I think, one of the most powerful keywords inside of TypeScript when it comes to creating complicated types.

And if we look down here, you can see that I heavily use this `infer` keyword inside of this type to do really powerful things.

So, let's take a look at what that `infer` keyword does real quick before we start diving into some of the more complicated things we can do.

I'm going to clean this code up slightly, just get back to where we have the generic of `T`. Now, this `infer` keyword is only useful in conjunction with `extends`.

So, I can say here `T` `extends` And what I want to do is I want to extend something slightly more complicated.

So, I'm going to say that I want it to extend an array of values.

And we could say, for example, it's going to be an `unknown` array because I don't know what those types are.

But, what I want to do is I want to figure out what the type of those values are, and I want to do something with that type.

So, what I can do is I can say `infer`, and then give it whatever type I want, for example, `A`. And now, what's going to happen with this is I'm saying, "Hey, does `T` extend an array of any type?"

It doesn't matter. If it does, then I'm going to set a new generic variable `A` to whatever the value of that array type is.

And I can, for example, return `A` here, or I could return `never`, for example, if it doesn't infer a an array.

So, essentially, if this generic type that's passed in is an array, then my type is going to return whatever is inside that array.

So, if it's an array of strings, it'll return `string`. Otherwise, if it's not an array, it returns `never`.

So, let's take a look at that in a quick example here.

I'll just pass in an array with some strings inside of it, just like this.

Now, if I hover over `A`, you can see the type of this is going to be those two specific string values cuz I'm hard coding the values in. If I were to come in here, and let's just say we're going to create an array of strings, something like that, and then I'm going to take `B`, and I'm going to use that as my type here, type of whoops, `B`. There we go.

Now, I hover over `A`, you can see I get `string` as my value being returned.

If this array also had a `number` in it, I would get `string` or `number` being returned.

But, if `B` is, for example, just a `string`, it's not an array of any form, if I hover over this, you can see I get `never` being returned.

So, this `infer` keyword is a really useful keyword for being able to dive further into a type and then doing things with that specific type.

I can even go further and extend upon that. So, I can say if `A` `extends` `string`, then I want to do something else.

I'm going to say it's going to return `number`, otherwise I will return `never`.

So, now if I have an array of strings for example, and to make sure that my code is perfectly working fine, I need to add another `never` onto the end of here.

So, essentially whats happening is I first check, hey does `T` extend an array? If it does, run this code.

If it doesn't, return `never`. Next, I'm checking, okay, what is the thing inside my array `A`?

That's what I called it, I inferred that. If that `extends` a `string`, then I want to return `number` as my type, otherwise I return `never`.

So, now you can see here when I hover over `A`, it returns the type of `number` because my string or my `B` value is an array with strings inside of it.

That's the only way I get to this specific value right here.

This is an incredibly powerful tool inside of TypeScript and it's used in a lot of the built-in types.

For example, I'll just come in here and I'll say type `A` is equal to and I want to get whatever the return type of fetch is, just like that.

And I need to put type of here. So, I'm just taking the fetch function and getting the return type.

And you can see here I'm getting a promise that returns a response. That is the thing that fetch returns.

If we hover over this, you can see the return is a promise that returns a response.

Well, we can actually build our own return type very simply. I'm just going to say custom return type.

And this custom return type function is going to use that fancy syntax we talked about.

We're going to come in here with a `T`. First of all, I just need to make sure that this is a function.

So, to make sure it's a function, we can say it's going to take `any` arguments.

So, this is going to say literally this takes `any` arguments and it's going to return to us `any` value.

So, this is a function that takes `any` arguments and returns `any` value. I don't care what it is.

Then what I want to do with this type is if `T` `extends` essentially a function, which we already know that it does, what I want to do is I want to get the return type of it.

So, essentially I'm going to take this function syntax just like we had before and I want to get this part of it.

I want to get just the return type. So, I'll say `infer` `R`. I'm saying I want to infer whatever this is and use that particular type.

Then I can say return `R` or return `never`. Now, what this little bit of code right here is doing is essentially I'm saying that `T` must extend a function of some form.

Then what I'm doing is I'm getting the return portion of that function and returning that, otherwise I return `never`.

So, if we hover over `A`, by default, it says a promise of a response with the normal return type.

If I use my custom return type and paste that in, you can see we get the exact same value, promise, which is a response.

And that's again because we're using this `infer` keyword to figure out all of this information for us.

It's inferring whatever the return portion of this type is. I don't know what this is. It literally can be `any` thing.

All I'm doing is I'm saying whatever this type happens to be, put that inside this variable called `R`, and then return that variable.

And I can do other things with that. I can, you know, throw on an `extends` on top of here and so on if I want to, but I don't have to.

I can even do the same thing with awaited. There's a built-in property called awaited, and all this does is it takes a promise and it gives you whatever the return of that promise is.

So, in our case, you can see we get response here because it's a promise that returns a response, so it gets us the response portion.

Well, I can create my very own type called custom awaited, and this is going to work very, very similarly.

We can come in here with our `T`, and we can say that this is going to extend a promise of `any`, just like that.

If we want to make sure it returns a promise. I believe TypeScript doesn't force you to do this, so I'll actually leave this off and just leave it as `T` to make it a little bit easier.

Then we can say `T` is going to extend that exact same promise syntax, and we know that this can be `any` value inside of here, but I want to get what this type is.

So, we just throw in an `infer`, and we can call it whatever we want.

In our case, we'll call it `P`. So, we'll say `P`, and then we're going to say that it's going to return by default `T`. So, essentially, if it's not a promise, it's just going to return itself.

So, now you can see this returns response with the normal awaited.

If we throw in our awaited, and we hover over this, you can see it also returns response.

It works exactly the same as the built-in function. So, this `infer` keyword is incredibly powerful, and when you're writing complicated TypeScript types, it is probably the most powerful tool that you're going to use, and it can do everything from simple stuff like this all the way to complicated code like what's going on inside of here.

And this is specifically using a trick inside of TypeScript, which is template literals inside of TypeScript, which is the next thing that I want to talk about for an advanced feature.

You'll notice inside of my `extends` here, you can see `S` `extends` to `string`, so I know that `S` is a `string` of some form.

Now I'm checking to see what the actual syntax of that string is.

I'm saying, "Okay, this string is some string followed by an opening curly brace, followed by a variable that I'm creating called param, followed by a closing curly brace, followed by another parameter that I'm creating called rest."

Now, this may look a little complicated in this syntax, so let's take a look at a simpler version to understand exactly what's going on.

Imagine I have a string, for example, that looks like this. It's going to have a param, and it's going to have a value.

There we go, super simple. It's going to have a param on one side and a value.

We'll even call it key value, so it's super straightforward to understand what's going on.

This is what we want to create a type for. So, I'm going to create a type to be called key value splitter.

This is a generic type, and we know that `T` must be a `string` because I'm going to be passing in a string, and all I want to do is I want to return an object which is a key and a value, and it's going to be the key is going to be equal to this part of my string, and the value is going to be equal to this part of my string.

So, to do that, we can really easily use the `extends` keyword.

So, we can say `T` `extends`, and we already know that it `extends` a `string`, but I want to check a string in this particular format.

So, what I'm going to do is I'm going to come in here, I'm going to say that we're going to have our key, which we're going to infer as `K`, followed by the next section, which is going to be our value, so we're going to infer that as `V`. So, essentially, all I'm doing is I'm saying, "Hey, inside of my code somewhere, I have this particular string portion, which I'm going to call `K`, followed by a colon, followed by some other string portion called `V`. I don't care what it is, it just comes after the colon. If my string has that essential format, then I want to return the object,

which is going to be key, which is a type of key, and value, which has a type of value. And I believe I just called those `K` and `V` just like that. Otherwise, if I don't have anything in that format, I'm just going to return `never` for this. So, we can actually see this in action. We'll say type `A` is equal to that particular type, and I'll pass in this exact string. And you'll notice when I hover over `A`, you can see my key has the value of key, and my value has the value of value.

If I change this to, for example, say name and I change this to say Kyle, you can see that my key is name and my value is Kyle.

It's perfectly updating based on what's on either side of my colon.

Now, if I pass in a string that doesn't have a colon, for example, I put in like an underscore here, you can see this just returns me the type of `never` because it doesn't meet this particular syntax.

There's no colon inside my string, so it essentially says this does not match, I return `never` and do nothing else.

So, the combination of `extends`, the `infer` keyword, as well as this template literal syntax can allow you to do some really complicated and cool stuff with TypeScript, which makes some of the really complicated stuff such as this extract param options function, which is inside my internationalization crash course.

I'll link the video for you in the cards and description because it goes over all this code in quite a bit of depth, but essentially you can see I'm able to use all these different things in conjunction to create these really complicated types that allow me to extract things out of these actual things.

So, I can extract a bunch information about parameters that are wrapped inside of these curly braces and have some colons in between them.

So, you can see I'm taking these very small pieces, throwing them all together into one more complicated type, as well as another more complicated type to give myself some really, really impressive TypeScript code that can do really cool and important things.

Now, the final advanced feature I want to talk about is going to be one that deals with looping over objects.

So, let's create a really simple object type here. We'll just say that this is going to be `O`, and this is going to have two different properties, a name which is a `string` and an age which is a `number`.

And I want to be able to create a new type which takes this `O` type and conforms it to just do different things with it.

So I can do is I can call this my new type.

I'm going to set this equal to an object, and with this particular object, I want to do things based on this `O` type up here.

But of course, I'm going to be doing this in a generic way, because if I already know what my `O` type is, I could just obviously come in here and say name and do something, and age and do something.

But I want this to be generic, so that no matter what this type up here is, I can do whatever I want with it.

So we'll just come in here with a generic type of `T`, just like that.

And then what I want to do is I want to say that I want to get all of the properties inside of that key of `T`. So I'll call them `P`, you can call whatever you want, and you can say `in` `keyof` and then `T`. So essentially what this little bit of code is doing inside of here is it's saying get every single key inside of my type of `T`. So if we pass in `O`, so we could just say const `A` is going to be new with that `O` type, just like that.

What essentially I'm doing is I'm saying, "Okay, all of the keys inside of `O`, for each one I'm going to call that particular key `P`."

So I have name and age are going to be passed in. And this doesn't look like it creates a loop, but this actually creates a loop for us.

And what I can do is I can use each of those values and redefine them as `undefined`.

So now every single value that was inside of my `O` object is going to be redefined as `undefined`.

If I hover over side `A` here, it doesn't actually give me the type, but if I look inside of here at age and name, you can see both of these are set to `undefined`.

If I specify `undefined`, they work, but if I try to put like a `number` inside of here like it was before, I get an error because this must be `undefined`.

You can see the type is specifically `undefined`. But I can actually do something specifically with the actual keys themselves if I want to.

So for example, I could use `T` `P` like this. I'm saying essentially give me the parameter from `T` at that key.

What this does is this doesn't change anything at all. If I look at my `A` object, you can see my name is a `string`, and my age is a `number`.

Everything is still exactly the same as before, because by doing this I'm just accessing whatever this type is right here, and not changing it at all.

But I can take this a step further. I can say if it `extends` a `string`, well then I want to change it to a `number`.

Otherwise, I don't want to do anything and I just want to leave the type as `P` as before.

So, now I'm essentially converting all of the strings and changing them to be whatever that type is supposed to be.

So, it's either going to change from a `string` to a `number` or it's going to stay what it was before.

So, now you can see name is supposed to be a `number` because it's being changed from that `string` type.

I can even change this by just putting `P` over here to kind of show you exactly what `P` is.

Essentially, all this is doing is it's taking whatever my key is and using that as the value.

So, age must specifically be set to the value of age and name must be set to the value of name because that's what I'm essentially telling them that they need to be.

So, this is useful if you essentially want to remap some types inside of an object, but the place that this becomes even more useful is if you want to modify attributes of this object.

For example, let's say that I have a `readonly` name. So, my name cannot be changed. It's `readonly`.

And if I hover over this name property here or actually just try to change it, I'll say a.name is equal to something, you can see I get an error because this is a `readonly` name property.

Well, I can actually change that particular property. So, let's come in here. First of all, I'll say `T` `P`.

So, at least these go back to what they were before. So, you can see I have a `string` which is a name and I have a `number`.

Nothing has changed about my object, but I want to remove the `readonly` property from it.

What I can do is I can put `readonly` in front of here with a minus sign in front of it and that removes the `readonly` property from anything inside my object.

So, now you can see I can rename my name property down here just fine with no problems.

I'm able to remove `readonly` or if I want, I can add `readonly` which means now my age, if I come down here and try to reset that, you can see I also get an error because now that is a `readonly` property as well.

So, I have the ability to add or remove the `readonly` property as well as the ability to add or remove the optional property.

So, tobacco making this optional. So, if I put a question mark here, now these two properties are optional.

You can see I can leave them off and my code works just fine.

But, I could also put a minus sign here and that removes the ability for a property to be optional.

So, for example, if my age is optional up here, it's now no longer optional cuz I removed the ability for it to be optional.

So, I need to pass in an age, otherwise I'm going to get an error with my code.

Now, let's just bring this back to what we kind of had before we had `string` and `number`.

Get rid of all this extra optionality stuff. So, essentially we have just a normal object right now.

And what I want to do is I want to rename my keys.

So, essentially instead of just being a name that returns a `string`, I want this to be a function called get name that returns to me a `string` when you call this function.

Well, that's actually something that's quite easy to do by using the `as` syntax.

And this is something you're probably used to with renaming or re defining what a type is.

You're saying, this thing is forced to be this particular type. But the `as` syntax in this particular case allows me to rename what my key is.

Because by default the key is just going to be the same as what it was before, but I'm able to rename what that key is going to be.

So, I can rename that key to anything that I want to name it to. So, I have my `P` property here.

That's what my key was originally called. And I can just put the word get in front of it.

And now inside of here, I need to put get age and get name. But you'll notice that it's not the greatest format.

I wish the A here and the N here were capitalized.

So, I can actually use the `Capitalize` default function directly inside of TypeScript to now capitalize whatever that `P` type is.

Now, I'm getting an error because essentially a object can by default have keys that are going to be a `string`, a `number`, or `symbol`.

In my case, I want this to only be string-based. So, I can say that this is going to extend a `Record`, which is going to be `string` and `any`.

And that's essentially just saying that my key here, this `P`, must be a `string`.

Now, I'm still getting an error because TypeScript's not quite smart enough to know that, but I can just ampersand this with the `string` type.

And that essentially coerces it into being a `string` of some form. Essentially, it's saying it must also contain all the properties of `string`.

So, now if I hover over this `A`, come down here, you can see I get get age and get name.

But right now, they it still return a `string` or a `number`. They don't actually call a function.

So, instead I want to turn these into a function by just doing this. So, now they are actually functions instead.

So, now get age here is a function that's going to return a `number`.
and get name
just like that.

This is also going to be a function that returns to me a `string`.

And you can see now, essentially what I've done is I've taken this particular object and I've created getters for all of the different properties inside of that object as a brand new type.

This isn't something that I use all that often, but the ability to essentially map one type to another type, I think is really powerful cuz objects are something you use all the time inside of TypeScript and JavaScript, and there's often cases where you need to do this type of mapping, and this `in` `keyof` combination with `as` is the only way to really efficiently do that.

Now, if you enjoyed this video and you're looking to take your TypeScript skills to the next level, I highly recommend checking out my TypeScript Simplified course.

It'll take you from absolute beginner all the way up to an expert level TypeScript developer.

I'll link that down in the description for you. And if you want to see a more in-depth dive into the code that I showed you at the start of this video, I'll link that video right over here where I go over all of the code inside of there in an internationalization style library.

With that said, thank you very much for watching and have a good day.

---

## Decorators in TypeScript

Decorators are one of the coolest features in TypeScript. We see them used all over the place in frameworks like Angular, MobX, and Stencil to help us write more elegant code. But have you ever created your own from scratch?

If not, today's video is all about the practical applications of TypeScript decorators. We'll look at a whole bunch of different examples and we'll even go so far as to implement an API that looks similar to React hooks in Angular, and we'll do it with only five lines of code. If you're new here, like and subscribe, and you can find the full source code on fireship.io.

So, what is a decorator exactly? It's just a function that allows you to hook into your source code and either extend the functionality of it or annotate it with metadata. So why would you ever want to annotate your code with metadata? The answer is you probably don't. There might be some good use cases out there, but it comes more into play if you're building something like a compiler—like the Angular compiler, for example—and you need to analyze the metadata to do things like dependency injection.

So decorators can provide this metadata, but they can also directly hook into your code and alter the behavior of it. And that's what's really useful to the average app developer because it allows you to write abstractions that are clear and concise. But they're almost too good at creating abstractions, so you need to be careful not to overuse decorators. It can be tempting to create a new decorator for every little thing, but they should be reserved for logic that's stable and that needs to be reused frequently throughout the app.

There are five different things that you can decorate: class definitions, methods, properties, getters and setters, and parameters. We'll be looking at examples of all these throughout the video, but basically, the function that you implement will be dependent on the thing that you're decorating. In other words, the function arguments required to decorate a class will be different from the arguments required to decorate a method.

I'll be using Angular for this demo so we have some actual working examples. You can see here I'm in a component file, and I've simply taken out the component decorator and replaced it with this "frozen" decorator. Basically, what we want to do is prevent this class from being extended. When you're extending a class with inheritance, you need to be careful with decorators because the inherited class won't actually receive the functionality of the decorator. That being said, you might just want to freeze or seal the class, so let's build a decorator to do that.

We'll create a function called `frozen`, and it takes the constructor function from that class as its argument. From there, we can just call `Object.freeze` or `Object.seal` on the constructor and the constructor prototype, and that's all it takes to build a decorator—just one simple function. We can make sure that the class is, in fact, frozen by calling `Object.isFrozen` with the class itself. Keep in mind that this is freezing the class definition; it's not going to freeze instances of the class. So if we create a new instance of the class, it would not be frozen.

The main purpose of this decorator is just to prevent the class from being treated as a superclass. For example, if we try to create a `Froyo` class that extends `IceCream`, we'll get an error, and that's because our decorator is making the constructor read-only.

That gives us a basic class decorator, but I think the most useful decorators are for methods and properties. I say this because I actually use method decorators on fireship.io to automatically trigger Angular's change detection.

Let's imagine we have this `flavor` property, and every time this property is defined, we want to add emojis to the beginning and end of it. Now, I know this sounds trivial, but we're actually hooking into the getting and setting of this property, which can be very powerful. For example, Stencil.js has a decorator called `State`, and it tells the framework to re-render the component if this property changes. So basically, you can just run some magical code under the hood without actually having to change the way your code works at a fundamental level.

You'll notice we're calling our emoji decorator with parentheses. That's because it's a decorator factory. A factory is just a function that returns the decorator function itself, and I generally recommend writing your decorators as factories because it gives you the flexibility to pass in your own custom data as needed.

Every decorator has a very specific function signature. For example, this function takes a `target` and a `key` as its arguments. The `target` is the parent class, and the `key` is the name of the property that we're decorating. So we can make a reference to the value by calling the target key. Now, if we want to listen to changes to this property, we need to replace the value with getters and setters. That getter function is just a simple function that returns the value, and the setter is also a function, but here we'll go ahead and `console.log` so we know whenever the value changes, and then we'll also go ahead and mutate the value with our emojis. So now, anytime we change the value of this decorated property, it will always have these two emojis surrounding it. Obviously, that's completely useless, but I'm sure you can find a good use case here.

The last step is to override the initial property with these getters and setters, so we can do that by calling `Object.defineProperty` and call that on the target key, and then we'll define our getters and setters in here. If you're not familiar with `Object.defineProperty`, I recommend checking out the official docs, but basically, it just gives us fine-grained control over how a property behaves. If we go ahead and open up the app in the browser, we should see the emojis appended to our variable value, and we should see the setter logged in the browser console.

The next thing we'll look at is a method decorator. So let's imagine we have this `toppings` array on the component, and then we have an `addTopping` method, and we'll just go ahead and use this method to push a new item to the array. But let's say we have a lot of different methods in our app and we want to make sure the user confirms these operations before they're actually executed. So we'll create a `confirmable` decorator to handle this operation for us.

I'd also like to point out that decorators are composable, so you can stack them on top of each other and they'll be applied from top to bottom. In our case here, when the user clicks `addTopping`, it's going to bring up this confirm message, and the user will have to click it twice for both decorators that we applied there.

For this decorator, we'll actually pass in some custom data, which we do by creating the factory function, and then we can pass in any custom arguments that we want. The decorator function for a method takes three arguments: the `target` is the parent class, the `key` is the name of the function, and the `descriptor` is the actual function itself. More specifically, it's a property descriptor because a method is essentially just an object property whose value is a function. Now, we're going to modify this descriptor and then return it from this function.

First, we'll make a reference to the original function, then we'll override the descriptor value and make sure that this is a regular function and not using the arrow syntax. This will allow us to run some code either before the function is executed or after. But in our case, we actually want to change the entire control flow of the method. We'll do this by showing a confirm message in the browser. If the user clicks confirm, then it will be true; otherwise, it'll be false. If it's true, then we want to run the logic in the original function. So we can do that by calling `apply` and then pass it through this context of the current function that we're in. And that's why we don't use an arrow function here, because otherwise, the `this` context would be different. So `apply` basically takes the original function, applies it to this function plus the original arguments. Then we'll go ahead and return the result of this function. But if the user does not confirm the message, then we'll just go ahead and return `null`, which will bypass the logic in this function altogether.

Now I want to show you a similar example with an accessor—in other words, a getter or a setter. Let's say we have a `price` getter, and its responsibility is just to calculate the price based on the user's input. One thing you're not able to do with getters is pass in arguments, so instead, we can create a decorator to extend the functionality so we can also calculate a variable tax value with this method. In our demo, we should see the price updated with the tax included every time we add a new topping to the order.

The decorator starts out just like the previous one with the same arguments and returns the descriptor. The main difference here is that instead of overwriting the descriptor value, we're going to override `descriptor.get`. Then, just like we did before, we'll override this with a new function. We'll start by just applying the original function to the new `this` context, and then we'll take that result and apply some additional logic to it afterwards—in this case, just multiplying the result by the tax rate and then rounding it to two decimal places.

Now let's switch gears to the real gamechanger: how do we implement React hooks in Angular? Now, I'm being sarcastic, and hooks really aren't necessary in Angular, and we'll still need to use a class, so they're really not the same thing. But they will look very similar.

If you're not familiar with hooks, it's basically a function that returns a getter and a setter. When you update the value with the setter, it will re-render the UI automatically. Angular has been able to do this from the very beginning, but let's go ahead and use decorators to make it feel more like React hooks. So I have just a regular Angular component here, and then I have two decorator functions set up: one called `useState` and one called `useEffect`. The `useEffect` hook will be used to trigger a side effect to update the document title. So the template will show the count, and then it'll have a button to set the count, and then it will also update the title every time that button is clicked.

So if we go down here to our component, this is how we would use the decorator: we pass in a seed value of `0` to start the count, and then we define the getter and setter as `count` and `setCount`. So that's our property decorator. Then we'll also define a method decorator that has this `onEffect` method, and this will run an effect either when the component is initialized or when any value changes in the component. So we're just duplicating the same exact example that you'll find in the React docs.

We'll start by implementing the `useState` decorator. This is a property decorator, so it has a `target` and a `key`. And the first thing we want to do is set this property to the seed value that's passed in through the decorator. The `key` is the name of the property, so we'll use that key to figure out what the setter should be named. We'll use some regex here to take the name of the property itself, capitalize the first letter, and then append `set` to it. Then we can define it as a method that sets the property value, and that's all there is to it—we just have a reactive getter and setter.

Now let's move on to the `useEffect` decorator, which is even easier. Angular components already have built-in lifecycle hooks that are similar to React's `componentDidMount` and `componentDidUpdate`. So our decorator gives us access to the parent object, which already has `ngOnInit` defined as well as `ngAfterViewChecked`. So we can just take the descriptor value from the decorator and apply it to those methods, and that's pretty much it. We now have the same ergonomics as React's `useEffect` in Angular. When we click the button, you can see the value updates, and the title also updates in the document head as well.

I'm going to go ahead and wrap things up there. Hopefully, you learned a thing or two about TypeScript decorators. And if this video helped you, please like and subscribe. Thanks for watching, and I will talk to you soon.

---

## Type Predicates in TypeScript

TypeScript's inference is incredible—probably the best feature of all of TypeScript. But, when that inference doesn't work properly, it can be incredibly disruptive and difficult to figure out what to do next. This code is a perfect example of when TypeScript inference fails and how you can actually fix that.

In our code here, we have a type of `User`, which is just an `id` and a `name`. Then we have a type of `Employee`, which is the same thing as a `User`, but they also have an `email`. As you can see here, we have an array of people, which are either a `User` or an `Employee`. We have two users, and then we have two employees down here that have actual emails.

Inside of my code, this is actually working and doing inference properly for now. As you can see, I'm looping through all of my people, and right now each person is either a `User` or they are an `Employee`. Then I'm checking, "Hey, does this person object have the `email` field inside of it?" If the person does have an `email` field, well, then we know that they are an `Employee`, so we can access the `email` property. You can see when we hover over this, the person object is actually specified as an `Employee`, which is why we have access to that `email` property when we do our autocomplete.

Now, in the `else` case, if they don't have that `email` property, well, it means that they are a `User`. So, if we hover here, you can see that this person is correctly identified as a `User`. We only have access to `name` and `id`, and we don't actually have the `email` here. This is all working great.

### The Inference Problem

A lot of times when you write code like this, this `if` check ends up getting extracted out into a function, such as `isEmployee`, and we pass it in a person. So, if we create that function real quick:

```typescript
function isEmployee(person: User | Employee) {
    return 'email' in person;
}
```

This is going to take in a person, which is either a `User` or an `Employee`. We just want to determine, "Hey, does this person have the `email` property?" So, we're going to return if the `email` is inside the person; we know that that is now an `Employee` instead of a `User`.

If I do this and save my code real quick, you'll notice up here we actually have a problem, and that's because when I hover over `person`, it now no longer knows that this is a `User`. Even though my code is exactly the same and the functionality has not changed at all, TypeScript is no longer able to infer what this person is. That's because TypeScript is not smart enough to look inside of this function to see what's happening. It can only infer your code based on what's directly around it. It's not smart enough to look in here and see that this is actually doing that type narrowing for you. You instead need to help out TypeScript by telling it about this type narrowing.

### Type Predicates

This solution is something called **type predicates**. A type predicate is essentially used when you take a function that returns a boolean, and that boolean specifically is narrowing the type of your object. For example, we're narrowing this person object down to either a `User` or an `Employee`. So, in our case, whenever this function returns `true`, we know the type of our person is an `Employee`.

In those cases, all you need to do is look where you would normally specify a return type for your function. Instead of a standard boolean type declaration, you take the variable that you want to narrow the type of—in our case, `person`—and we want to give it a type by saying that it `is` some specific type. In our case, we're saying that this `person is Employee`.

Now, when I save, you can see my person type here is properly changing to `Employee` in the `if` block, and in the `else` block we can see that the person type is properly being changed to `User`. That's directly because of this type predicate, where we're saying that the person is an `Employee` whenever this returns `true`. If it returns `false`, then that means it's everything except for `Employee`, which in our case is just one single value. Obviously, if it could be multiple things, it would be all of those things except for the `Employee`.

### The Gotchas of Type Predicates

If you ever run into that problem, this is how you fix it, but there's a few gotchas you need to know about type predicates. The main one is that this is essentially the exact same thing as doing an `as` type casting.

For example, I could mistype this and accidentally say, "You know what? The person is actually a `User`." And now you notice I'm getting errors inside of my code everywhere because now `person` here is actually being specified as a `User` or `Employee`, and down here my person is actually being typed as `never`. That's just because `User` is essentially a subset of the `Employee`.

If we had these as two very distinct types that weren't related to each other in any way—for example, instead of making this extend the actual `User`, I changed it to something like this where instead of a `name` we have an `email`, and I remove the `name` from these two—now, these two types are entirely separate from one another. By saying that this returns `person is User`, when I hover over `person` in the true block, you can see that this type is forced to be `User`. When I hover over `person` down here in the false block, you can see the type is `Employee`.

This is entirely incorrect! My execution code is technically correct, but TypeScript doesn't know that because I accidentally made an error down here in my type predicate declaration. So, that's one thing to watch out for: you must make sure when you do a type predicate that you're 100% certain that this is actually the correct type because this essentially acts as an `as` casting that overrides whatever that type would actually be.

This is a really handy trick, though, if you want to take some of that conditional logic—especially complicated `if` checks—and extract them out into a function, which is generally best practice when it comes to writing clean code.

---

Now, if you want to learn more about TypeScript including these advanced features, as well as all of the more basic features of TypeScript that you haven't actually spent the time to learn yet (which might be causing you to struggle with the compiler), I'd highly recommend checking out my *TypeScript Simplified* course. It'll be linked down in the description for you. It covers absolutely everything you need to know about TypeScript and it's less than 5 hours long, so you can learn everything you need to know about TypeScript by the end of today. Again, I'm going to link that in the description for you. If you enjoyed this video, thank you very much for watching and have a good day.

---

## 18 Utility Types in TypeScript

There are 18 different utility types in TypeScript, and each one has its own specific use case. And if you don't understand how to use these properly, you will never advance past a junior TypeScript developer. So, in this video, I'm not only going to show you how to use every single one of these different TypeScript utility types, but I'm also going to show you when you would want to use them and why they're useful. Also, if you want to follow along with this video, I have a full cheat sheet that's in light mode and dark mode that you can download. I'll put in the description down below a link to it. You can download this full cheat sheet and follow along exactly with all these different code examples and so on. Welcome back to WebDev Simplified. My name's Kyle, and my job is to simplify the web for you so you can start building your dream project sooner.

And to get started, I want to talk about some of the object-related utility types because they're some of the most important ones you're going to run into. In this simple example, I have a user object here that's a type that has an `id`, a `name`, an `age`, and an `address` object on it. And I have some various different functions. I have a `create user` function, an `update user` function, and a `render user details` function. And each of these takes in a user object, which seems relatively self-explanatory until we start looking a little bit further into how the code works. For example, when I create a user, I don't actually want to pass the `id` of the user in because I want that to be generated by my database or some other methodology. So, I want to pass in everything except for my `id` property. My `update user`, again, I don't want to pass in all these properties. Maybe I only want to update the `name` or I only want to update the `age`. I want to make it so that some of these parameters are optional. And then we can get even further to `render user details`, this only uses the `name` and the `age` and nothing else, but I'm still requiring a full user object to be passed in. So, if I try to call `render user details` and I pass it a `name` of Kyle and I pass it an `age` of 30, you can see that it's still throwing me an error because I need to pass in all these other properties of `address` and `id`.

So, we can actually use utility types to make this work much better. For example, `render user details`, we can use the `pick` utility type. This utility type is a generic that takes two different properties. The first is the object that we want to be able to pick properties from, so we pass it in our user. And the second is all of the different keys we want to get. This is a union of all the keys we want. So, in our case, we want the `name` and the `age` properties, so we can put those in as a union by putting this pipe symbol between them. And this code essentially says, "Take my user object and pick just the `name` and `age` property from it." So, now this user object only has a `name` and `age` property. And if we were to come in here and we now call `render user details`, you can see I can only pass in the `name` and the `age` property just like this. And once I pass both of those in, you can see it works just fine. And if I had a full user object, so we'll just say this user object right here has a `name` of Kyle `age` of 30 come in here with an `address` `city`, we'll just put in some random information. Same thing here for `street`, doesn't really matter what it is. And then finally an `id`. So, we have all this user information. I can still pass this user on just like I would before. But now if I want to pass on something that's not a complete user, I can do that just fine. And the reason you would want to use this `pick` property instead of just coming in here and saying `name` `string` `age` `number`, cuz that would also work as well. The reason we want to use that `pick` property, though, is what happens if in the future I change my `name` property or my `age` property. And now my `name` is, for example, something else or my `age` I change it to a `string` instead of a `number`. I wouldn't actually do that, but if I were to change that particular thing about my code, now you can see it updates properly down here automatically because we're using a `pick` property here. So, we don't have to worry about manually changing that in every place. Everything is tied back to this main type. And that's kind of the whole idea behind these utility types in TypeScript. Is it allows you to have one base type that everything's tied to, and we can derive new types from that, and then we can update this one base type and make sure everything else updates accordingly. This is very similar to clean coding practices that you'll see inside of various projects for like JavaScript, but it works specifically for our TypeScript types.

Now, for our `create user` function, I mentioned how we don't want to pass the `id` in, but we want to pass every other property in. Well, again, I could manually define every single individual property, but now if I change my user, I need to also change it here, which again leads to different dependencies I don't want to worry about. It's bad code. So, instead we can use a little helper type called `omit`. And `omit` is great when you want to remove specific properties. It's the exact opposite of `pick`. Essentially, I pass it in the type I want, and then the second parameter I pass is all the keys I want to remove from it. So, I can say `id` right here, and now this new user type is essentially all the properties from my user here minus the `id`. So, if I were to call `create user`, and I look at all the keys I have available, you can see I have `name`, I have `age`, and I have `address`, which if we type that in as our actual `address` information, just like that, you can now see that this code is working fine because we don't need to worry about passing that `id` property in because we said essentially, "Give me every user property except for the `id`." And now if I change this by removing my `age` from here, you can see down here I can remove the `age`, and now everything works just like before. They're all derived from one another, which makes my code much easier to work with.

So, `pick` and `omit` are probably the two most common different types that I use for the utility types because they allow me to really easily derive one type from another. One of the next most common that I use is the `partial` type. We talked about `update user` how I want to pass in essentially any of the properties I want to update. Do I want to update the `name`, the `age`, `address`? I don't know which one I want to update. I just want to update one of them or maybe multiple of them. So, instead of passing a full user object, I can instead pass a `partial`. So, this `partial` type takes a single type as the generic parameter, and all it does is it makes all the keys in that type entirely optional. So, now all of the keys for my user are optional. So, if I call `update user`, you can see `address`, `age`, `id`, and `name` are all optional. I can pass as many or as few as I want. So, for example, I could change the `name` to Sally, and everything's working fine. Or I could change the `age` here and say the `age` is 20, and again everything's working fine. I can pass as many or as few properties as I want to this option, and it'll just update them based on that information. So, it is really useful for when you want to have like update syntax that's going to take a type that you normally have required properties for and just make every single one optional. So I can update only specific things inside of it.

Now you may also run into a scenario where maybe you have a type where certain things are optional. For example, in our case the `address` is optional. Let's say that that's a change we make. We now have a function that just says `create user with address`. And this is going to take in a user just like before, but in our case we want to make sure that the `address` property for this user is required. Currently, it's an optional property on our user. So we can use the opposite of `partial` which is `required` and this `required` type essentially does the exact opposite. It takes every single property that is normally optional and it forces you to pass that along. So now if we call `create user with address`, you can see that this `address` property is required. While if I remove that `required` type and we look back down here, you can see this `address` property has a question mark next to it because it's now no longer required.

Now another really common utility type you're going to run into is when you want to deal with immutability. A lot of times, especially when you're dealing with functional programming, immutability is really important. Inside of JavaScript, there's actually a function `Object.freeze` if I can actually spell properly. There we go. This `Object.freeze` just takes whatever object you pass into it and it essentially freezes that so you can't modify anything inside of that particular object. You can't change any of the keys or anything like that. You can actually represent that in TypeScript by using the `readonly` property. So for example, I can come in here and I can say `readonly` and now this `id` property is `readonly`. So if I were to have a user object of that user type and I were to say like `user.id` is equal to something, I'm going to get an error because essentially `id` is a `readonly` property. So I can't redefine whatever that particular property is. Now in our case, what if we want to change something to be `readonly`? Because right now our user is not `readonly`, but what if I want to return an immutable `readonly` version and I want to make sure TypeScript enforces that? Well, I can use the `readonly` type. So I can say `readonly` just like this. It's a type just like that. I can pass in my user and I want to make sure that I spell this properly. It's lowercase `readonly`, just like that. And I can say type `T` is equal to `readonly`. And now this `T` type is essentially a `readonly` version. You can see it just prepends `readonly` to the beginning of every single property. You will notice that it doesn't actually nest this. It's only one level of `readonly`, so it doesn't do deep levels of nesting. So I could still change my `address` `street` or `city`, but I'm unable to change my `id`, my `name`, `age`, or reassign my `address` to a specific property. So this allows me to just mark an entire object as `readonly`, which is really useful.

Now one of the most misunderstood, but still incredibly useful properties is the `Record` type inside of TypeScript. Let's just come in here. We'll create a type called `T`, set it equal to that `Record`. And this again takes two different parameters. The first one are the keys that we want to assign, and the second one is going to be the value that we want to assign to those keys. So often times you may see this with something like `string` at the start, saying that we want to have a `Record`, which in our case is an object, where all of the keys are just some type of `string`. And the object here could be like our user type, for example. So now we essentially have an object where all of the keys are `string`s, and the return values is a user. So if we just say `const` `A` is of that type `T`, now whenever we set a `string` key, it doesn't matter what it is, is, we have a key here that's a `string`, we must give it a value that is a user. You can see `age`, `id`, `name`, `address`, and so on. We have all those different properties. But you can actually take this a step further, and this is where I find this to be incredibly useful. And instead of just having a generic `string` here, we can use a union. For example, I can have, for example, `admin` or `user`. This is my union type. So now I have a `Record` which always has an `admin` key, and always has a `user` key, that are both set to a user object. And we could set this to something else. We could just say like `test`, which is a `string`. There we go. So now if I were to create an object of that type, and I set it equal to a value, you'll notice that I get auto complete for the `admin` property, which I must set to an object that has a `test` of `string`. And we get a `user` that must be set to a `test` of a `string`. And that gets rid of all of my errors. But if I, for example, don't add the `user`, you'll notice I get an error because it's supposed to have that `user` type even though it's not there. So this is a great way for me to create objects that are forced to have specific keys with specific values. Or if you want to have an object that it can have general keys, you can just come in here with `string` or in our case, you can use the property key, which is like a fancy TypeScript type to essentially say anything that's a valid key inside of JavaScript. So this allows you to create essentially a type for an object that can have any key at all, but it always has a value that is a `test` of a `string`.

Now since we're kind of on the track of these different unions where I was talking about `admin` and `user` here, this is a union type. There are actually types that we can use for this inside of TypeScript. So let's come in here and I'll say type `role` is equal to and we'll have `admin` or `user` or `moderator`. So now we have this `role` type that can be any of those three different roles. And that's great, but sometimes I want to get subsets of these or only specific properties from these. For example, what if I only want to get the roles of `admin` and `moderator`? What I can do is I can just create a new type here and I can use the `extract` custom property here this type and this allows me to pass in a union, that's what this `T` is. So we'll okay say `role` here and then allows me to pass in another union of the things I want to get from it. So I want to get only the things that are going to be `admin` and `moderator` just like that. So now if I look at my type of `T`, it just extracted out the things from this type that are also inside of this type. And the really great thing is is it allows me to essentially combine together multiple different types into one. So let's say that I want to create another type here, which is just going to be `other roles`. And let's say this `other roles` has some extra roles like `testing`. It also has an `admin` role and it's going to have a `user` role. And let's just say it has another role something like `security`, it doesn't really matter. So now we have these two different types of unions and I want to get what the intersection of those are. Well, I can pass one union to the other one and essentially what this is saying is give me all the properties in `role` that are also in `other role`. So if I hover over `T`, we get `admin` and `user` cuz those are the two things that are shared between these two different types. So, this `extract` allows me to essentially create a union of my unions by only getting the things that are shared between the two of them. That's kind of the main use case for `extract`.

Now, `exclude`, which is essentially the opposite of this, is much more useful for various different cases. So, we can come in here with the `exclude` and let's just get rid of our `other role`. And now what I'm doing is I say I want to get all of the roles here, I want to get just specific properties from them and `exclude` the others. So, if I want to `exclude` the `user` type, now my type `T` here `admin` or `moderator`. So, this is really great for just like narrowing down a type to be more or less specific. In our case, we're removing that `user` type so we only get the like super powerful `admin` and `moderator` users. We can also use this with our `other role` type. And again, what it's going to do is it's going to take my `role` type and remove everything that's shared between this one and this one. So, now if I hover over this, you can see `T` is just a type of `moderator` cuz our `other role` has `admin` and `user`, which are being removed from this top one. So, essentially it takes this first type here of union and remove everything that's inside of this second one. More often than not though, I use this in the other example where we had where we just pass individual types or a union of types to remove the ones that we no longer want from that particular union. So, here you can see we just get `admin` cuz we've removed the `user` and `moderator`. I use this all the time when I'm dealing with various different enum related things and I need to make sure my code is slightly different for when I have more enums or less enums being available. These are perfect opportunities for that.

Now, two types that are going to give you absolute superpowers that you may not think about is the `ReturnType` and the parameters type, especially the parameters. It's incredibly useful for specific things. So, let's come in here and just say I have a function called `get user`, which has an `id` of a `string`, and then it's just going to return to me a type, which we'll just say `name` is Kyle and the `id` is the `id`, whatever. It's supposed to do some database queries, whatever. It doesn't really matter. We just have this `get user` function. And I want to get the type information from it. For example, I want to get what is the type of the thing that this returns. Well, I know it's a `name` with with and `id` that's a `string`, but I don't want to manually type that out. I want this to be automatically inferred for me. Well, this is where the `ReturnType` function comes in from TypeScript. So, we can say type `T` is equal to `ReturnType`. This takes in a single argument, which is a function. We can say `get user`, but specifically since this is a function defined in our code, we need to get the type of that function to get the TypeScript version. And now, if we hover over `T`, you can see the type is a `name`, which is a `string`, and an `id`, which is a `string`, because that's what this function returns. If we gave it another property, for example, an `age`, and we hover over this, you can now see that's automatically inferred for us. So, TypeScript just figures out what this thing returns for us and gives us the type for that, which is really useful.

We can also do a very similar thing with parameters. So, `Parameters` allows us to get what the parameters are, and it returns to us a tuple that contains them all. So, let's say that this took actually multiple different parameters like this. Takes a `string`, which is an `id`, and an `age`, which is a `number`. If I hover over my type `T`, you can see it gives me an array, where the first property is a `string`, and the second property is a `number`. You can kind of ignore these names down here, they don't really matter. Really, the important thing is it's a `string` and a `number` tuple. So, if I wanted to assign something, for example, a variable `A` of that type `T`, it would have have to have a `string` as the first property, and it would have to have a `number` as the second property, otherwise, it would not work and throw me an error. If this was a `string`, I'm going to get an error inside my code. Or if this was, for example, a `number`, again, I'm going to get an error, because it must be a `string` followed by a `number`. And if I try to add additional properties onto here, I'm again going to get an error, because it's only supposed to have two specific properties.

When exactly would you want to use these particular functions? The main one for `ReturnType` is anytime you're using a library that has a function inside of it, but it doesn't give you the type of what that thing returns, but you want to use that type in your code, you can wrap it in a `ReturnType`, and now you can actually get the access to the return type of that function. Again, it's great when libraries expose to you functions, but they don't expose the type of what that thing returns.

Now, parameter is a little bit more of a niche use case, but it's incredibly powerful when you want it. Let's say that we have a function, we'll just call this function `get user`, takes an `id`, which is a `string`. And then again, it's just going to return us our user object just like that. Whatever, it doesn't really matter. And then we have another function. We'll call it `get user wrapper`. And this `get user wrapper` is going to take in some additional stuff. For example, it's going to take in an `id`, which is a `string`, and then it's going to take in some other property. We'll call it a `boolean`. It doesn't really matter. And inside of this function, we're going to be calling `get user` and passing along that `id` property. And let's just say we return that, and we use this other property for something else. It doesn't really matter. This is kind of a contrived example. But you can see that these two properties for `id` are linked to each other. If I change this to a `number`, all of the sudden my code's going to fail, and I need to make sure I update this here as well. So I have these linked properties. And anytime you have things that are linked in TypeScript, that is generally a sign you should probably be using one of these utility types. So in our case, we can actually say that this is going to be a parameter, so we can get the parameters from the type of `get user`. And we can get the very first parameter from here, cuz that's the one we care about. And now these are linked together. If I change this to `number`, it automatically works, cuz this changes to a `number` right here automatically, cuz we're getting that directly from the parameter. So whenever you're wrapping one function in another function, parameters is often times very useful, because you're generally passing along these parameters to that wrapped function. So making sure you extract what those types are, make sure that even when that internal function changes, everything else around it updates automatically for you.

Now if you're used to more class-based programming, you may have code like this, where you have a user, and then that user is going to have a constructor. Let's just say that it takes in a `name`, `this.name` is equal to `name`. And we'll say that the `name` is a `string`, sure, something like that. We can say `name` is a `string`. There we go. So there's our really simple constructor code. It just takes in a single parameter, and it returns to us this user object. But what if you want to get the parameters of what that constructor function takes? Well, you can't use the parameters function that we've already been using because that only works on normal functions. It doesn't work on constructors. Instead, we come in here with a type of `T`. We need to use the `ConstructorParameters` function, which is essentially the exact same thing, but it works on constructors and we pass it our class. So, in our case, we have our user class right here that we can pass into this. We just need to make sure we pass along the type of what this class is. And now, if we hover over our type `T`, you can see we get that tuple, which has a single value, which is a `string`. So, this is essentially the version we use if we want to deal with a class. Now, technically, we can do the exact same thing to get the return type of a class by using the `InstanceType` and passing in the type of our thing, but this has no use case for classes cuz this just returns to us the user type. It's the exact same thing as if we just wrote type `T` equals user. They are exactly the same, so there's really no point in doing this for classes.

Now, the next two types I want to talk about are really useful utility types. The first one is just removing `null` from something. So, if we have a type here, which is just `A`, and that is going to be equal to a `string` or `null`, and I want to make it so that this thing can't be `null`, I can just come in here. We'll make our new type. We can use `NonNullable` and pass it in our type. So, this just takes one single type, and all it does is remove `null` and `undefined`. So, if I hover over `T`, you can see it's just a `string`. I could add `undefined` to this type as well, and it still removes that. It essentially prevents something from being `null` or `undefined`. Now, you may think this has a lot of overlap with the `required` property, but there's a couple differences between how these things work. First of all, `required` is meant more for objects than it is for individual properties. And secondly, `required` actually doesn't remove the ability for something to be `null` or `undefined`. It just forces it to be part of the object. For example, if I come into here and I say that this `A` type is going to have a `name`, which is going to be an optional `string` like this, and I say `required`, just like that, and I hover over `T`, you can see it gets rid of the ability for it to be optional. But, if I also say that this could be `null` like this, and I hover over `T`, you can see it doesn't remove the ability for that thing to be `null`. It just makes it so that it's no longer an optional property for my particular element. While `NonNullable` removes that actual `null` attribute from it. So, if you have a type and you want to remove the ability for it to be `null` or `undefined`, you want to use `NonNullable`.

Now, the next thing I want to talk about is when you have a promise. This is really, really common code. Let's say that I have a function called `get user`. And this is going to be an asynchronous function because it's going to be accessing my database. And here we return whatever my user is, but this is going to be a promise. So, we'll say `Promise.resolve`, just like that. And it's going to return to me a brand new user. Obviously, this would be accessing a database or whatever else, but often times when I get the return type of this, so I can say type `T` equals `ReturnType` of my `get user` function. If we look at this, you can see it's a promise that returns to me an object with a `string` inside of it. And generally, I don't care about the promise aspect. I want to get what is inside my promise. This is where the `Awaited` type inside of TypeScript comes in. The `Awaited` type just takes a single type passed into it, and all it does is it gets rid of all of the promise stuff and just tells you what the promise returns. So, in our case when I hover this, you can see now instead of returning a promise, it just gives me what that promise itself would return. And the nice thing is it doesn't matter how many levels of nesting you have inside your code. For example, if you have 10 different levels of promises all nested inside of each other, it'll strip out all of that and just give you whatever is left after all the promises finish resolving. The most common way that I use this is just like this where I have a function that I want to get the return type of, but it's an asynchronous function, so I need to make sure I await that before I get what the actual return type is cuz more times than not, I care about the actual return type and not the promise itself.

Now, the last four types I want to talk about we can rapid fire through cuz they're quite simple and they're all string manipulation types. For example, if I come in here, we're just going to have type `S` that's equal to `hello world`, just like that. And now I can modify what this string type is looking like. So, I can just get my new type `T`, and I can for example convert it all to lowercase, just like this. And now if I hover over my type `T`, you can see the entire thing is lowercase. I can use uppercase if I can spell properly, and if I hover over `T`, you can see it converted the entire thing to uppercase. I can also use `Uncapitalize`. `Uncapitalize` just takes the first letter and makes it lowercase, so you can see here the first letter has been converted to lowercase, and I can also use `Capitalize`, which is the exact same thing, but it's going to take this first letter and it's going to capitalize it. Now, you may think, "What in the world is the point of these?" I know when I first saw these different string types, I thought they're entirely useless, but these are incredibly useful as you start to write really complicated TypeScript code that's more behind the scenes for libraries, such as converting things that are in Pascal case into camel case. So, going from this camel case into a Pascal case, this is a perfect use case for that.

And don't forget, if you want to get this full TypeScript utility types cheat sheet that goes over all 18 of these types with the example code as well as descriptions of when you want to use them, why you want to use them, and what makes them important, it's going to be linked down in the description below for you. It's entirely free, so I highly recommend you check it out. With that said, thank you very much for watching, and have a good day.

---

## 6 TypeScript Tips to Turn You into a Wizard

What's up, folks? If you've ever wanted to become a TypeScript wizard, or if you've ever wondered what kind of arcane tricks can take you to the next level, then this video is for you. This is a compilation video of a bunch of tips that I've put out over the past couple of weeks in celebration of my Total TypeScript course being on sale. You can check it out wherever the links appear on YouTube. But for now, let's get into it. We have a whole bunch of tips organized by difficulty, starting with the more beginner tips and finishing with some really wild stuff. So, enjoy!

---

### Key vs. Value Optional

Here's something that is incredibly important to know about if you're working with TypeScript using LLMs: that is the difference between key optional and value optional.

In this file, we have three functions. We have this `main` function, and inside the `main` function, we call `doThing` and `doAnotherThing`, which are both declared in this file. This `main` function is the only one that's exported out of the file. In other words, we can think of the `main` function as the public API for this module.

Now, each of these functions takes in the same parameters. They take in a single `traceId`. This `traceId` might be used in OpenTelemetry, for instance, if you're viewing a graph of everything that happened in your application; the `traceId` would be the parent that this all sits under. But you'll notice that each of these is optional, denoted by this little question mark here. That's because we might need to pass the `traceId` in production, but if we're unit testing this code, we don't want to bother with all of the telemetry, observation, and stuff—we just want to run it.

Now, if you've seen this before, you know that LLMs love to add this little question mark. Whenever you're adding any property onto any object type, the LLM seems to think, *"Oh, yeah, I'll make that optional. It wasn't there before, now it's here. Yeah, let's make that optional. That seems to make sense."* But for certain situations, this is not the right thing to do. For instance, inside our `main` function, we can omit the `traceId` from `doThing`. This means that now in production, we're not going to get any telemetry information from that function, which could be real bad if that function fails and we don't know why. The same, of course, is true for `doAnotherThing` down here. So now we're passing in a `traceId` to our `main` function, but nothing's happening with it.

The way we can make this work is to go up here into `doThing` and `doAnotherThing`, and instead of making the `traceId` key optional, we make it value optional. You notice now that `traceId` is required, but it can be `undefined`. In other words, it must be passed to that object even if it might be `undefined`. This means now that we're getting errors on `doThing` and `doAnotherThing` until we pass in the `traceId` from `ctx.traceId`.

Value optional, then, is really, really good when you have a value that you need to be passed down a chain of functions. We could even make our `main` function here value optional too, but then if we zoom down, if we were to call this function, we would have to call it with `traceId: undefined`. This looks a little bit ugly, but it might be the right call for some situations.

However, I would prefer to leave `traceId` as key optional. In other words, go back to just the question mark here because it means that the main API of our module just ends up looking a little bit prettier. So, think about key versus value optional in the context of either making your API look pretty with key optional, or guaranteeing that a value is passed even if it's `undefined` with value optional. And honestly, in application code where I mostly don't care about the prettiness of the API, I will pretty much always choose value optional.

---

### Pick/Omit vs. Extract/Exclude

Let's talk about four of TypeScript's most used and most useful utility types. These are available globally in any TypeScript project, so you can just use them right now. These are `Pick`, `Omit`, `Exclude`, and `Extract`.

`Pick` and `Omit` work on object shapes, and `Exclude` and `Extract` work on union types. Let's start with `Pick` and `Omit`.

Let's say we have this big object type here called `Album`. And let's say we want to create a new object with only the `title` and the `artist` properties from that `Album` type. Well, what we can do is we can pick from `Album`, which means we're essentially calling this `Pick` utility type, passing in the object as the first argument and then the keys we want to pick as the second argument. Notice that we pass the keys in here as a union type. We can either pass in a single key or multiple keys, and what we end up with is an album that just has `title` and `artist` on it.

If you want to do the reverse operation to `Pick`, then you can use `Omit`, where here we are getting everything from the album except `id`, `releaseYear`, or `genre`. Again, we're calling `Omit` here, passing `Album` as the first property and then passing the keys to omit as the second property. We can hover over `albumData` here too to see that we end up with almost the same thing. If we remove `genre` from this list, then we notice that `genre` has now been added to the object. So `Pick` includes keys and `Omit` removes keys from the object. And of course, this doesn't mutate the original object in any way; it's a pure function that just takes in the album and then returns a new album type.

What would happen if you were to use, let's say, `Extract` in the place of `Pick`? Well, you don't get an error here, but if you hover over `albumData`, it turns out to be `never`. The same is true if we use `Exclude` down at the bottom instead of `Omit`. Or, funnily enough, we don't get `never` here—we still get the entire object, but it's not exactly doing what we thought it was going to do. `Omit` and `Exclude` are always sort of confused by TypeScript developers, and `Pick` and `Extract` also have the same issue.

But this isn't working here because `Extract` and `Exclude` are supposed to work on union types. We can see `Exclude` working here on an `AlbumState`. This is a discriminated union where we have types like `released`, `recording`, or `mixing`, with different properties on each one. What if we wanted to get the type of `recording` or `mixing`, but not `released`? Well, to do that, we could use `Exclude`. We're calling `Exclude` here, passing in the union type of `AlbumState`, and then passing in a description of the type we would like to remove. And if we hover over `notReleased`, we can see that now we have the type of `recording` and the type of `mixing`. And if we look back at the original type, yep, `recording` and `mixing` are there, and no `released` in there.

We could do exactly the same thing by taking this `releaseDate`, for instance, and zooming down to the bottom and putting this instead of the type of `released`. If we hover over `notReleased`, we can see we still have type `recording` and type `mixing` here, except we're now using the `releaseDate` as the exclusion device. So `Exclude` takes in a description of what you want to remove from a union and then removes it.

`Extract` does the exact opposite. If we have an example type here that contains some strings and some numbers, then `Extract` takes in that union type and a description of what you want to extract. So, haha, I've added this as numbers, but in fact, it should be strings. And if we hover over this, we can see that, yes, it is all of the strings here. If I add a new string into this, let's say `"C"`, now we're going to see inside `strings` that it's `"A"` or `"B"` or `"C"`. And if I change this to an `Exclude` instead, now it's just `1` and `2` here because it's excluding all of the strings.

But if I put, let's say, `Omit` on here, we don't get any errors, which is the confusing thing, but we do get this sort of random output. And I think `Pick` might end up giving me an error because `Pick` is very slightly stricter than `Omit`, which is a detail we can look at in a future tip.

So, `Exclude` excludes something from a union. `Extract` extracts something from a union. `Pick` creates a new object from an existing object via inclusion, and `Omit` does the same thing via exclusion. So hopefully that gives you a decent idea as to what `Pick`, `Omit`, `Extract`, and `Exclude` are doing.

---

### Prettify

Let's talk about one of my favorite type helpers that doesn't currently ship with TypeScript: this is the `Prettify` type helper.

Let's say we have a type here which is composed of multiple intersections. If we hover over this on "show me" here, we can see that it just reads out the intersections. If we were to express this as a type helper instead, the type helper would just literally be added into this readout. This can get pretty gnarly here too if we add like a random `Omit` in here, and suddenly we have a really, really gross type that we can't even introspect properly by hovering over it.

Well, enter the `Prettify` type. This takes in a type of `T` and, via some interesting magic which I still don't quite understand—so if you do understand this, please comment below—you can wrap your complex type in `Prettify` and then it will resolve everything, so you just get this beautiful output. This is extremely useful in library situations where you have a really, really complex set of types that the user is expecting just to see as a simple object type. So the `Prettify` type is just goated for those situations.

---

### Loose Autocomplete

Let's look at one of the coolest and weirdest TypeScript tricks out there. If you know it, you love it. And if you don't know it, you're about to get your mind blown. It is the loose autocomplete trick.

Let's say we have a set of model names here. These are models that we're going to pass to some third-party API. And because of how quickly AI moves, we know about some of the models, but not all of the models yet. So it turns out in this little area here, we want to be able to write any potential model that might come up. This is a problem that the AI SDK has where, if we look where we're getting this Google import from, it's from the AI SDK Google. And in the first argument here, you can pass in any string, but you also get autocomplete options for all the models it knows about.

So if I clean up this code here, we can see that our version is not doing that. We can only pass in the models that we know about, not any others. The obvious way to do this would be to add `| string` here, because then we could pass in `gpt-4o`, `o3-mini`, `claude-3`, or just any string. But if we look inside the string here, we can see that we've lost our autocomplete options. This is annoying because we want the autocomplete, but we want the flexibility of being able to pass in any string.

The way we do this is pretty crazy. We take the string, wrap it with parentheses, and then say `& {}` (and empty object). And now if we look inside here, we still get the autocomplete and we can pass in any string. The reason this works is that this intersection defers the collapsing of this union into a single string. This means that if we hover over `modelNames` here, we can still see all of the members of the autocomplete. But if we don't do this and just return back to `string`, now `modelNames` is just a string. And since it's been eagerly collapsed into a string, it can't then contribute to autocomplete later in the program.

This little genius invention is now used in many, many, many libraries. React uses this. The AI SDK uses this. Anywhere that you need this combination of autocomplete and looseness, you will see this weird sigil.

---

### Mapped Types

Let's walk through some of the amazing things you can do with mapped types. With a mapped type, you can take an existing object type and do any kind of transformation to it.

For this setup, we're going to use a `User` and then a `UserTransformed` below. The setup for a mapped type is that we basically add in this syntax here where we add a kind of index type with these brackets and then say `[K in ...]` then some union type. In this case, the union type is `keyof User`, which is going to be `id` or `name` or `age`. `K` then represents the member of that union type that we're currently iterating over. So a mapped type acts as a kind of loop where you map over each member of this union.

Then, for the value of that property, you then have access to the current key that you're on and, of course, the user that we're currently iterating over. In this case, our `UserTransformed` is going to be an object where `id` has `id` next to it, `name` has `name`, and `age` has `age` next to it. We can do anything we want inside this property. We can grab that and put it in a tuple, for instance. Now we have `id` is a tuple with `id` inside it, and `name` is a tuple with `name` inside it.

To grab the current value of the thing that we're on, we can take that key and we can use it to index into `User`. So now we've done a funny thing, which is we've taken our initial object up here and we've recreated it: `id` is string, `name` is string, `age` is number. We can even do things like make this read-only if we want to, or read-only and key optional. So if we look at `UserTransformed` here, we now have `readonly` and the optional modifier being added.

You can even do really funky things inside mapped types by remapping the key. We can say `[K in keyof User as Capitalize<K>]`. `Capitalize` here is a global utility type kind of like `Pick`, `Omit`, `Exclude`, and `Extract`, but this one is just for strings. So now with `Capitalize` in place, we have `Id`, `Name`, and `Age` all capitalized.

We can even add template literals inside here. So we can say this is `get${Capitalize<K>}`. And now `UserTransformed` is `getId`, `getName`, and `getAge`. If I zoom out a touch here, we can then add a function onto user here, and then we hover over `UserTransformed` and we can see that `getId` is now a function that returns string, and `getAge` is now a function that returns number. So mapped types are extraordinarily powerful, not only for being able to map over the key but also being able to remap the key and also having the value available there too.

---

### The IIMT (Immediately Indexed Mapped Type)

Okay, let's go back to my roots for this one. The first tip I ever posted back in February 2022 was about turning an object like this into a discriminated union.

We're going to start this off by creating a new type called `ActionAsDiscoUnion`. Next, I'm going to turn this into a mapped type by mapping over `keyof Actions`. And for now, we'll just make the value an empty object. If we hover over `ActionAsDiscoUnion`, we can see that we now have `login` and `logout` as objects.

We're going to add a discriminator here, which is going to be the type of `K`. Now, we can see that we have `type: 'login'`, `type: 'logout'`, and `type: 'update'` in the corresponding objects here. We're then going to take the value of these actions objects and combine them with these types here. So `login` should have a type of `login` and then two other attributes of `username` and `password`. We'll do that by zooming down here and using an intersection to say `type: K` and `Actions[K]`. In other words, we're using the key of the action that we're currently on—let's say `login`—to index into this `Actions` type and grab this object. This is exactly the same as if we do something like `Actions['login']`, and we can see that the example is `username` and `password`.

Now if we zoom down to the bottom and hover over `ActionAsDiscoUnion`, we can see we have `login` with `type: 'login'` and `username`/`password: string`, `logout` with `type: 'logout'` and `reason: string`, and `type: 'update'` with an `id` of `string` just at the bottom of the screen there. These type hovers are looking pretty ugly here, and if you saw my tip from the other day, you know we can fix that. We're going to go back here and wrap this with a pretty helper. So I did that pretty fast, but you can see that we have the `type: K` object here and the `Actions[K]` being passed into `Prettify`. And now hovering over `ActionAsDiscoUnion`, we have `login` as `type: 'login'`, `username`, `password`, `logout`, and `update` all beautifully laid out.

But you're probably noticing something important here, which is this is not a discriminated union. How do we take this keyed object here and just grab all of the values from it? Well, we can use a trick that I like to call the Immediately Indexed Mapped Type, otherwise known as the IIMT.

The way this works is we go down to the bottom of our mapped type and we add in `[keyof Actions]` just there. And now, through a little piece of magic, it turns this into a discriminated union. The thing that's happening there is kind of subtle, so I'll show you with a more obvious example. If we go back up to actions here, imagine if we just wanted to grab a union type of all of these values for some reason. Well, one thing we could do is grab these just as values here and then pass in `Actions['login' | 'logout' | 'update']` here. So, we're passing in a union into this indexed access type. If we only wanted `login` and `logout` without `update`, we could just remove that and then we end up with just the stuff from `login` and the stuff from `logout`. But if we just want to grab all of the values irrespective of what the keys actually are, we can say `Actions[keyof Actions]` and we end up with `username`, `password`, `reason`, `id`, data unknown, and it's there as a union type.

So with the IIMT below, we use the same trick, but we do some mapping inside the mapped type to transform the object before we turn it into this union. So if we rewind a little bit, if we remove that final index there and we just have `ActionAsDiscoUnion` with these object keys, to get our final discriminated union, we just want to grab the values of the object here. So the keys of the object are still `login`, `logout`, and `update`, and we can then just pass in `[keyof Actions]` (which we have already available) and we end up with our beautiful discriminated union.

This is one of the tricks that made me fall in love with TypeScript. And I chose to express that love by writing a book that took 9 months of my life that is now available for free on my website, making an absolute ton of courses on Total TypeScript which are available now at 30% off, and spending a bunch of my spare time and a bunch of my work time now doing this: creating tips and talking about TypeScript. Thank you so much for joining along, and of course, I will see you in the next one!

---

## 5 TypeScript Tips You Need to Know

Hey there, my gorgeous friends on the internet! I wanted to make a little episode here talking about TypeScript because, just reflecting back over the years, I realized how much I was struggling to learn TypeScript just because I was fighting the type system so much. So, I added a couple of things here that hopefully will make that journey a bit easier for you. And without further ado, let's get into it.

---

### Type Widening and `as const`

One really important aspect of TypeScript is that it tries to widen your types wherever possible. And it does this to essentially give you the flexibility to mutate variables. But you might have some problems with this, so let me show you.

We have a request object here and let's say we have a `method` of type `'GET'` and we also have maybe a `url`. Okay, like an API endpoint here: `api/users`. And then let's say we want to invoke this. Let's say we have a function that does this:

```typescript
function makeRequest(url: string, method: 'GET' | 'POST') {
    return '';
}
```

This takes in a `url` which is of type `string`, and we also have a `method`. But let's say the `method` here is only of type `'GET'` or of type `'POST'`, so it wouldn't accept anything else. This is what you call a literal type. This is more narrowed down than what TypeScript does by default here. For now, I'll just return nothing—it doesn't really matter what we return here, so let's just do an empty string.

But check this out: if I do a `makeRequest` and I pass the URL, so I can say `request.url` and then I can say `request.method`, we are going to get an error. It's going to say: *“Argument of type 'string' is not assignable to parameter of type 'GET' | 'POST'.”* This is the literal type; it's the exact string that we defined in here. Whereas here, by default, TypeScript widens this and it says, *"Well, it can be any string, right?"* Because in JavaScript, I can mutate this. Even though it's a `const`, I can still come here and say `request.method = 'bonanza'`. That's valid JavaScript.

But what can we do here then? How can we make this so it actually catches this and it only accepts these two specific `'GET'` and `'POST'` values? Well, what we can do is we can simply add `as const` here, and this makes it read-only. It will actually just get the exact literal type here. So we're essentially narrowing it down more now. Now, as you can see, we have zero errors here. Awesome! Good job.

Now, if I come here and say `'POST'`, that still works. If I come here and say `'bonanza'`, that catches it. As you can see, it errors out and says the argument of type `'bonanza'` is not assignable.

Okay, so that's great because the worst thing that you could probably have is that for the `method` here, you don't have those literal types and you just have `string`, and then you can pass anything down here for the method and nothing is complaining. See, you can pass in whatever you want. So make sure that when you want to pass down exact values, you are aware that TypeScript just tries to widen these types by default.

One thing I really like about `as const` is that you can derive the types really easily, and this is great for config files or if you're doing routes or something. So in this case, I have `routes` here and as you can see: `home`, `about`, `users`, all strings, right? And if I want to do a `typeof` here of the `routes`, I basically get `string`. But if I come here and say `as const`, I make this read-only. You can see it here: if I do a `typeof routes` and I pass in the key here to essentially look at the values, now I get a nice union type between these.

---

### Discriminated Unions

Next up, let's look at discriminated unions. This is a really important pattern that you can use that essentially allows you to share multiple types that share a common property. This comes in really handy when you're building out APIs or maybe a library and you're setting up the structure and you want it to be nice, flexible, and also easy to understand.

So let me kind of show you what you might run into as a problem. Let's say we're building a state management library and we have an `APIState` here. So you might be inclined to do something like this where we define the interface:

```typescript
interface APIState {
    status: 'loading' | 'error' | 'success';
    data?: User;
    error?: string;
}
```

We might have a `status` here, right? Are we loading right now? Are we erroring right now? Or are we successing? Okay, so we might have these three different states and then you might be inclined to do something like this where we define an optional `data` or we might define an optional `error`. But this is not too good to do, and you'll see why. I'll put this as a `string` and then let me also do a `data` here. Let's say we have a type for this—let's say `User` for now—and we have a name of Ed. Okay, so we go down here and pass `User`. Okay, so that's how it looks like. That's our `APIState`.

Now the problem here is when we define a loading state, this is a type of `APIState`:

```typescript
const loadingState: APIState = {
    status: 'loading',
    data: { name: 'Ed' } // This shouldn't be allowed here!
};
```

I can select `status` here as `'loading'`, that's great, but I still have `data` and `error` available here. Whereas I don't really need these two values in the loading state—it doesn't really make any sense to have these here. So my `APIState` is flexible, but it's going to give me a hard time actually narrowing down the types and what I have available.

And that's especially evident when maybe I have a function where I want to render out some JSX based on the state I have, or maybe some data based on the state. So I might have something like this `renderState`, and I can pass in a state that's a type of this `APIState`, and I can do a switch statement where I check the status: `state.status`. Check this out. If I open this up and I have a case of `'loading'`, let's return. Well, what can I return here? `state.data`, `state.error`, `state.status`—like, I don't need all of these. I just need `status` here. And if I go down here, I can do another case of `'success'`, right? I'm going to have basically everything offered here for me that's in my interface, and that's not too good. It'll make it more complicated for you to understand what you have available at certain parts in your code. So `state.` again is just going to give you everything because it will have no way to narrow any of this down.

So rather than doing this, what we can do is create a discriminated union. Rather than defining it like we did before, what we can do is create an interface called maybe `LoadingState`, and I can just define the status on here: `status: 'loading'`. And that's it! I don't need anything else on this loading state.

Then I have an interface maybe of `SuccessState`. And here I can set the status to `'success'`. And this is the discriminant, right? This is what a discriminated union is—it is the property that gets shared with the different types. But here I can add `data` if I want to. Right? I can say `data` is a type of `User`. And that's it—I wouldn't need to add `error` here.

And then I can have another one: `interface ErrorState`, and then I can say `status: 'error'`. And then I can go down here and say `error` is a type of `string`. Cool.

Now I just switch this to a type and set it equal to `ErrorState | LoadingState | SuccessState`. So I'm just combining all of them. And now if I go down here in my loading case, check this out: I should only have access to `status` and nothing else. It makes no sense to access `data` or `error`. And for the success state as well, if I check here, I have access to `data` and `status` but no `error`. So it's really nice.

You can also define it like this if you want to; you can just do it directly on one type rather than doing three different interfaces. You can just say `type Payment`, for example, and you have a `method: 'credit_card'`. Now, credit card is going to take in different things, so `cardNumber`, `CVV`, `expiry`. Whereas `'paypal'` might only take in the `emailAddress`. And there, when you actually do the `processPayment` in your switch statement, now you can narrow everything down. `Payment` will only give you anything that's related to the credit card here, right? It's not going to give you `email`, for example. That should only be available down here, right? So I wouldn't be able to access the card's CVV if the method is PayPal. If I do `payment.`, as you can see, we have only the `email` and the `method` provided for you. So it's really powerful.

---

### Type Annotations vs. `satisfies`

One limitation with type annotations is by default it widens the types that it accepts, and often loses these specifics. So let's say you're building a UI library and you have a `ButtonConfig` where it can be a variant of `'primary'`, `'secondary'`, and `'muted'`, and the size can be `'small'` or `'default'`. So let's say we define a button and we pass a type annotation here: `const button: ButtonConfig = ...`. Yes, this works. We get `variant` here and we can choose `'primary'`. We get `size` as well; we can pick `'default'`, for example.

But the problem is we lose the specifics down here. If I do `button.variant` and I want to see if this is `'primary'`, I open this up and it says, *"Well, it can be any of these three—it can be primary, secondary, or muted."* However, what if I want to know exactly what this button is? Because you might have two here, right? You have a `button2`. Let me just copy-paste this, actually. Right? You might have something like that, and this is actually a secondary one instead. Let's just call this `button2`. Again, same problem, right? `button2.variant`—this is going to be showing all of them, and the first one is going to be showing all of them as well.

So this is where `satisfies` comes in. It keeps those specifics for you. So if I say `satisfies ButtonConfig` and then we can remove this type annotation from here like that, and let's do the same for this one: pass `satisfies ButtonConfig`. Now we can narrow down and keep the specifics of this. So now this says `'primary'` and now this says `'secondary'`.

One thing that you need to realize about type annotations is that you're not doing any protection against missing runtime keys. So here we have a record which basically says it should accept a key and value pair that are both strings. Okay, so `Record<string, string>`. And if I do `endpoints.users`, this is only going to give us a string, right? Type annotations again are going to try to widen this as much as possible for you. But we get no protection with types if we access a wrong key. So if I misspell this and do `endpoints.useers`, that doesn't exist—it's `undefined` at runtime. You have no protection against this with a loose index signature, and it's perfectly fine as far as the type annotation is concerned.

And `satisfies` actually catches that. So if you remove the type annotation and say `satisfies` instead, now you're going to see it gets highlighted and it says that `useers` does not exist on this specific type. So you get that protection and you also get the actual literal here.

This becomes useful when you want to derive types as well. So let's say we have a record here that's `Record<string, boolean>`. So we have `darkMode` that's set to `true`, and `betaFeatures` here that's set to `false`. If I want to do a `keyof typeof flags` here, if we check the type of this with a normal record annotation, it's just going to be `string`. It's useless; that doesn't help me at all. However, if we use `satisfies` here, then we actually get a literal union between `'darkMode'` and `'betaFeatures'`.

---

### Template Literal Types

Did you know you can also enforce string patterns at a type level? This is really cool and could be really helpful. So, let's say you have a `CSSUnit` here and this could be maybe `'ram'` or `'px'` or `'em'`, etc., etc. Cool. Now, check this out. I can do a type of `CSSValue` and I'm just going to interpolate it in strings here:

```typescript
type CSSValue = `${number}${CSSUnit}`;
```

So I can say it's going to be a number and here at the end it's going to be a `CSSUnit`. So I'm essentially combining these two together. So let's say you have a function called something like `setWidth` that takes in a value that's going to be a type of `CSSValue`. And check it out—if I hover over this, look, it's going to create a union and it's going to say `${number}ram` | `${number}px` | `${number}em`.

The implementation detail here doesn't matter; I can just return the value. But if I try to do something like this: `setWidth(20)`, look at that—it's not assignable. However, if I do `'20ram'`, it works! And it even works if I do `'20px'` or `'20em'`. So really, really cool.

This is really helpful when you're building APIs as well. So you can just define your types here for `'GET'`, `'POST'`, `'PUT'`, `'DELETE'`, the version of the API, and the resources, and then you can interpolate it like this to create an API endpoint type. And if we look at this, it just creates all of them for you automatically. So if we look at this, `/v1/users` is available. However, `/v3/users` is not assignable because it doesn't exist—we don't have `V3`, only `V1` and `V2`.

---

### TypeScript Gotchas and Utility Types

And finally, here are a couple of gotchas that you should be aware of. When you have an object and you define the keys as numbers like `1`, `2`, these are going to be evaluated as strings by runtime object keys operations, not numbers. Okay? So make sure if I do `Object.keys(obj)` here, this is going to be the string `'1'` and the string `'2'`.

Also, remember these four utility keywords because they can come in really handy: `Required`, `Partial`, `Omit`, and `Pick`. So if you have an interface here `User`, but maybe for one specific instance you actually do require them to have all the properties added—even though we marked this `email` as optional—you can add the `Required` keyword and pass `User` in here as a generic, and then all the properties will become required. So as you can see, `email` is not marked as optional anymore. And then you can use `Partial`, for example, if you only want to get a couple of things out of here. You have `Omit`, so you can take out maybe a specific thing like `id` here, so now we're only going to have `name` and `email`. And then you can also `Pick` a specific property from this large interface. Because you can imagine this can be—yeah, it's small now, we have `id`, `name`, and `email`—but you can imagine it can be a really large interface, so you can just pick out the values that you require.

One thing that tripped me up a lot about TypeScript is when I would type annotate an object with an empty curly bracket signature like this: `{}`. And when you call it, look at that—you can pass it down like that with the empty object, but it works with a name as well, but also just a string and also a number! That works as well. You only start getting problems when you do `null` or `undefined`. That actually stops you and it says, *"Hey, don't do that."* So just keep in mind when you do something like this, TypeScript doesn't look at this as an empty object. It just looks at it as any value that's non-nullish. To fix this, simply use a record of string and never: `Record<string, never>`. And then that'll stop you from doing anything like that. If I go down here, let me just comment this out—look at that, it actually stops you from calling `processEmpty` with a string. It says argument of type string is not assignable to this specific record.

Now, there's a bunch and a bunch more. If you want me to do a part two of this episode, feel free to let me know!

But the last one I want to show you is when you do optional chaining, you might expect to get a value, but you actually get `undefined`. So, here we have an interface with `address` which is optional. And then on this, we also have a `city` that's a `string`. Now when we call `getCity` here and pass the user in, we do `user.address?.city`. This is not going to give us `string`; it's going to give us `string | undefined` because `address` here is optional in the end. This is more of a beginner mistake, but you need to basically handle the case beforehand. So you do something like:

```typescript
if (user.address) {
    // Now user.address.city is 100% only a string
}
```

If `user.address` exists, then you can run this just fine. So if I put that there, we don't have the error anymore because we are handling the case. We don't even need the question mark there anymore, and now here `city` is 100% only a string.

---

All right, there we go! Hope you enjoyed this little episode. Make sure you drop a little like and a subscribe. And I'm gonna start nuking my Arch Linux setup here and start experimenting on some stuff. Expect videos on this! I'm going to try out Windows with WSL 2 to see how that experience is, and the Mac Mini as well. And then I'll pick one, or I'll end up coming back to Arch Linux. We'll see. Uh, hope you enjoy the rest of your day, and I'll see you!

---

## An Undocumented TypeScript Feature (Documented by Kyle Cook – Web Dev Simplified)

There's a feature in TypeScript that's so powerful I use it in every single project I create, but it doesn't even have its own dedicated documentation page. In this video, I'm going to be going through multiple examples of exactly how this feature works in real-world code, but that's not all because at the end of the video, I'm going to be sharing this exact example, which is the example that really revolutionized how I think about type safety in general.

Welcome back to WebDev Simplified. My name's Kyle and my job is to simplify the web for you. And before we start diving into these advanced examples, we first need to understand exactly how this feature works in TypeScript. And to do that, we need to look at the problem that it solves.

In this simple example of code, I have an object type up here, which is a value, which is a string or number. I'm currently not using this anywhere, but we will in a second. Next, I have a variable we just called `A` that has a value that is a string, and then I'm logging out that value, and I'm just taking that value and converting it to an uppercase value. That works perfectly fine, but I want to make sure that this `A` object follows this exact syntax of a value that is either a string or a number.

Now, if I were to come in here and I spell `value` incorrectly, I don't get any errors on this object because it's not hooked up to this object type. So, normally when you see something like this, you just say, "Okay, I'm going to type this variable as the object type." And now you can see I immediately get an error because it's spelled incorrectly. If I spell this correctly, you can see the error here goes away.

But, I now have a new error. You can see down here my value says `toLowerCase` does not exist on the type of string or number. Again, that's because my value is a string or number. Now, in my case, I know that this `A` object always has a value, which is a string, which is why when I didn't have this typed, I was getting no errors because it knows `value` is a string. But, by telling TypeScript that my type of this is my object type here, it's saying, "Okay, I know that this thing right here is a string, but I don't care. I'm overriding the specific type of this with a more general type that is a string or a number." And this is a bit of a problem because I want the type safety of knowing that this is an object, but I want the flexibility to say, "Oh, this value is specifically a string in the case of my `A` object here."

The only way to fix this particular problem is by using the `satisfies` keyword in TypeScript. So, the `satisfies` keyword usually goes after whatever your value is and you're saying that this value satisfies a specific type. So, in our case, we type in that `satisfies` keyword and then we type in the type we want this to satisfy. So, in our case, we're going to type in that object type just like we had before. You see that we have no errors, so already we're off to a great start.

But, if I try to spell my value incorrectly, I'm going to get an error. And the reason I get an error is because I have this object here and this object must satisfy a specific type, which is our object type. So, it must match the type that we have up here, but of course, I have this misspelled, so it does not match that type. So, we get that exact same type safety of when we said that `A` is forced to be that specific object type, but in our case, all we're doing is we're saying, "Hey, we have this specific object right here and all we care about is that it satisfies this particular type. Nothing else about it. It doesn't change the type of this particular object."

So, if we bring this back to how it was before, you can see we get rid of all those different errors. If I try to turn this into a boolean, I'm also going to get an error because again, this must be a string or a number. We can bring that back to what we had before and best of all, you can see that this `A` variable for the value is always a type of string because it's using the more specific version.

So, the `satisfies` keyword in the most general sense is used when you want a value or an object to maintain its more specific type while also conforming to a more general type. We want it to maintain the type here of string while conforming to the much less specific object type right here. Now, this is a very contrived example, so let's move into a real-world use case of this.

## Complex Object Types

The first one here is when you have a complex object type. For example, here we have this `complexOptions`, which has a ton of different things we can specify and most of them, as you can see, are entirely optional. The only thing that's required is the `mode`, which must be `simple` or `advanced` and then we have a bunch of other stuff down here. Now, you usually will see this in a library where it has a bunch of options you can pass in and you have a function that takes those options. In our case, this function doesn't do anything. It just takes in that option type right here of the complex option.

And you can see down here I call that function and I can, you know, get all the different type safety. I can get my `level` and again I get type safety for all the different properties for this. If I spell something incorrectly, I'm going to get errors for that. Everything works just like I expect it to. But oftentimes these options get really long and complicated and what you really want to do is you want to take that out and put it into its own variable, something like this. And then you pass your option in like this.

Now you can see I am getting some errors inside my code. The main reason for those errors is because this option is essentially using a string here for the `mode`, a string for the format. If I were to just throw an `as const` on here, that does get rid of the errors because `as const` essentially forces it to have a type of the exact string I pass along, not a string in general. But that's not really the thing that I'm trying to solve with this.

By extracting this option out into its own type, it makes it easier for me to write my code because now everything is in one single place. But the problem that I run into when I do this is that now I don't get type safety. If I were to, you know, make this incorrect and put a string here, I don't get type safety on my option. Obviously I get type safety down here, but that's a little bit late. Also, I don't get any autocomplete. You can see there's no autocomplete on anything that I type into this, which is again another huge problem because it makes writing out my code much more difficult. If I want to change this from simple to advanced, again, no autocomplete at all. I just have to guess that I want this to be advanced and it doesn't, you know, give me anything at all on what this specifically should be.

This is a great use case for that `satisfies` property. I can come in here and I can say that I want this to satisfy specifically my `complexOptions` just like that. And now I don't even need the `as const` or anything else. TypeScript is smart enough to know that this option matches the `complexOptions` type because of the `satisfies` keyword and I get full autocomplete. You can see here `simple`, `advanced`, and so on.

But the really great thing about this is it keeps my type really, really specific. It doesn't widen that type. So when I say `option.`, you can see I only get my `format`, my `level`, my `mode`, my `nested`, and my `retry` because those are the things that I specified. If I were to change this to, for example, come up here and type this as `complexOptions`, you'll notice that when I come down to my option section here and I look at this, you can see here I get a bunch of different information. I get the `format`, I get the `level`, I get `retryCount`, things that I didn't pass along. And also, for example, things I did pass along like `retryCount`, they're actually optional. You can see it says it could be undefined. So, it widens my type when really all I want is as narrow a type as possible.

So, this is a perfect use case for something like the `satisfies` keyword, and I use it very often when I want to take an object and essentially extract it out into its own type of thing.

## Type Narrowing Example

The next example I want to talk about is essentially just expanding upon this even further with narrowing our types. In this particular example, we have an `RGB` type, which is a string that starts out with the pound symbol in front of it, or it could be a set of three specific numbers in like an RGB format. And finally, we have primary colors of red, green, and blue. Now, this colors object that I have here, I want essentially to be a record that has my red, green, and blue color, as well as the color definitions for them in `RGB`. So, you may think, okay, we're going to come in here with a record. The record type is going to be our primary color, and those primary color values are `RGB`.

Now, immediately when I do that, you can see that does catch the errors that I had because I actually had lots of errors in my code. For example, this string needs to have a pound sign in front of it, and this blue value needs to have another number inside of it. And of course, I spelled green incorrectly, and I added this additional wrong type onto here. So, I had a bunch of different errors that adding this little bit of code helped me catch.

But by adding this, I actually added new errors into my code down here. You can see that my red color is a type `RGB`. I know that it's a string based on this particular line of code right here. But again, since we're making this a more wide type, it is less narrow, it now doesn't know that. So again, all I need to do is just take this exact code and replace it with the `satisfies` keyword.

The `satisfies` keyword keeps my very specific type for my colors. You can see when I hover this, it gives me that very specific type, which means when I use it down here, I make sure I get all the goodness of having those specific types. But if I were to do something like spell green incorrectly or use my red type incorrectly, I'm going to get errors for both of these, which is exactly what I want.

Now, before we jump into that final example, I do want to mention if you're confused by some of these advanced TypeScript things, such as the `satisfies` keyword or how I'm doing this template string literal right here, I'd highly recommend checking out my full TypeScript course. I'll link it down in the description for you. It covers everything you would ever need to know about TypeScript. Also, if you're unfamiliar with these utility types like `Record`, `Pick`, `Omit`, I have a full cheat sheet that's entirely free. I'll link that in the description as well.

## Exhaustiveness Checking with `satisfies never`

Now, moving on to this final example, this is by far the most common way I use the `satisfies` keyword, and I absolutely love it. In this particular case, we have this `grade` type here, which is just an enum essentially: A, B, C, D, or F. And we have a function called `getGradeDescription`. You pass it in a grade, and it returns a string for all the different grades that you could possibly have. You can see here I'm calling this with A, B, C, D, and F. And when I go ahead and I actually run this code, so we'll just run that `grade.ts`, you'll notice the output here I get is excellent, good, average, below average, and then for F, it's returning undefined. It should be returning some type of string like failing or something like that, but it's returning undefined.

And that's because when I wrote my switch statement up here, I forgot to add the case for F. Now, this is something that's very easy to do, and especially if I come along and say, "You know what? There's a new grade. We're going to add an S grade into this." Now, again, I need to go back and remember all the places that I used this switch statement for my grade and update every single one of them. That's really hard to remember, especially if you have thousands and thousands of files of code.

So, instead, what we want to do is we're going to add a default type to the very end of this. This default type is not going to do anything other than throw an error or whatever you want. I generally just throw an error, so we'll say `throw new Error(\`Invalid grade: ${grade}`);`. Just like that. We'll use template literals just so we can embed this directly into there. So, now I'm just throwing an error that we have an invalid grade. So, at least when I rerun this code, I'll get an error now instead. You can see I get a giant error essentially saying invalid grade F.

But, what I want to do is I want to add type safety to this, forcing me to define all my different cases. To do that, all we can do down here—our grade right now is the value F, you can see it's clearly the value F because that's the one that I forgot—what I can do is I can add a `satisfies` onto here. I want to say that this should satisfy the `never` type. And the only way this will satisfy the `never` type is if I make sure I cover every single one of my cases. Because if they're all covered already, then this should never be executable, which means my grade will be a type of `never`.

Now, in my case, it's not a type of `never`, so I get an error right here in TypeScript immediately. That lets me know, "Hey, I forgot to add one of my cases." In our case, I forgot the F case, so let's just return something like "failing". There we go. And now you can see that this grade for `satisfies never` is correct. And when I hover the type of this, you can see it is the `never` type. If I run my code, everything should be working. You can see it returns all my different grades.

And again, if I add a brand new grade, let's say S onto here, it immediately throws me an error everywhere in my code where I put this `satisfies never`. I don't write any switch statements anymore in TypeScript without having this `satisfies never` at the end because it makes sure that I will always come back and update my switch statements anytime the enum or value that they're based on changes.

And this technique really helped me rethink how I look at type safety because now I really try to focus on making my type safety a compiler thing that really will throw me warnings or errors whenever I change my code. I almost view it as a refactoring tool. When I refactor places in my code, I immediately want to get changes in my TypeScript or errors in my TypeScript telling me where those problems are. And this `satisfies` keyword in combination with switch statements makes this incredibly easy for this style of code.

---

Now, as I mentioned already, if you want to learn more about TypeScript utility types, I have a full cheat sheet that covers everything you could ever want to know. I have it both in light mode and dark mode. It'll be linked down in the description below. And I also have my full TypeScript course which covers everything you need to know from absolute beginner to intermediate-level TypeScript. That'll be linked in the description as well. With that said, thank you very much for watching and have a good day.

---

## A Flawed TypeScript Recommendation (According to Kyle Cook – Web Dev Simplified)

One of the biggest debates in TypeScript is whether you should use types or whether you should use interfaces. As you can see, the code for both of them is relatively similar, and the TypeScript documentation actually gives a recommendation that you should use interfaces unless you specifically need the features of types. But in my opinion, and the opinion of a lot of other developers, that is actually a terrible idea, and instead, you should always be using types. In this video, I'm going to be talking about why types are pretty much always superior, as well as giving you the few use cases where interfaces are actually better. Welcome back to Web Dev Simplified. My name is Kyle, and my job is to simplify the web for you so you can start building your dream project sooner.

---

### Which is Best?

Right here is where the TypeScript documentation says you should use interfaces until you need the features of types. But in my opinion, this is completely backwards because interfaces are more complicated than types, they have fewer features than types, they only have one feature that types don't have—which I'll talk about at the end of the video—and types are just so much more versatile. So in my opinion, you should definitely be using types instead of interfaces. But let me give you a ton of reasons exactly why.

---

### Reason #1: Versatility Beyond Objects

First of all, as I already mentioned, types are going to be more useful than interfaces because they have more ways that you can use them. This means if you start by using interfaces in your code, you're going to run into situations where you must use a type, so now you're going to have a combination of types and interfaces inside of your code.

But I'm getting a little bit ahead of myself. Let's first talk about how you define a type and how you define an interface so we can see the differences.

Defining them is very similar. You can see up here we have a type which is called `UserType`. Normally, I would just call this `User`, but I have `Type` at the end of here so we can distinguish that this is specifically a type. You can see the key here is that we use the `type` keyword, followed by an equal sign, and then whatever the definition for our type is going to be.

Now, if we move on to an interface, you can see we just use the keyword `interface` in front of it. There's no equal sign, and then we have these brackets where, inside of that, we put the definition for our interface.

And it doesn't matter what we define our user down here; whether it's a `UserType` or a `UserInterface`, they both work exactly the same. So once you've defined your type and you use it in other places, it doesn't matter if it's an interface or a type. TypeScript really doesn't care that much about it for how you're using it; it only comes into how you actually define these types or interfaces.

Now, I mentioned that interfaces are much more restrictive than types, and the first main way is that interfaces can only be used to define the type for an object. So, for example, here we have this object that has a `name` and an `age`. But if we wanted to say, *"You know what? This user is actually going to be a type that's just a single string."* So let's say here we want to have a string type, so we're just going to call this `SType`. Well, this is really easy because all we say is:

```typescript
type SType = string;
```

Now, anything we give this `SType`, we know that it's going to be a string. So here, we know that this must be a string with some value inside of it.

Now, if we wanted to make our own interface—so we're going to say like we want some `SInterface` that's going to be a string—well, you would think we would just come in here and say `interface SInterface = string`. But the thing about interfaces is you can't do that. You can't use this equal sign. Everything must have this object-based syntax where you define keys inside of an object, and there's no way for me to say like `string` or anything like that. It's just physically impossible.

So if you're typing something that's not an object, you need to use a type. This is just one way that you would have to mix in types and interfaces if you default to interfaces. Because if you started out with interfaces and then you needed to type something specifically as a string, or maybe it's like a string or a number, well, now you're going to need to put types inside of your code. You're going to have both things—types and interfaces. And when you start to have both of those in your code, it makes it more complicated and difficult to read, which is why I prefer to default to just types. That gives me one thing that I use everywhere inside my codebase.

---

### Reason #2: Unions and Intersections

Another huge advantage of types over interfaces is this right here: I can actually combine together a union of multiple different types. In this case, this `SType` is saying it's going to be either a string or a number:

```typescript
type SType = string | number;
```

Both of those are going to work just fine. With interfaces, I can't do that.

Even if these were two actual types—like let's say we had a type here which is a `name` which is going to be a string, or it's going to be `age` which is going to be a number—this either needs to be an object which has a `name` property which is a string, or it needs to have an `age` property which is a number. If I tried to do that with an interface, it's completely impossible. I could define the first interface where I have `name: string`, but now I have no way to define this "or" of this second interface right here. So again, if you want to OR together multiple different things, you're going to need to use types to do that.

Now, when it comes to actually ANDing together something by saying it can be a name with a string AND an age which is a number, that's actually something you can do with an interface. You would use this ampersand symbol (`&`) inside of a type, and now you can see I must put a name and an age down here for this to work.

If I wanted to do this for an interface, I would define my name property here, and if I wanted to add more, I could say `extends`. In my case, I'm going to be extending `AgeInterface`, just like that. Now, this actually is going to be throwing an error if I try to do it inline because I need this to be broken out into its own type or interface. So let me just come in here, we'll create an interface just so we can show that this works fine. We'll just call this `N`, and we'll set it up—sorry, not using an equal sign there, we go. So now I can say it extends `N`, and you can see that's going to work just fine; I just can't define it inline. And if I want to extend multiple things, I could come in here and I could say `, B`, and that's going to extend whatever `B` type is. I don't have a type for `B`, but if I did, you can see it's extending both of those things now.

So even though interfaces can do extending, they can't do this OR operator where you're creating a union. That's why, again, I like to stick to types.

---

### The Interface Myth

Now that we've talked about kind of the main reasons I like to use types over interfaces—because I can use them everywhere, which means I can use just one thing inside my codebase, and they have more functionality for things like doing unions and so on—I do want to talk about some of the minor benefits to interfaces.

The first benefit people like to talk about is that interfaces are actually faster than types. So when you compile your code, it is faster if you use interfaces versus types. Now, this may have been true in the past, but nowadays it's not true at all, and the difference in speed on your builds versus types and interfaces is essentially negligible. So you shouldn't be choosing types or interfaces based on speed alone.

---

### Interface Benefit: Declaration Merging

The other really only main benefit to using interfaces is going to be that you can actually merge together multiple interfaces.

If I have an interface and I call this `User`, and let's just say that this user interface has a `name` which is a string like this, and then I come down here and I define that exact same `User` interface, but now I'm going to give it an `age` which is a number:

```typescript
interface User {
    name: string;
}

interface User {
    age: number;
}
```

Now, if I create a user object and I give it that `User` type, you're going to notice it's actually the combination of both of these. You can see I must give it a name, and I must give it an age which is a number. And this is something that is really important to the core of how TypeScript works.

For example, if I want to extend the `window` object, I can just add in my own interface for `Window`. So I can say `interface Window` just like this, and I can just add in a `testProp` which is a string. And now, if I come down here and I say `window.`, you'll notice I have this `testProp` property which is a string, so I can set it to a string like this. If I tried to set it to a number, you're going to see I'm going to get an error.

This is really great for extending the existing features inside of JavaScript. But having it inside your own codebase, I find to be a huge code smell. Because maybe you didn't mean to overwrite the `User` type; you instead wanted to create your own user that has just an age property, but now what you've done is you've merged together these two different interfaces. I find that this more often shoots you in the foot than it actually helps you, which is, again, a huge reason I like to use types—even though this is really the one feature that interfaces have that types don't. Because if I were to change these both to be types, you'll notice that it's actually going to throw me an error. Once I actually set up the code and get it running properly, you'll see that I get an error, and it's just essentially saying *"Duplicate identifier 'User'"* because I'm trying to define my `User` type twice.

---

Now, if you enjoyed this quick, to-the-point video, you're going to love my TypeScript Simplified course, which is full of short, informational videos that are going to take you from knowing nothing about TypeScript all the way to being able to write your own projects in TypeScript in less than 5 hours. So by the end of today, you can actually be writing proficient TypeScript code from this course. So if that sounds interesting, I highly recommend you check it out. I'm going to put a link down in the description for you.
