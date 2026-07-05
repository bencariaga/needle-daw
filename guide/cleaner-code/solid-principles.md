# SOLID Principles

## In TypeScript

```typescript
/* SOLID Principles */

// **Single Responsibility Principle**

// BAD

class UserSettings {
    user: any;

    constructor(user: any) {
        this.user = user;
    }

    changeSettings(settings: any) {
        if (this.verifyCredentials()) {
            // ...
        }
    }

    verifyCredentials() {
        // ...
        return true;
    }
}

// GOOD

class UserAuth {
    user: any;

    constructor(user: any) {
        this.user = user;
    }

    verifyCredentials() {
        // ...
        return true;
    }
}

class UserSettingsGood {
    user: any;
    auth: UserAuth;

    constructor(user: any) {
        this.user = user;
        this.auth = new UserAuth(user);
    }

    changeSettings(settings: any) {
        if (this.auth.verifyCredentials()) {
            // ...
        }
    }
}

// **Open/Closed Principle**

// BAD
const iceCreamFlavors: string[] = ["chocolate", "vanilla"];
const iceCreamMaker = {
    makeIceCream(flavor: string) {
        if (iceCreamFlavors.indexOf(flavor) > -1) {
            console.log("Great success. You now have ice cream.");
        } else {
            console.log("Epic fail. No ice cream for you.");
        }
    },
};

export default iceCreamMaker;

// GOOD
const iceCreamFlavorsGood: string[] = ["chocolate", "vanilla"];
const iceCreamMakerGood = {
    makeIceCream(flavor: string) {
        if (iceCreamFlavorsGood.indexOf(flavor) > -1) {
            console.log("Great success. You now have ice cream.");
        } else {
            console.log("Epic fail. No ice cream for you.");
        }
    },
    addFlavor(flavor: string) {
        iceCreamFlavorsGood.push(flavor);
    },
};

export default iceCreamMakerGood;

// **Liskov Substitution Principle**

// BAD

class Rectangle {
    width: number;
    height: number;

    constructor() {
        this.width = 0;
        this.height = 0;
    }

    setColor(color: string) {
        // ...
    }

    render(area: number) {
        // ...
    }

    setWidth(width: number) {
        this.width = width;
    }

    setHeight(height: number) {
        this.height = height;
    }

    getArea(): number {
        return this.width * this.height;
    }
}

class Square extends Rectangle {
    override setWidth(width: number) {
        this.width = width;
        this.height = width;
    }

    override setHeight(height: number) {
        this.width = height;
        this.height = height;
    }
}

function renderLargeRectangles(rectangles: Rectangle[]) {
    rectangles.forEach((rectangle) => {
        rectangle.setWidth(4);
        rectangle.setHeight(5);
        const area = rectangle.getArea(); // BAD: Returns 25 for Square. Should be 20.
        rectangle.render(area);
    });
}

const rectangles = [new Rectangle(), new Rectangle(), new Square()];
renderLargeRectangles(rectangles);

// GOOD

abstract class Shape {
    setColor(color: string) {
        // ...
    }

    render(area: number) {
        // ...
    }

    abstract getArea(): number;
}

class RectangleGood extends Shape {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        super();
        this.width = width;
        this.height = height;
    }

    getArea(): number {
        return this.width * this.height;
    }
}

class SquareGood extends Shape {
    length: number;

    constructor(length: number) {
        super();
        this.length = length;
    }

    getArea(): number {
        return this.length * this.length;
    }
}

function renderLargeShapes(shapes: Shape[]) {
    shapes.forEach((shape) => {
        const area = shape.getArea();
        shape.render(area);
    });
}

const shapes = [new RectangleGood(4, 5), new RectangleGood(4, 5), new SquareGood(5)];
renderLargeShapes(shapes);

// **Interface Segregation Principle**

// BAD

class DOMTraverser {
    settings: any;
    rootNode: any;
    animationModule: any;

    constructor(settings: any) {
        this.settings = settings;
        this.setup();
    }

    setup() {
        this.rootNode = this.settings.rootNode;
        this.animationModule.setup();
    }

    traverse() {
        // ...
    }
}

const $ = new DOMTraverser({
    rootNode: document.getElementsByTagName("body"),
    animationModule() {}, // Most of the time, we won't need to animate when traversing.
    // ...
});

// GOOD

interface DOMTraverserOptions {
    animationModule?: () => void;
}

interface DOMTraverserSettings {
    rootNode: HTMLCollectionOf<Element>;
    options?: DOMTraverserOptions;
}

class DOMTraverserGood {
    settings: DOMTraverserSettings;
    options?: DOMTraverserOptions;
    rootNode: HTMLCollectionOf<Element>;

    constructor(settings: DOMTraverserSettings) {
        this.settings = settings;
        this.options = settings.options;
        this.rootNode = settings.rootNode;
        this.setup();
    }

    setup() {
        this.rootNode = this.settings.rootNode;
        this.setupOptions();
    }

    setupOptions() {
        if (this.options && this.options.animationModule) {
            // ...
        }
    }

    traverse() {
        // ...
    }
}

const $good = new DOMTraverserGood({
    rootNode: document.getElementsByTagName("body"),
    options: {
        animationModule() {},
    },
});

// **Dependency Inversion Principle**

// BAD

class InventoryRequester {
    REQ_METHODS: string[];

    constructor() {
        this.REQ_METHODS = ["HTTP"];
    }

    requestItem(item: string) {
        // ...
    }
}

class InventoryTracker {
    items: string[];
    requester: InventoryRequester;

    constructor(items: string[]) {
        this.items = items;

        // BAD: We have created a dependency on a specific request implementation.
        // We should just have requestItems depend on a request method: `request`
        this.requester = new InventoryRequester();
    }

    requestItems() {
        this.items.forEach((item) => {
            this.requester.requestItem(item);
        });
    }
}

const inventoryTracker = new InventoryTracker(["apples", "bananas"]);
inventoryTracker.requestItems();

// GOOD

interface InventoryRequesterInterface {
    REQ_METHODS: string[];
    requestItem(item: string): void;
}

class InventoryTrackerGood {
    items: string[];
    requester: InventoryRequesterInterface;

    constructor(items: string[], requester: InventoryRequesterInterface) {
        this.items = items;
        this.requester = requester;
    }

    requestItems() {
        this.items.forEach((item) => {
            this.requester.requestItem(item);
        });
    }
}

class InventoryRequesterV1 implements InventoryRequesterInterface {
    REQ_METHODS: string[];

    constructor() {
        this.REQ_METHODS = ["HTTP"];
    }

    requestItem(item: string) {
        // ...
    }
}

class InventoryRequesterV2 implements InventoryRequesterInterface {
    REQ_METHODS: string[];

    constructor() {
        this.REQ_METHODS = ["WS"];
    }

    requestItem(item: string) {
        // ...
    }
}

// By constructing our dependencies externally and injecting them, we can easily
// substitute our request module for a fancy new one that uses WebSockets.
const inventoryTrackerGood = new InventoryTrackerGood(["apples", "bananas"], new InventoryRequesterV2());
inventoryTrackerGood.requestItems();
```

This code above contains a series of examples for the **SOLID principles**. SOLID is an acronym that stands for five basic principles of object-oriented programming and design.

## Single Responsibility Principle

The S in SOLID stands for Single Responsibility Principle. This principle states that everything should only have one reason to change. This will help developers understand the context and responsibility of what they're building and when there is a need for change. So here is the bad way to do it: in the user settings we have a `changeSettings` function and we have a `verifyCredentials` function. Now this is really two different things: there's the settings and there's the credentials. So this is not just a single responsibility. If you go down here, we have the good way to do it. The good way to do it, we're going to have two different classes. We're going to have the `UserAuth` class and the `UserSettings` class. And so one of them is responsible for verifying credentials and the other one is responsible for changing settings. So that shows the Single Responsibility Principle.

## Open-Closed Principle

