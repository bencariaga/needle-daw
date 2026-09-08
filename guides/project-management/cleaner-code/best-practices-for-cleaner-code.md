# Best Practices for Cleaner Code

## SOLID Principles (Short Version, JavaScript and TypeScript)

Following the SOLID principles applied in the code, this system's backend directory must be kept modularized to ensure:

1. **Single Responsibility:** Each class or method does exactly **one** thing. No more "god controllers" that handle validation, math, database saving, and emails all in one function.
2. **Open-Closed:** Code is **closed** for modification but **open** for extension. New features (like a new type of invoice) can be added by adding new code, not by changing the old, working code.
3. **Liskov Substitution:** Different classes that do the same thing should be **interchangeable**. If one "payment provider" class is swapped for another, the rest of the app shouldn't even notice the difference.
4. **Interface Segregation:** No class should be forced to implement methods it doesn't need. It's better to have several **small, specific interfaces** than one giant one that does everything.
5. **Dependency Inversion:** High-level logic should depend on **abstractions** (interfaces/abstract classes), not concrete classes. This makes it easy to swap out real services for "fake" ones during testing.

Think of it like building with LEGO blocks. If every block only fits one specific other block, nothing can be changed. But if they all follow a standard, a red brick can be swapped for a blue one without the whole tower falling over.

As a fellow fan of continuous self-improvement, mastering these will make college projects—and future professional work—much more efficient and productive. Keep at it!

Hey! It's great to connect with a fellow developer. Since a full-time degree at Holy Trinity College is being balanced while working in the field, it is probably known that "Senior Developer" job ads love to throw around the term **SOLID**.

In the video, these are broken down into practical examples because the theoretical stuff can get a bit dry. Think of these as the "best practices" that keep code from becoming a Jenga tower that collapses the moment one piece is changed. Here are the 5 SOLID principles with the clean JavaScript code examples.

### 1. Single Responsibility Principle (SRP)

**The Concept:** A class should have one, and only one, reason to change. In web applications, this usually means fixing "Fat Controllers."
**The Fix:** Move logic out of the controller and into Service classes or validation handlers.

```javascript
class InvoiceController {
    store(req, res, invoiceService) {
        return res.status(201).json(invoiceService.createInvoice(req.body));
    }
}
```

### 2. Open/Closed Principle (OCP)

**The Concept:** Software entities should be open for extension but closed for modification.
**The Fix:** Extend existing classes or packages to add functionality rather than editing the base code directly.

```javascript
import { InvoiceItem } from 'vendor-package';

class InvoiceItemExtended extends InvoiceItem {
    setDescription(description) {
        this.description = description;
        return this;
    }
}
```

### 3. Liskov Substitution Principle (LSP)

**The Concept:** Objects of a superclass should be replaceable with objects of its subclasses without breaking the application.
**The Fix:** Enforce predictable method structures and return types so subclasses maintain the contractual behavior.

```javascript
class DeveloperSalary {
    calculate(baseSalary, bonus = 0) {
        return baseSalary + bonus;
    }
}
```

### 4. Interface Segregation Principle (ISP)

**The Concept:** A client should never be forced to implement an interface that it doesn't use.
**The Fix:** Instead of one massive structure, compose functionality from small, specific compositions.

```javascript
const providesData = (state) => ({ getData: () => state.data });
const downloadable = (state) => ({ download: () => console.log(state.data) });

const createMonthlyReport = (data) => Object.assign({}, providesData({ data }), downloadable({ data }));
const createPreviewReport = (data) => Object.assign({}, providesData({ data }));

```

### 5. Dependency Inversion Principle (DIP)

**The Concept:** Depend on abstractions, not on concrete implementations.
**The Fix:** Pass dependencies into classes dynamically rather than hardcoding specific implementations internally.

```javascript
class PaymentController {
    constructor(gateway) {
        this.gateway = gateway;
    }

    process() {
        return this.gateway.charge(100);
    }
}
```

And in the application container setup:

```javascript
const paymentGateway = process.env.NODE_ENV === 'production' ? new StripeGateway() : new FakeGateway();
```

Hopefully these snippets help with the studies and work! Keeping code "SOLID" is basically the secret sauce to moving from a junior to a senior mindset. Let me know if there is a desire to dive deeper into any of these!

---

## SOLID Principles (Long Version, PHP and Laravel)

Hello guys! When you take a look at job ads for senior developers, Laravel, and PHP, you see SOLID principles mentioned quite a lot. So, this is an example: "understand SOLID principles." Another example of a job ad: "understanding of refactoring and SOLID principles." And another one: a lot of requirements, and SOLID is among them. So, SOLID is pretty much a requirement for senior developers.

But I see a problem that for Laravel specifically, I don't see many practical examples of how SOLID should be applied. So, I decided to shoot this video, which actually turned into a full course.

Like a month ago, I started this research on how to sum up SOLID in one YouTube video, and I realized that I cannot do it in one video. So, I turned it into a course which is now officially released. This video will be a summary of what is essential you need to know about SOLID principles with examples, as I wanted, but a short version. And if you want to dive deeper with even more examples, there's a course on my Teachable platform: "SOLID Code in Laravel." The link will be in the description below, and also I will talk about this course at the end of this video. For now, let's go to the basics and let's see what SOLID actually is and how you can apply it.

First, a bit of a disclaimer when doing the research on SOLID, which started from the Wikipedia page on the concept itself. There are five principles of SOLID. It's quite opinionated. So, these are core concepts, but they are transformed by various people in different languages, in different frameworks, in quite different ways. There are people who swear by SOLID, there are people who hate SOLID, and there are people in between. You may find a lot of different articles on SOLID on the web, so please filter all the information, including my own, through your lens, your situation, and apply it to your projects.

Now, let's get practical.

---

### S: Single Responsibility Principle

The first principle of SOLID is the letter S, which is the Single Responsibility Principle, and this is probably the one that you will use the most because it's the most practical. It says that every entity, every class, or every method should do only one job or have only one reason to change.

Probably the best example of that in Laravel is bloated controllers. I've been talking about that on this channel multiple times; I have a lot of videos on how to refactor controllers into some services or something. So, let's take a look at another example. For example, if you have a `store` method which takes care of a lot of things: it takes responsibility for validation, then some custom logic of calculating something (for example, getting the invoice number), then actually creating the record (which is fine), but then creating additional data based on some logic with another loop, with another attachment of many-to-many relationships, and only then redirecting. It's too much! And I've seen even worse examples in my career, so this example is totally not the worst.

Instead of doing all of that in the controller, the controller should be responsible for, well, controlling the situation: getting the parameters, calling whatever methods you want from external classes, and then returning the result or redirecting.

So, instead of this `store` method, I have another one, a better one. This `store` method is doing the same thing, but it's much shorter. The validation is in the form request class with the same rules. Then, the creation of all the records is in a service called `InvoiceService`, which also is doing the same thing but in a separate class—separation of concerns. You just put in the parameters. Those parameters may be in one array, but I've chosen to make them separate so it would be totally clear, because that `store` or `newInvoice` may be potentially called not from the controller only, maybe from a unit test or from an Artisan command in the future. So, you just call the service, get the result of the invoice, which you will use also in the redirect back of which invoice number it is. This is a better controller under the Single Responsibility Principle.

And even if we go one step further inside of that service, we can separate the concern of getting the next invoice number. So, even within the same method or within the same class, you can create a separate method or separate class, maybe for invoicing, of `getNextInvoiceNumber`, because this method of storing an invoice is not responsible for getting the invoice number. It's kind of against the Single Responsibility Principle, and having a separate method for that is often better.

---

### O: Open-Closed Principle

The second principle, the letter O, is the Open-Closed Principle, and it says that classes or entities should be closed for modification but open for extension. What does it actually mean?

The best example in Laravel is packages. Whatever is in vendor stays in vendor, and you cannot modify that, so it's closed for modification. But it's open for extension, and I will show you an example based on our own package of Laravel Invoices. All you need to do to generate that invoice: you specify the buyer, the seller, the invoice, the invoice items, and just call the stream. The result is this invoice, the PDF file on the screen.

But what if we want to change some description, for example, and add more parameters that packages don't support? You cannot edit the package, you cannot edit anything in vendor, but you can extend the classes of the package. So, for example, in our package, we have a class called `InvoiceItem`, and in `InvoiceItem`, there's a title, for example, but there's no description. What if, for example, you want to add to that invoice instead of just "Service 1", "Service 1" and then some description underneath that "Service 1"? So, you would want to have something like `InvoiceItem` title and some description, for example, like this. You cannot do that directly because the method doesn't exist.

But you can create your own class, and I've done exactly that. I just created a class in `app/Classes`—the folder could be whatever: `app/Services`, `app/Utilities`, whatever, that's your choice. It's just important to have the namespace right, and then you extend that `InvoiceItem` class from the package. Then you can do whatever. In my case, I define the description, I set the description, and then in my main controller, instead of doing `InvoiceItem`, I choose `InvoiceItemExtended` like this, and I add that to the app classes. Not sure why my PhpStorm underlines that, but it underlines the controller as well, so some weird settings are gone. But anyway, I create an invoice item from my own class which extends the vendor class, the package class, and then I can use description like this.

Then I can use that description in the Blade file where I show that item, and I have that already prepared. So, `$item->description` is available then, and then if I refresh that invoice, the description is here.

So, this is an example that you create packages which are closed for modification but open for extension. And if you create classes—not only in packages, if you create classes which should not be modified, like interfaces, for example, or some base classes—this would be an example of closed for modification but open for extension.

---

### L: Liskov Substitution Principle

The third principle, the letter L, is the Liskov Substitution Principle. Liskov is for the surname of Barbara Liskov, who created that principle, and it says that classes should be interchangeable. So, if you have two classes doing the same thing and implementing the same interface, for example, you need to be able to safely change one class with another without breaking your application, which basically means all the parameters, return types, and expected exceptions should be identical.

Let me show you an example. So, imagine you have an employee salary calculator. Here, I switched to Sublime Text from PhpStorm because Storm started to underline some weird stuff, and I'm not in the mood to fix that at the moment. So, let's see how we go with Sublime. Not sure, actually, is it better or worse? Shoot in the comments below, maybe Sublime is better, actually, to show the code in the future.

So, we have `Employee::all()` like in any controller. Then, in the `Employee` model, you have a calculator of salary with a `getSalaryAttribute`, and that calculator is actually depending on the class. There is an `employee_type` in the database, which then forms the class name of the salary calculator, and then there's a method in `DesignerSalaryCalculator`, for example, `calculate`. For example, a hypothetical example of salary depending on just the start date of that employee and, for example, some formula of the yearly salary of a designer. Then another class to calculate that formula for developers, or `DeveloperSalaryCalculator`, and those two classes implement the same `SalaryCalculatorInterface`, which says that every class of that interface should have one method, `calculate`. The parameter is `startDate` and the return should be a float.

But what if some conditions changed and we want to add some parameter to one of the classes? So, for example, for `DirectorSalaryCalculator`, you need some more parameters, like `bonus` for example. This kind of violates the Liskov Substitution Principle because this class cannot be easily substituted with another class because it has different parameters then.

So, what to do in that case? You have a few choices here. First choice is to add a default value, which means that even if that parameter doesn't exist for other classes, it will fall back to the default value and will not break the application. That's probably the most popular way.

But if you have some parameter which probably will be needed in the future for other classes, you may go to changing the interface. If that interface belongs to you—so it's not in vendor somewhere—you can add that `bonus` to the interface here as a parameter. But then you need to change all the other classes that implement that interface, so in `DesignerCalculator`, in `DeveloperCalculator`, and all the others, even if you don't use that bonus at this time for those classes. So, that is kind of a big refactoring, and it even goes a bit against the O letter of the SOLID principles, as the interface should be closed for modification. So, you need to modify the interface in really edge, rare cases in an ideal world.

But we all live in a non-ideal world, and requirements do change from a business point of view, so sometimes you need to refactor the class itself, and then the interface, and then other classes. But the best way to describe the Liskov principle—Liskov Substitution Principle—for Laravel is basically use type hints everywhere so you would have the same parameters and you wouldn't be surprised by something like passing a string instead of a float, or the other way around. Also, the return types of methods are really important. If the return type or parameter type is wrong, PHP would immediately flag the error and would not allow you to go to the buggy situation. So, the most practical thing you can learn from it: use type hints and return types everywhere, and use default values for the parameters that maybe are optional.

---

### I: Interface Segregation Principle

The letter I in the SOLID principle stands for the Interface Segregation Principle, or in a more human language, the Interface Separation Principle. It's used a lot in Laravel itself in the framework, but I will show you an example from my own demo project.

In Laravel, for example, you have various classes for various reports of invoices or whatever. The example is not really finished; it's more like structurally finished. So, you have `ReportByMonth`, and you have `ReportByProduct`, `ReportBySomethingElse`, and they all implement the `ReportInterface`. `ReportInterface` has the rule of two methods: `getData` and `downloadReport`, right?

But what if in the future there will be some report that doesn't get downloaded, it only gets the data visually? Then you would be forced to implement that `download` method even if you don't use it. One of the other definitions of that I letter in the principle is that a class should not implement the methods that it doesn't need. So, the typical violation of this I letter principle—Interface Segregation—is an interface with too many methods, like 10 methods, but actually the classes that implement that interface need only like five, and the other five would just throw an exception. I've seen people literally doing:

```php
public function functionName() {
    throw new Exception('This method doesn't exist for this case');
}

```

So, what if we have something like `ReportByProduct` that only gets the data? Again, not implemented, just a structural example, but it doesn't get the `download` method. For that, you would separate the interfaces.

Instead of having one `ReportInterface`, you would have separately `ReportDataInterface` with only the `getData` method, and then `ReportDownloadInterface` with only the `download` method. And then `ReportByMonth` would implement both of the interfaces like this. So, instead of implementing `ReportInterface`, you implement comma-separated `ReportDataInterface`, `ReportDownloadInterface`, and maybe something else. And then the other report would implement only the `ReportDataInterface` but not download.

In Laravel core, you may see quite a lot of small interfaces with one method, like `Jsonable`, `Htmlable`, and stuff like that, and Laravel classes or packages' classes may implement all of them comma-separated, or just one or two of them. So, this is the separation of interfaces, and each interface is responsible for their own small set of features.

---

### D: Dependency Inversion Principle

The letter D finally is the Dependency Inversion Principle, which says that an interface should not depend on the concrete implementation, or a class should not depend on the concrete implementation; instead, classes should depend on abstractions.

It actually is hard to understand, right? But let's take a look at a practical example. For example, you have a controller, the same scenario: `ReportByMonth`, and the parameter of that is the interface of the report, which may be resolved by different classes. For example, you have a default `ReportByMonth` class which implements that `ReportInterface`, but you may also have some testing `ReportByMonth` class which would implement `getData` and `download` in some kind of a different way—maybe get data from a different database or from a different source, maybe download with some fake downloader and not actually download.

So, you have something like this: `TestReportByMonth`. It's not implemented because it's kind of a structural, theoretical example, but that class also implements `ReportInterface`. And then in your controller, in some situations you want to use the main report, and in other situations the test report—for example, on a local environment or staging or production. And then in the controller, you pass not the class like `ReportByMonth` (something like this), but instead you pass the interface, and then that interface should be resolved somewhere else.

For example, an often case is in `AppServiceProvider` or another service provider, you choose: if the environment is local or staging, you resolve that `ReportInterface` with the `TestReportByMonth` class (with this one), otherwise with the main `ReportByMonth`. It allows you to not change the main controller if you have some other third class in the future. For example, you have, I don't know, `SqlServerReportByMonth` if you want to have a different database, then you just create that class which implements the same interface, so you don't change the controller at all. You just add your own class and add that here to the logic of how it would be resolved, in what situation that class should be used.

---

### SOLID in Everyday Life

After this short or not so short practical overview, do you understand those principles better? My guess is that for a lot of you, all of those interface stuff is quite theoretical and not really applicable in everyday smaller, typical Laravel projects. And you may be right.

I would argue personally that you need to know mostly two principles out of those SOLID in practical everyday life. First, the Single Responsibility Principle: it's mostly about bloated controllers—too big controllers—but not only that. If you have too big classes with too many methods, or if you have one method with like 100 lines of code, it may be separated into different methods and stuff like that. This is a really widely used principle of single responsibility. And also, the Liskov Substitution Principle, which in Laravel or in PHP actually comes down to: use type hints everywhere and return types everywhere, and try to follow your own rules, establish the rules of avoiding the surprises in the code of what it should be returning in which case.

