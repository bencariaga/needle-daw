# Test-Driven Development (TDD)

## JavaScript TDD

### Why We Need To Do Unit Testing?

Red, green, refactor. Imagine you're sitting in a technical interview for an entry-level web developer job, and they ask you to implement a dynamic time warping algorithm to measure the similarity between two sequences in logarithmic time. Instead of freaking out and wondering what this has to do with jQuery, you can just say: "No problem. Let me write a few test cases for that first." Not only will that buy you some time, but it also makes you look like you know what you're doing.

Test-driven development is a technique where you describe the behavior of your code before you go and implement it. If you trust the science, testing will help reduce bugs and improve the maintainability of your codebase in the long run. And if you're new to programming, knowing how to test your code is one of the most powerful ways to level up as a developer. Not only is it fun, but it will also teach you about your code in unexpected ways and make you much better at debugging it.

Today's video will teach you everything you need to know to get started with software testing as a developer. We'll talk about a bunch of different testing strategies from a high level, then take a hands-on approach by implementing unit tests from scratch with Jest, and we'll also look at end-to-end testing with a tool called Cypress. But most importantly, by the end of the video, you'll learn why testing is valuable and how to make the decision about whether or not you should test something, because it's a practice that walks a very fine line between being valuable and a complete waste of time. Before we get started, make sure to hit the like button and subscribe.

---

### Test-Driven Development (TDD) Philosophy

In the last video, I explained how software testing works, but if you missed it, automated testing is basically just a way to write code that describes your requirements and validates your main application code.

Now, most developers I know, and myself included, generally don't start writing tests until we have a working feature, or maybe we just don't write any tests at all. And that's especially true with front-end development because UI requirements tend to change frequently. But if you follow the principle of test-driven development, you'll write your test before you implement your actual code.

And a common mantra is red, green, refactor, which means you write a failing test first (red), then you write some code to get it passing (green), then you go back and optimize or refactor the code. It's not always practical to do this, but if you have a project with very clear requirements, you might find that TDD actually improves your productivity.

Now, let's take a look at a bunch of different testing strategies and see how they add value to a codebase.

---

### Functional Testing

At the lowest level, we have unit testing, where the goal is to validate the behavior of individual functions, methods, or just units of code. We'll get hands-on with unit testing in just a minute.

The next level up is integration testing, which involves testing multiple units of code together. For example, you might have a React component and a hook to fetch something from a database. You can unit test each of these individually, but then have an integration test to see how well they work together—like, is the component actually able to use the hook to get the data that it needs for the UI?

From there, we have end-to-end testing, which runs your app in a simulated environment and attempts to emulate actual user behavior. There's a really awesome tool called Cypress that has a browser-based test runner that allows you to program tests where users click on buttons, fill out forms, then assert that the actual changes to the DOM or the UI are valid. Personally, I find end-to-end tests to be the most valuable ones that I write, so make sure to stay tuned until the end of this video to see Cypress in action.

In my opinion, these three testing strategies are the most important ones to know, but there are a lot of other terms that get thrown out there that you may want to be familiar with.

Acceptance testing is a form of testing that makes sure that the software meets all of the client's requirements. Then you have system testing to ensure that everything works on actual servers or hardware. Then you have things like sanity or smoke tests. On a large application, you may have thousands of tests to run, and this can actually take a very long time and delay everybody else's work. A smoke test runs a few of the most important tests first to make sure the app isn't on fire before proceeding with the rest of the test suite.

Now, at this point, we've only looked at functional testing, but there are also non-functional tests.

---

### Non-Functional Testing

Non-functional testing checks for things like performance, usability, and security. You'll often hear terms like stress testing or failover testing, which are used to test the capabilities of the infrastructure as opposed to the code itself.

---

### JS Interview Question

Now that you know what all this fancy testing jargon means, let's get our hands dirty in JavaScript by pretending that we're in an actual technical interview. We're required to implement a stack data structure where the last item in is the first item out. It's very similar to an array, but we have to implement it without using a JavaScript array.

---

### Setting Up Jest

Now, before we can start, we need to initialize a project, and keep in mind that you can find the source code for this on GitHub. I'm using Vite by running the `npm init vite@latest` command, then selecting the vanilla JavaScript option. That gives us a simple project to get started in. Then I'll add the Jest testing framework to it by running `npm install jest`, which itself will be looking for any files in your project that end in `.test.js`.

Let's go ahead and create a test directory, then add a testing file to it. To keep things simple, I'm going to implement our code and also test it in the `stack.test.js` file. Now, to run the code in this file, we need to execute the JS test runner. We can do that by going to our `package.json` and setting up a new npm script called `test` that runs the `jest` command. In addition, I'll add the `--watchAll` command to have Jest watch our code in the background and rerun the test anytime it changes, and also the `--verbose` flag to add some extra output to the terminal. Go ahead and run `npm test` from the command line, and you should get your first failing test because it's detecting that file but we haven't actually written any code there yet.

One other optional but highly recommended thing we can do here is add types to the project to give us IntelliSense for all the matchers built into Jest. Install the types using npm, then create a `jsconfig.json` file that has a `typeAcquisition` property for Jest. This will allow VS Code to provide IntelliSense for everything built into Jest, making your life way easier.

One other random pro tip I'll throw out there is that you may also want to install the Wallaby plugin. It's a paid VS Code extension with a free trial, but it will tell you whether or not your tests are passing directly in the editor without having to look at the terminal, and that can give you a really nice productivity boost. I'm going to use the terminal in this video, but Wallaby is nice enough to provide us with a discount, so feel free to check that out in the description below.

---

### Writing Your First Test