The O in SOLID stands for the Open-Closed Principle. Now this up here is actually the bad way to do it. First, let me explain the principle: software entities should be open for extension but closed for modification. This basically means that if someone wants to extend our module's behavior, they won't need to modify existing code if they don't want to. There's an easy rule of thumb: if you have to open the TypeScript file of your module and make a modification in order to extend it, you have failed the Open-Closed Principle. So let's see in this example here: we're making an ice cream maker. We have the ice cream flavors chocolate and vanilla, and then we're creating this ice cream maker with the `makeIceCream` function where you pass in the flavor and it's going to either say "great success, you know, ice cream" or "epic fail, no ice cream for you," depending on if the flavor you pass in is in the ice cream flavors array. So if you pass in chocolate to `makeIceCream`, it's going to say "great success, now you have ice cream." Then if it's not in the array, you're going to have "epic fail, no ice cream for you." Now the problem with this is that there is no way to add an ice cream flavor without editing the ice cream flavor array. So we can easily change that. Here's the good way to do it: we've just added this extra function here which is to `addFlavor`, and it's going to do `iceCreamFlavors.push(flavor)`. So you can add maybe strawberry here or something like that, and then you can now make ice cream in the strawberry flavor. So in the bad way to do it, we would have had to go into the file and actually add the strawberry flavor to the array here. We don't have to do that; we can just use the method of the function to change that array so we don't have to modify the existing code to extend the behavior.

## Liskov Substitution Principle

The L in SOLID stands for the Liskov Substitution Principle. This means that derived objects or types must be substitutable for their base. Again, this will make more sense with an example. This is the bad way to do it: we have a class, we have a `Rectangle` class, and it's going to have a `constructor` with the width and height, where you're going to be able to, besides setting the color and the rendering, you're going to set the width to the width that you passed in, you're going to set the height to the height that you passed in, and you can also get area. Now we can create a `Square` which is going to `extend` a `Rectangle`. All squares are rectangles, but not all rectangles are squares. So here we're only going to add, we're only going to overwrite two functions, which is the `setWidth` and `setHeight`. And see, we're going to set width, the width and height to the width that you passed in, and if you do `setHeight`, you're going to set the height, the width and height are going to be set to the height you passed in. The `Square` inherits from the `Rectangle` class. According to the Liskov Substitution Principle, you should be able to substitute the `Square` class for anytime you would normally use the `Rectangle` class and your code should function as expected. But you will see in this bad example it doesn't work out that way. So if you see this part here, we're going to create these rectangles to be a `new Rectangle`, `new Rectangle`, `new Square`, and then we're going to render the large rectangles and pass in this rectangle array. So it's going to call this function, and for each rectangle in that array, it's going to set the width of four, then it's going to set the height of five, and it's going to get the area of that rectangle. It would actually return 25 for `Square` because the height we passed in was five, and it basically just overwrote the width. So this would work for rectangles when the width and height are different, but it's not going to work for squares. So you can't really substitute squares in for rectangles and it behave how you would want it to behave. So here's the good way to do it: we're going to create a `Shape` class that has the `setColor` and the `render` that are going to be the same for any shape. Then we're going to have the `Rectangle` class which has the `constructor`, the width and height, and it's going to set the width and height, and you can get the area by multiplying the width times the height. And now if you look at the `Square` class, this is going to `extend` `Shape`. It's not even going to `extend` `Rectangle`; it's going to `extend` the `Shape` class, and within the `constructor`, we are just going to pass in a length and then you're going to set the length, and the area is length time length. Now up here we have the `renderLargeRectangles` function, but down here we have the `renderLargeShapes`. The `Rectangle` and `Square` both `extend` from `Shape`, and the `Square` did not `extend` from `Rectangle`. So we're going to create the `new Rectangle` by passing in the four and five because if you see here, the `Rectangle` you pass in width and height, and the `Square` you're just going to pass in the length. So you're going to create them differently: pass in four and five for `Rectangle`, for `new Rectangle` pass in four and five, but for `new Square` you're just going to pass in five. And then you're still going to be able to render large shapes and pass in the shapes array, and `shapes.forEach`, each shape you're going to get the area. Since the `Rectangle` class for `getArea` is `return this.width * this.height` and the `Square` has `return this.length * this.length`, it's going to behave how you expected. So you are able to substitute squares and rectangles and you're going to get what you would expect. So this goes along with the Liskov Substitution Principle.

## Interface Segregation Principle

The I in SOLID stands for Interface Segregation Principle. A client should not be forced to depend on interfaces it doesn't use. Now TypeScript doesn't have interfaces, so this principle doesn't apply as strictly as others, but a good example to look at that demonstrates this principle in TypeScript is for classes that require large settings objects. Not requiring clients to set up huge amounts of options is beneficial because most of the time they won't need all the settings. So let's look at the bad way to do it, which is right here: we're creating a `DomTraverser` class and we're going to pass in some settings. So we're going to put all the settings into here. Now if you see here, it's going to run the `setup` function and it's going to get the root node which we're always going to want, but the point of this bad example is that you may not always want the animation module. So in this bad example, you always have to pass in a root node and you always have to pass in the animation module because in the `setup` it's going to access the `animationModule.setup`. But we may not need to animate. So in the good way to do it, we're going to make passing in the animation module optional. So it's pretty similar, but we are going to have the root node, and when we're creating the `DomTraverser` we're also going to have options, and anything in this options object is optional. We're going to set the options to the settings options that we passed in from here, and here we're always going to set the root node to `settings.rootNode`, and then we're going to call the `setupOptions` function down here. And now here it's `if (this.options.animateModule)`, so if we passed in the animation module, then we're going to run the `setup` for that, but if we didn't pass it in, we're not going to run the `setup`.

## Dependency Inversion Principle

The D in SOLID stands for Dependency Inversion Principle. Now this is another principle best explained by example, but let me tell you the definition first. This principle states two essential things: one, high-level modules should not depend on low-level modules, both should depend on abstractions; and two, abstractions should not depend upon details, details should depend on abstractions. This is all about handing over control from the function itself to the caller of the function. So let's look at the bad way to do this. So in the bad way, we're going to create this `InventoryTracker` class and it's always going to use the `InventoryRequester` class. So you have no choice to use the `InventoryRequester` class. And the good way to do it, we are going to be able to choose which inventory requester we use. So here, when we create this inventory tracker, we're going to create the `new InventoryTracker`, which is this, and we're going to pass in these inventory items here. It's going to assign the items to the items, and then we're going to set the requester to a `new InventoryRequester` up here. And this `InventoryRequester` is always going to use the HTTP method. So when we do `inventoryTracker.requestItems`, it's going to use the requester we set up here, which is the `InventoryRequester` to request items, and it's going to request the items using HTTP. Now we may not always want to use HTTP, so instead of always depending on this `InventoryRequester` class, we want to give ourselves more options. So here's the good way to do it: we're still going to have the `InventoryTracker`, but instead of just passing in items to the `InventoryTracker` because remember up here we only pass in items, now we're going to pass in items and we're going to pass in the requester. So remember before, the requester was always the same, but now we are going to be able to pass in a different requester. So there's two types of requesters: we have requester version one and requester version two. Requester version one is going to use HTTP; requester version two is going to use WebSockets. So we can now use the `InventoryTracker` class for both HTTP and WebSockets. We just pass in a different requester, and it's going to set `this.requester` to whatever requester we passed in. And then when we request items, it's going to either use the HTTP requester or the WebSocket requester to request the items. So if you look down here, when we create the `InventoryTracker`, we're going to create a `new InventoryTracker`, we're going to pass in the items, and then we are going to pass in either the `new InventoryRequesterV2`, which is the WebSockets one, or the version one. This is going to allow us to easily substitute the request module and just make it easier to refactor and make it easier to use the `InventoryTracker` class for different purposes.

Well, thanks again to Ryan McDermott, who wrote the article that inspired this series. Many of the code examples come from his article. Check the description of this video for a link to his original article. And thank you for watching. My name is Beau Carnes. Don't forget to subscribe, and remember: use your code for good.

---

## In React.js

Junior developers write code to find a solution, often generating unreadable and unmaintainable applications. Senior developers are focused on writing less code and taking care of performance while implementing new features. If you want to be the cleaner of coding, you have to get familiar with the SOLID principles, which were introduced in the book *Design Principles and Design Patterns* authored by Robert C. Martin.