All of the other principles are mostly about interfaces, which you would be using only if you have certain projects, certain project types like bigger projects which would actually have separate implementations of something, or if you would create packages, or if you would create your own frameworks like Laravel. So, if you need your code to be reusable by someone else, and you don't know that someone else—how would people as clients, as customers use your code—then your code needs to be following all those SOLID principles with interfaces and strict rules in order not for someone to break that code in their implementation of your interfaces.

In general, SOLID is not a one-time thing that you can apply; it's more about a way of thinking when coding. So, when coding, you need to constantly ask yourself two questions. First question: who and how will use that code in the future? So, imagine yourself in 6 to 12 months, imagine your colleague, imagine you hire a new developer—it may be a junior developer. Think about who would consume that code in the future, and it may be yourself. So, in your mind, talk to that future self and ask if that code will be still readable, maintainable, and easy to fix the bugs if they appear in that part of the code. So, that's question one: who and how will use that code? And question number two: what may change in the future? It may be a change from another developer or yourself, or it may be a business change. So, for example, if you're implementing PayPal payments, what if in the future you add Stripe, Paddle, or something like that? Is it worth it to create an interface or not? Maybe even talk to the stakeholders, to the clients—what do they expect to happen in the future? And then that may affect your current coding structure. So, second question: what may change in the future?

And finally, if we go back to those original job ads that I've shown you in the beginning of this video, those job ads talk about SOLID principles not because you need to apply all those five letters in the code. What they mostly expect from you is for your code to be solid, to stand the test of time, because it's probably a team working on that project and the project has a long-term vision. So, your code should not break like a Jenga tower if something is changed in the future, because business requirements change quite often, especially in fast-growing startups. And we have a lot of startups on the market these days; they constantly pivot in their direction, so your code should be stable but at the same time flexible enough, and that is partially described in those SOLID principles.

If you want to get even more practical, as mentioned in the beginning, I had to expand this video into a full course, which is published now on my Teachable platform. So, here you can see it's "SOLID Code in Laravel," and there are two ways to get this course. First, purchase it individually for $29 plus VAT if that's applicable to you, or you can purchase a yearly membership for all of my 20 courses at the moment, and in September I will launch one more with Flutter and API. So, if you want to get all of those, it's a better deal in my opinion to get the yearly membership for $99 per year plus VAT again.

Now, let's briefly take a look at what's inside of that course. So, in addition to explaining all of those letter principles with more examples—a few for each letter—then we'll take a look at open-source repositories where they apply those SOLID principles, also how to make your code solid. So, this was the video I was preparing for quite a lot of time: what are the tools that may help you to test if your code is solid or not, or what to refactor? I've chosen three tools with three open-source projects, and I will show you the results in this longer, 22-minute video. And then I will touch on some other related principles to SOLID, and also criticism of SOLID—why SOLID may be considered as an older approach to the architecture and what are the alternatives.

So, if you want to get deeper, the course is on laraveldaily.teachable.com. Here it is, as all my other courses, and by supporting those courses you actually support this YouTube channel as well, because the more courses I sell there, the more free time I have to shoot free videos here on YouTube.

And if you want to discuss anything about SOLID or you want to challenge my opinion on something—because, again, a lot of this stuff is opinionated—let's discuss in the comments, and see you guys in other videos!

---

## 10 Principles for Cleaner Code

### Guard Clauses and Early Returns

The first principle of clean code that I want to look at is avoiding unnecessary nesting and branching that just makes code super hard to follow.

We have code that checks if the user is null, if they have a subscription, and if they're over 18. If they are, we show the full version of whatever this is; otherwise, we show some child version. Then we have these `else` cases to throw an error saying the user needs a subscription or that the user is not found. But this whole thing is just sort of hard to follow. It's hard to tell what each `else` goes with because there's so many different `if` checks.

What we can do instead is try to avoid this nesting by reorganizing the code using **guard clauses**. Instead of saying `if (user != null)` and wrapping everything inside it, let's invert this to say:

```javascript
if (user == null) throw new Error("No user found");
```

What this does is, first of all, it means we don't need to nest anymore because everything after this line assumes there is a valid user. It also makes the error code go directly with its corresponding `if` check, so that it's not completely separated on the other side of a massive structural block.

Now we can do the exact same thing for the next check. We can say if the user has a subscription, but instead of checking `user.hasSubscription`, we want to do the inverse of it:

```javascript
if (!user.hasSubscription) throw new Error("Subscription required");
```

Now we just have the age verification code left. We can get rid of the nested `if` checks as well as all of those dangling `else` cases. For the age constraint, we can do something very similar by treating it as another opportunity to early return:

```javascript
if (user.age < 18) return showChildVersion();
showFullVersion();
```

By making this a return statement, we eliminate the need for an `else` block entirely. Once we get past all of these guard clauses, we can simply execute our default success logic. Now we have very easy-to-follow code that doesn't involve any deep nesting.

By the way, all of the principles in this video should for the most part apply to any programming language. They're based on real mistakes that I actually made early on, mistakes that I've seen my students making, and patterns that I've just seen a lot of junior developers struggle with.

---

### Eliminating Naming Ambiguity

Next, I want to talk about the idea of ambiguity in code and how we can avoid it.

Here we have a `checkPasswordLength` function that returns whether the password length is greater than or equal to this minimum password setting, which is six. There's actually a lot of ambiguity here even though it seems very simple.

First of all, we have a `MIN_PASSWORD` constant, but what does that mean if you just see the words `MIN_PASSWORD` used elsewhere in the codebase? Remember, when we consume this variable, we can't see the underlying implementation value unless we go search for that original definition. You can imagine there's a lot of code in between. We don't know what `MIN_PASSWORD` truly measures—is it the minimum character length of a password, or is it some other type of minimum constraints? Let's instead change this to be `MIN_PASSWORD_LENGTH`. That's going to make it explicitly clear that this constant represents a numeric threshold for characters.

Then we have this `checkPasswordLength` function. If you just saw this name invoked somewhere else, how would you know what it actually does? Is it throwing an error if the password is not long enough? Is it returning a boolean? And if it is returning a boolean, what does `true` mean and what does `false` mean? Does `true` mean it passed validation and is of the appropriate length, or does `true` mean it flagged an error and found a mistake?

What we want to do instead is simply rename this function to say `isPasswordLong Enough`. By doing this, first of all, we introduce the prefix `is`. The `is` prefix conventionally indicates that a function will return a boolean value. Second, asking `isPasswordLongEnough` self-documents exactly what `true` and `false` mean: `true` means that it matches or exceeds the required length, and `false` means that it's too short. These simple changes to the naming conventions make the application much less ambiguous, which makes it easier to maintain and far less error-prone down the line.

---

### Writing Self-Documenting Code vs. Over-Commenting

All right, so next you have this function to check if a number is prime. Just by looking at this block, you can probably recognize what the issue is: we are **over-commenting**. These comments are just getting in the way and actually making the code less readable.

For example, we have a comment saying `// Function to check if a number is prime`. But that just describes exactly what the function signature already says! It's essentially writing the exact same line of intent twice, so we don't need this; it's not adding any extra value.

Then we see a comment like `// Check if a number is less than two`. Again, that just translates the literal line of code below it into English. We don't need that comment, and we don't need the subsequent minor operational comments either.

However, look at this comment: `// At least one divisor must be less than the square root, so we can stop there`. This is actually an excellent comment because it explains **why** we are looping to `Math.sqrt(number)`. If you first looked at this mathematical optimization, it might not actually be all that obvious. I know the first time I saw a function for calculating a prime number and I encountered that optimization logic, I was actually a little bit confused by it; it took me a minute to fully understand why it worked. Having a comment to clarify more complicated algorithmic intent is a good thing.

But again, we don't need the repetitive comments that simply regurgitate what the syntax does. We can delete them entirely, including the final line at the bottom that states why we're returning true. Removing them makes the code much easier to actually scan and read.

In general, try to write **self-documenting code**—meaning code that is so simple, clean, and appropriately named that you don't need comments to explain what it is doing. Save your comments to explain the underlying business reasons or complex architectural logic that someone wouldn't be able to easily deduce just by looking at the syntax.

---

### Consistent Formatting and Code Style

Next, I want to talk about consistent formatting. You can see from this example here that we have some very glaring layout issues, but there are also some less obvious ones.

First of all, this indentation is completely inconsistent. Let's go ahead and fix that so that everything is indented to the same depth for the same scope level. In this case, everything should align neatly inside the main function body.

But then we also have some smaller structural discrepancies. For example, around this variable initialization, we have no spaces around the assignment operator, which adds an extra layer of visual friction and makes the code just a little bit less readable. These minor discrepancies really start to add up.

We're also being inconsistent by using `const` for one variable block but using `let` for another variable block nearby. Now, of course, there are times we want a constant and times we explicitly want a mutable variable, but there are plenty of times where it doesn't matter functionally at all. Generally, the rule is to prioritize consistency. The standard convention across the industry is actually to default to `const` everywhere unless you absolutely need to reassign that specific reference variable.

We also see an arbitrary mix of quotation marks. Here we use double quotes, here we use double quotes, but then here we use single quotes, and down here we're using a template literal string. It's totally fine to use template literals in some instances and standard quotes in others, but there's no reason to use all three approaches interchangeably for simple strings. If we are using a template literal down here to combine strings, we should probably use it uniformly instead of string concatenation:

```javascript
console.log(`User ${action} at ${date}`);
```

Generally speaking, utilizing native template strings is much cleaner than chaining addition operators for concatenation, but the single most important rule is simply being consistent across the codebase.

---

### The DRY (Don't Repeat Yourself) Principle

Next, I want to talk about the **DRY principle**, meaning *Don't Repeat Yourself*. To be completely clear, this does not mean that you should never duplicate a single line of syntax across your system, because that's not always realistic. What it actually means is that you shouldn't be repeating core **business logic**. The exact same structural logic should not exist in two different places for the exact same underlying purpose.

For example, here we have three separate functions: `logLogin()`, `logLogout()`, and `logSignup()`. There's just not a practical reason to maintain three different functions that all perform the exact same console writing operation. What we can do instead is consolidate them:

```javascript
function logAction(action) {
    const date = new Date();
    console.log(`User ${action} at ${date}`);
}
```

This is significantly cleaner. We can pass in the specific action string (like `"logged in"`, `"logged out"`, or `"signed up"`) as a parameter and eliminate those repetitive function definitions entirely.

If we ever want to modify the presentation format of our system logs in the future—for example, if we want to append extra telemetry information—we don't have to navigate through multiple distinct methods to change it. We can modify it a single time in this unified handler.

However, do exercise caution when applying this principle: you want to avoid introducing excessive **coupling**. You don't want to bind unrelated modules together so tightly that modifying one feature accidentally breaks an entirely separate area of the system. Be very intentional about when and where you choose to enforce the DRY principle.

---

### Failing Fast and Early

All right, so next I want to talk about the concept of **failing fast**, which simply means that whenever you detect a structural error or realize that your execution path needs to throw an exception or return early, you should execute that termination step as early as possible. This avoids processing a bunch of unnecessary operations.

For example, we have this `getUppercaseInput` function which accepts an input parameter, converts it to uppercase assuming it's a string, and then checks if the value was invalid or empty to throw an error.

What we can do here instead is pull all of our validation code directly to the top of the function signature. If the parameter is missing or structured incorrectly, we throw that error instantly before executing any transformations. If this were a more complex computation pipeline, throwing errors at the absolute threshold prevents wasting system resources on invalid execution states. This makes the code structure cleaner because once you pass the validation check, you can safely assume the data is correct without needing optional chaining or fallback checks littered throughout the remaining logic.

---

### Replacing Magic Numbers and Values

Next, I want to talk about the idea of **magic numbers** or, more generally, **magic values**. These are hardcoded values that appear suddenly in our source code without any context explaining what they signify. Usually, these present themselves as unexplained numbers or strings embedded directly into conditionals. If we assign these values to clearly named constants, the intent of the system becomes instantly transparent.

In this example, we check if a transaction type code equals `1`, and if it matches, we multiply the price by `1.1`. What this calculation actually represents is an applied tax adjustment, but that intent is hidden. Let's introduce clear descriptive constants:

```javascript
const TAXABLE_TRANSACTION_TYPE = 1;
const TAX_MULTIPLE = 1.1;

if (transaction.type === TAXABLE_TRANSACTION_TYPE) price *= TAX_MULTIPLE;
```

Depending on your architecture, using a formal Enum would be even better, but utilizing basic constants works wonders. This simple abstraction makes the routine so much easier to read, because even if you aren't inspecting the configuration values directly, looking at the code tells you exactly what the domain logic is doing.

---

### Side Effects and Single Responsibility

Okay, so now I have this function that calculates and updates some area element. We look at the calculation: it computes a new area value using `Math.PI * radius * radius`, assigns that result to an external variable (`area = newArea`), and then returns the value.

This function exhibits what we call **side effects**, meaning that running this routine modifies global state outside of its immediate functional scope. This is a practice we generally want to avoid. Additionally, this function is violating the **Single Responsibility Principle** by handling two entirely separate tasks: it calculates a geometric area based on a radius, *and* it orchestrates the structural update of an external state variable. You can almost always spot this architectural issue when a function name includes the word "and".

Instead of coupling these tasks, let's refactor it to be a **pure function**:

```javascript
function calculateArea(radius) {
    return Math.PI * radius * radius;
}
```

...or...

```javascript
const calculateArea = radius => Math.PI * radius * radius;
```

Now, `calculateArea` focuses entirely on computing a value without modifying anything outside itself. If we need to update our application state elsewhere, we handle that assignment explicitly using the clean return value:

```javascript
area = calculateArea(5);
```

This approach is significantly cleaner and makes your code predictable, highly testable, and modular.

---

### Readability over Cleverness

Next, let's look at two pieces of code that accomplish the exact same outcome. We have an array of numbers, and we have two alternative ways to filter out all the even values to capture the odd numbers and square them.

The first implementation utilizes a `reduce()` function. It loops through the collection, uses a bitwise AND operation (`number & 1`) to check if the value is odd, appends the squared value into a accumulating array structure, and returns the accumulator.

This code works perfectly fine and outputs the expected array sequence (`[1, 9, 25, 49, 81]`). However, a significantly more readable and maintainable approach is to chain standard `filter()` and `map()` arrays:

```javascript
const oddSquares = numbers.filter(number => number % 2 !== 0).map(number => number * number);
```

You might think, *"Oh, but utilizing a modulo operator (`%`) and chaining two separate loops is less computationally efficient than a single reduce loop with bitwise operations."* While that might seem true on paper, modern compilers—including the Just-In-Time (JIT) compilation pipelines inside engines like V8—optimize these standard array operations intensely under the hood, making the actual execution differences negligible.

More importantly, code legibility should almost always triumph over micro-performance optimizations. It is incredibly difficult for an engineer to look at obscure bitwise operations and instantly recognize their functional intent, whereas almost every developer understands exactly how a modulo remainder operator works.

As a general rule of thumb in your engineering career: if you ever catch yourself writing a complex block of code and thinking, *"Wow, everyone is going to be so impressed by how incredibly clever this logic is,"* it is almost certainly bad code. You do not want to be "clever" when writing production software. You want code that is completely straightforward and trivial to understand.

---

### Avoiding Premature Optimization

That sentiment leads right into our final example: **premature optimization**, which means making complex performance alterations to software architecture before you actually have data proving that those optimizations are necessary.

Here we have an extensive implementation of a Counting Sort algorithm. If you aren't familiar with it, Counting Sort is a specialized sorting routine that can out-perform traditional algorithms like Merge Sort, but it only works efficiently in specific contexts where you have a known, fixed range of potential integer values. In this small array example, our values are constrained between one and eight, so we can define a fixed minimum and maximum range.

While this counting algorithm is technically highly efficient for this dataset, guess what? It introduces a massive amount of verbose code that your team has to read, document, and maintain. It opens up a wide surface area for logic bugs. Furthermore, our sample array is tiny—sorting this collection using the native engine method is going to take virtually zero time regardless of the underlying algorithm.

Just use the native `array.sort()` method out of the box. You can profile your application performance down the road and implement custom algorithmic optimizations later if, and only if, that specific sorting operation is proven to be a legitimate bottleneck in production. Write clean code first, and optimize when you actually need it.

---

One thing that is always worth optimizing for, however, is having good mentorship in your life and in your engineering career. I have some specific insights on how that relationship should work, so if you're curious to learn more about that, you should watch this video next. Have a great day!

---

## 5 Rules to Write Better Code

I hate to break this to you, but if you're a new developer, it's likely that you're writing code that is sub-optimal or subpar. There are a lot of things you're doing that make your code very—let's call it—hard to read. It's a lot of messy code.

