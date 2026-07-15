# Design Patterns

## 10 Design Patterns (According to [Fireship](https://www.youtube.com/@Fireship))

When you first become a junior developer, your code will look like Play-Doh snakes, but as you progress to senior developer and learn about software design patterns, your code will look like the Sistine Chapel. But when you then progress to principal engineer, you'll realize that nobody wants to maintain the Sistine Chapel for a silly website and go back to making Play-Doh snakes.

In today's video, you'll learn about 10 different software design patterns along with the pros and cons of using them, which can be very subjective and controversial.

One of the most influential books in the history of programming is *Design Patterns* by four C++ engineers called "The Gang of Four". It breaks down 23 different approaches to address recurring problems that programmers face, which are categorized as:

* **Creational patterns:** How objects are created.
* **Structural patterns:** How objects relate to each other.
* **Behavioral patterns:** How objects communicate with each other.

Becoming a proficient software engineer is not about memorizing the syntax of a programming language, but rather the ability to solve problems with it. By the end of this video, you'll understand a variety of different patterns for solving problems as they relate to modern app developers.

---

### What are Design Patterns?

Before we get started, I want to give a big shout-out to [Refactoring.Guru](https://refactoring.guru/). They gave me permission to use some of their graphics that explain design patterns better than anything else out there. They're based in Ukraine, and it's seriously one of the coolest programming websites on the internet.

Design patterns are really interesting because they're not just like algorithms that you can copy and paste from Stack Overflow; you actually need to use your brain to implement them. It can be tempting to implement them all over the place, but when used improperly, they can add additional complexity and boilerplate to a codebase. The book is not the Bible, and there are many criticisms of it. Regardless, knowing how to write recognized design patterns will help you level up as a programmer.

---

### 1. Singleton

The first pattern we'll look at is Singleton, which is very easy to understand. It's a type of object that can only be instantiated once.

In TypeScript, we might implement a Singleton class called `Settings` to represent the global app settings data. We'll give it a static `instance` property and then make its constructor private so that it cannot be instantiated with the `new` keyword. We then create a static `getInstance` method that will check to see if the instance has already been created, and if not, it will create a new one. That ensures that only one object can be created.

That's great and all, but here's where things become a little more nuanced. In JavaScript, we have object literals and also the concept of global data, and objects are passed around by reference. We get all the same basic characteristics as this pattern by simply creating a global object. The pattern itself is really just extra boilerplate that we don't need. It's an entirely different story in C++, but the moral is to lean on your language's built-in features before implementing a fancy design pattern.

---

### 2. Prototype

Now let's take a look at the Prototype pattern, which is just a fancy word for clone. If you've done object-oriented programming, you should be familiar with inheritance, where a class can be extended with a subclass. One problem with inheritance is that it can lead to a complex hierarchy of code.

The Prototype pattern is an alternative way to implement inheritance, but instead of inheriting functionality from a class, it comes from an object that's already been created. This creates a flat prototype chain that makes it much easier to share functionality between objects, especially in a dynamic language like JavaScript, which supports prototypal inheritance out of the box.

Imagine we have an object named `zombie`. This is our prototype. But now we want to create a new object based on it that also has a name. We can do that with `Object.create` by passing the `zombie` as the prototype, then specify additional properties like `name` for the new object.

The interesting thing is that if you log this object, you'll only see the name and not the `eatBrains` method. However, if you try to call that method, it will still work. That's because JavaScript will go up the prototype chain until it reaches the root, looking for any methods or properties on the parent objects.

You can always get the prototype from an object by using this `__proto__` property; however, that's not a modern best practice, and instead, you should use `Object.getPrototypeOf`. Now, when it comes to classes in JavaScript, prototype refers to its constructor, and that means that we can extend a class with additional functions if we want to. However, that's also generally considered a bad practice.

---

### 3. Builder

Now let's switch gears to the Builder pattern. Imagine you're running a hot dog stand, and when a customer places an order, they need to tell you everything they want in the sandwich in the constructor. That works, but it's kind of hard to keep track of all these options, and we might want to defer each step to a later point.

With the Builder pattern, we create the object step by step using methods rather than the constructor, and we could even delegate the building logic to an entirely different class. In JavaScript, we'll have each method return `this`, which is a reference to the object instance. This allows us to implement method chaining, where we instantiate an object then chain methods to it but always get the object as the return value. You'll come across this pattern frequently with libraries like jQuery, but it's gone a bit out of style in recent years.

---

### 4. Factory

Another pattern you may come across is Factory. Instead of using the `new` keyword to instantiate an object, you use a function or method to do it for you.

That may sound trivial, but here's a practical example. Let's imagine we're building a cross-platform app that runs on both iOS and Android. They both have the same interface, but in our code, we're doing a bunch of conditional checking to determine which button to show. That's not very maintainable. Instead, we can create a subclass or function that will determine which object to instantiate. Now, instead of repeating the same logic, we use the factory to determine which button should be rendered.

---

### 5. Facade

Now we're ready to look at the first structural pattern: Facade. A facade is the face of a building. Inside that building, there's all kinds of shenanigans, corruption, and complexity that the end user doesn't need to know about. A facade is basically just a simplified API to hide other low-level details in your codebase.

Let's imagine we have classes for the plumbing system and electrical system, and inside of them, we have all kinds of complex stuff going on like pressure and voltage. The people living in the house don't need access to these low-level details, so we create a facade class that contains the low-level systems as dependencies but then simplifies their operation. For example, we might combine all the electrical and plumbing details into a single method so the end user can simply turn them on or off with a single method.

Almost every package that you install with JavaScript could be considered a facade in some way, like jQuery is a great example of a facade for the more annoying low-level JavaScript features.

---

### 6. Proxy

The next structural pattern we'll look at is Proxy, which is just a fancy word for a substitute—like in school, you might have a substitute teacher to replace the real thing. In programming, you can replace a target object with a proxy.

But why would you ever want to do that? Well, a great case study is the reactivity system in Vue.js. In Vue, you create data, but the framework itself needs a way to intercept that data and update the UI whenever that data changes. The way Vue handles that is by replacing the original object with a proxy.

A proxy takes the original object as the first argument, then a handler as the second argument, inside of which we can override methods like `get` and `set`. This allows us to run code whenever a property is accessed on the object or changed. For example, inside of `set`, we might tell the framework to render, then use `Reflect` to update the data on the original object.

The end user can now work with the proxy just like the original object, but it can trigger the side effects behind the scenes. Proxies are also commonly used when you have a very large object that would be expensive to duplicate in memory.

---

### 7. Iterator

And now we're ready to look at some behavioral patterns, starting with Iterator. The iterator pattern allows you to traverse through a collection of objects. Modern languages already provide abstractions for the iterator pattern, like the `for` loop. When you loop over an array of items, you're using the iterator pattern.

But one thing that really chaps my ass about JavaScript is that there's no built-in range function. What I wish I could do is easily iterate 10 times at a certain interval. We can actually do that fairly easily by implementing our own iterator pattern.

In JavaScript, you can do that by defining an object that has a `next` method on it. That function needs to return an object that has a `value`, which would be the current value in the loop, and a `done` property so it knows when to finish iterating. In this case, we will keep moving on to the next step if the start value is less than the end value, but for each iteration, we will increment the start value with a step. Eventually, the start will be greater than the end, at which point we can return an object with the `done` property as true, and that tells JavaScript to stop iterating.

Now, a cool technique here is that we can add `Symbol.iterator` to this object, which allows us to use it in a regular `for...of` loop. At the end of the day, with iteration, you start with a collection and then write some code that determines how to get from the beginning to the end. It's a pull-based system, unlike the next pattern we'll look at.

---

### 8. Observer

Observer is a push-based system. The Observer pattern allows many objects to subscribe to events that are broadcast by another object. It's a one-to-many relationship. In the real world, you might have a radio tower that sends out a signal, then a bunch of receivers who listen in at the same time.

This pattern is used all over the place in app development, like in Firebase—when your data changes on the server, all your client apps are subscribed to it and automatically updated with the latest data.

In our code here, I'm going to bring in the rxjs library to simplify the demonstration of this pattern. It provides a `Subject` class, which is the data that we want to listen to. Now, once we have a subject, we can add multiple subscriptions to it. The subject will keep track of all these subscriptions and call their callback functions whenever the data changes.

Experiment with this pattern right now by clicking like and subscribe on this video! Now, at some later point, we can call the `next` method to push a new value to the subject. Whenever that happens, every subscription will be notified. Personally, I like to think of this as a loop that unfolds over the dimension of time.

---

### 9. Mediator

But now let's move on to the Mediator pattern. A mediator is like a middleman or broker. Imagine we have a class for `Airplane` and `Runway`. We might have multiple runways and multiple airplanes, and somehow we need to figure out if an airplane is clear to land on a given runway. Currently, to do that, all these objects would have to communicate with each other. We have a many-to-many relationship that's very dangerous both in real life and in programming.

A solution is to create a mediator, like an air traffic controller, that sits between the runways and the airplanes to provide coordination and communication.

Here's a more practical example: in the Express.js web framework, there is a middleware system. You have incoming requests and outgoing responses. Middleware sits in the middle by intercepting every request (like an airplane) and transforms it into the proper format for the response (the runway). It provides a separation of concerns and eliminates code duplication.

---

### 10. State

And that brings us to our 10th and final design pattern: State, where an object behaves differently based on a finite number of states. In your code, you've likely used conditional logic or switch statements to handle a bunch of different possibilities based on the state or data in your application. Code like this generally doesn't scale very well.

The State pattern allows you to start with one base class, then provide it with different functionality based on its internal state. The idea is related to Finite State Machines in libraries like XState, where the goal is to make an object's behavior predictable based on its underlying state.

In this example, we have a `Human` class that will think something different based on its mood. Currently, we're doing that with a switch statement, but another way to go about it would be to create a separate class for each possible state. Inside each class, we will have an identical method that behaves differently. Now, in the `Human` class, we set the state as a property, and whenever that method is called, we delegate it to its current state. That means whenever the state changes, the object will behave in a completely different way, but at the same time, we don't have to change the API or use a bunch of conditional logic.

---

I'm going to keep things simple and wrap it up there, but remember there are a bunch of other design patterns out there to learn. Become a Pro member at fireship.io to learn how to apply patterns like this in real applications. Thanks for watching, and I will see you in the next one!

---

## 8 Design Patterns (According to [NeetCode](https://www.youtube.com/@NeetCode))

I heard you liked factories, so I made you a factory inside a factory which inherits from an abstract factory so it can create new factories. But enough about programming in Java.

In this video, we will learn about eight design patterns every developer should know. In 1994, the Gang of Four released the holy book *Design Patterns*, introducing 23 object-oriented design patterns falling into one of three buckets:

* **Creational patterns**
* **Structural patterns**
* **Behavioral patterns**

While some argue that it's dated, the fact that a 30-year-old book is still being discussed definitely means something. Especially in a world where JavaScript frameworks are going out of style faster than you can say *"JavaScript was a mistake."* Anyways, let's start with our first creational pattern: the Factory.

---

## 1. Factory

Imagine that you want a burger, but you don't want to have to worry about getting all the ingredients and putting them together. So instead, you just order a burger. Well, we can do the same thing with code.

If it takes a list of ingredients to create a burger, we can instead use a factory, which will instantiate the burger for us and return it to us. Whether it's a cheeseburger, a deluxe cheeseburger, or even a vegan burger, all we have to do is tell the factory what kind of burger we want—just like you would do at a restaurant. But be careful, because this way you'll never know what's inside the special sauce.

---

## 2. Builder

Alternatively, if you want a little more control over how the sausage is made, you can go with the Builder pattern.

The idea is that if we want to make a burger, we don't immediately have to pass in all the parameters. We can use a `BurgerBuilder` instead. We'll have an individual method for adding each ingredient, whether it's a bun, patty, or cheese. Each one will return a reference to the builder, and finally, we'll have a `build` method which will return the final product.

Then we can instantiate a `BurgerBuilder`, add the buns that we want, the patty that we want, and the cheese that we want. We can chain these methods because, remember, each one will return a reference to the builder. Finally, we can build it, and we have the exact burger that we want.

I've used this pattern a lot at Google with protocol buffers.

---

## 3. Singleton

Next, we have the Singleton pattern—and I'm not talking about my dating life. A singleton is just a class that can only have a single instance of it that's instantiated. It has many use cases, for example, maintaining a single copy of our application state.

We would start by having a static `instance` variable. Let's say in our app we want to know if a user is logged in or not, but we won't use the constructor to actually instantiate the application state. We'll use a static method called `getAppState`, which will first check if there's already an existing instance of our application state. If not, we'll instantiate one. If there already is, though, we'll just return the existing instance. We'll never create more than one.

So now, if we get our app state for the first time, the `loggedIn` value will initially be `false`. But if we get the app state again, this will actually still be the first instance. So if we modify the first instance and then print the `loggedIn` value for both of them, they will both now be `true`. This pattern can be useful so that multiple components in your app will have a shared source of truth.

But how can all the components listen for updates in real time?

---

## 4. Observer

Well, that's where the Observer comes in—our first behavioral pattern. I prefer to call it the Pub-Sub pattern. It's widely used beyond just object-oriented programming, including in distributed systems.

Let's take YouTube for example. Every time I upload a video, all of my subscribers get a notification—including you, because you're subscribed, right? But in this case, the YouTube channel is the **Subject** (aka Publisher), which will be the source of events such as a new video being uploaded. We might want multiple **Observers** (aka Subscribers) to all be notified when these events happen in real time.

One way to implement this pattern is to have a `YouTubeChannel` class which maintains a list of its subscribers. When a new user subscribes, we add them to the list of subscribers. When an event occurs, we go through that list of subscribers and send the event data to each of them with a notification.

But we also have to define the subscriber interface, which you can do with an abstract class or an interface. Different subscribers might implement this interface differently, but for a YouTube user, let's say that we just want to print the notification that was received. So then we can create a `YouTubeChannel`, add a few subscribers, and we only have to call `notify` once and all of the subscribers will receive the notification. This is also extensible enough that a subscriber could be subscribed to multiple channels.

---

## 5. Iterator

An iterator is a pretty simple pattern that defines how the values in an object can be iterated through.

In Python, just defining an array and then iterating through it with the `in` keyword uses the built-in list iterator. This way, we don't even have to index the array. Now, for more complex objects like binary search trees or linked lists, we can define our own.

We can take a `ListNode` which just has a value and a `next` pointer, and then a `LinkedList` which has a `head` pointer and a `current` pointer. We can first define the iterator with the `__iter__` function, which will just set the `current` pointer to the head and then return a reference to the linked list. To get the next value in the sequence, we define the `__next__` function. If our `current` pointer is non-null, we can get the value and then return it, and also shift the `current` pointer. But if we reach the end of the linked list, we can send a signal that we're going to stop iterating.

To test it out, we can just initialize the linked list and iterate through it with the `in` keyword. This is a much more simple interface than having to actually update pointers ourselves.

---

## 6. Strategy

Now, if you want to modify or extend the behavior of a class without directly changing it, you can go with the Strategy pattern.

For example, we can filter an array by removing positive values, or we could filter it by removing all odd values. These are two strategies, but maybe in the future we want to add more, and we want to follow the Open-Closed Principle.

Well, we can define a `FilterStrategy`, create an implementation which will remove all negative values, and an implementation which will remove all odd values. Then at runtime, we can pass this strategy into our `Values` object. To test it out, all we have to do is pass in the strategy into our `filter` method, and we'll get our desired result. This way, we can add additional strategies without modifying our `Values` class.

---

## 7. Adapter

Next, we have the Adapter, our first structural pattern. It's analogous to the real world where we have a screw that's too small to fit into a hole, so instead we use an adapter which makes this screw compatible with the hole.

Or, maybe an example that you're more familiar with: we have a USB cable and a USB port. We can plug in the USB cable, which will directly fit into the port. But instead, if we have a micro-USB cable, it's not compatible. So instead, we need a micro-to-USB adapter which extends from the `USB` class but is composed of a `MicroUSBCable` which will be plugged into the adapter.

We can override the `plugUSB` method from our parent class if needed (but it's not in this case), and then we can plug our micro-USB cable into the adapter and then plug it into the port. It works just like a regular USB cable.

---

## 8. Facade

And our last pattern is the Facade. According to the dictionary, a facade is *"an outward appearance that is maintained to conceal a less pleasant or credible reality."* In the programming world, the outward appearance is the class or interface we interact with as programmers, and the less pleasant reality is, hopefully, the complexity that is hidden from us. So a facade is simply a wrapper class that can be used to abstract lower-level details that we don't want to have to worry about. I'm surprised it even qualifies as a design pattern!

Some common examples might include HTTP clients that abstract away low-level network details, or even arrays. Yes, a dynamic array—like vectors in C++ or ArrayLists in Java—are constantly being resized under the hood. Thankfully, as programmers, we rarely have to think about memory allocation.

---

Though, if you're interested to learn more, check out my newly released Object-Oriented Design Interview course. We tackle some popular interview questions. I've included video lessons, written articles, and code for four languages, and I'll be sure to add additional lessons in the future. Thanks for watching, and make sure to subscribe, please!

---

## 7 Design Patterns (According to [ForrestKnight](https://www.youtube.com/@fknight))

Hey, my name is Forrest. Welcome back! In today's video, you're going to learn about seven different software design patterns, many of which you already use whether you realize it or not. Because simply put, they are solutions to common programming problems that appear over and over and over and over, regardless of what language or platform you're using. It's not complicated; it's just a matter of knowing them so you can understand when to use them and to actually use them. Because they are common practice for a reason—because they're good.

Back in 1994, these four developers known as the Gang of Four wrote this book. They documented, cataloged, and formalized 23 commonly used design patterns. So I'd highly recommend reading that book, reading all the way through it, because all of those are heavily applicable today. We're not going to go over all 23, but I must note that all 23 do fall into three buckets:

* **Creational patterns** are all about object creation. So instead of creating objects directly, these patterns give you more flexibility on how objects come into existence.
* **Structural patterns**—the second category—deal with how objects relate to each other. Think of them as blueprints for building something, building larger structures from individual pieces like Legos. So, creational patterns: object creation. Structural patterns: the structure of how they relate to each other.
* **Behavioral patterns**—the third category—handle communication between objects, how they interact, and distribute responsibilities. This includes the greatest pattern of all time: the Strategy pattern. Just... just always use a Strategy pattern. If you take anything—nothing from this video—take that.

But let's dive deeper into these three categories, starting with creational patterns and the Singleton pattern.

---

## Singleton Pattern

Everyone hates it until they need it. Think of the Singleton pattern as your app's logging system. When errors happen across your app—which we all know will happen since you're the one coding it—you want one central logger handling everything, using consistent formatting, and writing to the same file or service. You don't want different loggers interfering with each other.

For example, this is where you have multiple loggers and creating chaos:

```javascript
const logger1 = new Logger();
const logger2 = new Logger(); // Which is another logger writing to the same file

```

With the Singleton pattern, you have a single logger that everyone uses, and you get the instance from said logger:

```javascript
const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance(); // One logger, get instance of that logger stored in logger

```

You'll want to use the Singleton pattern when you absolutely need a single instance that's accessible globally, like a database connection pool or the logger. But it does have some trade-offs. The good is that you get a guaranteed single instance and global access. The bad is that, well, it's a bit of a nightmare to test, and that's because you can't easily mock it. You can mock it, but you can't *easily* mock it. And if you want to call that a skill issue, by all means, try it yourself, then get back to me and tell me how it went.

Also, in multi-threaded environments, you need special handling to prevent creating multiple instances. But if you want me to really scare you, I'm going to use this analogy: a singleton is basically just a glorified global variable. Yeah, think about that for a second. Makes me nervous just thinking about it.

But I'm not trying to scare you; it's not all bad or anything like that. It's like using a hammer to solve your problems. Sure, it works great on nails, but not everything is a nail. That's the thing. Just use it when you genuinely need a single instance guarantee, not when you just want a global state.

---

## Builder Pattern

Next up is the Builder pattern. Ever tried to create something that has like 15 different optional parameters? Just me? No? All right.

Anyway, you can think of the Builder pattern as... well, think about creating a complex API request. You've got headers, query params, body data, timeout settings, retry logic. Trying to do all of that in a single constructor will look something like this:

```javascript
// As you can see, new HTTP request and we're just throwing in parameters
const request = {
    url: "https://api.example.com",
    method: "POST",
    headers,
    queryParams,
    body,
    timeout: 5000,
    retry: true
};
```

And all of this is based on our `HttpRequest` class like this.

However, the beauty of the Builder pattern is that you can chain methods in any order, you can skip the optional ones, and your code actually reads like English. Check this out:

```javascript
// So here's our class RequestBuilder which starts off similar to our HttpRequest
const request = new RequestBuilder()
    .setUrl("https://api.example.com")
    .setMethod("POST")
    .setHeaders(headers)
    .build();

```

Here we're assigning it an initial value, and we have all of our methods as you can see. Our constructor results in a beautiful Builder pattern as such.

What's great about this is that if you want to add any new options later, you just have to add a method to the class. No need to go through and update every single place you're creating an object. You want to use a Builder pattern every time you're staring at a constructor that has more parameters than you have fingers, or when you need to construct objects step by step. Like cooking—you don't just throw all the ingredients in at once; you follow a recipe step by step.

The downside is you end up writing more code up front, but trust me, your future self and all of your teammates will thank you when they can actually understand what in the world's going on and can create objects without, you know, playing the game of *"Oh, I wonder what this parameter does."*

---

## Factory Pattern

Next is the Factory pattern. You know how in object-oriented programming—like my beloved Java—we're always creating objects with `new This` and `new That`, as you've seen here? Well, the Factory pattern says, *"Hold up, let me handle that for you."* Think about creating different types of users in your app. You've got admins, you got regular users, you got moderators. Here's what that could look like without a factory:

```javascript
// Yeah, not the cleanest thing under the sun
let user;

if (type === "admin") {
    user = new AdminUser();
} else if (type === "moderator") {
    user = new ModeratorUser();
} else {
    user = new RegularUser();
}
```

...or...

```javascript
// This is cleaner, but may not be the best
function createUser(type) {
    if (type === "admin") return new AdminUser();
    if (type === "moderator") return new ModeratorUser();
    return new RegularUser();
}

let user = createUser(type);
```

But if we were to follow the Factory pattern: boom, that's it. That's it. We use a user factory to create an admin with an ID of 1 and name of John, and then the type is thrown into a switch statement inside the factory:

```javascript
let user = UserFactory.createUser("admin", "1", "John");
```

So all of that messy logic—the object creation logic—is hidden in the factory class, and all we have to do to create a new user is this.

It's just like when you're driving down the road and you look at a factory. Oh, that's a car plant. You know that cars pop out of there, but you don't see all of the intricacies and complexity of what's going on inside the factory because you don't need to know any of that. Or at least, you don't need to focus on that every single time you see a car come out of there. So just like with the code, you have the macro idea of what's being popped out instead of worrying about all of the logic every single time you need to create a new user.

And then for us, if we want to change how an admin is created, just update the factory. Need to add logging every time a moderator is created? Update the factory. Want to start pulling and reusing user objects? Update the factory. You want to use factories every single time you see yourself using that `new` keyword all over your codebase.

The downside of a factory is that you're adding another layer of abstraction, but is that really a bad thing? I don't think so. The real downside, in my opinion, is that they're annoyingly coupled; they are very dependent on the factory class. But the flexibility you get in return overall is worth the trade-off for sure, and your code becomes way more maintainable because all of the creation logic is in the same place in that factory class. It manages the complexity.

---

## Twingate Security

Just like a factory manages complexity, Twingate manages the complexity of dealing with VPNs for accessing development environments and internal tools. And just to be clear, Twingate—the sponsor of this portion of today's video—is not a VPN. It's a modern replacement, if you will.

Here's the difference: instead of exposing your services to the public internet or dealing with slow VPN connections, Twingate creates secure, direct connections to exactly what you need when you're working remotely as a developer. That could be your staging environment, internal tools, cloud resources, whatever. You get instant access with incredible performance while everything stays completely private.

You can manage everything as code with their Terraform provider, it has a Kubernetes operator for service deployment, and the setup is remarkably simple. In short, Twingate allows developers to securely access work resources remotely via Zero Trust Network Access with the speed and performance you need for development work. This means that you can easily control exactly who has access to what, which is perfect for development teams. Want to learn more and try it out? Well, click the link in the description and see how Twingate can transform your development workflow.

---

## Facade Pattern

Okay, now on to the second category. That was the creational category; this is the structural category. Structural patterns, starting with Facade.

The Facade pattern is exactly what it sounds like: putting up a pretty front to hide everything behind it. And you may be saying, *"Well, isn't this kind of similar to what we just discussed? The factory hides all of the stuff inside the factory."* Remember, creational patterns are for object creation. Structural patterns are how objects relate to each other. And the Facade pattern... it is kind of odd how it's a pattern. I mean, it makes sense, it's fully detailed, it is a design pattern with specific implementation patterns and use cases, but really, it's just good programming technique. I guess all of these are good programming technique, but this one is really hard to miss.

Anyway, let me move on to my analogies. You guys know how much I love my analogies. So if you're watching this video and you like how I explain things, trying to put them into layman's terms because that always helps me out, make sure you subscribe! Because that's how I explain everything. If you don't like it, you're not going to like the rest of my videos.

But you know how when you order something online, you put in your card data and you click "Buy Now", and then, well, magically everything else happens? Well, behind that simple button, a payment is being processed, there are inventory checks, there are shipping calculations, and fraud detection. But you as the customer, you don't really care. I mean, you care about fraud detection and things of that nature, but you don't really care about everything that's going on behind the facade, right? Behind the "Buy Now" button. That's the idea here. It's kind of just a really fancy word for encapsulation. Yeah, I kind of like that: it's a fancy word for encapsulation.

Let's look at some code. Without the facade, oh Lord help us, this is what it's like:

```javascript
const payment = new PaymentProcessor();
const inventory = new InventorySystem();
const shipping = new ShippingCalculator();
const fraud = new FraudChecker();

if (fraud.isSafe(user)) {
    if (inventory.hasStock(item)) {
        payment.process(card);
        shipping.arrange(item);
    }
}
```

...or...

```javascript
const payment = new PaymentProcessor();
const inventory = new InventorySystem();
const shipping = new ShippingCalculator();
const fraud = new FraudChecker();

function placeOrder(user, item, card) {
    if (!fraud.isSafe(user)) return;
    if (!inventory.hasStock(item)) return;
    payment.process(card);
    shipping.arrange(item);
}

placeOrder(user, item, card);
```

Bless your heart if you've got to maintain all this. And that is without a facade—and you'd have to write this every single time.

However, with the facade, you create a new `OrderFacade`. And you may be wondering, *"Well, what happened to all of these aspects in the facade?"* Well, all of that code is within our `OrderFacade` class:

```javascript
const order = new OrderFacade();
order.placeOrder(user, item, card);
```

Inside the class, it holds the payment processor, inventory system, and so on. We have our constructor, and then we have `placeOrder`, which has all of our if-statements here to check through everything. This is all the code you need to write on the outside because we're using a facade, whereas again, if you weren't, you'd have to write that massive block every single time.

Use a Facade pattern when you just have a mess of complex subsystems that you need to simplify. So for programming, it's exactly like that: we get the outward appearance of the interface or class that we're interacting with, and it hides all of that information, all the complexity within it, so we don't have to worry about it every single time.

The only real downside of a facade, or at least the downside that I would like to point out, is when it could become a "God Object." Knowing too much and doing too much. But compared to spreading the complexity everywhere, I'll take the trade-off.

And you're probably using facades all the time without realizing it. Think of an HTTP client: you just call `fetch("/api/users")` and you get your data, right? You don't care about TCP connections, or retry logic, or header parsing, or any of that low-level stuff. And I mean, this is actually built into programming languages—like an array list in JavaScript. It's hiding all sorts of array resizing complexity behind a clean interface. That's the beauty of facades; they're everywhere in good code.

---

## Adapter Pattern

Next is the Adapter pattern, which is a very easy one, a simple one to understand because we deal with adapters in real life all the time. Have you ever had a laptop that you wanted to connect to a TV, but it didn't have the proper ports? Like the 2016 MacBook Pro—it didn't have the proper ports, so you used an adapter to go from a USB-C port to an HDMI port. The naming of these design patterns is not supposed to be complex; it is very simple, very intentional, very specific. It's an adapter.

You want to use the Adapter pattern when you're integrating third-party libraries or APIs that don't quite match what your code expects. So let's say a third-party weather API gives us information in Celsius and kilometers, and I've created this `ThirdPartyWeatherAPI` interface. However, our app is expecting Freedom Units of Fahrenheit and miles.

Without an adapter, we'll do something like this: we get our Celsius and our kilometers per hour, and then in order for it to work in our app, we would have to come down here, call the API, and manually do the math:

```javascript
const fahrenheit = (api.getTempC() * 9 / 5) + 32;
const miles = api.getWindSpeedKm() * 0.621371;
```

And well, that's what you'd have to do every single time.

However, with the adapter, we implement the `WeatherApp` interface, which is what has `getTempF()` and `getWindSpeedMph()`. We'd create a class `WeatherAdapter` that implements `WeatherApp`:

```javascript
class WeatherAdapter {
    constructor(api) { this.api = api; }
    getTempF() { return (this.api.getTempC() * 9 / 5) + 32; }
}
```

In our constructor, we say, *"Hey, weather API interface, we need you,"* because we're going to get the temperature in Celsius from that weather API, convert it to Fahrenheit, and it'll be all done inside this method. Same idea with kilometers to miles. All of this is being done within the class, so when we want to get that information from our API, we can do something like this:

```javascript
const app = new WeatherAdapter(new ThirdPartyWeatherAPI());
```

All of the logic is hidden right here, and then we're just using that information. Oh, is it above 75? Oh, it's hot. Oh, is the wind speed above 10 mph? Oh, it's windy. That's it!

So instead of changing your code everywhere and putting that logic every single time you need to use Celsius and kilometers from the weather API, or if it was a library trying to modify the entire library (good luck with that), all you have to do is wrap it in an adapter. Wrap it in an adapter—say that five times fast.

The only thing is, it can get real tedious trying to make an adapter for everything. Best case scenario is that your library and API match up with what your app needs, but then again, that's not always the case. And an adapter is always going to be better than having all of this logic spread throughout your entire codebase.

And what's interesting about the Adapter pattern—I don't know if this is just my mind trying to connect things—but since it's all about making different implementations work together through a common interface, it's kind of like the application of the Strategy pattern, which is the first behavioral pattern we'll be discussing. And just to clarify again: the structural pattern is how objects interact with each other; behavioral patterns are exactly how they behave, how they communicate with one another.

---

## Strategy Pattern

So let's talk about the Strategy pattern. Think about how you get to work. Some days you may drive to work, other days you may ride your bike to work, other days you may ride the bus. I live in the middle of nowhere where we don't have public transportation, nor am I close enough to ride my bike anywhere, so I just drive everywhere. But this is how I imagine city folk do it. *"Oh, let me change it up today. Let's take the subway today. Let's take the train. Let's drive. Let's bike. Let's walk."* I don't know.

Regardless, what I'm trying to get at is you have a common goal: you need to get from point A to point B. You are trying to get to work. You just have different strategies of going about it. One is driving, one is walking, one is taking the bus. That's exactly what this pattern is all about.

So without the Strategy pattern, you have the if-else nightmare. You have a class of `Commuter`—that's you, you're the commuter—and you are going to work. And if your transport is a car, then you know you got to start car, check gas, navigate traffic, park in the garage... all of the logic is here. Else if you're taking the bus, this logic; taking the bike, that logic. And then this keeps growing with each transport type.

However, with the Strategy pattern, you just have an interface of `TransportStrategy`, and then you implement `TransportStrategy` in a specific class for each strategy. So in `CarStrategy`, you put in the car-specific logic; `BusStrategy`, same idea; `BikeStrategy`, same idea. That way, once you come down here and actually create a better `Commuter` class, within the class you can set the strategy and then just have one single line that utilizes whatever strategy you set up here and runs this logic for all of them. And again, instead of having `if`, `else if`, `else if`, and then keeping on going for walking and subway and this and that.

The usage would be just like this with the better commuter:

```javascript
const commuter = new Commuter();

commuter.setStrategy(new CarStrategy());
commuter.goToWork();

// And if you need to switch the strategy:
commuter.setStrategy(new BikeStrategy());
commuter.goToWork();

```

That's how we're going to set the strategy and go to work with the bike strategy. And that's where, again, each individual strategy has their specific logic within it. It is just so much cleaner! This is how you need to be writing code. Don't `if`, `else if`, `else if`, `else if` every single time, because the beauty of the Strategy pattern is that it allows you to define a family of algorithms, put each into its own class, and then make them completely interchangeable. Or in other words, it's just a fancy way of saying "programming at an interface level," letting you swap implementations without you needing to change any of your client code. You just make the thing into an interface and you do all the logic below the interface.

When should you use it? All the time! If you got different ways of doing the same thing, then the Strategy pattern is going to be your best friend. It follows the Open-Closed Principle perfectly: you can add new strategies without touching any existing code. And again, that is just creating a new class that implements the `TransportStrategy`—like a `WalkStrategy` class—and you're good.

The downside? The downside is that you end up with a bunch of classes. But that's a whole lot better than if-elsing, if-elsing, if-elsing, and having the logic jammed together, rather than having 20 different small classes all with their own single responsibility. Yeah, I'm going to take the Strategy pattern every day of the week. And I know, I know this is going to hurt some feelings, because I know a lot of y'all are just if-elsing everything. You know who you are. Don't you know who you are? All right.

---

## Observer Pattern

Last but not least, the Observer pattern. And I'm going to use a YouTube example because you're watching this on YouTube, and you're the observer to my video. But let's focus on like notifications when I upload a video and you're subscribed. Actually, when you click the bell—make sure you click the bell, make sure you're subscribed, all that—when you click the bell and I upload a video, you get notified. That's it.

The Observer pattern in code lets objects subscribe to events that happen to other objects. Objects subscribe to events that happen to other objects.

So here's the code without the Observer. You have a class called `UserAccount`—this is the class to create you, the user—and right down here you create the user account array, and you are put in an array with all of the other subscribers of this video channel, right? And then when I upload a video, what do I want to do? I want to loop through users and notify you somehow. Doing that for 500,000 or 600,000 of y'all? I don't think so.

Instead, we use the Observer so that subscribers get notified automatically. Same idea, but we create an interface called `Subscriber`, and then we're going to create a class—we'll just call it `BetterVideoChannel` just so I can have two video channel classes in here. And it is the same idea: we have the subscriber array, and then you are added when you subscribe or removed when you unsubscribe. Then when I upload a video, we would notify with the title of the video to the subscribers down here:

```javascript
notifySubscribers(title) { for (const sub of this.subscribers) sub.update(title); }
```

We pass in the title so that it notifies each of my subscribers with that information. Does that make sense? I think it's a good example. As long as you know how to read code, you know exactly that it makes sense. Otherwise, you're going to have to loop through millions and millions of people for many different channels every single time you upload a video, which is not very performant.

You see how it works in the code here, but this could be like servers looking for system errors or monitoring for them—so anytime there's a system error, boom, it gets notified—or a component listening for state changes. Remember: objects subscribing to events that happen to another object.

Now, there is one gotcha though. If you go overboard on events, you could enter into what is known as "Event Callback Hell," where one event triggers another event, which triggers another event, and then all of a sudden you're wondering why your app is sending you a notification from 3 weeks ago. But used responsibly, the Observer pattern is an amazing way to handle the *"if this happens, do that"* scenario.

---

And there you have it. Like any good tool, it's knowing when to use each one. So study them, use them, and practice to get them ingrained in your head. For more programming concepts and developer stuff explained with too many analogies, make sure you subscribe to the channel! I'll see you in the next one.

---

## 5 Design Patterns (According to [Traversy Media](https://www.youtube.com/@TraversyMedia))

So when we think about a career progression in tech, we tend to think about junior to senior to lead to architect to principal, and I think that misses the point to some degree because there is an axis of technical proficiency that's missing from that, and I think that's most easily described as going from a **framework consumer** to a **framework creator**.

You start off using something like Spring or React or Vue, depending on the paradigm within which you're working, and you are moving up that technology proficiency chain from where you're actually just consuming that framework to where you're ending up creating a framework that is used by tens, hundreds, thousands, tens of thousands of other engineers, and they become your consumers.

So to get there, you have to build up your technology, your skill set, right? And you start off with basic proficiency in your language of choice—be it, you know, learning about all the ways of doing conditionals and looping, and creating functions and methods and classes, and instantiating objects and all that. Then you work up to data structures and algorithms, and finally into design patterns. Design patterns are ways of expressing SOLID architectures that are reusable, extensible, and that are industry standards.

In this video, we're going to look at five different design patterns from the original, OG book, the Gang of Four *Design Patterns* book. It is in C++, but the concepts are usable and understandable in any language and also in any environment—so on the browser, in Android or iOS, on the server, wherever you're going to be, design patterns are going to help you go from a framework consumer to a framework creator.

---

## 1. Singleton Pattern

All right, let's start off with our first one and let's see how fast you can identify it.

You have a database driver that you're connecting to. You want to get a list of all of your customers, so you make that query and you get back a list of all the objects which are customer objects. In this case, you've got the customer object or the customer class, of which you can have many, and then the database driver, of which there can only be one. You might have guessed it: that's the Singleton pattern as specified in here.

It means that for that given class, there can only be one instance, and that's really good for doing things like a database driver, or the list of all the configuration settings for your application, or if you're over on the client, maybe the data store—the current state of the app that's stored in a singleton.

* **The pro:** You can go and get to that data anytime that you want. All you have to do is just, you know, get the singleton and away you go.
* **The con:** In your evolution to framework creator, you might jump on the singleton bandwagon too early. Once you've gone there—once you've said that there can be only one and you've added that constraint—it's really hard to back that out. It means instead of everybody being able to just go and access it directly, now you've got to pipe down whatever the current, well, database driver in this case is an example—you got to pipe that down to whomever the consumers are.

As with all of these design patterns, you got to make sure that you're using it the right way and at the right time, otherwise you're going to get stung.

---

## 2. Facade Pattern

The second design pattern we're going to look at is the Facade pattern. A lot of these design patterns are actually modeled on real-world building style architecture, and this is no different.

A facade in the real world is the front of a building, and it hides all of the mechanics of the building inside—the insulation, the rooms, the plumbing, the infra, the electricity, and the basement. All that stuff that you don't want to see is hidden behind this nice facade. It's got a door and some windows and all that looks really pretty, got great curb appeal.

As a framework creator, the Facade pattern gives you the ability to put a nice external veneer on your app. The example that they use in the book is a compiler. A compiler has got all kinds of cool stuff inside—it's got a parser, it's got a lexical analyzer, it's got a tokenizer, it's got all kinds of fun stuff in there. But from a consumer standpoint, when you as a framework creator are thinking about your customer and having empathy for what they want to do and their priorities, you're saying to yourself, *"Oh, maybe I don't want to give them access to all the internals there. Maybe I just want to give them a nice compiler facade where they give me something, I compile it and I return it, and away you go, and I hide all those internals."*

* **The pro:** It gives you and your consumer a nice interface, and if you allow them, then if they want to they can go around that interface and go and get to the interior if you so choose.
* **The con:** You can have a leaky paradigm there; you can have a leaky abstraction. In other words, you've overoversimplified that compiler interface so much that it's not really usable and not really valuable, and that can be a problem. Another problem is over-verticalization, meaning that you've created a facade that's so specific to a single use case that it's no longer generalized enough to be generally useful.

Those are things to watch out for when you're using a Facade pattern.

---

## 3. Bridge / Adapter Pattern

The next design pattern we're going to look at is the Bridge pattern. I call it the Adapter pattern, but they've got a different definition in the book for the Adapter pattern. Let me use a visual example on this one.

Here is a Sony mirrorless camera, just like the one I'm shooting on right now, and it actually is two pieces, right? So you've got the camera body and then you've got the interchangeable lens, and that allows this camera body to be multi-purpose. In this case, this is a wide-angle lens, good for giving nice big context like this. This is a 55-millimeter lens, which is a lot better if we're doing kind of headshots and portraiture, and I use that when I'm doing Zoom calls.

Why that's important in this context is, from the software perspective, you're doing a similar sort of thing. You're creating an API, or in this case, the API is this connector here. In the software world, that would be an interface. So now on the server side, you might have that database driver that we talked about before; you'd have an abstract interface for your database driver, and then you'd have concrete implementations for, say, DynamoDB or whatever else you're going to get into. That's a great thing about this pattern: it allows you to create a product that's usable by a wide variety of customers in a wide variety of situations.

A similar sort of thing on the client side: you could do an analytics abstract interface and then have concrete implementations to go to something like Adobe's Omniture, or Segment, or your own in-house homebrew, whatever you want, and that can work both on the website or on mobile.

The problem is, the big con on this one, is when you use it too much. In this case, there's only one extension point to this camera, and it's this interchangeable lens. When they didn't go and create modules for this little dial here or the eyepiece, they used that pattern judiciously. You should do the same when it comes to your software; don't overuse this pattern.

The great thing about it is you can also bring it in later, and that's what you can do with a lot of these design patterns. You don't have to start out of the box by creating the world's most modular system. Get something working, and then when you see the points where you need modularity and this Bridge pattern, then go bring those in.

---

## 4. Strategy Pattern

The fourth pattern we're going to look at is the Strategy pattern, and it's one of my personal favorites.

Let's take a scenario: you've got this piece of furball code that's going to go and find a bunch of customers, filter through them, and then send out email and text notifications to them. Nobody likes working on this piece of code since it's doing multiple things and it's just a hairball.

You can use the Strategy pattern to significantly clean this up. How you do that is you go and take the mechanics of getting access to the customer records, sending out the text and emails, and then creating that as an infrastructure layer. Then, you factor out the filtering of those customers into one strategy, which is the strategy that helps you go find the target customers you want, and then the notification strategy as a different strategy, and that helps you decide when and where and how you want to contact those customers.

So that Strategy pattern cleans up and makes it very easy to use, and then you can actually use that library or that system in a whole bunch of different scenarios and it becomes much less of a hairball.

One thing you got to look out for on this is always make sure that you have decent default strategies. In the case of our refactoring, we go and take the existing logic around the customer filtering and the customer send-outs and turn those into the default strategies, and then later on people can extend them. Otherwise, you get a system where, by default, you're asked to do a lot up front, and no customer wants to do that. They want to go and take your library off the shelf, use it right away, and then if it doesn't match what they want to do, look to see what the extension points are that they can tap into to modify the behavior to where they want it. The Strategy pattern makes a great way to do that.

---

## 5. Observer Pattern

The fifth pattern we're going to look at is my favorite of all of the patterns, and it's the Observer pattern, or what we've come to know now as pub-sub, because it's everywhere. It's on the server as message queues between applications, it's on the client as eventing systems—pub-sub is everywhere, and there's a good reason for that because it allows for loose coupling between the publisher that's creating events and the subscriber or subscribers that are listening for those events, and you can use it anywhere.

Now, the con on this particular pattern is that you can go overboard with it. If everything is communicating by events, then you can get into nasty event loops and it gets very hard to debug. One thing publishes an event, it goes to another object which in turn publishes its own events, and it ends up kind of coming back around to the original event, which ends up creating more events, and on and on and on. Then, you know, you've got a serious problem where you're ending up adding in booleans to check whether you're emitting events, and it just gets hairy.

There's a couple of solves for this:

1. Don't use the same message bus for everything; have a specific purpose for each message bus.
2. Keep these systems localized. If you're on the client, you've got a button and it's emitting an event—that's good, that's all you need, you don't need to go beyond that.

So again, as with all of these patterns, use them judiciously, but use them because most people understand those systems when they see them.

---

Well, I hope you liked this quick tour of five types of design patterns. There are, I think, almost, wow, 20 or so different design patterns in this book. This is a fantastic book, should be on every developer's bookshelf.

If you have any questions or comments, be sure to put those in the comment section down below. If you liked the video, hit that like button, let everybody know. If you really liked the video, give Brad a subscribe or jump over to my channel and give me a subscribe, I'd appreciate it. Have a great day, be happy, be healthy, and be safe!

---

## 5 Design Patterns (According to [Alex Hyett](https://www.youtube.com/@alexhyettdev))

Hey friends, welcome back to the channel!

So in today's video, we're going to talk about design patterns. Now, high-level programming languages have been around since around the 1950s, and since then, programmers have been using them to solve all sorts of different problems. Over time, programmers have realized that even though the problems are unique, there's often some similarities between the problems and the solutions. They're not exactly the same, so you can't create a library or use an algorithm to solve it; instead, they would reuse some of the main ideas of the solution for the different problems that they come across. Eventually, names were given to these typical solutions, and that is how design patterns were born.

---

## What is a Design Pattern?

If you're struggling to work out the difference between a design pattern and an algorithm, then maybe this analogy will help.

Let's say it's my birthday tomorrow, and my wife is going to bake me a birthday cake. To do this, you might follow a recipe, and this is going to give step-by-step instructions on how to bake that cake. The recipe, in this case, is an algorithm. It's giving you step-by-step instructions on how to bake a cake you can repeat over and over again to produce the same thing. Sure, you might switch out some of the ingredients to produce different cakes, but these are really just different input variables.

As it's my hypothetical birthday, I also want to have a birthday party. Now, if you think about a birthday party in your head, you're probably thinking about balloons and banners, and maybe someone with a cake with candles on it coming out. At least, that's what you all think about now. But everybody's idea of a birthday party is going to be different. There's no set steps to follow; there's no recipe like you have with a cake. Essentially, a birthday party is going to be different for every person, like the problems that we face in software engineering.

But let's imagine that you have this amazing superpower that lets you see what everyone else is thinking. If everyone's thinking about a birthday party, even though they're very different, you would still recognize it as a birthday party. The birthday party, in this case, is a design pattern. It's the concept of a birthday party that can be reused even if everything else is slightly different. Hopefully, that analogy makes sense. But if it does, let's have a look at what the design patterns actually are.

---

## What are the Design Patterns?

In 1994, four authors wrote down 23 design patterns in the book *Design Patterns: Elements of Reusable Object-Oriented Software*. Now obviously, that's a bit of a mouthful—it's not something you can talk about at a party, for example—so most people call it the "Gang of Four" book.

If you've been programming for a little while already, chances are you've probably already used some of the design patterns even without realizing it. Most of them are actually just common sense. I know when I first started looking at them, I recognized them immediately from patterns I use in my own code, even if I gave them a slightly different name.

So we have 23 design patterns, and these are split into three main groups:

* **Creational design patterns:** These relate to creating objects in your code.
* **Structural design patterns:** How we actually structure those objects, especially when they get quite large.
* **Behavioral design patterns:** Covers the interaction between those objects and their responsibilities.

Now, you might be looking at this list and thinking, *"Wow, I'm never going to remember any of those,"* but no one's really expecting you to know all 23 design patterns. It's worth looking through them all and being familiar with them so that when you do have a problem, you can think, *"Ah, that sounds a bit similar to this design pattern,"* and then you can go look it up, learn a bit more, and see if it applies.

The thing is, out of all of these different design patterns, there's only really five that I find myself using over and over again. So let's have a look at those.

---

## 1. Strategy Pattern

The first design pattern we're going to look at is the Strategy pattern.

Now, let's go back a bit to that cake-baking analogy. Let's say you love cake so much that you decide to write an application that will give you cake recipes. Let's say you start off with a birthday cake recipe, but later you want to add in a red velvet cake and then a carrot cake. Now, you could just do this with `if` statements and `switch` statements and add in all the cakes that way, but then you want to add in a coffee cake and a lemon cake and all of these different cakes, and eventually, your code ends up more like spaghetti than cake, and it's all going to get really, really messy.

The thing is, the code in your application shouldn't really care too much about which cake you pick. This is where the Strategy pattern comes in. You can split all of those cakes into their own classes and have each of them implement the same methods. Then, when it comes to making a cake, all you have to do is run two methods: `getIngredients` and `getMethod`.

This is really useful if you have multiple ways of achieving the same thing in your application. Let's say you've got a maps application and you want to provide navigation via walking, via car, and via cycling. They're all going to have the same sort of functions, but the actual implementation is going to be different for each of them. This is definitely one pattern that's worth having in your toolbox to help you write clean code.

---

## 2. Decorator Pattern

The next pattern that I use the most is the Decorator pattern.

If you need to extend an object without actually changing the original implementation, then the Decorator pattern is one way to do that. I've mentioned the Decorator pattern before in my video about SOLID, as it's one of the ways that you can make your code open to extension but closed to modification. I'll put a link at the end of the video to the SOLID video if you haven't watched it already.

Again, this is one of the patterns that I've used without realizing it before. Whenever you wrap a class in another class, you're effectively using the Decorator pattern. The way we normally do this is to have the decorator implement the same interface as the component you want to extend, and then in the decorator's constructor, we take in that component as an argument. You can then implement the interface and still be able to call the original component, but now you can add in additional functionality either before or after you make that call.

---

## 3. Observer Pattern

Number three is the Observer pattern. This pattern is something you're probably very familiar with already, even if you've never actually used this pattern before.

The Observer pattern is used whenever you want to notify interested parties that something has happened. If you're a subscriber to my newsletter, *The Curious Engineer*, then every Sunday you will get an email from me. It's not sent to everyone who watches my YouTube videos or reads my blog; it's only sent to those select few who have subscribed to my newsletter.

This is how the Observer pattern works. You have a publisher that implements the `subscribe`, `unsubscribe`, and `notifySubscribers` methods. You then have a subscriber interface that all the subscribers need to implement to let the publisher notify them. When a subscriber subscribes to a publisher, they get added to an array, and then all the publisher needs to do is to loop through that array, calling the `update` method on all the subscribers.

---

## 4. Singleton Pattern

Now, the next pattern that we're going to look at is the Singleton pattern.

When we think about Singletons, we think about creating one thing. Of course, we have things like global variables that you can specify and be able to access anywhere in your code. The problem with that is you can also change it anywhere, and that causes lots of different problems. But there are cases where we do need to have a single object and make sure that we have a single object everywhere, such as if you've got a database that you want to access. You don't want a different connection to the database for every single time that someone needs to use it.

The typical way to do this is to create a sealed class with a private constructor. Having a private constructor means that no one outside of the class can create a new instance of it, so you can't do `new Whatever()`. You then create a separate method or a property that lets you create an instance of that class. This is then stored in a static variable inside the class.

The problem with this code is it's not thread-safe. You could have two threads call this code at exactly the same time. They both reach that null check, the instance would be null, and they'd end up creating two instances of the same object. Now, to get around this, we need to have some form of locking mechanism, so we need a way to stop the other threads from accessing the code if one of the threads is already there. To do this, we have the same initial null check, but then we implement the lock, and then we check again to see whether the instance is still null before then creating it. This will prevent the two threads from creating separate instances of the object.

Another way to do this if you're using C# .NET 4 is with the `Lazy<T>` type. It's still thread-safe, but it uses a lot less code.

---

## 5. Facade Pattern

The last pattern that we're going to look at is the Facade pattern. Now, this is one that's essential to software development and everyday life in general.

The Facade pattern is all about simplicity. We're constantly using different libraries and frameworks, and even though they save us time, they can make our code messy and complicated. In many cases, the libraries do a lot more than we actually need them to do.

Let's say you're making use of a fictional logging library that isn't very well designed. This library can send logs to a file, it can send it to the console, and it can even send you a Slack message. The problem is this log library only has one method called `log`, and you have to specify with every single request what type of log message it is as well as how you want to log it.

Rather than clutter up your code with all these implementation details, you can create your own logger interface with simple methods that you can use throughout your code. All of this messy code that's caused by this bad library is then just restricted to one class, and if you do decide to change out the logging library, then you only have one place to change it and the rest of your code doesn't need to be affected.

---

So these are the five patterns that I use the most, and I know a lot of other developers do too. But there's another 18 patterns that we haven't covered today, and it's worth having a look at them so you're familiar with them. If you have them in the back of your mind, then you might remember at least something about them when you come to solve a problem.

There's a great website called [Refactoring.Guru](https://refactoring.guru/) that covers the 23 design patterns from the book and gives examples on when you can use them. It's definitely worth bookmarking so you can reference it later on. If you liked this video, as I mentioned earlier, I have a video on SOLID as well that's worth looking at. Thank you for watching, and I'll hopefully see you in the next video!

---

## Best Design Patterns in React.js

In this video, you're going to learn how to build a `React` component that follows all of the modern best practices, design patterns, and that uses clean architecture. Now, what's really cool about this is we're actually going to be doing this in the real world. So I essentially have a side project that I'm currently working on, and I have to build a component for it, and I'm going to build it in this video, alongside with you. As I'm building it, you're going to see how I think when I structure my components, the design patterns that I use. And this is actually a component that I'm going to use for this specific project. So it's as real as it gets. So get ready, come along the journey with me, and I promise you, you are going to learn a lot in this video. Oh, and by the way, if you want more design patterns in `React`, I'm actually building out a whole entire course specifically focused on design patterns that I'm going to put on my upcoming platform, Cosden Code. The platform's coming out very soon, and there's a waitlist for it that you can join. It'll be linked in the description down below. I highly, highly recommend it. Now, let's get into the video.

All right, so let's begin. So here I have the project up and running, and this is the file that we're going to be doing our work in. Now, before we start, there's actually two things that I want to mention. The first thing is that for this video we're only going to be focusing on component and component patterns. This means that we're not going to be looking at hooks and custom hooks and stuff like that. And we're also not going to be looking at any business logic. This is really about building a component that follows all of the design patterns, all of the clean architecture, and also taking things that already exist in the project and putting them together to actually build out this specific feature. And that's actually my second point. The fact that this is a real project, it means that we actually have things already built in the project that we can use. We're going to be using some components, we're going to be using some functions that already exist. And along the way, I'm going to try to explain to you as best as I can what it is that I'm actually trying to achieve here. So bear with me, this video is going to be a little bit more advanced than what I usually do, which I think is good. I think that you're ready for that. And yeah, let's get to it.

Alright, cool. Now, before we actually start building anything, we of course have to understand what it is that we're actually trying to build. Now, this project over here is a game, it's an RPG, I won't go too much into what it actually is and how it works, I will just only explain what matters. But essentially, you have like a bunch of skills here in this RPG skills that you can level up, so if you've ever played something like RuneScape, for example, you'll be right familiar here. But essentially, if you haven't, it's okay. Skills are like things like chopping wood, mining ores, right, fishing, cooking, stuff like that. This one is going to be the smithing screen, which is basically the thing that you take when you mine some ores, you actually want to make them into bars. And then you want to use the hammer on the anvil to actually make it into weapons and armor. So we're going to be building the smithing screen, which has all of the functionality related to that skill.

Now, also, something that is important for this project is that every single skill here is completely dependent on locations. So here, if I open up data, and then I have your location, you're going to see we have a bunch of locations here. And all the things that you do inside of this application are based on locations. This is relevant for us, because we're going to have to be using those locations to actually build the component. So as you can see here, we have a couple of locations, right, it's a record with location ID, and then location, right. And this is like the city of Camelot. So this has like a King Arthur theme to it, and here we have a bunch of stuff: we have some characters, we have some buildings, and so on. What we're concerned about is these buildings over here. And why are we concerned? Because the smithing can only happen in one of these buildings, actually in a few of these buildings, they can only happen in these two buildings over here: the smithy, and then the furnace. The smithy is where you take your bars, right, your metal bars, iron, copper, whatever, and you make it into actual weapons. The furnace is where you melt the ore and you make it into bars. So there's two sub‑sections of the smithing skill that we'll have to implement.

Now, importantly, if you look here at the rest of the locations, not all locations have buildings. This is currently the way that the project is; maybe in the future, I will change this. But for now, not all locations have a building. So we need to handle that inside of our code. Let's see here, this forest doesn't have buildings, these Darkling Woods here, another forest doesn't have buildings, a mountain as well doesn't have buildings. So we actually have to get only the locations that have a specific building that is compatible with the smithing skill, and then display those. And so with that, we at least have enough to start building something and everything will become clear as we actually start writing and implementing some code. So let's begin.

So the first thing that we want to do is we want to build the functionality for a user to select a location. So there's going to be some sort of a menu, right, they can select the location, and they should only be shown the locations that are valid for a smithing location. So only the locations which have buildings that are either smithy or a furnace. Now, to do that, the first thing that I want to do is I want to create a `state` variable for the selected location ID. So which location have we currently selected, and also the selected building, because again, we're going to be able to select the building within a location; we'll need those because we'll need to pass those to other components so that we can actually render the content of a specific location based on what is actually selected. So I'm going to come here and do `const`, I'm going to create here a `state` variable, this is going to be `selectedLocationId`. I'm going to `import` `useState` over here from `React`. I'm also going to `import` this `LocationId` which I handy have. And here, this is going to get an initial value of `null`, because this can be nullable. Initially, this will be set to `null`. Then I'm going to do the same thing, but this time for the `selectedBuildingId`, and there we go. I'm going to `import` the `BuildingType` over here. And then I'm going to save and actually use and pass two components, and then actually select the specific location in the building.

Now to actually build out our selector component, what we're going to do is we're going to come here and we're going to create another component. And this is one of the design patterns that you want to use: always break things apart into small components, always have your components follow the single responsibility principle, which essentially means that your components only have one reason to change, they're small, they're composable, they're reusable. And then you build out the entire application – in this case, our entire screen – made up of multiple small components. That way, everything is easy to manage, it's easy to understand, it's easy to add features upon, and you can onboard as many developers as you want. And they'll have an easy time working with your code base. So here, I'm going to define some types for a new component that's going to be the `SmithingLocationSelectorProps`. This is going to be our component that is going to essentially allow us to select a location. And here cursor knows exactly what I want to do; we're going to have this component take a selected location ID. So that's going to come directly from our `state` variable over here. And then two functions: want to actually set the selected location ID, and also want to set the selected building ID. The reason why we want to provide both functions here is because when we're selecting a new location, we actually want to clear the building if there was a building selected, because not all buildings will always be on multiple locations; maybe one location doesn't have a smithy. And so if we select a location that doesn't have a smithy, we should clear the building ID to not show something that is not currently valid in that specific location. And then we're going to come here and we're going to start creating our component here. So that's going to be the `SmithingLocationSelector` component. It takes in these props. And for now, we're just going to have it `return` nothing; we'll leave it empty for now, because we want to code our actual logic.

Then what we want to do is we want to come here and replace the content here with our `SmithingLocationSelector` and then pass our required props to it. I'm getting an error here, because our component is clearly not rendering anything; that's fine, we will be fixing that. And so this component here, it's only responsibility – because we're following, again, the single responsibility principle – is going to be to manage the actual selection of a specific location. And the first thing that we need to do that is to actually get an array of locations that are pertinent for this specific skill, a smithing skill. And for that I actually have a handy function here that I can just use; I'm going to `import` this, this is the `getLocationsForSpinning`. I'm going to open it up for you to see what it actually does. This one just basically takes all of the values of the locations, the one that we just saw, the object of all of our locations, and then filters them, checks that the location is a city type, right, which for now only city types will have these buildings here, and then checks the actual location of buildings, and then sees if any one of them has smithy or furnace, and if it does it's going to `return` to us that location. And this is also – although it's not a component pattern – this is also something that you want to do inside of your applications: you want to extract small utility functions like this and put them all across your project, because you never know when you're going to actually need to reuse this, right? The alternative would be to take this code over here and put it directly inside of this component over here, which would bloat the component. And then if you need to use the same logic somewhere else, you have to copy that logic, put it there, and you're less likely to have it in a reusable function. If you already create a reusable function directly, you just use it there, it's ready to go, you can just use it, and it makes building your features much faster. Now this over here is going to `return` to us an array of locations. And here we know that all of these locations are guaranteed to actually be locations that are valid for our smithing skill.

Now to actually implement the selection function of these locations, here we're actually not going to have that implementation done inside of this component here, because again, that is outside of its responsibility. This component here is actually only a wrapper component that's really only supposed to get the correct locations that we want, and then configure the actual `select` component. The reason for that is because our `select` component actually already exists, and it's reusable, and we can just use that instead, instead of re‑implementing the same logic. So I'm going to go here to `modal`; and then I have here a `ModalSelect.native`. The reason why it's `.native` is because this application is going to be for both the web and also for the mobile phones, `iOS` and `Android`. And for native it makes more sense for the user experience to have a `modal` select, whereas on web, I'm just going to use the normal `chadcn` `select` component, which is good enough. So this one is only going to be used for the web. But I chose to use this one here because it's more interesting. And there's a couple of really cool things here that I want you to get from this video. So I'm not going to go too deep on this component, but I will go over the props, and actually how it works, because we'll need to understand these props to actually use it inside of this component over here. So this one takes in some props; here it's a generic type. This is used so that I can actually infer the type of the thing that I'm passing to, because we will need to pass things to other functions, and it's always good to have the type. This one takes here an array of `options`; each `option` is an object with a `label` string and then `value` of `T` – this is also a type generic. Then we have here some placeholder stuff, some title. Then we have `onSelect` – this is the function that we're going to call whenever we're selecting a specific item; this one gets called with the `value` of the `option`, right, so in our case it's going to be the location ID that we want. And then we have here this `renderOption` function, which is important because this one is the `render` props pattern in `React`. What this essentially does is it defers the actual rendering of the component that we actually show as an `option` to the parent that's using this component, which is really cool because now the parent can completely decide how they want to `render` that component and what behavior they want to have with that component, without putting all of that complexity inside of this component here. This component is only responsible for the selecting in the `options` logic, but the actual rendering of these specific `options` is actually allowed by the parent to pass whatever they want. And so this `renderOption` here gets called with the `option`, gets called with the `onSelect` which we provide here, and then we'll simply `return` here a React node, and that's it. And you can see it used here inside of the component. So here we just have a `ref` for our actual modal; then all of this is just a simple button, right, which basically shows the selected `option` here or the placeholder. And then we're actually not even using the modal logic, not even implementing the modal logic – that's yet again deferred to another component. And now you can start to see the general pattern here, which is to build small components, isolate features that are only relevant to those components, and then delegate everything else to other components and also custom hooks.

Now, the thing that's interesting here is we're `map`ping over every single `option`, and then again, as I said, instead of rendering the specific `option` as `JSX` here and letting this `ModalSelect` component here become the owner – become responsible for it – we're just calling the `renderOption` function, we pass the `option`, we pass the `onSelect`, and that's it; we are good to go. Now importantly, the reason why we're passing this `onSelect` here to the actual component which we're going to use inside of this component here is because the `onSelect` has to be called within the `modal` close with action function. The reason why is the modal has an animation when it opens up and down and closes; it has an animation. We want to call the `onSelect` after the animation has finished, and that's the responsibility of the modal here, which is coming from this `modal` component. And so that's why we're rendering the `option` with the `onSelect`, because calling just `onSelect` here – because look, if we're passing `onSelect` through `props` we can also access it in this component here and just call it directly – but that would bypass the actual modal and we don't want that for the user experience. We want to get within this modal that `closeWithAction`, and so we're passing and we're running the `option` with the `onSelect`. Maybe this is confusing to you; it's fine, it's going to make a lot more sense when we actually now start implementing it in this component.

So let's do it. Let's come here, let's `return`. I'm going to put `ModalSelect`; I'm going to `import` it here. And then we're going to pass here the `title`, which is going to be `"Select Location"`. And then we're going to start just implementing some of these `props`. I want to do it a little bit one by one, so let me just close this over here like this, and let's go one by one because it's going to make it a little bit simpler to do that. Let's come here, let's start providing some `options`. So the `options` are going to be – man, this AI sometimes is annoying when you actually don't want to use it and you want to teach something, but it's still useful in other cases – so it's fine. The `options` over here – going to pass `options` – that's going to be, if you look at the `options` here, the `options` is an array of `option`, so the array will have a `label` and then we'll have a string. In our case, the `value` is going to be the location ID, the `label` is going to be the location name, which we have access to because the location has an ID and also has a `name` property that we can use. So here we're going to do `locations` – these are only the locations that are specific to smithing – `.map`. We're going to `map` over each location and we're going to render out exactly that: a `label` – `location.name` – and then the `value` – `location.id`, just like this component expects. Then we're also going to pass the selected `option`; that's going to be `selectedLocationId`. So you can see here why we had to take this through `props` – right – we need to pass it to the smaller `select` so that whenever they select the location ID, it's also going to get represented in the actual `ModalSelect` component just like we expect. Then we're going to implement the `onSelect`, and this one, cursor is not getting it right – we need to do two things here. So we're going to create here this function here; we need to first set the selected location ID to the value – of course this one is going to be location ID. So you can see now our type generics coming through here – the type is automatically inferred by what we pass here, right, because we're passing in here this `location.id`, it knows that this is a `LocationId`, right, so it knows that the `value` is also going to be a `LocationId`, and we don't need to do anything else. And that what we also want to do is we want to come here and set the selected building ID to `null`, because we set whenever we change a location ID, we also want to reset the building so that we can select a new building. And finally we're going to come here and implement our `renderOption` function, which I'll just put this here for now, but that's not what we want to do. The `renderOption` function, right, receives the `option` here and then the `onSelect` function, and now we're going to have to use this and actually render out the specific location as an `option` just like we want.

Now for this, what's really cool is we had yet another component that already does this functionality, and we don't need to re‑implement it inside of the body of this. So you can see here everything is a separate component, everything is getting composed together, and that makes it super simple, super easy to actually build out features and to build out the whole application. Really, the component is going to be the `LocationSelectCard` over here. And this one is specifically to go inside of a location that you can select, right; this one receives here a `location`, so that's going to be the full location object which we'll have to get and provide, and then `onSelect` we'll call that function with that specific location. We're free to use this or we're – it's completely up to us; the function is anyways going to get called with that specific location. Then the component here – just quickly to go over it – right, gets the character from the Zestan store, gets the completed quest over here from the Zestan store as well, then we have a function here that checks the requirements, so this is why we need the whole location over here, because each location also has a requirement – so the things that you need to do to access that location – and we're basically checking if this location has the requirements, and then we're rendering out here this `LocationSelectCardContent`, again another component. So again we're breaking it apart once again following the single responsibility principle. This one takes in a location, again doesn't actually show the specific content, but instead it first based on the specific location type – so for city we do this, for forest we do this – and finally we get to the actual components that kind of do the rendering here. We're going to see that we have some `View`s and `Text`s; these are finally the components that actually render something, right. So eventually you do come to something that will render something that will show in the UI, but there's all of this component structure around it, this architecture around it, to actually make that happen in a very smooth and simple way.

And so what we want is we want to just directly use this component because it's already configured to show any type of location. Now the only thing that we need here is we need to provide it this location here, and then the `onSelect` we already have it, but the location we don't have it. So let's do that. So what I'm going to do is we have yet another function that we can use; I'm going to `const location = getLocationById`; I'm going to `import` this and show this to you. This one simply – again another utility function, again you can see here it's used in 17 places, so that's a really good reason to have this in a utility function because it's used everywhere. This one just looks at the locations, indexes it by ID, throws an error if it's not there, and then just returns the location. Instead of doing this here and then checking for `undefined` every single time, checking the error every single time, you have it in a function; it's good to go, good to reuse, and then you can just use it super simply anywhere. Now in this case I'm actually not concerned with an error here because we know for a fact that every single location here is actually a valid location, right? We control this as the developers; we control the specific locations here; it's not a user that determined things. So we don't need to check for an error; it just makes our code a little bit simpler because we're guaranteed to have a valid location, and if we don't, we're going to get an error but that means that we did something wrong. And then we're simply going to `return` here and we're going to turn the `LocationSelectCard`, which we'll need to `import` over here, and this we're going to pass it here the location, we're going to pass it here the `onSelect`, and that's it. Now we actually have our component here that is rendering a specific location. Now we also need to pass here a `key` because this is going to go inside of a list; if I go here to the `ModalSelect`, you're going to see that we're actually `map`ping over each individual `option` here and we're not manually providing a `key`, so we'll need to provide our own `key` just so that `React` doesn't complain and that `React` can make all of its optimizations behind the scenes – it needs to have a `key`. And thankfully we have `location.id` here that we can just directly use. And with this we actually built our `SmithingLocationSelector` component, which is really great. I'll show it to you here on the mobile just for a second, just so you have a visual of what we did. So this is our smithing page here; we have the `ModalSelect` component; I can press `Select` here, and our city – city of Camelot – is actually showing up. This is the component that's rendered. I can select it; you can see we have city of Camelot; everything works exactly as we expect. And now our selected location ID here actually represents city of Camelot, that we can now use and actually show content inside of our component.

Now the next thing that we need to do is actually show the building selector. Now again, you have different buildings based on different locations; you need to select a building once you have a location, right, to be able to show the specific content for the smithing skill based on that building. If it's a furnace, you show the ores; if it's a smithy, you show all of the bars and all of the items that the user can do. So let's do that. We'll have to create another component here, the `SmithingBuildingSelector` here, that's going to pretty much follow all of these same patterns here, but importantly it's going to be another component. So let's come here; let's put them all below. And by the way, I'm choosing to do this in the same exact file because these components are only ever going to be used within this file here. If they're not – if they're going to be reused in other files, then I will put them in a separate file, in its own file. But for now, these are just the sub‑components that basically make up the smithing screen, so for me it's easier to just put them all in the same file instead of having to go and jump over multiple files every single time. You might not like this; you might prefer to have them in a separate file; that's totally fine, I'm fine with that. You can go either way as long as you make the right decision.

So, for this one, I'm going to go a little bit faster because it's basically going to be the same thing that we did here just for the specific building. So I'm going to create here the type for this. This is going to be the `BuildingSelectorProps`. It's going to take these props, but we're also going to have to take the location ID because we'll need to get the specific buildings for the location to actually show them. So we're going to take the location ID, the selected building ID, and then the set selected building ID. Again, this is all going to be coming from the `state` above. Then inside of our component here we want to get the actual location. So we'll get the location ID here, and we want to get the location because we'll need the location to get all of its buildings, right? Remember, all of the buildings are on the location here. So we need to get the location to be able to `map` over all of the buildings that we actually want. So we're going to use the same function that we had: so `const location = getLocationById`. So we have this location here. Now, what we're going to be doing here – this `getLocationById` just returns any location. If I hover over the type, it's any location here. Now remember, not all locations have buildings. So we're going to have problems with our types if we try to do `location.buildings`. So what I'm going to do here is I'm going to typecast this as `LocationCity`, because we know that at this point, only a city location was actually selected, because these are the locations that we got from this function here. So we're safe to cast this here; we're telling `TypeScript`, I know this is going to be a `LocationCity`, so this is fine, trust me. And now we'll be able to use the actual buildings. So for this, we'll need to create two variables: we need to create `const furnaceBuildings` – exactly like cursor exactly knows what to do. So the furnace buildings are going to be `location.buildings` – this one is not going to be optional because we know that this location has buildings because it's typed as `LocationCity` – and we're going to `filter` all the buildings that have furnace. And let's remove the empty arrays. And then for the smithy buildings – all the buildings that have a smithy. And now we're going to use these and we're going to pass them to the `options` of our `ModalSelect` component. So let's do it. Let's come here, let's `return` and then `ModalSelect`. And we're going to do `selectTitle` is going to be `"Select Building"`, then we'll need to pass the `options` here – let me just close the component as we should, so we don't get any errors. `options` – we're going to provide both the furnace buildings and the smithy buildings. And we're going to convert them to an `option` with a `label` and then a `value`. So we can come here, we can do `...furnaceBuildings`, and then `map` over each one of these. And oh my god, cursor, what are you doing – like let me do it correctly. And there you go, that seems to have worked. Now we do have an error – the buildings don't actually have a `name` here; maybe they should have a `name` – I'm just realizing this now. But for now, we can just put "Furnace" right, just to hard code it for a second. But I think ideally they should have a `name`; that's something that I haven't yet built in this application, because again, all of this is in progress, right? So not everything is done. But again, they will have a `name` and you would just put the `name` here. Directly selected `option` is going to be our selected building ID. And then `onSelect` we're going to set the selected building ID; in this case, we don't need to do anything specific with the actual location, because the location is going to stay the same no matter what building we choose. So that's totally fine. We can just now go to this `renderOption` function. Now for the `renderOption` here, I'm just going to remove what the modal put and I'm just going to put the code that I have. This is just some simple `JSX` markup – I'm going to put here `import` this one, we're going to `import` our `Card` component – these are the shadcn components that you expect. This `TouchableOpacity` here basically makes this pressable; it's like having a button here, that's just what it does. `onPress`, we're going to call `onSelect` with the actual option's `value`. And then I'm just going to render out the actual contents here just like that directly here. Now here, I chose to just do it directly inside of the `renderOption` because this is really simple. I could have – and I should have – put this in a separate component. Again, this is not finished; I will probably refactor this later on to do it to also follow the same patterns here, to just have one component here, like the `BuildingSelectCard`, that will make it better. But for now, I don't have it. So we're just going to use this, and it's fine. And that's it – now we have our `SmithingBuildingSelector` here.

So let's go inside of our main component. Now we're going to come here and we're only going to `render` this if we have a selected location ID, and then we're going to pass your selected location ID, the location ID, and everything should work. And by the way, look what happens when you follow clean design patterns – right – clean architecture in your code: you have a bunch of small components in your main component that is driving the entire screen; it's what – like 20 lines of code? Like this is all the code that it is. And it's super clear what this does. You're like, "Okay, this is rendering the `SmithingLocationSelector`." What is this? You look at this – oh, we're getting the locations. Okay, very clear. And then we're rendering this `ModalSelect` component. What is this? Oh, this is clear what it does. Great. We have a button, we have a modal; you look at the modal – what is this? Great. You understand; you can follow the logic super easily. And you can just build and ship features. Cool.

Now I'm going to show you what this looks like very quickly. So here we have the city of Camelot, right. And here we can select now a furnace. So we selected a furnace – this works. We can select the smithy – this works. If I select a different location, it is going to reset, right? It is going to reset; let's assume this was a different location – it is now going to reset. And we can just reselect our new building. And now we can just use that to actually display the content in our UI.

Now for the rest of this video, I'm going to go a little bit quicker, just because this video, I think, got long enough already. And we kind of understand all the patterns now, so now it's just more of the same thing, really. But what I want to do here is I want to create a new component here – I'm just going to paste it here – the `SmithingBuildingContent`. This one receives a building ID as `props`. So that's going to be the actual content that we're going to show for a specific building; now that we have selected our buildings, we can use that to actually show the specific content here. Of course, I have another handy utility function, `getBuildingById`; we can `import` this. And then we just need to type this just like we typed our location city, because we know that these buildings are only ever going to be buildings – a smithy building or a furnace building. And then this component – its only responsibility is going to be based on the building type over here to render out the specific content of that specific building type. So this really just acts as a sort of triage, right; it basically checks the type and redirects to this or to that based on the type. So that's pretty simple.

Let's not implement these components here, which are pure UI components; they have nothing really more to it. So I'm just going to paste the components that I recreated. So here we have the `SmithingBuildingFurnaceContentProps` over here; this one receives a building. I'm ignoring it here – I know I say that you should never do this – I'm doing this because I'm not using the building because I will use it eventually. So maybe I should put like a `TODO` here. But I know myself; I know I will get to this; this will not be in production; this will get removed. So it's only here for now, because we're passing the building, I'm not using the building and `ESLint` is complaining. So here for the furnace, right, we're only going to be rendering the specific bars that we actually want to show. So these are bars here; I of course have another data object of the bars – these are just the different bars that you can have – bronze bar, iron bar, and so on – and you can use that to actually make these parts, which is cool. We're going to `import` the `View` over here from React Native; we're going to `import` our `BarList` component, which again is another component. It also has the `render` props pattern, so it passes here this bar here that we can `render`. We're going to `import` our `router` here so we can actually navigate to that specific bar page. And then we can `import` our `BarCard`. And then we can do `getBarId`. And there we go. Now we have a component that renders out the actual bars for the furnace to be able to use. Then same exact thing for the smithy, right; this one is actually going to do the smithing items. So the items that you can actually smith right over here – you have for now just `PlatebodyBronze`, which uses bronze bars, right; it's pretty logical. And then we're doing the same thing: `SmithingItemList`, another component – `render` props pattern; `SmithingItemCard` over here. And there we go. Now we actually have our items. And I just realized here we are passing the item – the smithing item here, which is correct – but you're calling this function here, which is incorrect; we have the bar, right, we're getting called with the bar here; we can just use the bar and that's fine – that's better, actually. So there we go. Now we have our components actually created.

Now the only thing that we need to do is just render out this `SmithingBuildingContent` here inside of our main component. So we'll go up here, we'll come, and then we're going to do this only if we have a selected building ID, and we're going to render out the `SmithingBuildingContent` passing the building ID. And there you go – our component is complete. We can just remove this `import` here because we don't need it, and there you go – our component is complete and fully functional.

And to see what this looks like: so now we have the bars over here. I'm seeing the style is a little bit off; I believe I forgot a class name over here – yeah, `scrollable`. And this – yeah, this should be fine. Now things look a little bit better. We have the city of Camelot here; I can select the smithy, I can select the furnace; our items are shown exactly as we expect. I can press on a bar – now we're on the bar page over here, which is again – I haven't shown this, but it exists – and here we can start smelting right, just like you would expect. Same thing for the iron bar – you can do that. And then same thing for the smithy – you can come here and you see this one requires bronze bars to actually do. And there you go – our feature is fully complete.

And did you see how simple that was? How clean our code looks? Like how easy is this to understand? Would you feel happy working with this code? I think so, because it's great code, right? I'm very proud of this code. Everything is organized, everything has a place, everything has a specific purpose. Everything has only one responsibility. And we're building out the entire feature by composing all of these things together inside of our main screen component over here. And that's really the secret when it comes to components – this is how you want to build your components, your applications. You can imagine that the rest of my application looks exactly like this, right? And if you do that – you have a component for everything – you can use it, you can build features super, super easily. Just to kind of show you – I was able to build this in like a few days, really – all of these skills here, this woodcutting follows the same patterns, right, this mining stuff, all of this follows the same patterns. And I was able to build this super, super simply, because I'm following all of these good design patterns, and I implemented this clean architecture. And now there you go – you know how to do exactly the same.

So that's it – that's all that I had with this video. I hope that you've enjoyed this. If you did, make sure to leave it a big thumbs up. You can also click here to subscribe. You can click here to watch a different video of mine. My name has been Darius Cosden. This is Cosden Solutions. Thank you so much for watching, and I will see you in the next video. Ciao, ciao.