There are five main rules in which the first letters are combined into the word SOLID:

- **S**ingle Responsibility Principle
- **O**pen/Closed Principle
- **L**iskov Substitution Principle
- **I**nterface Segregation Principle
- **D**ependency Inversion Principle

Let's describe them in React.js.

## SRP - Single Responsibility Principle

Each component should have one responsibility, so it definitely excludes writing complex components that handle multiple features.

Let's assume we are building a blog web app. At some point, we are forced to make a blog post component that should display a post and user interactions like comments and likes. We could have packed everything into one huge component, or divided it into separate ones. For example, in the `BlogPost` component, we will display the post and comments separately.

## OCP - Open/Closed Principle

Components should be open for extension but closed for modification. In React, we can achieve this using composition and props.

In this example, the `Button` component is open for extensions because it is possible to change its appearance and behavior by providing a different style and `onClick` props. However, the button is closed for modifications because by extending functionalities, we do not interact with the component's source code.

## LSP - Liskov Substitution Principle

In React, this principle can be applied in the context of component design and composition. While React components don't have a class-based inheritance relationship like in traditional object-oriented programming, LSP concepts can still be applied using composition and props.

For instance, if you have a base `Button` component and you create an `IconButton` component that extends or composes the base component, you should be able to use `IconButton` anywhere you use `Button`.

## ISP - Interface Segregation Principle

This rule states that no client should be forced to depend on methods it does not use. Translating this principle to React, we can say that a component should not have props that it doesn't use.

Suppose you have different forms in your application: `UserForm`, `ProductForm`, and `OrderForm`. Each form component should only have props that are relevant to that specific form.

## DIP - Dependency Inversion Principle

This is the last of the SOLID principles, and it advocates for high-level modules to not depend on low-level modules, but rather both should depend on abstractions. Furthermore, abstractions should not depend on details, but details should depend on abstractions.

In the context of React, this principle can be applied by inverting the dependency between a component and its dependencies, such as side effects, data fetching services, or any external modules. This can be achieved through techniques like higher-order components, dependency injection via props, or custom hooks.

In this example, a generic `DataList` component is created that can fetch and display data from any API endpoint. The actual data fetching function and how to render each item will be injected via props.

So if you want to learn more about SOLID principles applied in React, but this time with more and more advanced examples, well in this video I'm going to cover SOLID principles advanced examples compared to the previous video where we went through SOLID principles and actually explained SOLID principles at the basic level for every single principle from Single Responsibility to Open‑Close to Liskov Substitution, Interface Segregation, and Dependency Inversion. So we're going to go through very advanced examples of how to apply SOLID inside of React and how to get from a junior in writing clean code into a senior developer.

Before we continue, everyone should know that this video is going to be more of a continuation compared to the previous SOLID principles video. The main video – if you go to my channel, Code One, in here you're going to find, like, this is the right only right way to write React clean code and SOLID. So this is the main principle video that explains everything at the basic level for beginners and everybody to basically understand what is SOLID, how to apply every single principle in React, and explaining pretty much everything. So if you're not familiar with SOLID or you don't know how to apply SOLID in React, you gotta go ahead and actually watch that particular video first before you can come back into this video, which is more of an advanced example sort of video. So you can actually continue and watch this video and actually understand everything because we're not going to go through the fundamentals in this video. We're going to cover a lot more advanced stuff. We're going to be using the same repo that we used before for applying the SOLID principles. You're still going to find all the code inside of there, but this time, instead of touching the principles folder, we actually created a new folder that's named `advanced`. And inside of that you're going to find every single principle with an advanced example.

## SRP – Single Responsibility Principle

Let's start with the first principle, which is the Single Responsibility Principle. For a quick definition: every component should do exactly one thing. So for example, here we got this simple component, the Edit User Profile component, which has a profile picture where you can click and choose a profile picture. You can update your name, email, and password, and you can click "Update Profile" to actually update and save the changes of your new data or newer profile. This is a little more advanced compared to the previous one we covered in the previous video, which is a bit simpler.

For this one we have a simple form – a reactive form – and we have some file picker where you can do uploading and stuff like that, and basically uses HTTP or RESTful APIs to update the profile in the database. If you look into the first component, which is the bad component where we haven't applied the Single Responsibility Principle yet, we've got this component – `EditUserProfileBad`. We have `useState` to keep track of the form data (name, email, password, and image). We've got another state to keep track of the errors if there are any, like when the user tries to enter the name and we do some validation and say "the name is not valid, please choose another name" or "the email" or "the password has to be a strong password", etc. For `handleInputChange` we handle whenever an input changes, set the form data using that state, and do some validation – for example, if it's a name we validate that it's required; if it's empty, we set the error. The same for email – we do some regex validation – and for password we use another regular expression to validate how strong it is; if not, we show "password must meet the criteria". We also have `handleImageChange` to take care of uploading a new image and saving it into the state. And we have `handleSubmit` where it actually handles the data we have on our form and submits it to the API – like `localhost/user/update` – using `axios` with a `POST` method, and of course a `try`/`catch` to catch any errors.

Now for the JSX – the most important part – there's a lot of things going on: the button, a lot of inputs put together. The code isn't really well readable; you have to focus a lot. There are lots of raw inputs not encapsulated into separate components; the form isn't great; there's a lot of low-level handling of form data. So there's a lot of work to do to make it adhere to the Single Responsibility Principle. I can already spot a couple of things: the image upload/preview can be encapsulated into a completely separate component responsible for rendering that preview and uploading the image. Maybe for each input we can create a separate component like a `FormField`. Also, data handling and validation – validation here is super raw and we're not using any library, which we should, because it's super powerful and will make our code much cleaner.

Now if we go inside the good one after applying Single Responsibility Principle, we'll find a couple of improvements. We start with the good `EditUserProfile` component. For the form we're using a separate library which I recommend every single time for handling forms in React – React Hook Form – which makes it ten times simpler: you type less code, have less gibberish inside your components, and it's super clean and easier to read. For example, we just do `useForm` and provide it with a `useFormInput` interface defining the fields (name, email, password). For validation we use `zod`, another great library that takes care of validation with a very simple API – we can check if a string is required, if it's an email, or if the password adheres to a regular expression. With this simple API we completely replace the whole gibberish manual validation code. Now the code looks a lot simpler – just a single block that does everything for validation, and everything is provided to `useForm` from React Hook Form, returning `register`, `handleSubmit`, and error state.

Next, we encapsulated our inputs into a completely separate standalone component called `InputField`. This component takes props like `labelText`, `fieldRegister`, and `error` to render the error below. The JSX simply renders an input with a label, and the `fieldRegister` is provided from our hook so the form library can track state and update values. We just pass the `register` function from React Hook Form through props. Now each component does one thing only: the `InputField` takes care of input and displaying errors. We also have a button that still does a single thing.

The other thing we needed to do was the profile picture uploader, so we created a separate component for uploading and previewing the profile picture. It uses an input, manages image data to preview, and uploads the image to the server – all encapsulated with its own state, no props needed. And for submitting data to the server, instead of doing everything inside one component, we created a new file called `services.ts` that exports a simple function `updateUserProfile`, which takes care of calling the API and updating the profile, returning a response or error. Now we can just `await updateUserProfile(data)` and we're done.

## OCP – Open‑Closed Principle

The fifth principle is the Open‑Closed Principle. The simplest definition: a component should be extendable without needing to modify the underlying source code. For example, we've got a dropdown button where you can click and get a list of options – "New Project", "New Draft", or "New Page" – and toggle the menu. Looking at the source code, the `Dropdown` component takes a bunch of props: a `title` displayed on the button, a `list` of items, and whether to hide icons. The render uses a button to toggle the dropdown state, and if open, loops through the items and renders a `DropdownItem` component.