So, in this video, what I wanted to do with you guys is something a little different than my other videos and talk about five rules that you can apply today to instantly make your code a lot better. I'm going to use examples as well, so I want you to walk away feeling like you have some tangible things that you can use in your toolbelt. So, without any further ado, let's dive into it.

### Variable Names

The first rule that I'm going to recommend to you is to really think about having more descriptive names for your variables and your functions. It's very common for new developers, when they are creating a variable or creating a function, just to sort of throw a name on it. It makes sense to them in the moment, but the problem is that most names are just random, and they don't really think them through.

This really does matter. It really does make a big difference because later on—say the next day when you go to revisit your code, or the next week, or very commonly, maybe three months later—if you have random names for variables and functions, it's going to be a lot harder to parse through what the code is actually doing.

Let's look at an example here to really see what I mean. This right here is a digital clock app that one of my clients built early on when he was learning to code, and let's take a look at his actual code here as well.

One of the things that you'll notice, for example, is that there is a variable he's declared up top called `24`, and it's a boolean. Now, you may ask yourself, "What is 24?" And that's a really good question. I don't know, just looking at this. There's no context. What this 24 variable actually is, is that it's holding a value that is telling us whether it is in military time (which is 24 in this case) or if it's standard time—so, if it's 12-hour time, basically.

At the moment that this person created this variable, 24 made sense to them. But when someone else comes there, it may not make complete sense. There's no surefire name for every single variable, but in this case, what I would recommend naming it is something like `isMilitaryTime`. There are a couple of reasons why I name this `isMilitaryTime`. First of all, if a variable is a boolean, meaning there are only two options—a true or a false—then it's really good to prepend the variable name with `is`, because it can either be or it cannot be, right? In this case, `isMilitaryTime`. It's pretty clear that there probably is going to be a variable here that's going to hold a true or false, and then it's going to tell us whether we're currently in military time or in standard time. This is a really good example here.

Also, there's a variable here called `buttonPress`. Now, what you'll notice here is that what this variable is actually holding is a reference to a button in our HTML, because we're getting that by its ID and we're storing that in this variable called `buttonPress`. We really don't want to name this `buttonPress` because it just sounds very ambiguous. I'm not quite sure what that means. You can even see there's a comment above there, and it still doesn't really describe what's going on in there.

Instead, I would name this to what it is. So, I would probably name this the, you know, `militaryTimeToggleButton`. Although a lot of you guys are going to say, "That's such a long name, oh my gosh!" I don't mind long names. I mean, you could obviously shorten this; you could just say `militaryToggleButton` if that's a little bit better for you if you like something shorter. But the point is, you can really just name it for what it is, which is the military toggle button. So, this is a good example of just two things right there.

Beyond that, you also want to think carefully about function names, and this is where a lot of people go wrong. Function names, first of all, should contain a verb because when you call a function, when you invoke a function, you are doing something. It is not a noun; it is not something that just exists. So, you want to make sure you name it with a verb, but also describe what's going on inside of it.

Let's look at one more example here. You can see this function here down below what we had referenced before is called `update`. Now, just looking at it, what does `update` do? Well, I could look through this, and I can kind of see that we're basically getting the time here, we're formatting the time, and then we're displaying the date on the page. So, to me, this would really be not `update`—because `update` is a very general or generic name for a function. I would try to name it something more specific. The end result here is really that it's rendering the date on the page, so I would really just say `renderDate`.

I think that's more descriptive, and wherever we're using this—so, I think we're using this all the way at the very bottom here, you can see there's a `setInterval` that's updating this every one second—now you can see that we're calling the `renderDate` function. This is just another way to think about making a function name that's very specific to what's going on inside of it. So now, I know whenever it's being called somewhere else, I know exactly what's happening.

As far as getting better at variable and function naming, I would say go back to your previous projects. Go back to maybe one or two that you've built and look at the variable and function names. Do they make sense? Do they really describe what's going on inside them? If the answer is no, then try to rename them to something better. I think that's the best exercise you can have. It often takes months and months of practice of this to really get a good sense of it. I would even look at other people's code.

### Short Functions

The second rule that I recommend you follow is to keep your functions short. This is a mantra I repeat so many times to a lot of my clients because it's something that is not natural to think about, but you want to keep your functions very, very short. A good rule of thumb here is about 15 lines of code. Now, it's a rule of thumb; it's not a hard and fast rule. So, if you write more than that, it doesn't mean you're doing it wrong. If you write less than that, it doesn't mean you're doing it wrong as well.

But the keyword here is that your functions should do one thing and do it well. Now, there are a lot of reasons for this, but one of the best reasons I've found is that when you have many functions in your code and they all do one thing really well, it's easier to see what's going on because you have these well-named functions and they're just being called one at a time. Whereas, if you have one function that does everything inside of there, it takes a lot longer for your brain to sort of read through, scroll line by line, and see everything that's going on.

I find one of the best reasons to break out code into a function is just to give that block of code a name—a very descriptive name—and it encapsulates or abstracts away the details, meaning it makes all that code really simple to understand. So, instead of having to go through 10 lines of code to understand what's going on by reading line by line by line, you just read the function name and—boom—I got it. I know exactly what's happening. You do that all over the place in your code, and it instantly becomes more readable.

Let's look at an example really quick. Okay, so we're looking at that same clock app code. You can see we're looking at that `renderDate` function here that I changed the name of. If you look at this function here, it's breaking a bunch of rules. First of all, it's doing more than one thing. If you really look at it closely, we're getting the time, we're formatting the time here—really, this is the date and the time—and we're actually rendering the time on the page. Even though this says `formatTime`, this is not a very well-named function. This should actually be `renderTime`, which we're actually going to change.

So, it's not doing one thing and doing it well; it's doing a couple of different things. If we want to keep this true here, we want to just make this `renderDate`. We can, first of all, remove this `renderTime` function call and call it outside of the function, so that saves us a little bit of code. If we go down to where it was being called before, you can see `renderDate` is being called here. So, what we're going to do is we're actually going to create a callback function inside of here, and we're going to call the `renderTime` function and the `renderDate` function just like that. We're going to get rid of the comment here; it's a little bit unnecessary.

Now, keep in mind that we had three arguments being passed into `renderTime` there, as you can see, so we have to create those local variables so we can pass them in. Now, what's really cool is we can really shorten this up here by taking all of this outside of our function here. So, you see seconds, minutes, hours, months, day, and year, and we can just do that in one place outside of the function. So, we can take that here, we can place that right in here, and now we can pass all of that information as parameters: month, day, and year—something like that.

Now, if we go up to the very top here where we're using that, we can just pass that here as month, day, year—something like that. We can also probably just take these if statements out here and actually format that as well. Actually, I think we need to do all this here, format that there. You can see our renderDate function is now three lines of code because all it's doing is taking in the month, day, and year, and just basically displaying that. That's pretty good.

And we're going to take all that formatting we were doing and place it right here. I've got my code all messed up here; let's go ahead and format that. That looks a little bit better.

So now, our setInterval function has a lot more going on to it. We could do a lot more to simplify it, but at least these little functions for rendering the date and rendering the time are now simplified—at least the renderDate is; the renderTime needs some work as well. But you can get the basic idea here: if you have a function, it does one thing, does it well, and it should be a lot smaller than it was before.

All right, now before we go into the next rule, I just kindly ask: if you've enjoyed the video so far, definitely go down below and smash the like button. Also, hit the subscribe button as well.

### Abbreviations

The third rule that I recommend is actually to not use abbreviations for variables and function names. It can be very tempting to want to shorten down your variable name—like month to mon and second to sec—and that can make sense because, hey, that's really readable, right? The problem is that it is not a widely known abbreviation. So, while it makes sense in the moment that that's a good abbreviation for you, when you come back a week later—heck, even a day later or three months later—you may look at that and you'll just be like, "I'm not really sure what this is." And then you have to go look and track down what the meaning of that variable is and what that variable is holding.

Now, this triggers a lot of software developers who are in the field. I notice there's a lot of back-and-forth about this, and some people are like, "No, you should definitely use them." But I say only use abbreviations for common things—like things that are widely recognized. Like, if you're using the acronym http in your variable name, you don't have to type out hypertextTransferProtocol, for example. That's widely recognized.

But let's look at an example really quick just to give you an idea of what I mean. So, again, going back to our clock app here, this one's pretty easy. If we go back to where we are using these variables here for the minutes, the seconds, the hours, the months, and the days, you can see that sec, min, and mon—or second, minute, and month—are all abbreviated.

And while, again, this makes sense here in a lot of ways—it makes sense when you're declaring it—later on when you're using it, if you don't have this context for what sec is, this can be a little bit confusing. I'm not a big football fan or a college sports fan, but is sec the Southeastern Conference? Is min minimum, or is that minute? And mon, is that for "Hey, mon" or is this for Monday? Like, you don't really know.

Obviously, this is an example that doesn't really show in a real-world application how confusing it could be, but just to give you a sense: if you didn't have all this information here—so, if you just deleted that and this is all you had—it may not make a ton of sense. So, that's why I don't recommend using abbreviations.

### Comments

The fourth rule that I recommend is to use comments sparingly, and this may go against a lot of what you've heard. I know when I was a new developer, people told me, "Comment everything because you'll remember much more and you'll be able to figure out code a lot easier." But when I got into the workforce, I actually found that most of my coworkers didn't write any comments at all, and I was so confused. I was like, "I thought you were supposed to comment everything. I thought you'd get fired if you don't comment everything." But what they told me—my coworkers pretty much educated me on this—is that comments are actually more harm than good most times. At least, the way I see many people use them, because, number one, a lot of times they're just unnecessary and redundant. When you write a comment, you can easily just rename the function to describe what it's doing so you don't need a comment, or you can rename the variable so that it describes what it's containing so you don't have to write a comment.

Even beyond that, it really is distracting because when you are writing code, one thing you want to have is a very high signal-to-noise ratio, right? When you read a book, when you read your favorite novel, there's very little noise on the page. There's just a bunch of words; they're broken down into paragraphs. It's very easy to go through. Imagine if the author, instead, had scratched things out and had red pen where they didn't want to have certain sentences—there'd be too much going on for you to really be able to concentrate fully on what you're doing. So, that's one of the problems with comments: they add that distraction there that can actually pull you away from being able to read through your code.

And the last thing to keep in mind about comments is they are a huge liability in your code. So, say you add a description of a function above a function as a comment. Well, guess what? If anything changes inside that function, you have to remember to go up and change that comment as well, because that comment now needs to reflect the new changes. Well, does that always happen? I can tell you, in the real world, most developers will forget to do that. So now, this function that has a description above it, if you forget to update it, will now be describing the function in an incorrect manner. So, you have to keep that in mind.

Let's look quickly at that clock app and see some examples of comments and why they can be removed. So, going back to the top of the code here, you remember this `militaryToggleButton` that we renamed? Well, look at how this comment was a liability because we had said before that it was for button presses, and first of all, it wasn't even a very good name for a variable. We changed the name to `militaryToggleButton`. Now, there's really no reason for a comment because the variable name really describes very well what is inside of it, so that comment can be removed.

Now you can see we have a comment here called "main function for our render date". Well, we don't really need a comment here anymore because we described what's going on—we're rendering the date on the page—so we can remove that there.

Now you can see here, this was actually a really well-intentioned comment here because we're saying "function to switch from 24 to 12 hour time". Well, either this function name should describe what it's doing, or it's not good enough and we should change it, right? So, what do you think of `switch24`? I don't know, I could probably think of a million names, and there's no perfect name, but here I would actually say `toggleIsMilitaryTime`, or you could even just say `toggleMilitaryTime`, or you could say maybe `toggleClockType`, or whatever it is. I think that is much better. Right now, you can see this name is much more descriptive of what's going on inside the function, so that comment is not needed as well.

And then, of course, you can just sort of see here that `formatTime` function—same thing, we don't need a comment because the name is describing what's going on inside of it.

This one I love, by the way. This is the last one we'll cover here. Basically, this is an apology comment saying, you know, "I wrote this but I'm not really too sure about it." I do that all the time! I say this is probably the most valid comment I could think of because I like to leave notes for myself to improve it later. But even then, this is still probably something that we can do without, so I would just recommend to stay away from comments here unless they're really, really important and really describe something that can't be described in your code.  

### YAGNI (You Ain't Gonna Need It)

Now, the fifth rule I'm going to recommend for you is called YAGNI, or "You Ain't Gonna Need It." This comes up a lot with new developers and, actually, seasoned developers as well. It's more of something to keep in mind when you're building an application and when you're writing code as well.

What can often happen is, as you're writing code, you start to think of all these other possibilities of what the code you're writing may need in the future, right? So, a really quick and easy example: say you're building a calculator and you write a function where you're going to add two numbers together. It accepts two numbers as arguments and it returns the output or the sum of them. Well, if you're a really clever developer, you may think, "Well, why stop at that? Maybe we need to add three numbers together, or maybe at some point somebody's gonna need to add four or five or six numbers together. Maybe we should create functions for that."  

Now, the thing is, while this is really creative and I'm glad you're thinking outside the box, you're spending a lot of time on something that is really hypothetical. It happens to a lot of developers; they spend way too much time thinking about hypotheticals and things they may need to do.  

So, when it comes to YAGNI, you just want to make sure as you're developing your app that you're not working towards the hypothetical. Make sure you have clear ideas about what you want for outcomes for your code or outcomes for your application, and just work around that. Later on, if users may or may not decide to do this or that, it doesn't really matter. You just focus on what you know, or the minimum.  

Because what this is called is scope creep. When you start adding code for possibilities and different features that you want that weren't in the original plans, that's when a project that could take you two weeks may take you two months, or six months, or a year. I've seen it happen, and anyone who has been a software developer definitely knows what that's all about. So, that's YAGNI—just keep that in mind as well.  

All right guys, those are my five rules for writing better code. If you enjoyed the video, please let me know in the comments below. Also, if you're interested in a free, self-taught programmer study manual, I will leave a link in the description below of how you can download that. Other than that, thank you so much for watching. Peace out, everybody!

---

## Atomic Design (Code Splitting) and Partial Compound Design (Partial Code Merging)

When you look at **Atomic Design** (Atoms, Molecules, Organisms, Templates, Pages), it’s beautiful on paper. It makes our neat-freak developer brains incredibly happy. But in the real world—especially when building large-scale applications—strictly splitting every single piece into its own independent atomic folder can become a massive headache. You end up with a million tiny files, massive import chains, and honestly, a lot of bloated bundle sizes because tree-shaking tools can sometimes struggle with deeply nested, interconnected micro-components.

That’s where this **"Partial Compound Design"** or component "clumping" comes in. It’s a brilliant, pragmatic way to handle things. Instead of forcing every sub-component to be a globally reusable "Atom" you group non-reusable, context-specific sub-components right next to (or inside) the main component that actually uses them. The idea is to keep these components close together so that they are easier to find and use, while also making it easier to reason about the code and understand how it works.

Following these two in tandem is a great way to balance clean architecture with actual, real-world performance. You should always strive to write code that is easy to read, easy to understand, and easy to maintain. The key is not to sacrifice one for the other, but to find a balance between the two that works best for your specific situations. Let's look at how we can merge these two philosophies cleanly, without making our codebase look like a total disaster.

### The Strategy: "Atomic on the Outside, Compound on the Inside"

The best way to combine them is to use Atomic Design for your **global, truly reusable foundation**, and use Compound Design inside your **Organisms or Features** to clump the specific, one-off sub-components together. This gives your bundler (like Vite, Webpack, or Rollup) a much easier time tree-shaking because code that belongs together *stays* together, and if a major feature isn't used, the whole clump gets dropped instantly.

### How the Folder Structure Looks?

Instead of scattering a card's header, body, and button across atoms/ and molecules/, you keep them contained. Here is an example:

```text
src/
└── components/
    ├── atoms/                  # True primitives (Always reusable, highly tree-shakable)
    │   ├── Button.tsx
    │   └── Input.tsx
    │
    └── organisms/              # The "Clumped" Compound Components
        └── ProjectCard/        # Everything inside here is treated as a single unit
            ├── ProjectCard.tsx       # The main wrapper
            ├── ProjectHeader.tsx     # Non-reusable, specific sub-component
            ├── ProjectStats.tsx      # Non-reusable, specific sub-component
            └── index.ts              # Single entry point for clean imports
```

### The Code Implementation

Here is a complete, clean example using TypeScript and React.js/Next.js syntax to show how this works under the hood. We are exporting the sub-components attached to the main component object, making it incredibly clear to the bundler and other developers that they belong together. Here is an example:

```tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, ...props }) => {
    const baseStyle = "px-4 py-2 rounded font-medium transition-colors";
    const ifTrue = `${baseStyle} bg-blue-600 text-white hover:bg-blue-700`;
    const ifFalse = `${baseStyle} bg-gray-200 text-gray-800 hover:bg-gray-300`;
    const styles = variant === 'primary' ? ifTrue : ifFalse;

    return (
        <button className={styles} {...props}>
            {children}
        </button>
    );
};

interface CardProps {
    children: React.ReactNode;
}

const ProjectCardRoot: React.FC<CardProps> = ({ children }) => {
    return (
        <div className="p-6 bg-white rounded-lg shadow-md border border-gray-100 flex flex-col gap-4">
            {children}
        </div>
    );
};

interface HeaderProps {
    title: string;
    category: string;
}

const ProjectHeader: React.FC<HeaderProps> = ({ title, category }) => {
    return (
        <div>
            <span className="text-xs font-semibold text-blue-600">{category}</span>
            <h3 className="text-xl font-bold text-gray-900 mt-1">{title}</h3>
        </div>
    );
};

interface ContentProps {
    children: React.ReactNode;
}

const ProjectContent: React.FC<ContentProps> = ({ children }) => {
    return <div className="text-sm text-gray-600 leading-relaxed">{children}</div>;
};

export const ProjectCard = Object.assign(ProjectCardRoot, {
    Header: ProjectHeader,
    Content: ProjectContent,
});
```

### Why This Wins For Performance and Tree-Shaking?

* **Dead-Code Elimination:** If a specific page or route in your app doesn't import ProjectCard, your bundler knows with 100% certainty that it can completely drop ProjectCardRoot, ProjectHeader, and ProjectContent all at once. They aren't floating around in a generic atoms/ directory creating ghost references.

* **Encapsulation:** You don't pollute your global auto-complete or component registry with names like CardHeader or CardBody which might conflict with *other* card components you build later for a different feature.

* **Readability:** When you or your team look at the code, you instantly know how to use it just by looking at the parent component:

```tsx
<ProjectCard>
    <ProjectCard.Header title="Title" category="Category" />
    <ProjectCard.Content>Content</ProjectCard.Content>
    <Button variant="primary">Button</Button>
</ProjectCard>
```

It is the perfect middle ground. You keep the clear structural rules of Atomic Design for your global UI kit, but you remain practical and efficient by using Compound Design to clump your feature-specific components together. It keeps your bundle lean and your developer workflow fast.

---

## Use Hooks As A Last Resort in React.js

In the React world, it is incredibly easy to get excited about custom hooks and start extracting every little piece of logic into one. But this quote is telling you to hit the brakes.

Here is exactly what that means in plain, practical terms.

### 1. Don't Over-Engineer (The "Last Resort" Part)

When you are building a feature, the simplest place for your state and side effects is right inside the component using them.

Developers often create custom hooks way too early because they think, "Well, maybe I will need this somewhere else later." This quote argues that you should keep the logic inside the component until you are absolutely forced to move it out. Extracting logic too early creates a massive web of files that makes the codebase harder to read and navigate.

### 2. Wait for True Complexity (The "Specialized Parts" Part)

You should only move logic into a custom hook if that logic is complex, specialized, and doing some heavy lifting.

If you just have a couple of lines setting a boolean state for a modal, you do not need a `useModal` hook. Keep it simple. But if you have a complex sequence of API calls, event listeners, and local state management for something like a real-time chat connection, that is a specialized piece of code worthy of its own hook.

### 3. Prioritize Reusability and Flexibility

The ultimate goal of a custom hook should be to create a clean, flexible interface. It should take some inputs, do the heavy lifting behind the scenes, and return exactly what the components need, without forcing those components to care how the logic works.

### A Practical Example

Instead of creating a wrapper hook for a simple fetch request right out of the gate, you keep it inside the component.

```jsx
function UserProfile({ userId }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(`/api/users/${userId}`).then(res => res.json()).then(data => setUser(data));
    }, [userId]);

    return <div>{user?.name}</div>;
}
```

You only upgrade to a custom hook if you find yourself copying and pasting this exact logic across five different profile components, or if you need to add complex retry logic, caching, and error handling that would clutter the UI layout.

```jsx
function useUserData(userId) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(`/api/users/${userId}`).then(res => res.json()).then(data => setUser(data));
    }, [userId]);

    return user;
}
```

### Summary

Keep your code collocated (keep it where it is used) until the pain of duplication or the weight of complexity forces you to abstract it. Build it simple first, and only reach for custom hooks when you truly need that specialized flexibility!

---

## Use Comments as a Last Resort in Every Computer Language

Take this philosophy and ground it in pure, real-world pragmatism. It acknowledges that while "clean code" is the ultimate goal, we don't live in a perfect world. Let's look at what this means for our daily workflow as developers.

### 1. The "Last Resort" Mindset

When you treat comments as a last resort, it forces you to become a better developer. Your first instinct shouldn't be to write messy code and then write a paragraph explaining it. Your first instinct should be: *"How can I rename this variable, change this function structure, or use types so that the code speaks for itself?"*.

Think of it like a joke—if you have to explain the punchline, the joke didn't work. If you have to explain the code's basic mechanism, the code architecture didn't quite work.

### 2. The Reality Check: Accepting the "Unintuitive"

The second part of the quote is where the real-world experience kicks in. As much as we want beautiful, self-documenting code, we often hit walls due to external constraints. You might encounter situations that are fundamentally unintuitive:

* **Performance Hacks:** Sometimes, writing clean, elegant code is too slow for a high-traffic database query or a heavy loop. You might have to write a weird, optimized, looking-like-spaghetti workaround.
* **Quirky Third-Party Tools:** You might be integrating an external API that has bizarre rules—like requiring a random string format or sending back webhooks with inconsistent data payload structures.
* **Legacy Systems:** Dealing with an old system where you have to implement a "band-aid" fix because rewriting the whole core structure isn't an option.

In these exact moments, if another programmer looks at your clean-but-weird workaround, their immediate reaction might be: *"Wow, this is terrible, let me refactor it."* If they do that, they might break the system because they don't know about the hidden trap you uncovered.

### 3. Making it Human-Understandable

If you reach that "last resort" stage, the quote tells you to make the comment as clear and empathetic as possible. Don't just write a cryptic note like `// fixing the webhook bug`. That helps no one.

Instead, use that comment to bridge the gap. Explain the context, the constraint, or the exact reason things look weird:

* *"We have to use this specific array format because the API fails on standard JSON payloads."*
* *"Do not simplify this loop; doing so causes a memory leak on large datasets."*

### The Takeaway

This perfectly summarizes this: **if you feel like you need human language to describe your code, see if you can make your code more human first**. But when humans are forced to deal with messy, unintuitive systems, use clear human language to protect the next developer from falling into a trap. It's all about balance and saving those comments for when they truly bring value to the team!

---

## The SOLID Principles in Laravel

Okay, so let's start by learning about the first principle in the SOLID principles, and also maybe the most commonly used of the bunch: the **S**, which stands for the **Single Responsibility Principle (SRP)**. This principle states that a class should only have one reason to change, or one and only one responsibility. That means that a class should do one job and do it well.

Why does it matter? Well, if a class has only one responsibility, that means it is easier to maintain and update. Smaller classes are well-defined and simple to understand and test. The Single Responsibility Principle can also apply to methods or functions themselves, not necessarily the entire class.

So with that in mind, let's take a hands-on example of how we can implement this. I set up a simple example to demonstrate this. I made it as straightforward as possible because we don't need a very complicated example to illustrate this.

Suppose we have a form to add clients to our database. Here in the `store` function of my client controller, we have all the logic needed to store the client's data.

First, we validate the incoming data. Then, if that passes, we store the client data in the database. After that, we send an email notification to the client indicating that their account has been created, and then return a success message to the front end.

As you can see, the `store` method is now responsible for too many things besides just storing data in the database. It is also responsible for validating the data and sending the email.

Under the Single Responsibility Principle, however, this method should only do one thing, which is creating a record in the database.

So let's fix this to conform more closely to the Single Responsibility Principle.

First, let's refactor the validation logic. Instead of keeping your validation logic inside the controller, you can put it in its own dedicated class. To do that, open the terminal and create a Form Request class—for example, `CreateClientRequest`.

Inside this file, we'll move our validation logic there.

Let's go back to the controller, copy all of the validation logic, and move it into the rules array inside the newly created class. Also, don't forget to set authorization to `true` so the current user is allowed to make the request.

Now let's return to the controller. We can safely remove all of the validation logic from the `store` method. Then replace the generic `Request` parameter with the `CreateClientRequest` class.

Next, let's update the code to use `$request` directly, and convert the validated data into an array since the `create()` method accepts an array. Additionally, update the email reference to use the email property directly instead of accessing it through an array key.

The next thing we'll tackle is the email notification. Again, according to the Single Responsibility Principle, it doesn't belong in the `store` method.

Now, you could put this in a service class, but to keep things simple, let's move it into a trait.

In the `app` directory, create a new directory called `Concerns`. Inside this directory, create a new file called `ClientMailNotifier.php`.

Let's create a simple trait. GitHub Copilot already seems to know what we're doing, so let's accept its suggestion. Then import all the necessary classes and declare the required types.

Now that we have this trait, our mail notifier becomes more reusable instead of being confined to the `store` method.

By the way, this is the email Markdown template that we will send. It contains only a simple message.

Let's go back to the client controller and use the trait. At the top of the file, include the trait and make sure it is properly imported.

Now, instead of directly sending the email in the `store` method, we'll delegate that responsibility to the mail notifier. We'll call something like `notifyClient()` and pass the client's email address.

Now we're almost finished.

As you can see, the `store` method is significantly cleaner and improved. It is now solely responsible for saving the client's data to the database and no longer has to handle validation logic.

You might say, "Sure, we moved the validation logic to its own class, but the email notification is still being called from here. The `store` method is still responsible for sending the email."

While it might seem that way, that's not actually the case.

The `store` method is not the one sending the email. Instead, we outsourced that responsibility to the trait we created. The `store` method is merely calling the trait and instructing the notifier to send the confirmation email to the client.

It doesn't need to know what's happening inside the `notifyClient()` function.

It's like saying:

> "Hey, Mr. NotifyClient function, please send a confirmation email to the client on my behalf."

You could also create a responder class to make the response logic more reusable, but I think you get the idea.

Everything looks good, so let's test it.

Before we do that, I'm going to run a queue worker because I've placed the email notification into a queue for background processing. It's just a habit of mine.

The queue worker is running, so let's test it out.

I'll open the Network tab to inspect the request. If I click Submit without entering any details, the validation logic still works. We can see the validation error messages.

Now let's try filling out the form fields.

As you can see, the request succeeds.

Let's check the queue logs. The queue worker picked up the job and sent the email.

I'll check the email using MailPit, which I'm using as my email testing tool.

And there it is.

Cool—it works.

I just want to quickly mention that this is a hypothetical example. In a real-world scenario, you would probably wrap this logic in a `try-catch` block to handle exceptions that might occur.

I'll leave that part out for now, but you get the point.

That wraps up the Single Responsibility Principle.

Now let's move on to the **O** in SOLID, which stands for the **Open/Closed Principle (OCP)**.

The Open/Closed Principle states that classes, modules, or functions should be **open for extension but closed for modification**.

Why does this matter?

This principle promotes the ability to add new features, behaviors, or implementations to an existing class or function without altering the existing code.

As a result, it reduces the risk of introducing bugs or breaking existing functionality when adding new features.

Let's look at a practical example.

Suppose we have an application that accepts payments. Imagine your application currently uses Stripe to process online payments.

Inside the payment controller, you have a `charge()` function containing all of the logic required to process payments through Stripe.

For simplicity, let's assume this is where the payment logic lives.

If we test it in the browser by clicking the Pay button and inspecting the request, we receive the message:

> Payment processed by Stripe.

Everything works.

But what happens if your company later decides to support another payment processor, such as Paddle or PayPal?

The current implementation is specifically designed for Stripe.

I've seen developers handle this by adding conditional checks to determine which processor to use, or by creating additional methods such as `paddleCharge()`.

The problem is that this makes the code harder to maintain and more prone to bugs.

This violates the Open/Closed Principle because the payment-processing function must be modified every time a new payment processor is added.

To fix this, we separate the extensible behavior behind an interface.

And when I say interface, I mean a PHP interface—not a user interface.

Create a new interface under the `Contracts` directory called `PaymentProcessor.php`.

Inside the interface, define a method called `pay()` that accepts an amount.

This interface acts as a contract.

Any class implementing this interface must provide a `pay()` method with the same signature.

If a class fails to implement it, PHP will throw an error.

Now let's create a service class called `StripePaymentProcessor.php`.

This class implements the `PaymentProcessor` interface.

The editor will immediately warn us that we need to implement the `pay()` method.

Inside the `pay()` method is where you would place the Stripe-specific payment logic.

For this example, we'll simply return `true`.

Next, create a `PaymentService` class.

This class will contain a `process()` method responsible for handling payment processing.

We'll inject a payment processor into the constructor and store it as a protected property.

Then inside the `process()` method, we'll delegate the actual payment processing to whatever payment processor implementation is provided.

In other words, the service doesn't care whether it's Stripe, Paddle, or PayPal.

Now let's return to the controller.

We'll create a simple configuration file called `payment.php` and allow the active payment processor to be defined through an environment variable.

Using a `match` expression, we can resolve the correct payment processor class.

If the configured processor is Stripe, we'll use the Stripe implementation.

Then we instantiate the `PaymentService` and call its `process()` method.

Testing it again shows:

> Payment processed by Stripe.

Now suppose we need to add Paddle support.

All we need to do is create a new class called `PaddlePaymentProcessor.php`.

We can copy the Stripe implementation, rename the class, and replace the payment logic with Paddle-specific code.

Then we add Paddle as an option in the `match` expression.

That's it.

After changing the environment variable from Stripe to Paddle, the application immediately begins using Paddle.

Switching back to Stripe works just as easily.

The benefits should be clear.

Each class focuses on its own responsibility.

Adding support for a new payment processor doesn't require modifying existing payment processor classes.

You simply create a new implementation and plug it in.

The `PaymentService` never changes.

This approach adheres to the Open/Closed Principle because it allows the application to be extended without modifying existing, working code.

Next, let's move on to the **L** in SOLID, which stands for the **Liskov Substitution Principle (LSP)**.

The Liskov Substitution Principle, introduced by **Barbara Liskov**, states that objects of a superclass or interface should be replaceable with objects of any subclass without breaking the application's functionality.

In simpler terms, subclasses must be interchangeable.

Let's look at a simple example.

Imagine we are building a feature that displays user information fetched from an external API.

We'll create an interface called `UserFetcherAPI` with a method called `fetch()`.

Next, create a class called `TwitterAPI` that implements this interface.

Inside the `fetch()` method, we fetch user data and return an associative array containing user information.

In the controller, we instantiate `TwitterAPI`, call `fetch()`, and return the result as JSON.

Testing it in the browser shows the expected user data.

Now let's say we need to support GitHub as well.

We can create a `GitHubAPI` class that implements the same interface and provides its own implementation of `fetch()`.

After swapping `TwitterAPI` with `GitHubAPI`, everything still works.

This follows the Liskov Substitution Principle because the two implementations are interchangeable.

Now let's intentionally violate the principle.

Suppose the `GitHubAPI` class returns a string instead of an associative array.

The request still succeeds, but the frontend suddenly stops displaying the user information because it expects an object.

This happens because the two implementations are no longer interchangeable.

One returns an array, while the other returns a string.

This violates LSP.

A common sign of an LSP violation is when you find yourself writing special-case checks such as:

```php
if (is_string($result)) {
    ...
}
```

Whenever you need conditional logic to compensate for inconsistent implementations, it may indicate a violation of LSP.

To fix this, subclasses must maintain consistent return types and behavior.

Switching from one implementation to another should never cause unexpected behavior.

Laravel itself follows this principle in many places.

For example, Laravel allows you to switch email drivers such as SMTP, Mailgun, and Resend by updating environment variables.

Likewise, you can switch database drivers such as SQLite, MySQL, MariaDB, and PostgreSQL through configuration.

The application continues to work because each implementation adheres to the same expected contracts.

Next comes the **I** in SOLID: the **Interface Segregation Principle (ISP)**.

The Interface Segregation Principle states:

> No client should be forced to depend on methods it does not use.

In simpler terms, large interfaces should be split into smaller, more focused ones.

Imagine a `UserManagementInterface` containing methods for fetching users as well as methods for granting and revoking permissions.

A `UserController` implementing this interface would be forced to implement every method, even those unrelated to its actual responsibilities.