And now we're ready to proceed with our interview. The first thing I'll do is use the `describe` function to describe the thing it is that I'm testing, which in this case is the stack. It takes a callback function as the second argument, inside of which we can define multiple individual tests by using the `test` function or `it`, both of which do the exact same thing. We'll create a very simple test suite here with only three requirements: we'll want to make sure that our stack is created empty, that it can push items to the top, and it can also pop or remove items from the top. At this point, if we go ahead and save the file, we should get a failing test suite because we've only described our requirements and haven't actually implemented any testing code yet. In some cases, you may want to hold off on the test implementation, in which case you can use the `todo` method to make the test pass while you figure things out.

Now, let's go ahead and implement our first test. The main goal of the first test is to ensure that our stack can be instantiated with a valid state. Let's go ahead and instantiate a class that doesn't exist to represent the object that we want to test. From there, we'll use `expect` to write an expectation to make sure that our code does what is expected. It should have a `top` property that represents the index of the item at the top of the stack; because it's empty when it's first created, the value should be negative one. `toBe` is a matcher that will test the actual value to the correct value.

Now, here's where test-driven development starts to get really cool. Go ahead and save the file, and you'll notice that we get a failing test. If we look at the output closely, it'll tell us exactly which line of code failed and why. It says: "ReferenceError: Stack is not defined." We can use that feedback as a starting point to start implementing our code to address the error. We'll first need to define a class called `Stack`. Go ahead and define it, then save the file, then you'll notice that we still get a failing test, but this time it goes down to the expectation, telling us that it expected negative one but received `undefined` as the return value. To address that issue, we need to add a constructor to the class to initialize it with the proper data. Let's give it a `top` value of -1, and then we'll also define an `items` property here to represent the stack itself as an empty object, because remember, we're not allowed to use arrays in this problem. Go ahead and save the file, and now we finally get a passing test.

You can also add multiple expectations to a single test. Let's go ahead and test the stack `items` property to make sure that it's an empty object. But when we do that, you'll notice that we now get a failing test, even though we're definitely comparing an empty object to an empty object, and it's actually not an issue with our implementation but an issue with the test itself. The `toBe` matcher checks for referential equality between two objects; in this case, both objects are empty, but they're two different objects in memory, which is causing the test to fail. What we need to do here is use a different matcher; the `toEqual` matcher would be a better choice because it checks for value equality instead of the object reference itself. An important takeaway here is that it's not always your main application code that's the problem; it might be a bug in the test itself, and unfortunately, we don't write tests for our tests.

---

### Setup and Teardown

Now, let's move on to our second test to see if a stack can push an item to the top. What you'll notice is that the first thing I'm doing is initializing a new stack, just like we did in the previous test, but there's actually a more efficient way to do this. Jest has a set of helper functions for setup and teardown. These are really useful because code duplication can get really bad inside of a test suite. For example, we might set up a global variable for the stack, then use the `beforeEach` hook to re-initialize it before each new test. That'll give us an empty object to work with before each test so we don't have to set it up manually in each one.

Now, going into our second test, we'll call the `push` method with an item, and then we'll expect the `top` value to be incremented by one, and we'll add a `peek` property to get the top of the stack, and we'll expect that value to equal the value that we just pushed to it. That'll give us a failing test, and then we can once again go into our source code and start implementing the features needed to get to a passing test. In general, what you'll want to do here is try to get to a passing test as soon as possible. Once you have that passing test, you can then go back and refactor and look for optimizations to make while trying to keep your test in the green. There's just something very psychologically satisfying when you go from a red failing test to a green passing test.

My challenge to you is to now implement the final requirement in the test suite. Try to use test-driven development to implement a feature that can pop an item off of the stack.

---

### Code Coverage Report

Speaking of psychologically satisfying, another thing you can do is run a code coverage report, which will give you an idea of how well your tests cover your actual source code. Back in the `package.json`, add the `--coverage` flag to the `jest` command. Rerun it, then you'll get this report generated that tells you the percentage of code covered by your test suite. That can be useful at times, but mostly it just gives you a false sense of security. 100% code coverage doesn't mean that you have a good test suite, but it may be a good thing to show your product manager or client.

---

### Cypress E2E

What I want to show you next is a lot more fun and interesting, and that is end-to-end testing. Unlike a unit test, which is designed to be fast and simple, an end-to-end test is very long and complex and takes a while to run because it simulates actual user behaviors in the browser.

We could write our end-to-end test with Jest utilizing the Puppeteer package; however, my favorite way to write end-to-end tests is with a tool called Cypress. Install it by running `npm install cypress`, and this will take a few minutes because it's downloading an actual browser that will run your tests in a real-world environment. When the installation is complete, we can go into our `package.json` and add an end-to-end script that runs the `cypress open` command. That should open up the test runner, which comes with a bunch of built-in examples. If you click on the actions example, you'll notice it starts running a test suite by filling out a form, clicking on buttons, and doing all kinds of other stuff.

When I use Cypress for my own projects, I use the Firebase emulator to create a mock database and mock user authentication, which allows me to test my apps efficiently in an environment that is very similar to how they'll look in production. Now, if we go back into our source code, you'll notice that a `cypress` directory was created. We can find the source code for this example test by going to the `integration` folder, to the `actions.spec` file, and just like in Jest, we first define a test suite, then inside of it we have multiple tests with the `it` keyword.

Now, the cool thing about Cypress is that it makes it very easy to code these automated interactions with your website. It has a jQuery-like syntax that allows you to match a DOM element, like say a form input, then type into it with whatever text you provide. You can then run expectations with `should` to ensure that it has the proper value, CSS style, or whatever else is important in the UI. It's a really awesome tool, and I'm not sponsored by them in any way.

But I'm going to go ahead and wrap things up there. If this video helped you, please like and subscribe, and consider becoming a pro member to get access to more advanced content. Thanks for watching, and I will see you in the next one!