It may seem this component adheres to the Single Responsibility Principle and somehow to the Open‑Closed Principle as well. We can play around with the icons, swap them, etc., which is sort of extendable without modifying the source code. But let's imagine we want to add a footer to the dropdown – e.g., a note saying "All changes are saved automatically" – or change the order of how the title and description are displayed. When we really apply OCP, we turn our component into a compound component pattern. In the good dropdown, we have a main `Dropdown` container that holds state and uses a context provider to share state with all its children – the button, the list, items, footer, etc. Each part (`Dropdown.Button`, `Dropdown.List`, `Dropdown.Item`) is completely independent and linked through the context. This allows us to customize the dropdown however we want: move the button, add a footer, place items anywhere. So using the compound pattern and applying OCP makes the code super clean, easier to read, and extendable.

## LSP – Liskov Substitution Principle

For the third principle, Liskov Substitution Principle. The quick definition: subtype components should be easily replaceable with supertype components. Let's take a simple UI where we have a dialogue to read the privacy policy. There's a general privacy policy for our application where the user can read it, deny it, or accept and continue. Looking at the bad code: the `PrivacyDialog` component renders the policy and has handlers for `onAccept` and `onDeny`. Now let's say later we need to update our privacy policy for EU regulations and provide a completely separate privacy policy for the EU only – a child component of the main privacy policy dialogue. The EU version should follow the same constraints and behavior, but in the bad approach it doesn't – for example, `onAccept` in the EU component takes a different set of parameters (name and ID) whereas the main one only takes an ID. So you cannot simply replace the main privacy dialogue with the EU one without ensuring they both have the same functionality and props.

To adhere to LSP, we create separate components – `GeneralPrivacyPolicy` and `EUPrivacyPolicy` – that both implement the same interface, e.g., `PrivacyPolicyDialogProps`. This interface ensures that every new privacy policy has the same API: `onAccept` and `onDeny` both taking exactly the same parameters (only the ID). Now both components follow the same interface, so they are easily replaceable, and using Liskov Substitution makes our components very easy to swap.

## ISP – Interface Segregation Principle

The fourth principle is Interface Segregation Principle. The simple definition: components should not depend on props they do not need. Let's say we have a user dashboard that can upload images, videos, etc., and when jobs finish they get a notification – e.g., "Project export finished" with the user's email. In the bad approach, we have a `Notification` component that renders two types of notifications – project and user – inside the same component. It takes two props: `project` and `user`, and checks which one to render. Both props are optional and only one is used at a time. This violates ISP because the component depends on props it doesn't need.

To fix it, we create two separate components: `ProjectNotification` (taking only `project`) and `UserNotification` (taking only `user`). Each only takes the props it needs and renders the appropriate JSX. Now we can render either one depending on what we need, and we've correctly followed the Interface Segregation Principle.

## DIP – Dependency Inversion Principle

The fifth and last principle is Dependency Inversion Principle. The simple definition: components, functions, or modules should not depend on concrete implementations but rather on common abstractions. To visualize this, let's say we have a "Submit Feedback" dialogue where the user provides their name and feedback, clicks "Send Feedback", and it saves to our database. In the bad example, the feedback form handles submission directly – it accesses the API URL inside the component, prepares the data, and does error handling. This is a concrete implementation of the API handling, so it violates DIP. If later we need to change the feedback URL or move from a third‑party service to our own API, we'd have to modify the component, making it harder to maintain.

Instead, we inject a feedback service. We have two versions of the service – `FeedbackServiceV1` and `FeedbackServiceV2` – and the feedback form takes the service as a prop. Both services have the same API (e.g., `submitFeedback`). In the good feedback form, we delegate the API handling to the injected service, which is provided via props. The service is a class that takes an endpoint in its constructor and has a `submitFeedback` method. We can create two instances with different endpoints and swap between them easily without touching the component's code. This inverts the dependency and adheres to the Dependency Inversion Principle.

Anyway, thank you guys for watching. This has been advanced examples of the SOLID principles applied in React, which is a continuation of the previous video explaining SOLID principles to beginners. Thanks for watching, hope you guys enjoyed, and catch you all hopefully in the next ones.

---

## S - Single Responsibility Principle

Hello everyone. In today's video, we're going to be covering the single responsibility principle, which is the first part of the SOLID design principles, and in my opinion, one of the most important principles you need to understand in order to develop clean and well-understood code. So, let's get started now.

Before we get started, I want to talk about today's video sponsor, which is atlantic.net hosting. And this is an incredible hosting company, which is giving you an entire year of hosting completely for free if you sign up with the link down in the description below. And this isn't some cheapo server. This is actually an incredibly powerful server, which is more powerful than the server I even host my own website on. So, you know that this is going to be powerful enough to handle any of your needs. On top of that, they have incredible reliability and redundancy on their servers, so your webpage is always going to be up and always available, which is a great thing to know. On top of that, you're going to get an additional $50 of free credit if you sign up using the code Kyle. So, make sure you check that out using the link down in the description below. And with that out of the way, let's jump into the video you came here for. Welcome back to Web Dev Simplified. My name's Kyle, and my job is to simplify the web for you so you can start building your dream project sooner. So, if that sounds interesting, make sure you subscribe to the channel for more videos just like this one.

Now, to get started, we have some code on the left-hand side here for a calorie tracker. And essentially, all you do is you input the maximum amount of calories you want for a given day. It has a function, which is going to track your calories by adding on the calories you pass to it to your current calorie count. And if at any point you exceed your maximum calories that you passed in, it's going to log out a message that just says your max calories are exceeded. So, as you can see, we set it to a maximum value of 2,000. We logged out. We added 500, we added 1,000, then we added 700. So, of course, that's going to be over our maximum of 2,000, and we get our error message saying that we exceeded our maximum calories. And this code, it works fine. It's pretty small, looks good. It doesn't seem like there's anything wrong with it, but it violates the single responsibility principle. And the idea of the single responsibility principle is that all of your classes, modules, functions, anything inside of your code that can be put into a single part, for example, this calorie tracker class, it should have one single responsibility. And that means it should only ever have one reason to change. But, our calorie tracker has two reasons it would ever change. The first reason, and the obvious reason, is if we change the code for how we track our calories or how we calculate the calories that we're tracking, that is going to be needed to change inside of this class and inside this function here. But, if we want to change how we notify the user when they go over, right now all we're doing is logging to the console, but if we wanted to, for example, email the user instead, we would need to also change this class. That means that this has two reasons to change. Number one, if we change how we track our calories, and number two, if we change how we log our calories.

So, what we want to do is actually take the logging of our calories portion out of this class and move that into something else. And in JavaScript, we have modules that we can use, and generally, you're going to be using modules instead of classes, so we're going to move this logging into its own module that has one responsibility, which is logging.

So, let's create a new class for that. We'll just create a file which is going to be called `logger.js`.

And inside of here, we just want to make an `export default` function, and we just want to say `logMessage`. And this is going to take in a message, and then all we want to do is log out that message.

And now we have a simple logger class, which encapsulates all of the logic of logging our calorie surplus. And we can actually just `import` that.

So, we can say `import logMessage from './logger.js';`.

Make sure we put the dot slash at the beginning. There we go.

And now we can just call that down here. We can say `logMessage`. And we just want to pass it in the message we're logging inside this function.

Now, if we save it, you can see everything over here is working exactly the same. And we can even change this and we can just say max calories exceeded. Add a little bit of stuff at the end, just so you know that this new code is being executed.

And now we're following the single responsibility principle. As you can see, calorie tracker has one reason to change. The only reason we change is if we change how we're tracking our calories, whether it's how we're adding to the current calories or checking the max calories. If any of that logic changes, we change our calorie tracker. Then, we have this logger here. And the only reason we ever change this logger is if we change how we're logging. For example, instead of doing a `console.log`, we could just email the user instead. And this would change inside of our logging class here, this logging module. And now, each one of our sections of code has one single reason to change. And this is great. It makes your code so much easier to follow and to read. And this is something that a lot of people, especially people just learning programming or even intermediate developers, always mess up on. I know I'm super guilty of making the mistake of cramming so many things into one class, one file, one module, one function, and it just becomes huge. It does so many different things. And in reality, I need to break these apart into smaller functions that all do individual things. That way, when I need to change something, I only have to change one thing. For example, if I want to change the calorie tracker, I do it in one single place. If I want to change the logger, I do it in one single place. I don't have to worry about going and changing something every time I need to make a change to something else. It shouldn't have to be affected if it's not directly related to the change. For example, how I tell the user about going over their calorie surplus has nothing to do with how I track calories, so I need to separate those from each other. And that's all there is to the single responsibility principle. If you like this video, make sure to check out my other videos linked over here, and let me know if you want me to cover the other letters of the SOLID design principles in future videos. Thank you very much for watching, and have a good day.