This violates ISP.

To fix it, create a separate interface dedicated to permission management.

For example:

* `UserFetcherInterface`
* `UserPermissionManagerInterface`

The `UserController` can implement the user-fetching contract, while a dedicated `UserPermissionService` can implement the permission-management contract.

This keeps responsibilities separated and prevents classes from being forced to implement functionality they don't need.

Smaller, focused interfaces lead to cleaner, more maintainable code and also support the Single Responsibility Principle.

Finally, let's discuss the **D** in SOLID: the **Dependency Inversion Principle (DIP)**.

The Dependency Inversion Principle states:

> High-level modules should not depend on low-level modules. Both should depend on abstractions.

Think of it this way:

Instead of having your controller depend directly on a concrete class such as `StripePaymentGateway`, it should depend on an interface such as `PaymentGatewayInterface`.

Create a `PaymentGatewayInterface` with a `charge()` method.

Then have classes like `StripePaymentGateway` and `PayPalPaymentGateway` implement this interface.

Inside the controller, inject the interface rather than a specific implementation.

At this point, Laravel will throw an error because interfaces cannot be instantiated directly.

To solve this, bind the interface to a concrete implementation inside the service container, typically in `AppServiceProvider`.

For example:

```php
$this->app->bind(
    PaymentGatewayInterface::class,
    StripePaymentGateway::class
);
```

Now Laravel knows which implementation to inject. Later, if you want to switch from Stripe to PayPal, simply change the binding:

```php
$this->app->bind(
    PaymentGatewayInterface::class,
    PayPalPaymentGateway::class
);
```

No controller code needs to change. The controller remains focused on the business logic while the low-level implementation details are handled elsewhere. That is the essence of Dependency Inversion. The high-level module depends on an abstraction, not a concrete implementation. This makes the system more flexible, testable, and maintainable. That brings us to the end of the SOLID principles. I understand that absorbing all of these concepts at once can be challenging, and that's completely normal. Applying them in real-world applications is not always as straightforward as the simple examples shown here. However, I hope this gives you a solid starting point for writing cleaner, more maintainable, and more efficient code. That's it. Thank you for watching.

---

## Organizing Folder Structure in the Better Way

Coming up with the perfect folder structure is incredibly difficult, but in this video I'm going to show you a folder structure that not only makes your code easier to maintain and work with, but also makes it more enjoyable. And it works for anything, whether it's web development, game development, desktop development, it doesn't matter. Language, framework, nothing matters at all. And I'm going to be going through a bunch of different diagrams to show you exactly how all of this works between the different folders and files. I'm going to also show you the comparison between a real-world project that went from using one version of the file system to the new and improved version of the file system so you can compare and contrast them. And I'm even going to go over an ESLint config that you can set up that'll enforce these folder and file structures so that you can guarantee that no matter how many people are on your team, that all of it's going to conform within this folder structure, and it's going to make working on all of your projects so much more enjoyable.

Welcome back to Web Dev Simplified. My name is Kyle, and my job is to simplify the web for you so you can start building your dream project sooner. And I know I made a pretty bold claim, but by the end of this video I guarantee you're going to believe me. So to get started, I want to go over what a very simple application folder and file structure would look like so we can start to see some of the flaws that are inherent with it. So for this simple application, it's just a single page where we have a to-do list at the top, and we have a form for creating a new to-do at the very bottom. Relatively straightforward. If we try to examine what that actually looks like in the code a little bit more, you can see here I have the exact same application on the right, but I've kind of broken apart what all the different things are. So we have a to-do form component and a to-do list component. Those are just rendering those two parts of our application. Then these components interact with other things. For example, our to-do form needs some way to save a to-do. And in order to save a to-do, we need to interact with our database, and we need to build to get what user this is saving for the to-do for. So that way we know, hey, this is user A's to-do versus user B's to-do. Same thing with our to-do list, we need to build to get all of our different to-dos, which requires us to get the user so we know which to-dos are we going to get, and of course interacting with the database. So even just a very simple page like this has quite a few moving pieces that interact together. And overall, our folder structure probably looks something like this. This is more of like a Next.js way of doing the folder structure, but it doesn't matter what framework or anything you're using for this video. All of it will apply. This is just a general example. We have an app which includes like our main page, a component for our different components, our database, and then our action for doing our saving of our to-do, and things like getting our to-do, and getting our user. Those are pretty much just baked into either these individual components or this app because in a smaller application, it's very common to put things like this directly in the page.

Now, if we go ahead and we just add a slight modification to our code by adding in some permissions, for example, can the user create this to-do or not, we now complicate things even further cuz this can create to-do needs to access our database, it needs to be able to access our user to figure out which user we're doing this for, and then whenever we need to get our to-dos, or we need to save our to-dos, or we need to do our to-do form, we obviously need to access this can create to-do because we need to make sure we check it before we save. We also need to make sure we check it so we know if we render this to-do form or not. And when it comes to our file system, all we really do is we add one single file here for our permissions, but you can see a lot of different connections are being added between all the different pieces of our application. And this is again for a very simple application, but it's already starting to get quite complex.

If we go even a step further, and all we do is we add a single delete button onto our to-dos, we've now massively increased the complexity again because now we have a brand new component. This brand new component needs to have another action that it can do, which of course needs to interact with different permissions, which needs to interact with the user, which needs to interact with the database. Again, it gets very complicated. We have all this additional stuff at the top that we're adding on. If we look at our file structure, really all we're doing is we're adding a single new component, and we're adding some actions into here, and maybe adding some permissions to this file, but overall, our folder structure is still relatively tight and small, which is nice and easy to work with. Our graph of how things interact is starting to get quite complex, but again, our folder structure is relatively simple.

Now, when we start to add more and more features into our application, so for example, instead of just having to-dos, now let's say that we want to be able to list our users, we want to list out products, we want to be able to list out sales, have different charts on on page. Now, this components folder or this actions folder, this permissions folder, they're going to have hundreds of different files in them to handle our to-dos, our users, our permissions, our actions, our sales, everything that we can do in our application. These folders are going to get massive. If we kind of look at what that looks like, here's a very simple example. An app folder is kind of denoting like the main part of our application in Next.js. This is just like the app folder. We have a lib folder, an API folder, database folder, components folder, and utils folder. These are like the parent-level folders in our application. These are very common to see across pretty much any application. We have different data access implementations, different utilities, different things for rendering out like UI, and different libraries we're interacting with. The important thing to understand though is in a general application, when you have a folder structure that looks like this, every single one of these folders is then going to be broken down into individual parts because inside of our, you know, for database for example, we're going to have a database for accessing like global things, for dealing with our products, dealing with our users, dealing with sales, and every single thing else that we can do in our application. Same thing with components. We're going to have like navbar components in a global section. We're going to have like product list views inside of this product section. We're going to have some charts for our sales. All of those are going to fall within this components folder. And maybe we break it up by having a sales folder that puts all our sales stuff, and a users folder that puts all our users stuff. But again, it gets very complicated because now all of your stuff for all these different components is inside of this one single folder. The thing that also gets complicated about this is it's very common for, you know what? Okay, my users folder is going to access something from my products folder, or my sales folder is going to access something from my users folder. So, now we have dependencies going back and forth between all of these different folders, and it becomes quite complicated to deal with.

To show you kind of an example of what this looks like, I'm going to bring over a real-world project. This is a project I actually have a video coming out on very soon on my channel. It's going to be like 7 hours long. It's super long. But anyway, this is a real-world project, and as you can see, we have a app folder. This is Next.js, you know, so we have all of our different app routing related stuff inside of here. We have a components folder, and as you can see, inside of here, we have different components for like handling permissions. We have things for like this required label icon, which is a very global kind of component. We have things like our brand logo in this banner. This banner is a very not global thing. It sounds global, but it's very much not. So, we have some global things and non-global things mixed inside of here. Same thing if we go down a little ways, we have the schema section where we have a schema for all of our different products. And again, if we had lots of forms, this would be much larger. Same thing with our server. We have different actions for our products and our stripe. And for our database, we have different folders or different files for interacting with all of the different parts of our database. But again, all of this is in one folder. If we had 20 different tables in our database, we'd now have 20 plus different files inside of this individual folder. And if we look at our app folder here, this even gets worse because now inside my dashboard, I have a bunch of different components. And if we look at these components, for example, this component add site product model, this deals with our products. This down here for our product grid deals with our product. If we look inside of our charts, these are all like sales analytics charts. They don't have anything to do with our product. So, all these charts are completely separate. They're dealing with analytics. Same thing here with forms. We have forms for different things across our entire application. So, there's a lot of spots in our application where we're sharing things that are unrelated to each other. For example, our products is shared with our charts, which is shared with our forms. And some of these things are related, some of them aren't. We even have things like this page with back button, which is like a global component that our entire application uses, all mixed in and all referencing each other back and forth. It gets incredibly complicated to deal with.

If we go back real quick to the kind of diagram that I have, this is the problem that we're running into. We essentially have everything stored in every single folder, which is difficult to deal with. This is actually why when you're first starting out with a project, it's really enjoyable to work on because everything is really simple. Because instead of having users and sales and all this and global stuff, you just have products and some global things. And it's really nice because it's super simple. You can just look at the products and understand everything that's going on. Well, then you add in some users. And okay, you only have two things. It's still not that complicated. All of a sudden, 10 developers and 3 years later, you have 50 different things inside of every single folder, and it becomes incredibly difficult to deal with. Because now if you want to deal with a product, you also have to think about users, sales, etc., the global, every single other component you have because they're all stored in the exact same place. This is why we have a tendency to want to refactor things because the complexity of our application grows to be too large and we decide let's refactor it because that allows you to start from square one when it was simple, when you had just one thing or two things to work with.

So, this folder structure that I want to push you towards actually keeps a lot of the ability to have like one or two things that you deal with at a time while not having to worry about the blow of all the other things in your application. So, it makes working on these large applications more enjoyable and it's easier to refactor because you only have to worry about one thing instead of a hundred things at the same time.

So, let's take a look at what this looks like. First of all, you may look at this and think wow, this is actually more complex but in reality this is a much simpler folder system than the one I had over here. And the way that I've color coded things is green stands for like individual features and blue stands for things your entire application uses. So, if we come back over here, you can see that this features folder is the only new thing that I added and this feature folder has essentially a folder inside of it for every single thing we interact with. So, for each feature we have. So, products, users, sales, anything else that your application has, it'll have one folder inside of here for each individual feature. Authentication may be another one you throw inside of here. And then inside of each of those folders, we essentially just repeat the exact same file structure that we have out here. So, you'll notice that the file structure outside of here is pretty much exactly the same. None of that has changed between these two versions but the major difference is that now all of these are color coded as blue and as I said, blue means global. So, the only thing that is inside of these lib API, database folders and so on are the global inner things that are shared across our entire application. So, for example, if you have different formatters or maybe just the root for accessing your database or maybe you have a component that's like a nav bar that's used everywhere across your application. These are things that you're going to put inside of these folders here. But if something is specific to a feature such as a product grid, you put that inside the products components folder or maybe it's a adding product database function, you put that inside of the database folder for your products. Also, an important thing about this is your app folder, whatever your main piece of code is, shouldn't have anything related to individual features. For example, our like product page that we have, all it should do is just render out components from this product features folder. It shouldn't have a bunch of things inside of it on its own for dealing with products. All of that should be inside of our products feature folder. And by doing this, we make our application much easier to work with because now all we have to worry about when we're dealing with our products is this one single folder right here. We can ignore everything else in our application because we know that each feature that we have in our application is entirely independent from all of the other features. And that's what all those really fancy ESLint rules are going to do for us. It's going to guarantee that everything inside of this products folder is not going to be referenced anywhere else outside of it except for inside of our application. That means that if we're working on our products, we never have to think about our users at all because they are not able to reference each other. Nothing in our products will ever affect this users folder.

And the way that we're able to do that is by thinking about the data flow inside of our application. And this is the final diagram that I want to show you. Again, I've broken everything up. Blue is our like shared folders. Green is going to be our features, and red is anything dealing with our application. And you notice in our shared folder, we have the root level lib, API, database, components, and utils. Those are the exact same folders that we saw right here. Inside of our app, we're going to have different things for like dealing with our product pages, login, user settings. Inside of like a Next.js context, this is just the pages of our application. But if you were thinking about doing like desktop development, this could be maybe the different pages inside of your desktop application. It doesn't really matter what you're using for developing. This is just like the main core of your application. And then finally, we have each of the individual features inside this green section. And these arrows are just referencing how the data flows. So, for example, our shared folder can never access any of the data inside of our app or inside of the features because there's no arrows pointing to our shared folder. So, to be able to access data, you're essentially saying that you need to have an arrow pointing toward you. So, our shared folder cannot access any data anywhere else. That means we know that it's going to be entirely separate from everything else. Our features, for example, though, they have an arrow pointing into them from the shared. That means our features can access data from this shared folder. So, for example, if we have a formatter inside of our utils, we can use that inside of our features folder. While our app, on the other hand, can use everything from our features, and it can use everything from our shared folder. So, essentially, it allows us to glue together all the different building blocks we have from our features and from our shared folder to create the UI for our application that we have or whatever other thing that you're building.

So, let me show you what that actually looks like in the exact same project, and then we'll compare them side by side. So, here is the code using the more feature-based way of doing things. And you can see immediately inside my source, I have a features folder that has a folder for all of the different features of my app. So, let's say we go into the products folder, you can see inside of here I have a components folder, a schemas folder, and a server folder. It essentially maps one-to-one to the folder structure I have out here, but obviously, if I don't have anything related to my data, I don't have a folder for that inside of my products. So, I'm only putting folders inside of here for the actual things that I interact with. For example, my analytics only has components and server code, my subscriptions only has some server code, and my users again only has some server code inside of it. So, relatively bare-bones. And inside of here, I have all the different things for relating to my product. So, all the different forms for my product, all the different components for my product, and so on. And you'll actually notice immediately if we go into our app here and into our dashboard, you'll remember that there was a bunch of components inside of here. There was an underscore components folder. That's entirely gone in this example because all of those different components have been moved directly into the individual features that they deal with. This makes your code so much easier to work with because now if you want to modify something that deals with the product, you just go to this products folder and everything is going to be right there. While in the old way of doing things, you would need to modify a bunch of different files across a bunch of different folders, and who knows where else those files are being used.

So, let's take a really quick look at a side-by-side comparison between the two. On the left, I have the original way of doing things, and on the right I have the features way. And the first thing you'll notice is there's actually less folders in the features way, and that's because I was able to remove quite a few folders. For example, this entire server folder with all this database and actions related stuff was completely removed because I was able to put those all into their individual features. Same thing with the schemas folder. This was again moved directly into the feature related to it. So, I was able to actually remove folders from this particular section, which is really nice. Another huge benefit is obviously inside this components folder here I have more this time inside of here, and that's mostly just because I removed some of the components from our application. For example, in this marketing section I have quite a few components that are being shared. I no longer have those inside there cuz I want my app to purely just be about the actual pages, and then those pages glued together each of my individual components. So, for example, if I were to open up one of these different pages inside my app, let's go into the just the products view page. This is going to be a list of all of our different products, and if I just make this a little bit bigger so it's easier to see, move my camera out of the way for you. We can scroll down here and take a look. This is very simple code. We're using this get products function, which is coming from our products feature. You can see we have a bunch of different code being imported from this at features for our different product. So, we have get products, which is coming from our products folder. We have the no products, which is coming from our product feature. We have this product grid, which again is coming from our product feature. So, really all I'm doing is just gluing together a bunch of different features from our product folder. This is very nice in comparison to the old way of doing this. If I bring this over and I open up that exact same page, so we'll go to our dashboard, we'll go to our products, and we'll go to the page. You'll notice I still have all my stuff broken down into components. The actual code inside of here is identical, but the main difference is where I'm getting those components from. See here my get products is coming from this server folder, the global server folder. For example, my no products, this is coming from that underscore components, you can see. And same thing with the product grid. So, they're coming from different locations. It makes it harder to track and harder to keep track of where is all my product related code because it now it's spread throughout my entire application. So, the nice thing about this is the actual code inside of every single one of these components and so on, all the different pages that I have, it's identical. I didn't change any of the code between these two. It's just where I stored the files, that's the only thing that's different, and it makes my code so much easier to work with.

So, let's go ahead and actually look at this one in a more full-screen light, so we can really examine what's going on. Now, you remember that I talked about how I wanted to have that one-way data flow, where, for example, all of my shared components would only interact by being passed to my app or to individual features, and my features couldn't interact with other features or pull in things from my app. And that is something that we can enforce using ESLint. So, let me pull up this ESLint, and we can actually see exactly what this ESLint rule is doing. So, for this, I'm actually using a particular library inside of ESLint, a plugin. This is the ESLint boundaries plugin. If I open up my `package.json`, we can actually see exactly what this plugin is. We'll just scroll down a little ways till we get to our plugins. You can see ESLint plugin boundaries. This is the exact plugin that I'm using for managing all of these different things. There's also some import-related plugins you can use that do similar things, and in conjunction, you can use both of them if you want. But in our case, I'm only using this boundaries plugin for everything that you're seeing here. So, this boundaries plugin, what it allows you to do is allows you to set different categories for your code. So, I'm saying only deal with the core code inside my source folder, cuz that's really all the code that I care about enforcing all these rules on. And then you have this section called elements. And this specifies all of the different categories of your code. So, I have a few different categories. For example, I have a shared category, and you can see that's all of my main shared folders, my components folder, data, drizzle, hooks, lib, server. Everything that is in my application that is shared across everything, the global code, has this tag of shared being applied to it. Then I have this feature tag, and the feature tag is really just all the code inside of that features folder. Now, I'm also trying to capture what the folder name is, so this feature name corresponds with the exact name of the folder. So, is it analytics, products, subscriptions, users, and so on. So, I'm able to determine is this a feature, and which feature is it? That's just something fancy that I'm doing. Then finally, I have my application folder. This is just anything inside of my app file. And again, I'm determining the file name here for some fancy stuff later on. You really don't have to worry about it though. Just everything in my app folder is being labeled as an app. And then, finally, I have some things like this middleware file and this task folder that I never want to have be imported anywhere else in my application. So, I put these in their own separate category called never import, just so I know that I never import these into anything else.

Then, the important rules down here are as follows. So, the very first rule is the no unknown rule and the no unknown files rule. So, the no unknown files rule forces it so that every single file inside my source folder must be within one of the different categories I defined up here. This is just to make sure that everything you have is actually labeled. Then, the next rule is the no unknown and that just means you can't import something into a folder if it has an unknown type. As long as you have no unknown file set, you really don't need this one, but I have it there just in case. Just to make sure, again, I'm not importing something that doesn't have a label associated with it. Then, we finally come down to this final rule, which is where I set up all of the different associations. So, for example, I'm saying that from my shared folder, I want to allow myself to import anything else from the shared folder. And this just means, let's say I'm in my lib folder in this cache section, I can import something from this formatter section. And I can actually just show you that right now. I can say that I want to import we'll get it from `./formatters`. And let's just say we're going to get this format compact number function. And if I were to use that function, oops, format compact number of like some number, you can see I get no errors, no ESLint warnings at all. But, if I were to actually remove this particular line from my ESLint completely, now you'll notice how I come back into here, I'm getting an error because I'm not allowing myself to do this particular import. So, this is why I have this being set up to allow me to import anything between my global files because obviously I want to share them between each other. And I have this disallow set as the default. So, by default, every single import is disallowed unless inside this rules array it is actually allowed. So, first of all, I'm allowing all of my shared code to be able to be sent between one another.

The next thing that I'm doing is I'm talking about my features. And my features, I only want to build to accept code from the shared folder, so I can import something from the shared folder into my features. So, for example, if I go into one of my features, let's go into my product, for example, we'll go into the database section, and you can see at the very top here I'm importing from drizzle this database-related stuff. Here I'm importing from this lib folder. So, I'm importing a bunch of stuff from my global shared libraries into this particular feature. Another thing that I'm doing inside of this ESLint is this rule right here, which is just getting the feature name. Remember how I told you I could get the name of whatever folder it's in, and I'm allowing myself to import anything that's in the same folder. So, for example, if I'm inside this products folder, like for example, I'm in one of these components, I can import things from other files inside of here. So, let's try to find one where I do this. We'll go into one of the forms. Here we go. Inside of this particular form, if I scroll down a way, you can see here's this product country discount schema that's coming from my product feature. This is allowed, but if I wanted to import something from like the user product feature, for example, this user feature, that would not be allowed. So, let's just try to do that import real quick. So, we'll say from and I want to get it from `@/features/users/server/db/users`. And let's just import whatever's from there, delete user, and immediately I get an error essentially saying, "Hey, this is not allowed." because I cannot import between different features. I can only import from within a feature and import my shared code in. And this is really important with that one-way data flow I talked about again, so that the features don't have references to one another. They only reference my shared code and themselves.

Now, coming back to this particular code here, I want to go back to this ESLint rule, and the rest of these are very straightforward. For example, I allow myself to import my shared and my feature code directly into my app or into that never import section. Again, that's a section that I just have. It doesn't really matter. It's pretty much the same as app, but essentially if I want to import something into my middleware, that's completely allowed. Finally, inside of my app, I'm allowing myself to import CSS files. That way, inside my app, I can have this global CSS file, and I can import that up here without running into any bugs at all. The core rules inside this ESLint that are important though is the very first thing is I label all my code between shared, features, and app. Then, I make sure that my shared code is able to be shared between itself. I then make it so that my features are able to access my shared code. And then finally, I make it so that my app is able to access my shared code and my features. And if we go back to that diagram, that's exactly what this diagram shows. My app accesses features and shared. My features access the shared, and shared accesses nothing except for itself.

Now, I know this is a lot of code to cover inside this video to be able to set up just a basic folder structure, but if you have this particular code in place, it makes working with your actual products and your features so much easier. Because now, if I need to add something to a particular feature, I just go to that feature folder, for example, products. I need to create a brand new form. Boom, I just do it directly inside of here. And now I have a brand new form directly inside of my products, and I know that it's not going to break anything else. Same thing here, if I change this particular form, I know it's not going to break anything inside of my users feature, because my users features cannot actually import anything from this products folder at all. So again, it makes it so you have one-way data flow, which makes it easier for you to know exactly what your code changes are actually going to impact inside of your application.

Now, I will say that there is one downside to actually doing your folder structures like this, and then it makes it more strict with how you write your code. This is good and bad. For example, when I was refactoring my code, one thing that was difficult to refactor was this permissions file. And that's because this permissions file accesses features from everything. So for example, we have our products features, our analytics features, our subscriptions features, and so on. Now, there's multiple different ways that I could refactor this. For example, I could make it so that it passes in whatever the user's subscription is instead of passing in a user ID, and then it would have remove my reliance upon this user subscription feature. I could also make it so that each of the individual places of my features have their individual permissions. So, for example, the feature for can I create a brand new product? I could put directly inside of this product folder by creating a brand new folder or file called like permissions, and then I could put my permission directly inside of there, and that would remove that particular reliance on multiple different features. Honestly, that's probably the way I would go about refactoring this, but this is one of the places where I was unable to refactor my code without actually changing what the code was written as. So, my entire project, which was a very large project, I was able to refactor into this feature-based way without changing a single line of code other than this particular file right here. And to make the change to get to that point is actually very easy.

But this is one thing to keep in mind is that certain things are going to be more difficult to write, but the nice thing about it is that even though it's slightly more difficult to write, it makes it so that the code in the future is easier to write, easier to test, and easier to maintain. Cuz this is actually a rather complicated file to test because it has so many different dependencies. While if I were to rewrite this in a more feature-focused way, it would have less dependencies, it'd be easier to test, and easier to extend.

Now, this is a more generic folder structure you can apply to any project, but if you want to see a Next.js specific folder structure that goes over things like caching, database access, and all of these different features, let me know, and if I do end up creating one, I'll link it right over here on the screen for you. And also, the code for this video I'll link down in the description for you as well, so you can check out what that ESLint file looks like. You'll probably have to change it for your own use cases, but again, it'll be down there for your reference. Now, with that said, I really hope you enjoyed this video, and you have a good day.

---

## Some Ways You Can Write Cleaner Code

How many times do you write code one day and then come back to it later just for it to be unmaintainable? Or maybe you're just a beginner or intermediate dev looking to write cleaner code. Programming is a creative art form – that's a hill I will fight and die on. Just like other art forms, there's always ways you can improve your craft. A code base is like a garden; you want to set it up for success and tend to it when it needs. You don't want to dread ever going back into it. Here's some ways you can write cleaner code. The examples to be shown later are from known programming languages. This is just things that help me on my programming journey, but whatever you do to keep your code clean, let me know in the comments – I'd love to know.

### Comments and Naming Conventions