---

## O - Open-Closed Principle

Hello everybody. Thank you so much for all the incredible support that you gave me on the single responsibility principle video. It really encouraged me and made me want to get the second SOLID principle out as quickly as I could. So in today's video, we're going to be covering the open-closed principle, which is the O portion of the SOLID design principles, and in my opinion, one of if not the hardest of the SOLID design principles to understand just by reading the definition. But in this video, I'm going to give you the perfect example, which is going to make the open-closed principle incredibly easy to understand. So, let's get started now.

Welcome back to Web Dev Simplified. My name's Kyle, and my job is to simplify the web for you. So, if that sounds interesting, make sure you subscribe to my channel for more videos just like this one. Now, to get started, I'm going to read you the Wikipedia definition of the open-closed principle, which is that software entities, classes, modules, functions, etc. should be open for extension, but closed for modification. And if you're like me, that definition sucks and doesn't explain at all what the open-closed principle does. It's saying that something needs to be open and closed at the same time. It's really confusing in my opinion. So, instead, I figured it's best to just start with a code example to show you the open-closed principle in action by starting with an example that does not use the open-closed principle. As we have over here, we have a function called `printQuiz`, which takes an array of questions. It loops through each one of those questions, and each one of those questions has a description, which it prints out, which is over here is going to be our name. If we just save this, you can see is this video is useful, what is your favorite language? It's essentially the question. And then it checks the type, and depending on what type of the question is, it prints out different options inside of here. And as you can see down here, we have our different questions with our different types, as well as their options, and then we're calling `printQuiz` at the very bottom.

And if you're unfamiliar with a `switch` statement, which we have here, it's essentially just like a big `if` statement, where it's saying if the question type is boolean, then do everything in here. If the question type is multiple choice, then do everything in here, and if it's text, do everything in here. You don't really need to know what a `switch` statement is, but many times when you see a `switch` statement, it's actually because there is a violation to the open-closed principle. And as you can see, this code actually works just fine. It prints out our quiz perfectly fine, exactly how we want it to be printed.

But, what happens if later on we want to add a new option or a new question type to our quiz that we want to print out? We don't want just booleans and multiple choice and text. We want to add in the ability for users to be able to check for values across a range. Well, the first thing that we need to do is actually add that new question. So, we can just come in here, and we can say that the type is going to be range, for example, and this is going to have a minimum and a maximum value that it allows you to input. And for the description, we can just say something like what is the speed limit in your city? There we go. And now if we save that, you can see it's printing out the description, but obviously no options are being printed, and that's because we have to change this giant `case` statement. We need to add another `case`, and this new `case` is going to be for the type of range. And we want to just print out here minimum and maximum. Now if we save that, you can see over here we have our minimum and maximum being printed out for that question, and our new range value was properly added, and our ability to print the quiz now works again. But, we violated the open-closed principle, and that's because of this `printQuiz` button. What happens is when we change something out here, we're changing our type. We're adding a new type of question. We have to actually go into our `printQuiz` and change it. This is the part where it's saying that this should be closed. We don't want it to be open. So, we need to have this closed off where we can't make changes to it. So, if we're changing the code outside, we should never change the code inside. This `printQuiz` should just automatically work if we add a new quiz type without us having to come in here and change it. That's what the closed portion of the open-closed principle is all about. The open portion is essentially saying that we have the ability to add new things. So, we have the ability to add a new range type, for example, without having to make any changes. We can come out here, make a new type of range, and this `printQuiz` is just going to automatically know what to do with that range type that we just created. So, the open portion says that we have the ability to create new types of things and allow those things to work automatically without having to make changes, which is the closed portion of the open-closed principle. And it may seem really difficult. Like, how in the world are we going to make it so this automatically works? We have to put this code in somewhere, and that's where the idea of breaking this `printQuiz` out into smaller individual components where `printQuiz` doesn't actually need to know about the internals.

As you can see here, we have the `switch` statement with this type variable. A lot of times when you have a `switch` statement or you have a bunch of `if` statements, like `if` this or `if` this or `if` this or `if` this, almost always it's a violation of the open-closed principle. What we need to do instead is break this out into individual classes. So, we want a boolean class. We want a multiple choice class, a text class, a range class, and those classes are going to handle the printing inside of them. And then, inside of our `printQuiz` function, what we do is we just call that `print` function. And then when we add a new type, we just make a new class and we make that type know how to print itself and this `printQuiz` is just going to work just as before. So, let me swap over to what that's going to look like. So, I just finished swapping over all of the code to be using the open-closed principle. And as you can see, we now have classes. We have a boolean question, which prints out our booleans. We have a multiple choice question for printing out multiple choice. Same with text, same with range. And now the really brilliant part is our `printQuiz` function is so small now. All it does is print out our question choice, which is a function each one of our classes has. Then our list of questions is just `new` versions of those classes. It's super simple and super straightforward. Essentially, what we've done is we've broken out this massive `switch` statement of logic into individual classes that know exactly what to do with their type. Even multiple choice here, you can see it takes an extra parameter for options and then it prints those out just like it needs to. And the reason this is so much better is that when we, for example, make that new range type, let's remove this for now, and let's say, "Okay, we want to make a new range question." All we do is say `new rangeQuestion` and as you remember, this is just what is the speed limit in your city? Just like that. And now we can just create that class. So, we're going to have `rangeQuestion` as our class. It's going to have a simple constructor which takes in, whoops, a description. And inside of here, we're just going to set the description for that class. So, we'll say description is equal to description. And then we just make sure we call `printQuestionChoices`. So, we'll copy that down. And this just says minimum and of course maximum. Whoops, if I can spell properly. Just like that. And there we go. We never had to touch `printQuiz`. This was closed. We never had to touch it, but it was open to be extended because we were able to make this new `rangeQuestion` class, which made our `printQuestion` or our `printQuiz` actually do more things. It extended it. It was able to do more things by printing out this range question, but we never had to open it up and actually make changes. It was closed to changes and open for extensibility. And that really helps kind of solidify that confusing definition where things can be open and closed at the same time. Essentially, it allows you to make modifications to the code without actually modifying the code that is being extended. Really, the open-closed principle at its root is saying that what you want to do is instead of changing code, you want to create new code. And that new code is going to work with your old code in order to do things like printing out these new types of questions.

Now, it's something that in my opinion you shouldn't always follow. I think it's great to follow it when you can, but taking it to the extreme of never modifying your code and always making new code is just a little bit too much in my opinion. But, when you see those big `switch` statements, those big `if` statements, always realize that you're almost always violating the open-closed principle and you should refactor that code to use, for example, classes or functions or modules, something that breaks out that logic into individual classes or functions that have the logic in them, and then that crazy `switch` statement can be broken down into one single function call. And this code right here is so much easier to follow because I promise you, this old code that we have here, you know how easy it is to forget to add in this new `case` for the range when you create the range question. I know it's really, really easy to do because I've written code that looks like this before, made some changes, added some new things, and I forgot to add the `case` statement here to actually properly handle it, and my code was broken. I didn't realize it, but with this system, you can't forget. You have to create the class, and in that class, you're always going to put the `printQuestion`. Everything just lives in the same spot. It's almost impossible to mess up. While this system, like I said, it's so easy to make mistakes. I do it all the time when I write code like this. So, almost always try to avoid these big confusing `switch` statements, and use the open-closed principle to write this much cleaner and easier to maintain code. And that's all there is to the open-closed principle. It's much easier than it first sounds. So, if you enjoyed this video, make sure to check out my other clean code related videos linked over here, and subscribe to my channel for more videos just like this one. Thank you very much for watching, and have a good day.

---

## L - Liskov Substitution Principle

Hello everyone. You have really been loving my SOLID design principle videos. So here's the third one, which is going to be covering the Liskov principle, which in my opinion is one of the most important principles for writing really good object-oriented code. So let's get started with that right now.

Welcome back to Web Dev Simplified. My name's Kyle, and my job is to simplify the web for you so you can start building your dream project sooner. So that sounds interesting, make sure you subscribe to the channel for more videos just like this one. And now to get started with the Liskov principle, I'm first going to read off the definition, which is that if S is a subtype of T, then objects of type T may be replaced with objects of type S. And that is a mouthful of jargon that really doesn't make too much sense. But essentially what this is saying is if you have an object, a `class`, let's say for example you have a `class` of animal, every single place that you use the animal `class`, you should be able to replace it with one of its subclasses. So if you have another `class` called dog, which inherits from animal, then every single place that you use animal, you should be able to use dog, and it's going to work just as well as it did before. That is what the Liskov principle says. Anywhere that you use one type of `class`, you need to be able to use all of the subclasses of that `class`, and it should work just fine. So let's jump into an example where we have two different classes. We have a `rectangle` class, and then we also have a `square`, which `extends` `rectangle`. And that is because we know that every single square is going to be a rectangle, because every square is a four-sided object, and a rectangle is also a four-sided object, so we know every square is a rectangle, but not every rectangle is a square. So that's why we have the relation in this direction, where a square `extends` rectangle. And all this is is it takes a constructor, which gives you the width and height, and then there's a function for setting the width, setting the height, and then getting the area. And then inside of the square, we changed our `setWidth` and `setHeight`. We actually don't even need this area. We changed our `setWidth` and `setHeight` so that it's always going to set both of the sides, the width and the height, to always be exactly the same so that it's actually a square and not a rectangle, hence why it's in the square `class`.

And then we created two rectangles down here. We increased their width and then printed them out. And this `increaseWidth` function, all it does is it sets the width of the rectangle to one more than what the width currently is. And as you can see, we have two rectangles. This one right here is 10 by 20. This one's 5 by 5. And so when we increase the width from 10 to 11, we get an area of 22, which we see printed on the right. And here when we increase the width from 5 to 6, we get an area of 30, which is shown over here. But you may notice that this rectangle right here is actually a square. So, we should just change this to be a square. Change rectangle two to just be square. And we can come and replace all of our rectangle twos with square. And we should see the exact same thing happen. Everything is going to be the same over here, right? 22 and 30, because we're now calling this `increaseRectangleWidth` with a square, which is a subclass of rectangle. So, according to Liskov's principle, all of this should work exactly the same as before. But when we run this, you'll notice we get 36 here as the area of our square. And that is because when our square enters this `increaseWidth` function, it increases the width by one, but that also increases the height by one because our width and height always are exactly the same. So, now it is a 6 by 6 square instead of a 6 by 5 rectangle. So, this function right here is breaking the Liskov substitution principle.

Essentially, the problem is that our subclass of square is not actually compatible with every function that we're using a rectangle for. Our square cannot be substituted in place of a rectangle, so we now are failing that Liskov substitution principle. And this is sometimes a tricky problem to fix, but in this example, one of the easiest ways to fix this would be to change what we're inheriting from. So we want to create another `class`. This `class` would be, for example, `shape`. And this `shape` `class` here would actually just have this `area` function, for example. So we could have an `area` function and it'll be implemented and it'll be some kind of code in here to `return` the area. And then our rectangle is going to `extends` `shape` and our square is going to `extends` `shape`. So now our rectangle and our square are both extending from shape instead of extending from rectangle. And now our API is going to work just fine because when we set the width, for example, in a rectangle, it's going to modify just rectangle stuff, and we would need to have, for example, `increaseShapeWidth`, but obviously our shape doesn't really have a width, so this doesn't really work as is, but you get the point that what we need to do is we need to create an object that we can actually inherit the rest of our objects from. This example is more so just to show you how the Liskov principle works and how code that may look fine, this rectangle and square code we had before, is actually incorrect because it's violating that Liskov substitution principle. I have another example that I'm going to jump to where we can show exactly another way that the Liskov substitution principle is violated and how we can actually fix it.

So here I have another example of the Liskov substitution principle and we have three different classes. Our first `class` is our base `class`, which is a `bird`, and all of our birds can fly because birds can fly, so we have a `fly` function on our bird. Our next `class` is a `duck` class, which `extends` `bird` because it is a bird, and it has a `quack` function because ducks quack. And then lastly we have a penguin function or penguin `class` which `extends` `bird` because a penguin is a bird and penguins can't fly. So, we're throwing an error saying, "Hey, we can't fly. We can't actually do this." But, we also have a `swim` function because penguins can swim. So, it says, "I can swim." And then inside of here, we have a `makeBirdFly` function which just calls `fly` on a bird. And then we're creating two different birds, duck and penguin. And then we're making them fly. And as you can see, the duck prints out I can fly just fine, but the penguin is throwing an error saying it cannot fly. And this is again another instance of the Liskov substitution principle not working. Because this is a bird function, so it expects a bird `class`. And we're passing in both of the subclasses of bird, duck and penguin. And according to the principle, every subclass of a `class` must be able to make this function work properly. And the duck function works fine. So, this duck is passing the Liskov substitution principle. But, the penguin `class` is not because the penguin `class` cannot fly and thus it works differently than its parent `class` which can fly. So, we're failing the Liskov substitution principle. And an easy way to fix this is to change it so that we don't just have a bird subclass, we have a `flyingBird` subclass.

So, we're going to say we're going to have flying birds and our duck is going to `extends` from `flyingBird`. And then we're also going to create a `swimmingBird`. And then we're going to put our `swim` method inside of there. So, let's just copy that. Paste that into our `swimmingBird`. And of course, since our penguin can swim, it is going to be a `swimmingBird`. And we don't need to worry about this `fly` function anymore. Now, what we can do is we can make a `flyingBirdFly`. And we can have another function which is going to make a `swimming` Oops. Make `swimmingBirdSwim`. And then we're just going to call `swim` here. So, now we can say make `flyingBirdFly` on our duck. And we can make a `swimmingBirdSwim` on our penguin and you can see that works. I can fly and I can swim. And this code right here is passing the Liskov substitution principle because every subclass of `swimmingBird` is able to properly call this function and every subclass of `flyingBird` in our case duck is able to properly call the `makeFlyingBirdFly` function and everything is working as if it was the parent `class`. The code doesn't know that you have a subclass and because of that it needs to work as if it was the parent `class`. But this code has a problem and this is a problem I don't really want to get to in too much depth in this video but it is a major problem with object-oriented programming and inheritance in general and that's that a duck can also swim. So a duck can fly and a duck can swim but we can't inherit from two different classes. You can't inherit from `flyingBird` and from `swimmingBird`. You can only inherit from one of them. So what we need to do is maybe create a third `class` which is `flyingSwimmingBird` or something like that and that really doesn't work very well as you get lots and lots of different permutations of flying swimming and other types of birds. So what a lot of times you're going to hear about is composition which is the idea of adding in functionality instead of inheriting functionality. So we would add the swimming functionality to our duck and add the flying functionality to our duck without ever extending any base classes. And if composition is something that you want to hear more about make sure to let me know in the comments below and I'll make an entire video of composition versus inheritance and why composition is so much better than inheritance. But for the purposes of this video it's just important to know that as you start following the Liskov substitution principle you may run into issues like this where you have really complex inheritance trees and if you run into that problem you need to look at composition as a way to solve that because inheritance when you get into situations like this can become incredibly messy and is not the best way to write your code. But, for most instances, inheritance is going to work just fine and it's not going to be as complex as this, for example.

All you need to know, though, for the Liskov substitution principle, is that if you have a function that accepts a `class`, every single subclass of that `class` must also be able to enter that function and work properly. That's all there is to the Liskov substitution principle. So, while the definition is really confusing, it's an actually very simple principle to follow.

And that's all there is to the Liskov substitution principle. If you enjoyed this video, make sure to check out my other videos linked over here and subscribe to my channel for more videos just like this one. Thank you very much for watching and have a good day.

---

## I - Interface Segregation Principle