You've probably seen or been a part of debates about commenting your code online. Some say good code is self documenting. You've also probably read code that probably could have skipped on the comment. I think there's a sweet spot between no comments and comments galore. I think it's also important to ask yourself what your intentions with your comments are. This [article](https://medium.com/free-code-camp/code-comments-the-good-the-bad-and-the-ugly-be9cc65fbf83) from freeCodeCamp (now in Medium) makes a really good distinction between two types of comments: documentation comments and clarification comments. Documentation comments are long comments you would write if you intend your users to use your source code at some time. This is usually to help contributors or people consuming your API in some sense. Usually this is long and drawn out, but on purpose. Here is a Python code snippet:

```python
if opts.order_with_respect_to:
    cls.get_next_in_order = partialmethod(cls._get_next_or_previous_in_order, is_next=True)
    cls.get_previous_in_order = partialmethod(cls._get_next_or_previous_in_order, is_next=False)

    # Defer creating accessors on the foreign class until it has been
    # created and registered. If remote_field is None, we're ordering
    # with respect to a GenericForeignKey and don't know what the
    # foreign class is - we'll add those accessors later in
    # contribute_to_class().
    if opts.order_with_respect_to.remote_field:
        wrt = opts.order_with_respect_to
        remote = wrt.remote_field.model
        lazy_related_operation(make_foreign_order_accessors, cls, remote)

# Give the class a docstring -- its definition.
if cls.__doc__ is None:
    cls.__doc__ = "%s(%s)" % (cls.__name__, ", ".join(f.name for f in opts.fields))
```

The second type is clarification comments. You're more likely to see or use these types of comments in your own source code when you want to remember something or refactor the code at a later point. Here is a Swift code snippet:

```swift
//
//  CodeFileEditor.swift
//  CodeEdit
//
//  Created by Pavel Kasila on 17.03.22.
//

import SwiftUI

struct CodeFileEditor: View {
    @ObservedObject var file: CodeFile

    var body: some View {
        EditorView(text: $file.text)
    }
}

struct CodeFileEditor_Previews: PreviewProvider {
    static var previews: some View {
        CodeFileEditor(file: .init())
    }
}
```

Here is a PHP code snippet:

```php
class Todos 
{
    private $con = "";
    private $user = "";

    public function __construct($con, $user)
    {
        $this->con = $con;
        $this->user = $user;
    }

    public function addTodo($todo_date, $todo_body)
    {
        $current_date = date("Y-m-d");

        // Determine completion status based on whether the task date has passed
        if ($current_date > $todo_date) {
            $is_done = "yes";
        } else {
            $is_done = "no";
        }

        // Construct the query to store the new todo bound to the current user's account
        $add_todo_sql = "INSERT INTO `todos` (`id`, `username`, `todo_body`, `todo_date`, `date_added`, `is_done`) VALUES (NULL, '$this->user', '$todo_body', '$todo_date', '$current_date', '$is_done')";

        // Execute the query and handle potential database errors
        if (!mysqli_query($this->con, $add_todo_sql)) {
            echo "Error: " . $add_todo_sql . "<br>" . mysqli_error($this->con);
        } else {
            return true;
        }
    }
}
```

What I tend to do is a mix of both. Some code will need clarification for reading sakes, and functions or classes would heavily benefit from a doc string explaining what it does and the parameters it might take in. Here is a JSX code snippet:

```jsx
/**
 * Function that creates a React element.
 * @param {object} config - The configuration object.
 * @param {...any} children - The children of the element.
 */
function createElement(config, ...children) {
    var props = {};
    var propName;

    if (config != null && typeof config === 'object') {
        for (propName in config) {    
            if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                if (config[propName] === undefined && defaultProps !== undefined) {
                    // Resolve default props
                    props[propName] = defaultProps[propName];
                } else {
                    props[propName] = config[propName];
                }
            }
        }
    }

    // Children can be more than one argument, and those are transferred onto
    // the newly allocated props object.
    const childrenLength = arguments.length - 2;

    if (childrenLength === 1) {
        props.children = children;
    } else if (childrenLength > 1) {
        const childArray = Array(childrenLength);

        for (let i = 0; i < childrenLength; i++) {
            childArray[i] = arguments[i + 2];
        }

        props.children = childArray;
    }

    return ReactElement(element.type, key, ref, self, source, owner, props);
}

/**
 * Verifies the object is a ReactElement.
 * See https://reactjs.org/docs/react-api.html#isvalidelement
 * @param {?object} object
 * @return {boolean} True if `object` is a ReactElement.
 * @final
 */
export function isValidElement(object) {
    return (
        typeof object === 'object' &&
        object !== null &&
        object.$$typeof === REACT_ELEMENT_TYPE
    );
}
```

Where good code is self documenting is within its naming conventions. Here is another Python code snippet:

```python
def cfs(s, t):
    # Calculates final sale of sales and tax.
    return s * t

# Sale price of $10
s = 10.00

# Tax is 13% of the sale price.
t = 1.13

# Final sale is sales times tax.
fs = s * t
```

If I had code that had comments with poor naming convention, you can see how it's even harder to read this code than it would be if I did something with how I named everything. Here is the same code snippet but written in a better way:

```python
def calculate_final_sale(sale_price, tax):
    return sale_price * tax

sale = 10.00
tax = 1.13

final_sale = calculate_final_sale(sale, tax)
```

When naming variables or functions or classes, it's important to be very explicit with what that thing represents or does. This will eliminate your need for writing redundant comments. Here is a Java code snippet:

```java
/** Example of bad naming */
int h; // hours of time elapsed

/** Example of good naming */
int hoursSinceModification;
int hoursSinceCreation;
int elapsedHoursInDays;
```

When it comes to writing good comments, Ellen Spurtus of the Stack Overflow blog has an amazing [article](https://stackoverflow.blog/2021/12/23/best-practices-for-writing-code-comments/) giving a detailed look into the best and worst practices for writing code comments. I recommend you read it, but I think the perfect way to sum it all up is number three, which is: if you can't write a clear comment, there may be a problem with your code. Try and make your code clear using naming conventions that are easy to read without comments, then use comments as a secondary way to add context. Here is another Python code snippet:

```python
def get_image_dimensions(file_or_path, close=False):
    """
    Return the (width, height) of an image, given an open file or a path. Set
    'close' to True to close the file at the end if it is initially in an open
    state.
    """
    from PIL import ImageFile as PillowImageFile

    p = PillowImageFile.Parser()
    if hasattr(file_or_path, "read"):
        file = file_or_path
        file_pos = file.tell()
        file.seek(0)
    else:
        try:
            file = open(file_or_path, "rb")
        except OSError:
            return (None, None)
        close = True
    try:
        # Most of the time Pillow only needs a small chunk to parse the image
        # and get the dimensions, but with some TIFF files Pillow needs to
        # parse the whole file.
        chunk_size = 1024
        while 1:
            data = file.read(chunk_size)
            if not data:
                break
            try:
                p.feed(data)
            except zlib.error as e:
                # ignore zlib complaining on truncated stream, just feed more
                # data to parser (ticket #19457).
                if e.args[0].startswith("Error -5"):
                    pass
                else:
                    raise
            if p.image:
                return p.image.size
        img = p.close()
        if img is None:
            # image may be truncated
            return (None, None)
        return img.size
    except Exception:
        # Fallback for any parsing or unexpected errors
        return (None, None)
    finally:
        # Clean up and safely close file stream if required
        if close:
            try:
                file.close()
            except Exception:
                pass
```

If it's still a little bit unclear after that, maybe it's time to tidy your code up a little bit. Here is another Python code snippet:

```python
# def calculate_final_sale(sale_price, tax):
#    return sale_price * tax

# sale = 10.00
# tax = 1.13

# final_sale = calculate_final_sale(sale, tax)
```

Oh, and don't comment out your code – just delete it. It's in version control anyway.

### Guard Clauses

Here is a C++ code snippet:

```cpp
if (finalScore >= 90) {
    cout << "You got A!" << endl;
} else if (finalScore >= 80 && finalScore < 90) {
    cout << "You got B!" << endl;
} else if (finalScore >= 70 && finalScore < 80) {
    cout << "You got C!" << endl;
} else if (finalScore >= 60 && finalScore < 70) {
    cout << "You got D!" << endl;
} else {
    cout << "You got F!" << endl;
}
```

`if` statements are the bread and butter of making smart code. However, it's never just one simple `if` this then that; it's usually something along the lines of `if` this then that, `else` this then that, then this, `else`. Here is a C# code snippet:

```csharp
using System;

namespace cSharpNestedStatement {
    class Program {
        static void Main() {
            Console.WriteLine("Enter your Department");
            string Department = (Console.ReadLine());

            if (Department.ToUpper() == "IT" || Department.ToUpper() == "CSC") {
                Console.WriteLine("Enter your Percentage");
                int Percentage = int.Parse(Console.ReadLine());

                if (Percentage >= 60) {
                    Console.WriteLine("Enter your age");
                    int Age = int.Parse(Console.ReadLine());

                    if (Age < 50) {
                        Console.WriteLine("You are eligible for this post");
                    } else {
                        Console.WriteLine("Your age is not suitable for the requirement");
                    }
                } else {
                    Console.WriteLine("Your Percentage is not suitable for the requirement");
                }
            } else {
                Console.WriteLine("Your qualification is not suitable for the requirement");
            }
        }
    }
}
```

Here is a PHP code snippet:

```php
function demotheme_add_admin() {
    global $demotheme_themename, $demotheme_shortname, $demotheme_options;

    if (isset($_GET['page']) && $_GET['page'] == basename(__FILE__)) {
        if (isset($_REQUEST['action']) && 'save' == $_REQUEST['action']) {
            foreach ($demotheme_options as $value) {
                if ($value['type'] != 'image' && isset($value['id']) && isset($_REQUEST[ $value['id'] ])) {
                    update_option( $value['id'], $_REQUEST[ $value['id'] ] );
                }
            }

            foreach ($demotheme_options as $value) {
                if (isset($value['id']) && isset( $_REQUEST[ $value['id'] ] )) {
                    if ($value['id'] != SHORTNAME."_sidebar0" && $value['id'] != SHORTNAME."_ggfont0") {
                        if (is_admin() && $value['type'] == 'sortable') { // if sortable type
                            $sortable_array = serialize($_REQUEST[ $value['id'] ]);

                            $sortable_data = $_REQUEST[ $value['id'].'_sort_data' ];
                            $sortable_data_arr = explode(',', $sortable_data);
                            $new_sortable_data = array();

                            foreach ($sortable_data_arr as $key => $sortable_data_item) {
                                if ($sortable_data_item != '') {
                                    $new_sortable_data[] = $sortable_data_item;
                                }
                            }

                            update_option( $value['id'], $new_sortable_data );
                        } else if ($value['type'] == 'checkbox') { // if checkbox
                            update_option( $value['id'], $new_sortable_data );
                        } else { // if other
                            update_option( $value['id'], $_REQUEST[ $value['id'] ] );
                        }
                    }
                }
            }
        }
    }
}
```

There is nothing inherently wrong with this type of setup, but it causes gigantic headaches when you have to look into a nested condition to add another condition elsewhere – elsewhere, get it?

Here is a JavaScript code snippet:

```javascript
function renewMembership(member) {
    if (member.isSubscribed()) {
        if(member.isLifeTimeMember()) {
            return;
        } else {
            member.sendEmailNotification();
        }
    } else {
        if (member.age < 18) {
            return;
        } else {
            member.renew();
        }
    }
}
```

If I had this renew membership code right here, well, you can see how adding a condition onto this at a later point is pretty tough. So, they are subscribed, they are a lifetime member – okay, what if they're not? Okay, what if they're under 18 or over 18? This hurts my head. You have to use your cursor to keep track of what nested `if` statements you're in.

Here is another C# code snippet:

```csharp
#if !(UNITY_DASHBOARD_WIDGET || UNITY_WEBPLAYER || UNITY_WII || UNITY_WIIU || UNITY_NACL || UNITY_FLASH || UNITY_BLACKBERRY) // Disable under unsupported platforms.
#if !UNITY_2019_1_OR_NEWER
#define AK_ENABLE_TIMELINE
#endif
#if AK_ENABLE_TIMELINE

//////////////////////////////////////////////////////////////////////
//
// Copyright (c) 2020 Audiokinetic Inc. / All Rights Reserved
//
//////////////////////////////////////////////////////////////////////

[System.Serializable]
public class AkTimelineRtpcPlayableBehaviour : UnityEngine.Playables.PlayableBehaviour
{
    [UnityEngine.SerializeField]
    private float value = 0.0f;

    public AK.Wwise.RTPC RTPC { set; get; }
    public bool setGlobally { set; get; }
    public UnityEngine.GameObject gameObject { set; get; }

    public override void ProcessFrame(UnityEngine.Playables.Playable playable, UnityEngine.Playables.FrameData frameData, object playerData)
    {
        base.ProcessFrame(playable, frameData, playerData);
        if (RTPC == null)
            return;

        var obj = playerData as UnityEngine.GameObject;
        if (obj != null)
            gameObject = obj;

        if (setGlobally)
            RTPC.SetGlobalValue(value);
        else if (gameObject)
            RTPC.SetValue(gameObject, value);
    }
}

public class AkTimelineRtpcPlayable : UnityEngine.Playables.PlayableAsset, UnityEngine.Timeline.ITimelineClipAsset
{
    public AK.Wwise.RTPC RTPC = new AK.Wwise.RTPC();
    public bool setGlobally = false;
    public AkTimelineRtpcPlayableBehaviour template = new AkTimelineRtpcPlayableBehaviour();

    public void SetupClipDisplay()
    {
        #if UNITY_EDITOR
        if (owningClip != null)
            owningClip.displayName = RTPC.Name;
        #endif
    }

    public UnityEngine.Timeline.TimelineClip owningClip { get; set; }

    UnityEngine.Timeline.ClipCaps UnityEngine.Timeline.ITimelineClipAsset.clipCaps
    {
        get { return UnityEngine.Timeline.ClipCaps.Looping & UnityEngine.Timeline.ClipCaps.Extrapolation & UnityEngine.Timeline.ClipCaps.Blending; }
    }

    public override UnityEngine.Playables.Playable CreatePlayable(UnityEngine.Playables.PlayableGraph graph, UnityEngine.GameObject gameObject)
    {
        var playable = UnityEngine.Playables.ScriptPlayable<AkTimelineRtpcPlayableBehaviour>.Create(graph, template);
        var b = playable.GetBehaviour();
        b.RTPC = RTPC;
        b.setGlobally = setGlobally;
        b.gameObject = gameObject;
        return playable;
    }

    #if UNITY_EDITOR
    [UnityEditor.CustomEditor(typeof(AkTimelineRtpcPlayable))]
    public class Editor : UnityEditor.Editor
    {
        private AkTimelineRtpcPlayable playable;
        private UnityEditor.SerializedProperty RTPC;
        private UnityEditor.SerializedProperty setGlobally;
        private UnityEditor.SerializedProperty Behaviour;

        public void OnEnable()
        {
            playable = target as AkTimelineRtpcPlayable;
            if (playable)
                playable.SetupClipDisplay();

            RTPC = serializedObject.FindProperty("RTPC");
            setGlobally = serializedObject.FindProperty("setGlobally");
            Behaviour = serializedObject.FindProperty("template");
        }

        public override void OnInspectorGUI()
        {
            serializedObject.Update();

            UnityEngine.GUILayout.Space(UnityEditor.EditorGUIUtility.standardVerticalSpacing);

            using (new UnityEditor.EditorGUILayout.VerticalScope("box"))
            {
                UnityEditor.EditorGUILayout.PropertyField(RTPC, new UnityEngine.GUIContent("RTPC: "));
                UnityEditor.EditorGUILayout.PropertyField(setGlobally, new UnityEngine.GUIContent("Set Globally: "));
            }

            if (Behaviour != null)
                UnityEditor.EditorGUILayout.PropertyField(Behaviour, new UnityEngine.GUIContent("Animated Value: "), true);

            if (playable)
                playable.SetupClipDisplay();

            serializedObject.ApplyModifiedProperties();
        }
    }

    #endif //#if UNITY_EDITOR
}

#endif // AK_ENABLE_TIMELINE
#endif // #if ! (UNITY_DASHBOARD_WIDGET || UNITY_WEBPLAYER || UNITY_WII || UNITY_WIIU || UNITY_NACL || UNITY_FLASH || UNITY_BLACKBERRY) // Disable under unsupported platforms.
```

This just makes things really really tough – for you game developers out there, I know especially you know the struggle. However, guard clauses make this much easier. Here are some JSX code snippets:

```jsx
const MyComponent: React.FC = () => {
    const { loading, error, data } = useData();

    if (loading) {
        return <Spinner />;
    }

    if (error) {
        return <Alert>{error.message}</Alert>;
    }

    if (isEmpty(data)) {
        return <div>Data is empty</div>;
    }

    return <DataDisplay data={data} />;
};
```

```jsx
function getPayAmount() {
    if (isDead) return deadAmount();
    if (isSeparated) return separatedAmount();
    if (isRetired) return retiredAmount();
    return normalPayAmount();
}
```

Guard clauses allows you to structure your code much easier so you can read it from top to bottom. So when you write your code, you test for conditions first; if they come back negative, you simply `return` or `throw` an exception. The benefit of this is that it allows you to easily come back to your code and update it accordingly. Here are the refactored versions of the featured code snippets:

```cpp
if (finalScore >= 90) {
    cout << "You got A!" << endl;
    return;
}

if (finalScore >= 80) {
    cout << "You got B!" << endl;
    return;
}

if (finalScore >= 70) {
    cout << "You got C!" << endl;
    return;
}

if (finalScore >= 60) {
    cout << "You got D!" << endl;
    return;
}

cout << "You got F!" << endl;
```

```csharp
using System;

namespace cSharpNestedStatement {
    class Program {
        static void Main() {
            Console.WriteLine("Enter your Department");
            string Department = Console.ReadLine();

            if (Department.ToUpper() != "IT" && Department.ToUpper() != "CSC") {
                Console.WriteLine("Your qualification is not suitable for the requirement");
                return;
            }

            Console.WriteLine("Enter your Percentage");
            int Percentage = int.Parse(Console.ReadLine());

            if (Percentage < 60) {
                Console.WriteLine("Your Percentage is not suitable for the requirement");
                return;
            }

            Console.WriteLine("Enter your age");
            int Age = int.Parse(Console.ReadLine());

            if (Age >= 50) {
                Console.WriteLine("Your age is not suitable for the requirement");
                return;
            }

            Console.WriteLine("You are eligible for this post");
        }
    }
}
```

```php
function demotheme_add_admin() {
    global $demotheme_themename, $demotheme_shortname, $demotheme_options;

    if (!isset($_GET['page']) || $_GET['page'] != basename(__FILE__)) {
        return;
    }

    if (!isset($_REQUEST['action']) || $_REQUEST['action'] != 'save') {
        return;
    }

    foreach ($demotheme_options as $value) {
        if (($value['type'] ?? null) == 'image' || !isset($value['id']) || !isset($_REQUEST[$value['id']])) {
            continue;
        }

        update_option($value['id'], $_REQUEST[$value['id']]);
    }

    foreach ($demotheme_options as $value) {
        if (!isset($value['id']) || !isset($_REQUEST[$value['id']])) {
            continue;
        }

        if ($value['id'] == SHORTNAME . "_sidebar0" || $value['id'] == SHORTNAME . "_ggfont0") {
            continue;
        }

        if (is_admin() && ($value['type'] ?? null) == 'sortable') {
            $sortable_array = serialize($_REQUEST[$value['id']]);

            $sortable_data = $_REQUEST[$value['id'] . '_sort_data'] ?? '';
            $sortable_data_arr = explode(',', $sortable_data);
            $new_sortable_data = array();

            foreach ($sortable_data_arr as $sortable_data_item) {
                if ($sortable_data_item === '') {
                    continue;
                }

                $new_sortable_data[] = $sortable_data_item;
            }

            update_option($value['id'], $new_sortable_data);
            continue;
        }

        if (($value['type'] ?? null) == 'checkbox') {
            update_option($value['id'], $new_sortable_data ?? null);
            continue;
        }

        update_option($value['id'], $_REQUEST[$value['id']]);
    }
}
```

```javascript
function renewMembership(member) {
    if (member.isSubscribed()) return;
    if (member.isLifeTimeMember()) return;
    if (member.age < 18) return;
    member.renew();
}
```

No more using your cursor as some sort of makeshift bookmark. There is an even more lengthier [article](https://deviq.com/design-patterns/guard-clause/) about this showing how you can use guard clauses in an even leaner way by making a guard clause its home function – it's pretty impressive actually. As long as you can get this simple concept of using guard clauses to improve your functions, this will really make your code so much easier to come back to.

### Single Responsibility Principle and Long Functions

A jack of all trades is a master of none – who even said that? And I'm pretty sure that's only like half of the quote. There's just been so many times where I just jumped back into an old code base, saw that function name, and just cringed because I knew it was going to be a tough time to deal with – why? Because it's like a thousand lines long. A principle to follow is the single responsibility principle by Robert Martin, which defines that there should never be more than one reason for a class to change; in other words, every class should have only one responsibility – thanks Wikipedia for that little tidbit. This principle thrives when you're in the debugging stage. Errors are going to happen more often when you give a class or function multiple things to work on. However, if you let it only do one thing, then you're more likely to isolate the issue that is happening. Let's say I wanted to build an application where I generate an email and send it off to somebody.

Here is a Python code snippet:

```python
def generate_and_send_email(subject, body, to_address):
    import smtplib
    from email.mime.text import MIMEText

    msg = MIMEText(body)
    msg['Subject'] = subject
    msg['To'] = to_address
    msg['From'] = 'cool@gmail.com'

    with smtplib.SMTP('smtp.gmail.com', 587) as s:
        s.ehlo()
        s.starttls()
        s.login('cool@gmail.com', 'your_app_password')
        s.send_message(msg)

generate_and_send_email('Hello', 'Hello World', 'coolio@gmail.com')
```

Realistically, the scope of this is small, so I could easily put it into one `function`. As the scope of my application changes and grows, like generating cool pictures for my emails, I now am finding unexpected errors and don't really know who to blame for it. There is no way that I will be taking responsibility for my actions. This way of thinking is really important if you have really long functions or classes, which is also where this principle helps with. In this instance, I could reduce the application into two parts: one can be generating the email and the other could be sending the email, by creating a generate email and send email function.

Here is the refactored version of the same Python code snippet:

```python
import smtplib
from email.mime.text import MIMEText

def generate_email(subject, body, from_address, to_address):
    msg = MIMEText(body)
    msg['Subject'] = subject
    msg['From'] = from_address
    msg['To'] = to_address
    return msg

def send_email(email_message, smtp_user, app_password):
    with smtplib.SMTP('smtp.gmail.com', 587) as server:
        server.ehlo()
        server.starttls()
        server.login(smtp_user, app_password)
        server.send_message(email_message)

sender = 'cool@gmail.com'
recipient = 'lewis@coolio.com'

email = generate_email('Hello', 'World', sender, recipient)
send_email(email, sender, 'your_app_password')
```

It's easier to add on extra functionality at a later date. Also, when things go wrong – they always do – I know who to blame: it is always send email. Keep your functions and classes short; it makes it easier to digest and maintain. These three tips are just some ways you can improve your code – trust me, there's a lot more. Thanks so much for watching this.

---

## Best Practices For Writing Code Comments

While there are many resources to help programmers write better code—such as books and static analyzers—there are few for writing better comments. While it's easy to measure the quantity of comments in a program, it's hard to measure the quality, and the two are not necessarily correlated. A bad comment is worse than no comment at all. Here are some rules to help you achieve a happy medium.

> [Ed. note: While we take some time to rest up over the holidays and prepare for next year, we are re-publishing our top ten posts for the year. Please enjoy our favorite work this year and we’ll see you in 2022.]

Famed MIT professor Hal Abelson said: "Programs must be written for people to read and only incidentally for machines to execute." While he may have purposely understated the importance of running code, he is spot on that programs have two very different audiences. Compilers and interpreters ignore comments and find all syntactically correct programs equally easy to understand. Human readers are very different. We find some programs harder to understand than others, and we look to comments to help us make sense of them.

While there are many resources to help programmers write better code—such as books and static analyzers—there are few for writing better comments. While it's easy to measure the quantity of comments in a program, it's hard to measure the quality, and the two are not necessarily correlated. A bad comment is worse than no comment at all. As Peter Vogel has written:

> Writing and then maintaining comments is an expense.
> Your compiler doesn't check your comments so there is no way to determine that comments are correct.
> You are, on the other hand, guaranteed that the computer is doing exactly what your code is telling it to.

While all of these points are true, it would be a mistake to go to the other extreme and never write comments. Here are some rules to help you achieve a happy medium:

1. Comments should not duplicate the code.
2. Good comments do not excuse unclear code.
3. If you can't write a clear comment, there may be a problem with the code.
4. Comments should dispel confusion, not cause it.
5. Explain unidiomatic code in comments.
6. Provide links to the original source of copied code.
7. Include links to external references where they will be most helpful.
8. Add comments when fixing bugs.
9. Use comments to mark incomplete implementations.

The rest of this article explains each of these rules, providing examples and explaining how and when to apply them.

### Rule 1: Comments should not duplicate the code

Many junior programmers write too many comments because they were trained to do so by their introductory instructors. I've seen students in upper-division computer science classes add a comment to each closed brace to indicate what block is ending:

```java
if (x > 3) {
   …
} // if
```

I've also heard of instructors requiring students to comment every line of code. While this may be a reasonable policy for extreme beginners, such comments are like training wheels and should be removed when bicycling with the big kids.

Comments that add no information have negative value because they:

* add visual clutter
* take time to write and read
* can become out-of-date

The canonical bad example is:

```c
i = i + 1;         // Add one to i
```

It adds no information whatsoever and incurs a maintenance cost.

Policies requiring comments for every line of code have been rightly ridiculed on Reddit:

```java
// create a for loop // <-- comment
for // start for loop
(   // round bracket
    // newline
int // type for declaration
i    // name for declaration
=   // assignment operator for declaration
0   // start value for i
```

### Rule 2: Good comments do not excuse unclear code

Another misuse of comments is to provide information that should have been in the code. A simple example is when someone names a variable with a single letter and then adds a comment describing its purpose:

```java
private static Node getBestChildNode(Node node) {
    Node n; // best child node candidate
    for (Node node: node.getChildren()) {
        // update n if the current state is better
        if (n == null || utility(node) > utility(n)) {
            n = node;
        }
    }
    return n;
} 
```

The need for comments could be eliminated with better variable naming:

```java
private static Node getBestChildNode(Node node) {
    Node bestNode;
    for (Node currentNode: node.getChildren()) {
        if (bestNode == null || utility(currentNode) > utility(bestNode)) {
            bestNode = currentNode;
        }
    }
    return bestNode;
} 
```

As Kernighan and Plauger wrote in *The Elements of Programming Style*, "Don't comment bad code — rewrite it."

### Rule 3: If you can't write a clear comment, there may be a problem with the code

The most infamous comment in the Unix source code is "You are not expected to understand this," which appeared before some hairy context-switching code. Dennis Ritchie later explained that it was intended "in the spirit of 'This won't be on the exam,' rather than as an impudent challenge." Unfortunately, it turned out that he and co-author Ken Thompson didn't understand it themselves and later had to rewrite it.

This brings to mind Kernighan's Law:

> Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.

Warning readers away from your code is like turning on your car's hazard lights: an admission that you're doing something you know is illegal. Instead, rewrite the code to something you understand well enough to explain or, better yet, that is straightforward.

### Rule 4: Comments should dispel confusion, not cause it

No discussion of bad comments would be complete without this story from Steven Levy's *Hackers: Heroes of the Computer Revolution*:

> [Peter Samson] was particularly obscure in refusing to add comments to his source code explaining what he was doing at a given time. One well-distributed program Samson wrote went on for hundreds of assembly-language instructions, with only one comment beside an instruction that contained the number 1750. The comment was RIPJSB, and people racked their brains about its meaning until someone figured out that 1750 was the year Bach died, and that Samson had written an abbreviation for Rest In Peace Johann Sebastian Bach.

While I appreciate a good hack as much as the next person, this is not exemplary. If your comment causes confusion instead of dispelling it, remove it.

### Rule 5: Explain unidiomatic code in comments

It's a good idea to comment code that someone else might consider unneeded or redundant, such as this code from App Inventor (the source of all of my positive examples):

```java
final Object value = (new JSONTokener(jsonString)).nextValue();
// Note that JSONTokener.nextValue() may return
// a value equals() to null.
if (value == null || value.equals(null)) {
    return null;
}
```

Without the comment, someone might "simplify" the code or view it as a mysterious but essential incantation. Save future readers time and anxiety by writing down why the code is needed.

A judgment call needs to be made as to whether code requires explanation. When learning Kotlin, I encountered code in an Android tutorial of the form:

```kotlin
if (b == true)
```

I immediately wondered whether it could be replaced with:

```kotlin
if (b)
```

as one would do in Java. After a little research, I learned that nullable Boolean variables are explicitly compared to true in order to avoid an ugly null check:

```kotlin
if (b != null && b)
```

I recommend not including comments for common idioms unless writing a tutorial specifically for novices.

### Rule 6: Provide links to the original source of copied code

If you're like most programmers, you sometimes use code that you find online. Including a reference to the source enables future readers to get the full context, such as:

* what problem was being solved
* who provided the code
* why the solution is recommended
* what commenters thought of it
* whether it still works
* how it can be improved

For example, consider this comment:

```java
/** Converts a Drawable to Bitmap. via https://stackoverflow.com/a/46018816/2219998. */
```

Following the link to the answer reveals:

* The author of the code is Tomáš Procházka, who is in the top 3% on Stack Overflow.
* One commenter provides an optimization, already incorporated into the repo.
* Another commenter suggests a way to avoid an edge case.

Contrast it with this comment (slightly altered to protect the guilty):

```java
// Magical formula taken from a stackoverflow post, reputedly related to
// human vision perception.
return (int) (0.3 * red + 0.59 * green + 0.11 * blue);
```

Anyone looking to understand this code is going to have to search for the formula. Pasting in the URL is much quicker than later finding the reference.

Some programmers may be reluctant to indicate that they did not write code themselves, but reusing code can be a smart move, saving time and giving you the benefit of more eyeballs. Of course, you should never paste in code that you don't understand.

People copy a lot of code from Stack Overflow questions and answers. That code falls under Creative Commons licenses requiring attribution. A reference comment satisfies that requirement.

Similarly, you should reference tutorials that were helpful, so they can be found again and as thanks to their author:

```java
// Many thanks to Chris Veness at http://www.movable-type.co.uk/scripts/latlong.html
// for a great reference and examples.
```

### Rule 7: Include links to external references where they will be most helpful

Of course, not all references are to Stack Overflow. Consider:

```java
// http://tools.ietf.org/html/rfc4180 suggests that CSV lines
// should be terminated by CRLF, hence the \r\n.
csvStringBuilder.append("\r\n");
```

Links to standards and other documentation can help readers understand the problem your code is solving. While this information may be somewhere in a design document, a well-placed comment gives readers the pointer when and where it is most needed. In this case, following the link indicates that RFC 4180 has been updated by RFC 7111—useful information.

### Rule 8: Add comments when fixing bugs

Comments should be added not just when initially writing code but also when modifying it, especially fixing bugs. Consider this comment:

```java
  // NOTE: At least in Firefox 2, if the user drags outside of the browser window,
  // mouse-move (and even mouse-down) events will not be received until
  // the user drags back inside the window. A workaround for this issue
  // exists in the implementation for onMouseLeave().
  @Override
  public void onMouseMove(Widget sender, int x, int y) { .. }
```

Not only does the comment help the reader understand the code in the current and referenced methods, it is helpful for determining whether the code is still needed and how to test it.

It can also be helpful to reference issue trackers:

```java
// Use the name as the title if the properties did not include one (issue #1425)
```

While git blame can be used to find the commit in which a line was added or modified, commit messages tend to be brief, and the most important change (e.g., fixing issue #1425) may not be part of the most recent commit (e.g., moving a method from one file to another).

### Rule 9: Use comments to mark incomplete implementations

Sometimes it's necessary to check in code even though it has known limitations. While it can be tempting not to share known deficiencies in one's code, it is better to make these explicit, such as with a TODO comment:

```java
// TODO(hal): We are making the decimal separator be a period, 
// regardless of the locale of the phone. We need to think about 
// how to allow comma as decimal separator, which will require 
// updating number parsing and other places that transform numbers 
// to strings, such as FormatAsDecimal
```

Using a standard format for such comments helps with measuring and addressing technical debt. Better yet, add an issue to your tracker, and reference the issue in your comment.

I hope the above examples have shown that comments don't excuse or fix bad code; they complement good code by providing a different type of information. As Stack Overflow co-founder Jeff Atwood has written, "Code Tells You How, Comments Tell You Why."

Following these rules should save you and your teammates time and frustration.

That said, I'm sure these rules aren't exhaustive and look forward to seeing suggested additions in (where else?) the comments.

---

## Putting Comments In Code: The Good, The Bad, And The Ugly

**Bill Sourour**  

---

> Clint Eastwood in …

Stop me if you’ve heard this one before…

> “Good code is self-documenting.”

In 20+ years of writing code for a living, this is the one phrase I’ve heard the most.

It’s cliché.

And like many clichés, it has a kernel of truth to it. But this truth has been so abused that most people who utter the phrase have no idea what it really means.

Is it true? Yes.

Does it mean you should never comment your code? No.

In this article we’ll look at the good, the bad, and the ugly when it comes to commenting your code.

For starters, there are really two different types of code comments. I call them **documentation comments** and **clarification comments**.

## Documentation Comments

Documentation comments are intended for anyone who is likely to consume your source code, but not likely to read through it. If you are building a library or framework that other developers will use, you need some form of API documentation.

The further removed from the source code your API documentation is, the more likely it is to become outdated or inaccurate over time. A good strategy to mitigate this is to embed the documentation directly into the code and then use a tool to extract it.

Here’s an example of a documentation comment from a popular JavaScript library called Lodash.

If you compare these comments to their online documentation, you’ll see it’s an exact match.

If you write documentation comments you should ensure that they follow a consistent standard and that they are easily distinguishable from any inline clarification comments you may also want to add. Some popular and well supported standards and tools include JSDoc for JavaScript, DocFx for dotNet, and JavaDoc for Java.

The downside of these kinds of comments is that they can make your code very “noisy” and harder to read for anyone who is actively involved in maintaining it. The good news is that most code editors support “code folding” which allows us to collapse the comments so we can focus on the code.

## Clarification Comments

Clarification comments are intended for anyone (including your future self) who may need to maintain, refactor, or extend your code.

Often, a clarification comment is a code smell. It tells you that your code is too complex. You should strive to remove clarification comments and simplify the code instead because, “good code is self-documenting.”

Here’s an example of a bad — though very entertaining — clarification comment.

```php
/* 
 * Replaces with spaces 
 * the braces in cases 
 * where braces in places 
 * cause stasis.
**/ 
$str = str_replace(array("\{","\}")," ",$str);
```

Rather than decorating a slightly confusing statement with a clever rhyme — in amphibrach dimeter, no less — the author would have been far better off spending time on a function that makes the code itself easier to read and understand. Maybe a function named, `removeCurlyBraces` called from another function named `sanitizeInput`?

Don’t get me wrong, there are times — especially when you are slogging through a crushing workload — where injecting a bit of humor can be good for the soul. But when you write a funny comment to make up for bad code, it actually makes people less likely to refactor and fix the code later.

Do you really want to be the one responsible for robbing all future coders of the joy of reading that clever little rhyme? Most coders would chuckle and move on, ignoring the code smell.

There are also times when you come across a comment that is redundant. If the code is already simple and obvious, there’s no need to add a comment.

Like, don’t do this nonsense:

```c
/*
set the value of the age integer to 32
*/
int age = 32;
```

Still, there are times when no matter what you do to the code itself, a clarification comment is still warranted.

Usually this happens when you need to add some context to a non-intuitive solution.

Here’s a good example from Lodash:

```js
function addSetEntry(set, value) {   
  /* 
   Don't return `set.add` because it's not chainable in IE 11.
  */  
  set.add(value);    
  return set;  
}
```

There are also times when — after a lot of thought and experimentation — it turns out that the seemingly naive solution to a problem is actually the best. In those scenarios it is almost inevitable that some other coder will come around thinking they are much smarter than you are and start messing with the code, only to discover that your way was the best way all along.

Sometimes that other coder is your future self.

In those cases, it’s best to save everyone the time and embarrassment and leave a comment.

The following mock-comment captures this scenario perfectly:

```java
/**
Dear maintainer:
 
Once you are done trying to 'optimize' this routine,
and have realized what a terrible mistake that was,
please increment the following counter as a warning
to the next guy:
 
total_hours_wasted_here = 42
**/
```

Again, the above is more about being funny than being helpful. But you SHOULD leave a comment warning others not to pursue some seemingly obvious “better solution,” if you’ve already tried and rejected it. And when you do, the comment should specify what solution you tried and why you decided against it.

Here’s a simple example in JavaScript:

```js
/* 
don't use the global isFinite() because it returns true for null values
*/
Number.isFinite(value)
```

## The Ugly

So, we’ve looked at the good and the bad, but what about the ugly?

Unfortunately, there are times in any job where you’ll find yourself frustrated and when you write code for a living, it can be tempting to vent that frustration in code comments.

Work with enough code bases and you’ll come across comments that range from cynical and depressing to dark and mean spirited.

Things like the seemingly harmless…

```c
/*
This code sucks, you know it and I know it.  
Move on and call me an idiot later.
*/
```

…to the downright mean

```java
/* 
Class used to workaround Richard being a f***ing idiot
*/
```

These things may seem funny or may help release a bit of frustration in the moment, but when they make it into production code they end up making the coder who wrote them and their employer look unprofessional and bitter.

---

## Guard Clause Design Pattern

Complexity in code makes it harder to understand what the code is doing. The smallest unit of our code tends to be the function or method. You should be able to look at a given function and quickly determine what it's doing. This tends to be much easier if the function is small, well-named, and focused. One factor that's constantly working against simplicity is conditional complexity, most often taking the form of `if` and `switch` statements. When not properly managed, these two constructs can quickly cause functions to shift from simple and easily understood to long, obtuse, and scary. One way to reduce some of the complexity is through the use of guard clauses.

A guard clause is simply a check that immediately exits the function, either with a return statement or an exception. If you're used to writing functions that check to ensure everything is valid for the function to run, then you write the main function code, and then you write `else` statements to deal with error cases, this involves inverting your current workflow. The benefit is that your code will tend to be shorter and simpler, and less deeply indented.

An example of a function that does not use guard clauses:

```csharp
public void Subscribe(User user, Subscription subscription, Term term)
{
    if (user != null)
    {
        if (subscription != null)
        {
            if (term == Term.Annually)
            {
                // subscribe annually
            }
            else if (term == Term.Monthly)
            {
                // subscribe monthly
            }
            else
            {
                throw new InvalidEnumArgumentException(nameof(term));
            }
        }
        else
        {
            throw new ArgumentNullException(nameof(subscription));
        }
    }
    else
    {
        throw new ArgumentNullException(nameof(user));
    }
}
```

This code can be refactored to eliminate the need for the `else` clauses. This is accomplished by simply inverting the logic of the `if` statements and putting the exception throwing statements inside of these `if` statements. The result looks like this:

```csharp
public void Subscribe2(User user, Subscription subscription, Term term)
{
    if (user == null)
    {
        throw new ArgumentNullException(nameof(user));
    }
    if (subscription == null)
    {
        throw new ArgumentNullException(nameof(subscription));
    }
    if (term == Term.Annually)
    {
        // subscribe annually
    }
    else if (term == Term.Monthly)
    {
        // subscribe monthly
    }
    else
    {
        throw new InvalidEnumArgumentException(nameof(term));
    }
}
```

The checks for `null` and common behavior of throwing a particular type of exception are clearly a violation of the DRY principle. This code can be pulled out into a helper method:

```csharp
public static class Guard
{
    public static void AgainstNull(object argument, string argumentName)
    {
        if (argument == null)
        {
            throw new ArgumentNullException(argumentName);
        }
    }
    public static void AgainstInvalidTerms(Term term, string argumentName)
    {
        // note: currently there are only two enum options
        if (term != Term.Annually &&
            term != Term.Monthly)
        {
            throw new InvalidEnumArgumentException(argumentName);
        }
    }
}
```

These helper guard methods can then be called without the need to even include any `if` statements in the calling function, since if an exception occurs it will bubble up and out of the original function. Now the original function can be updated to look like this:

```csharp
public void Subscribe3(User user, Subscription subscription, Term term)
{
    Guard.AgainstNull(user, nameof(user));
    Guard.AgainstNull(subscription, nameof(subscription));
    Guard.AgainstInvalidTerms(term, nameof(term));

    if (term == Term.Annually)
    {
        // subscribe annually
        return;
    }
    // subscribe monthly
}
```

Over time you can continue to add additional `Guard` helper methods for any other common cases you need to check for, such as empty strings, negative numbers, invalid enum values, etc.

---