Hello, everyone. In today's video, we're gonna be talking about interface segregation with JavaScript, which is the fourth SOLID design principle, and one of the easiest, in my opinion, to understand. So let's get started now. [upbeat music] But before we get started, I wanna talk about how you can get an entire year of hosting for free with a powerful server, and that's by using atlantic.net, which is the video sponsor for today's video. And if you use the code Kyle when you check out, on top of that entire year of free hosting, you get an additional fifty dollars of credit that you can use to customize your hosting however you want. And the best part is, is this isn't some small, weak server, this is a powerful server. This is actually a server that's about two times as powerful as other platforms' starting level server, and they don't even give those out for free. You get this for free for an entire year. That is amazing. This server also has incredible redundancy and incredible security, so you don't have to worry about problems with your data going missing. It's always going to be there for you. So make sure you use the code Kyle when you sign up, and use the link in the description down below.

Welcome back to Web Dev Simplified. My name is Kyle, and my job is to simplify the web for you. So if that sounds interesting, make sure you subscribe for more videos just like this. Now, in JavaScript, there's no such thing as an interface, and the entire idea of the interface segregation principle is about segregating your interfaces and making them smaller. So I'm gonna show you an example of what this would look like without JavaScript, and then I'm gonna show you how you can use the interface segregation principle in JavaScript, because it's actually applicable even without interfaces. So in a normal language with interfaces, you'll define an interface and every single thing, such as all the properties and all of the different methods of that interface. And then every single `class` that implements that interface needs to define all of the methods in that interface. But the problem is, is that when you have large interfaces like this, which do lots of different things, for example, this has a name, it handles attacking things, it handles moving, it handles taking damage and health, for example, in a video game, and you may have a character here which implements all of those. It needs to be able to move, attack, it has health, it takes damage, it has a name, everything makes sense. But a turret, for example, it can't actually move, so having this move functionality on it really doesn't make sense. And with the interface segregation principle, it's saying that whenever you have an interface, you need everything that implements that interface to use every single portion of the interface. And right now, a turret which is implementing this interface doesn't use movement, so we don't actually use all of the different parts of this interface. So we're breaking the interface segregation principle.

And now in JavaScript, a very similar way of doing this is using classes and inheritance instead of using interfaces. So if we just remove this code and come down here, I have almost the exact same example. As you can see here, we have an entity, but instead now it's a `class` instead of an interface, and it has all those same properties, name, attack damage, health, and it has these functions, move, attack, and take damage. And these are just printing out to the console so we can see that everything works. Then we have our character `class`, which is just `extends` entity, and it's not doing anything else. It's just doing the stuff in the entity `class`. We then have a wall which can't move and it can't attack, so it has zero for attack damage, and we're just returning `null` for move and attack. And then a turret can't move or take damage, so we're returning `null` for those. And then down here, we're just initializing our turret character and wall. And if we save this, you can see our turret is able to attack our character, our character is able to lose health, it's able to move, and the character is able to attack the wall because the wall has health. And this looks like it works, I mean, obviously the code works, but the problem is, is we have this base `class`, this entity, which has all these different functionalities and all these different properties. But for example, a wall doesn't use all of them, and our turret doesn't use all of them. And this is the same problem with interface segregation, where we noticed we had a big interface that had a lot of properties, a lot of methods, and not everything was able to use all of them. This is the same exact problem, and we need to implement the same style of solution, which is to break apart our interface. But in our case, this is a `class`. We want to break this `class` into individual components for movement, for attacking, for taking damage. I actually have an entire video on composition versus inheritance, which I'm gonna link in the cards in the description for you, but I'm gonna show you how to do it in this instance, how we can break apart this big entity `class` into much smaller components that we can add to individual classes as we need.

So here we have the actual final example of what we would do if we moved to components which are essentially like smaller interfaces. We just broke apart our `class`. And as you can see, our entity `class` is now really small. All it is, is a constructor that takes in a single name. And below that, we have our different components. These are our smaller interfaces in that interface segregation model. And as you can see, our mover component, all it can do is move. And this function, this `console.log`, this dot name, this is the exact same as our move function here. We just moved that over into the move function in this mover component. We also did the exact same thing with the attacker. We just put the attack functionality in there, and this handles attack damage, the name, all of that information. And the same thing for hasHealth. This allows our unit to take damage, and it also modifies the health variable as needed. And then as you can see down here in our character `class`, we're `extends` our entity, which as we know, just has that name portion of it. So we're pushing the name up to that entity, but we're also taking in the extra parameters of damage and health and setting those inside of our character. And now, in order to make our character actually work with these components, what we do is we take the `prototype` of our character, which is essentially the definition of our `class`, and we're adding in the functionality of mover by saying `Object.assign` the `prototype`, and we're adding in the mover to it. We're also adding an attacker in, and we're adding the hasHealth into this. Similar thing for the wall here, except for the wall can't attack or move, so we're only adding the hasHealth portion. And the same thing with the turret, it can't move and it can't be destroyed, it has no health, so we're only adding the attacker portion to it. And if we save, you can see over here, we get the exact same output with the same exact code down here. Our actual code that we're using to create these objects and actually interact with them is exactly the same between this example and our previous example, as you can see here. But the difference is, is that in this example, for example, our `turret.move` doesn't actually work. You see we get an error. There is no move function on our turret. But if we were to switch over and use our previous example, so if I change this to be our previous example, we're now running our code here, and I call `turret.move`. You can see that it's not actually doing anything, and that's 'cause it's entering inside here. I can just say, for example, error. And as you can see, we're getting error printed out because turret can't actually move. But we can still call the move function, which is why you wanna break out your interfaces or large classes into smaller components or smaller interfaces so you don't have this problem where the turret is extending all of this information for moving, even though there's no way that the turret can actually move. Instead, you want to use these small components, as you can see here, where we just assign these components to our different classes so that now our turret can't actually move. We can try to make it move all we want, but every single time, we're just going to get an error if we switch over to that script. As you can see here, we're getting an error because the turret cannot move. Same thing if we tried to get the wall to move, we're gonna get the exact same error. This makes it so that each of our objects and each of our classes only ever implements the information that it can actually use, and it doesn't implement anything else that it cannot use. That is really crucial and the main point to the interface segregation principle.

And that's all there is to the interface segregation principle. If you're interested in checking out other SOLID design principles, I have them all linked over here for you to check out. And if you enjoyed this video, make sure to subscribe to the channel for more videos just like this one. Thank you very much for watching, and have a good day.

---

## D - Dependency Inversion Principle

Hello everyone. In today's video, we're going to be covering dependency inversion, which is a fairly abstract concept to think about. So, in this video, I'm going to simplify it and give you concrete examples of dependency inversion, so you will understand it in depth by the end of this video. Let's get started now.

Welcome back to Web Dev Simplified. My name's Kyle, and my job is to simplify the web for you, so you can start building your dream projects sooner. So, if that sounds interesting, make sure you subscribe to the channel for more videos just like this one. Now, to get started, I want to talk about the abstract concept of what the dependency inversion principle is by using a concrete example. And right now, we have an application that allows users to buy different things from our store. So, we have some form of store over here on the left-hand side, which is calling out to the Stripe API in order to handle all of the credit card information and user payment processing. So, what this is saying is our store depends on the Stripe API. And inside of our code, we have exact lines that say like `stripe.makePayment` or `stripe.checkCreditCard` inside of our store code. So, our store is very coupled to our Stripe API. It calls it directly. And this is a little bit of a problem, because what happens if we want to test our code very easily? We have to make all of these calls to the Stripe API, and we don't want to call the Stripe API while we're testing. Also, what if we want to switch to PayPal or allow them to pay with PayPal on top of Stripe? Adding that in means we have to change tons and tons of code in our store, swap out all that Stripe code, and put in all of this PayPal code. So, what happens in the dependency inversion principle is that you add in a piece in the middle, kind of an interface, which contains all of the behavior that we want our API to be able to do. So, we implement this payment processor and now our store calls the payment processor and says `paymentProcessor.checkCreditCard` or `paymentProcessor.makePayment`, whatever it is. And this payment processor doesn't depend on anything. It's just an API. It's just a bunch of functions that we can call like check credit card, do this, do that, makePayment. It doesn't matter what it is, but it's just an idea of what we can do. And then we have a specific implementation. So, we have our Stripe implementation of our payment processor and now we can just plug our Stripe implementation into our store. We give our store the Stripe implementation and it'll call methods on the payment processor, but those payment processor methods will actually be calling this Stripe API since it's set up to get delegate those methods to Stripe and that Stripe interface that we created is allowing it to talk with Stripe. So, what this allows us to do is to actually have two different APIs. We can create a payment processor for PayPal and a payment processor for Stripe and they both use the same exact API, the same exact underlying functions. So, our store never has to change unless we change our payment processor, which is just an abstract idea of the different types of payments that we can make. The idea of this is a lot of times referred to as like the adapter pattern or the facade pattern where you create this wrapper essentially around external dependencies that you have. So, that way your code depends on the wrapper you created and not the actual implementation of the detail for the dependency you're using. And that's the idea of dependency inversion. You do not want your high-level code, for example, this store `class`, this store method, whatever it is, to depend upon the low-level implementation of your dependencies. We don't want it to depend on how Stripe works or how PayPal works. We don't depend on this payment processor that wraps those functionalities, which is something that we can control and easily make Stripe and PayPal look exactly the same to our application. So, if we change our Stripe, we change our PayPal, Stripe updates, PayPal updates, it doesn't matter. Nothing in our code will change inside of this store. It'll remain exactly the same. So, now that I've talked about what these different ideas are, let's go into a concrete code example.

So, here's a concrete version of that example where we have our store, we have Stripe, we have PayPal, which we'll look at a little later, and then some implementation details actually calling that store.

So, let's take a look at this code in depth. We have our store, which is going to take in a user, it's going to create that `new` Stripe object. And this Stripe `class` that I'm referring to here, as you can imagine, like the actual Stripe API. I obviously don't want to use the actual Stripe API in this example. So, this Stripe `class` here is essentially our version of the Stripe API. So, just think of this as the Stripe API for these examples, and it'll make a lot of sense. So, we're creating an object that allows us to access the Stripe API directly.

Then, we can purchase a bike and a helmet inside of this store, and we're just calling the Stripe API, making a payment, and a bike cost $200, so we're saying 200 times the price of the bike. And since Stripe always wants us to send the amount in pennies, we multiply that by 100. So, then we're sending them the amount of pennies it cost to buy this bike. Same thing for helmet, except for a helmet is only $15 instead of $200.

Now, if we go to our Stripe `class`, you can see it takes in a user, which is the user we're going to make payments on. And then it's going to make that payment using the amount in pennies, like I said, and it just logs out that the user paid the amount of money they paid in dollars using Stripe.

And we created a `new` store down here where John is going to buy two bikes and two helmets. And if we save this, you can see that since our bike cost 200 and he bought two, John made a payment of $400 with Stripe. And then since the helmets are $15 and he bought two, he's now made a payment of $30 with Stripe.

So now let's say this is working great. Everything's going well, but Stripe changes their pricing. And now Stripe is really expensive to use. So we want to switch over to PayPal because PayPal's really cheap. It's way better for our business. So we're going to use PayPal.

So now here's what the PayPal API looks like. It doesn't take in a user in the constructor. It actually takes a user in the `makePayment` method. And it wants its amount in dollars. It doesn't take it in pennies, it takes it in dollars. And then it of course logs out the exact same thing except for it's saying that it bought it with PayPal.

So in order to use PayPal inside of our application, the first thing we need to do is to change our constructor. We have to change this to say `this.PayPal` is going to equal to a `new` PayPal. And since PayPal doesn't take the user object, we can't send it. So we have to also create a user variable here. So `this.user` equals `new` or equals user, just like that. Let's comment out our Stripe. And then in order to make a payment with PayPal, what we need to do is say `this.PayPal.makePayment`. We want to do the price times the quantity. And we need to also make sure we pass in `this.user`. And we need to do the same thing here with the helmet. So we can say `this.PayPal.makePayment`, `this.user`, the price times the quantity. And now if we save our code, you'll see that it's exactly the same. John made the $400 payment with PayPal, and he made the $30 payment with PayPal. And that was fairly painless to change over. But you can imagine in a real application with a real store, the amount of times that you have payment code is going to be a lot. It's going to be all over the place. And also, the number of methods inside those APIs is going to be a lot more than one, and there's probably going to be a lot more differences. Luckily, we have two methods that both are called `makePayment`, which allow us to easily transform between these two different APIs. But you can imagine the way PayPal does payments and the way Stripe does payments are going to be very different. So, making a transition like this is going to be really hard in most cases. So, what you want to do instead is to create some kind of intermediate API. This is going to be a wrapper, which is going to wrap around Stripe and wrap around PayPal. And the idea of this wrapper is that it has the exact same functions, the exact same methods, the exact same interface. So, in our store, we never have to change our store.

So, let's imagine that we have a `class` called `PaymentProcessor`. And this is just going to take in a user. So, we can say here `PaymentProcessor`. Just like that. And then our `PaymentProcessor` is just going to have a function called `pay`. And this function that's called `pay` is just going to take in the amount in dollars. So, say 200 times quantity. And we'll do the exact same thing down here, except for we want to just pass in 15 times our quantity. And we want to make sure this is the `PaymentProcessor`. Oops. `PaymentProcessor.pay`. So, there we go. Now, we have our code using this `PaymentProcessor`, which always takes in a user in the constructor, and it's always going to take in the amount in dollars for a function called `pay`.

And we want to have different payment processors, one for Stripe and one for PayPal, which wrap these dependencies of PayPal and Stripe, so that we don't depend on the exact implementation of Stripe or PayPal.

So, let's create one first for Stripe. We're going to call this our `StripePaymentProcessor`. Oops. And our `StripePaymentProcessor`, just like we mentioned earlier, is going to take in a user and it's going to set the user equal to user because this needs to match the API we created up here. It's also going to have a function called `pay`, which is the amount in dollars. And all we want to do is call Stripe. So, up inside of our constructor, we can actually just say `this.stripe` is going to be equal to a `new` Stripe. We can pass in that user, and we don't even need to save this user anymore. And down in here, we can say `Stripe.makePayment`. And we want to make sure that we make this payment in cents. So, we can say amount in dollars divided by or So, I'm sorry, multiplied by 100. So, now that we actually have this payment processor created, what we can do is pass this payment processor into the store. So, instead of passing a user in here, we're going to pass in our payment processor, and we don't need to create a `new` payment processor in the store anymore. We can just set that to our payment processor.

Now, down inside of our store, all we need to do is pass in our `new` Stripe payment processor with the name of our user, for example, John. And now if we save, you see that this payment processor that we created for Stripe is passing off all of our function calls to the Stripe API down here, and you can see it's printing out the proper information on the right-hand side of the screen.

And the best part is is we can create another payment processor if we just copy this for PayPal, and all we have to do is change this single line down here where we instantiate a PayPal processor instead of a Stripe processor. So, let's create that PayPal processor just like this. And we want to first set our user. So, we're going to set it to the user we got passed in. And now, inside of this `pay` function, we want to make sure that we call that PayPal API. So, we'll create the PayPal API up here. Just like that, and it doesn't take any user, as you remember. So, now we can say `this.paypal.makePayment`, and we want the amount to be in dollars, and we want to pass in the user. Just like that.

And now, if we save and come down here and change this to our PayPal processor, you'll see that we're getting an error, and that's just because we need to make sure we use `this.user` inside of our `makePayment` function. And now, when we save, you see John is able to make that payment through PayPal, and this other payment through PayPal, and we didn't have to change any of the code inside of our store. This all stayed exactly the same because we have this payment processor interface, or method, or abstraction, whatever you want to call it, that is allowing us to not have to change any of this code, and all we need to do is create a `new` payment processor, wrapping the API we want to use, and then we just pass that into the store down here.

This setup is very similar to the facade pattern or the adapter pattern, which I have videos on the facade pattern you can check out. I'll link in the cards and the description down below. And that's all you need to know about the dependency inversion principle. If you enjoyed this video, make sure to check out my other SOLID design principle videos linked over here, and subscribe to the channel for more videos just like this one. Thank you very much for watching, and have a good day.
