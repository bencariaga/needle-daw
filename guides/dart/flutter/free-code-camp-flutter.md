# By freeCodeCamp.org

## Chapter 1: Developer Accounts for Apple and Google

Hello everyone, and welcome to the first chapter of our Flutter course.

There are so many different topics that I could choose for the first chapter, and they're all very important. However, after going through the material that I've been preparing for you for this course, I realized that one of the absolute basic points that we have to go through is the developer accounts for Apple and Google.

### What Are Developer Accounts?

If you're not familiar with the term "developer account," these are basically what allow you to release your applications on Apple's App Store and Google's Play Store. As I mentioned in the introduction, you may choose to follow along with this course without actually releasing the application to the App Store and the Play Store. But even if you decide not to release the applications on the aforementioned stores, you will still, for the optimal development experience for iOS and Android, most definitely need a developer account.

### Why Do You Need a Developer Account?

The reason behind that is quite deep to try to explain the actual reason behind it, but from my perspective, one of the most important reasons you may want to have a developer account is to create the so-called "app IDs."

Every application on iOS and every application on Android has an identifier, which is usually something called a reverse domain identifier. It's kind of like, I still find it strange the way it is, but somehow it was decided that every application needs to have an identifier, and every identifier is kind of like associated with a domain name. A domain name is kind of like a website. For instance, if you have a `yourname.com` as your website, then you would say, "Okay, I'm going to create an application for iOS and Android in Flutter and I'm going to call it Fubar." Then it was somehow decided that your application's identifier would then in that case be, if you reverse it, it would literally be your domain in reverse, which would become `com.yourname.fubar`.

I don't really know, I mean, if somebody knows the reasoning behind it, I would be glad to hear that. I'm sure that there are resources out there explaining why that is the case, but it kind of feels like it's become the norm and we just have to roll with it.

### App Identifiers and Backend Setup

The reason I explained the app identifier is that when you set up your backend later, when we set up the backend later together, the client that we write in Flutter is going to talk with our backend and store the notes, retrieve the notes, create a user, sign in with a user, etc. That backend setup also will require you to have your app identifier.

Even though you don't necessarily need to have a developer account to get an app identifier because an app identifier is just something that you decide—"Okay, here's my app identifier, I think my website is called this, blah blah"—and even though you don't actually need a website, that's the thing, but an app identifier is usually associated with a website. Don't worry about it, you don't have to have a website in order to follow along with these steps that I'm going to name here, but it is still good practice to create your developer account in order to officially register your app identifiers.

### Benefits of Developer Accounts for iOS and Android

Another reason that you will need a developer account for Apple and Google is that for Apple, if you want to be able to deploy your application onto a telephone and not use a simulator, then you will need to register a developer account and use some resources that Apple provides you in forms of certificates, keys, and profiles in order to deploy your application to a telephone or an iPad, for instance.

For Android, the world is a little bit different in that you don't have to do the same process, but in order to then submit your application to Google for review later so that it can be available for everybody who has an Android telephone or a tablet, you will still need a developer account.

So it goes without saying that it is a very important step. Even if you decide not to deploy your application later to the App Store and Play Store, it's still a very fundamental step. I suggest that you actually go through these steps that I'm going to provide you in the first chapter, and that's why I actually decided to have this as chapter one.

### Types of Developer Accounts

If we talk about developer accounts, there are two main types:

1. **Individual Account** – You as an individual are liable for that application. As users download your application and interact with it, if they have any problems—for instance, if someone for some reason believes that you're storing their data in the wrong way or that you're storing their personal information without exposing that and telling the users about that—then they can personally hold you liable for breach of information or GDPR infringements, or whatever it is.

2. **Company Account** – Based on what type of company you've created, you may or may not be personally liable for any damages that may be caused to your users.

I know this is all sounding a lot serious. In reality, what we are trying to do is not that big a deal, but we are still trying to store—the goal of this course is to go through an application and create an application that can store user notes. Notes can be quite personal, and you're storing those notes on a backend that you have full access to, so you're kind of storing user-created data. So it is very important that you actually treat that data correctly, make sure that nobody except those who are authorized can access that data.

From a responsibility point of view, it is actually a little bit different what kind of company account you want to create. For instance, in Sweden where I live, you can have a personal company account (a sole proprietorship), which means that you are personally liable for that company. You can also create a company that has like an umbrella basically sits on top, and then there are people who are directors of the company, so you're not personally liable. That is the same structure that you can find in many other countries—Germany, Sweden, England, and many other countries—where you can set up companies that are either a sole proprietorship or a limited company that has limited liability where you're not personally liable.

### Apple Developer Account Setup

I personally registered already an account as an iOS developer and an Android app developer. Since I registered a company account, I can't go through setting up the exact same company again, but at least I can show you some of the steps involved in creating those accounts.

#### Enrolling as an Individual or Organization

There are two options available to you: either you enroll as an individual or you enroll as an organization. It is strongly recommended that you make sure you have two-factor authentication turned on.

- **As an individual** – Just you will need to set up an account.
- **As an organization** – If you have a limited company and you want to create an Apple developer account that is linked to that organization, it's a little bit different because you will need to set up something called D-U-N-S (Data Universal Numbering System), which is kind of like an identifier for your company.

You can check if your organization already has a D-U-N-S number by going to Apple's website and looking up your organization. If you don't have one, you will have to request a D-U-N-S number from D&B (Dun & Bradstreet). The process may cost about $70–80 at the time of recording this video.

#### Website Requirement for Organizations

If you want to register as a company, you will need a website. I remember vividly when I registered a developer account at Apple and they rejected my request saying that my website didn't have any content. They were right because I just created an empty website—I registered a domain and there was no website. So they came back and said, "No, your application is rejected because you don't have a website. What kind of company are you?"

So if you are registering as an organization, you will need:

- A hosting service
- A domain provider
- Content on your website (even just a simple page saying "Hello, we are this business, we work with this and this, if you have any questions contact this email, and here's our phone number, here's our address," etc.)

#### Apple Developer Account Cost

The enrollment process as an Apple developer unfortunately has a cost. You have to renew your registration every year, and it costs $99 (at the time of recording). In Sweden, it's about 1,000 crowns; in England, it's about 80 pounds; in the US, it's about $100. You'll need a credit card or debit card to pay for it.

#### Banking and Tax Information

If you want to sell applications (which is not the purpose of this course), you will have to provide banking and tax information. You'll need to fill in some forms with the U.S. tax offices (IRS) to get an identifier number—a Business Identifier Number (BIN) for businesses or an Individual Taxpayer Identification Number (ITIN) for individuals.

### Google Play Developer Account Setup

The Android process for setting up your account as a Google developer is a lot more straightforward than for iOS. Sending updates to an Android app to the Google Developer Console is also more straightforward than it is for iOS (I don't want to scare you, but it is a fact).

#### Account Registration

You can sign up at `play.google.com/console` (the URL may change). As with iOS, you can set it up either as an individual or as an organization.

#### Requirements

You will need:

- A website or social media profile URL
- A privacy policy URL
- A support URL
- A support email
- A contact email

If you're setting up a business account, I really suggest that you actually set up a website and have email addresses bound to your domain (e.g., `support@yourbusiness.com`) rather than using a Gmail address. It's a lot more professional.

### Platform Considerations for iOS Development

If you're developing your Flutter application on a Windows machine and you don't care about releasing your application at all, you don't have to do any of this—just follow along with the course as usual. But if you want to actually release your application for iOS, you most definitely need to have a Mac, because you can't build your application otherwise.

There are some tricks you can do—you can build your Flutter application and then later on use a friend's Mac to build it, or you can send it to a cloud service that builds the app for you and sends it back. But it's a bit complicated.

On a Windows machine, you can't even have Xcode, which is the tool and the entire chain of tool sets that gets installed on a Mac in order to build an application for the iOS platform.

### Summary

1. **You can learn Flutter** and follow along with the steps in this course without having to register any accounts yet.
2. **You will need a Mac** if you want to comfortably build and release your Flutter app for iOS.
3. **You will need a Google Play Developer Account** if you want to release your application on the Google Play Store.

Some of you may already have all these accounts and don't have to worry about it. But some may not know all this—if you're coming from a design background where all you do is work with Figma, etc., this is important information that you'll need to know about because I don't want you to get frustrated during the process.

All right, that's it for this chapter. I'll see you in the next chapter.

---

## Chapter 2: Setup Steps

Hi everyone, and welcome to the second chapter of our course.

If you haven't watched the introduction to this course, I really suggest that you do that before continuing, because there are so many points that I've explained in that introduction that are important to understand before continuing with the course.

In this chapter, we're going to take care of some setup steps that are required for pretty much the rest of this course and all the other chapters that follow.

We're going to talk about:

- Flutter
- Dart
- Dart Pad
- How to install Flutter whether you're on Windows, Mac, or Linux
- Xcode
- Android Studio
- Useful extensions for our code editor

### What is Flutter?

Traditionally, developers and programmers have been creating and writing code with their fingers in different languages and targeting different platforms. It's very important to understand what a programming language is versus a platform.

Think of a platform as the end station where software ends up being run on:

- Windows is a platform
- Mac is a platform
- Linux is a platform
- iOS is a platform
- Android is a platform

You would have programming languages that you as a software developer would use in order to target those platforms. A programming language example is JavaScript, Python, Swift, Rust, Java, Kotlin—all of these are programming languages.

The tradition has been that a person sits in front of a computer and says, "Okay, I want to write a program for Windows." Then they go and write some code, and they release the software for Windows. Then someone comes in and says, "We need the same software for Macintosh," so you would have to go and write the same software for the other platform. This process would be very repetitive.

Flutter came in to remedy that. As a software developer, you write code which will then be run on different platforms. You wouldn't have to maintain different very similar pieces of code that only can be run on one specific platform.

#### What is Flutter?

Flutter is a UI framework for writing beautiful applications that run on multiple platforms at the same time. It's:

- Developed by Google
- In production for a very long time
- Tried and tested
- Open source

If you don't come from a software engineering background, "open source" basically means that the code that makes up Flutter is open to the public for finding bugs, contributing to it, or learning from it.

#### What is a Framework?

A framework is kind of like a set of tools provided to you as a software developer so you can use these tools in order to produce an output. Flutter is a collection of tools, so it's more precisely referred to as a framework.

#### What is Dart?

Dart is the programming language that powers Flutter. It has been in the making for more than eight years, is maintained by Google, and is also open source.

### Dart Pad

Dart Pad is a website that allows you to run or write your Dart code (pure Dart code or code for Flutter) and run it directly in your browser without installing anything.

When you go to `dartpad.dartlang.org`, you'll see a program on the left-hand side. You can:

- Change the program
- Click anywhere to see documentation
- Press the Run button to execute the code

The source code (written in Dart) is on the left, and the output of that program is on the right.

### Installing Flutter

Flutter is packaged by default to include the Dart programming language and its runtime, so you don't have to install different components separately.

#### Download Flutter

1. Go to `flutter.dev`
2. Press "Get Started"
3. Pick your platform (Windows, Mac, or Linux)
4. Download the installation bundle

#### Extract and Place Flutter

1. Unzip the downloaded file
2. Place the Flutter folder in a protected location (e.g., `dev/tooling/flutter` on Mac)

#### Update Your PATH

You need to expose Flutter's binary files to your system. On Mac, this means adding to your PATH:

```bash
export PATH="$PATH:`pwd`/flutter/bin"
```

On Windows, you'll need to modify your environment variables.

#### Verify Installation

Run the `flutter doctor` command. This is a very important command because it looks at your Flutter installation and makes sure it's in good health.

`flutter doctor` goes through a series of steps to ensure:

- Flutter is updated
- Android toolchain is installed
- Xcode is installed (for iOS development)
- Chrome is installed (for web development)
- VS Code is installed (if you're using it)

### Installing Xcode

If you're on a Mac, Xcode is required for iOS development. You can install it from the App Store.

After installing Xcode, you also need to install the developer tools for Xcode:

```bash
sudo xcode-select --install
```

### Installing Android Studio

Android Studio is the equivalent of Xcode but for writing Android-specific applications. For Flutter development, you don't necessarily need Android Studio, but you need the SDK manager.

1. Go to `developer.android.com`
2. Download Android Studio for your platform
3. After installation, open Android Studio
4. Go to Tools > SDK Manager
5. Ensure you have an Android SDK installed

### Installing Visual Studio Code

VS Code is a code editor provided by Microsoft and is the code editor I'm going to use for this entire course.

1. Go to the Visual Studio Code website
2. Download for your platform
3. Install it on your system

#### VS Code Extensions

##### Error Lens

```bash
## Install from extensions marketplace
## Allows you to see errors in line without clicking on a specific line of error
```

##### Bracket Pair Colorizer

This is now built into VS Code by default—you don't need to install it separately.

##### Flutter and Dart Extensions

1. Go to Extensions
2. Search for "Flutter"
3. Install the Flutter extension
4. Search for "Dart"
5. Install the Dart extension

##### Bloc Extension

Install the "Bloc" extension. We'll learn more about bloc later in the course.

#### Theme

I use the "Tokyo Night" theme, which is a very mellow dark theme. You can install it from the Extensions marketplace.

### Creating a Flutter Project

To create a new Flutter project:

```bash
flutter create learning_dart
cd learning_dart
code .
```

#### Selecting a Device

1. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
2. Type "Flutter Select Device"
3. Choose your device (e.g., "Start iOS Simulator")

#### Running the Project

1. Go to Run > Run Without Debugging
2. The app will launch on your selected device

### Summary

- We've set up our Flutter installation
- We've set up our code editor (VS Code)
- We've created a Flutter project
- We've run the default Flutter app on a device

In the next chapter, we're going to talk about Dart programming before we actually jump into writing Flutter applications.

---

## Chapter 3: Dart Programming Basics

Hello everyone, and welcome to the third chapter of our Flutter course.

In this chapter, I thought we could focus a little bit on Dart. As you know from the previous chapter, Dart is the programming language that powers Flutter. It would be a good idea for us at least to get a little bit of introduction to Dart:

- How it works
- A little bit of its internals
- Different data types
- Functions
- Methods
- Classes

In this chapter, as well as throughout the entire course, I'm assuming that you haven't done any programming at all before, so I'm going to take things very slowly.

### Setting Up Our Dart Playground

Before we start learning Dart, we need a project set up—a playground where you can start writing Dart code and test it on a device or simulator.

#### Create a Test Project

```bash
flutter create learning_dart
cd learning_dart
code .
```

#### Select a Device

1. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
2. Type "Flutter Select Device"
3. Choose your device (e.g., "Start iOS Simulator")

#### Understanding the Project Structure

The `lib/main.dart` file is where most of the code is written. This is the file that Flutter compiles and runs.

### Keywords

Keywords are words that are reserved for the programming language that you cannot use for anything else than what the programming language intends those words to be used as.

In Dart, keywords include:

- `show`
- `import`
- `extends`
- `async`
- `await`
- `break`

A keyword is a special word in the programming language's "brain" that you use to talk to it—it's your interface with the programming language to make it understand what you want to do.

### Data Types

A data type is a categorization of data based on their appearance or what they actually hold. Think of it as a "stamp" on a piece of data saying "you're of this specific type."

In Dart, you have:

- `int` (integers)
- `String` (strings)
- `List` (arrays)
- `Set` (unique lists)
- `Map` (key-value pairs)

### Constants

A constant is a value whose internal data cannot change during the writing or running of your program.

```dart
const age = 27;
const ageTwice = age * 2; // This is also a constant
```

Every line of code in Dart needs to end with a semicolon (`;`).

### Variables

A variable is anything that contains a value that is not a constant. Its value can vary.

```dart
var name = 'Alex';
name = 'Anthony'; // This is allowed
```

#### Final Variables

`final` is a keyword that creates a variable whose value cannot be changed after it has been assigned:

```dart
final name = 'Alex';
// name = 'Anthony'; // This would cause an error
```

### Functions

A function is a grouping of series of lines of code that are logically grouped. It has:

- A return value type
- A name
- Parameters (arguments)
- A body with logic

```dart
String getFullName(String firstName, String lastName) {
    return '$firstName $lastName';
}
```

#### Function Shorthand

For simple functions, you can use arrow syntax:

```dart
String getFullName(String firstName, String lastName) => '$firstName $lastName';
```

### Print Statements

To display output in the debug console:

```dart
print(getFullName('Foo', 'Bar')); // Prints: Foo Bar
```

#### Hot Reload

Saving your file triggers hot reload in Flutter, which applies changes without restarting the entire application.

### Summary

In this chapter, we've covered:

- Keywords
- Data types
- Constants
- Variables
- Functions
- Arguments and return values
- Print statements

Experiment with these concepts on your own. Try different data types like integers, strings, lists, etc. Look at the Dart documentation for more examples.

In the next chapter, we'll talk about more advanced Dart programming language features.

---

## Chapter 4: Control Statements and Collections

Hello everyone, and welcome to chapter 4 of this Flutter course.

In the previous chapter (chapter 3), we talked about:

- Keywords
- Data types
- Constants
- Variables
- Basics of functions

In this chapter, we're going to focus on:

- Control statements
- Collections

### If, Else If, and Else

Control statements allow you to branch your code based on a condition.

```dart
final name = 'Foo';

if (name == 'Foo') {
    print('Yes, this is Foo');
} else {
    print('No, this is not Foo');
}
```

#### Multiple Conditions

```dart
if (name == 'Foo') {
    print('Yes, it is Foo');
} else if (name != 'Bar') {
    print('This value is not Bar');
} else {
    print('I don\'t know what this is');
}
```

#### String Escaping

When a string contains a single quote, you have two options:

1. Escape the single quote: `'I don\'t know'`
2. Use double quotes: `"I don't know"`

### Operators

#### Infix Operators

Operators that have two parameters (one to the left and one to the right):

```dart
final age = 20;
final halfOfAge = age / 2; // Division operator
final doubleAge = age * 2;  // Multiplication operator
```

#### Prefix Operators

Operators that come before whatever they operate on:

```dart
var age = 20;
final ageMinusOne = --age; // Prefix decrement operator
```

#### Other Operators

- `+` (addition)
- `-` (subtraction)
- `*` (multiplication)
- `/` (division)
- `==` (equality check)

#### String Multiplication

Dart allows you to multiply strings:

```dart
const name = 'Foo';
print(name * 20); // Prints 'Foo' 20 times
```

### Lists

A list is a series of things that are similar to each other, placed inside a list. Lists are zero-based.

```dart
final names = ['Foo', 'Bar', 'Baz'];
print(names[0]); // Prints 'Foo'
print(names[2]); // Prints 'Baz'
```

#### List Properties and Methods

```dart
final names = ['Foo', 'Bar', 'Baz'];
print(names.length); // Prints 3

names.add('Vandad');
print(names.length); // Prints 4
```

#### Accessing Properties

The dot (`.`) operator is used to drill into an object to extract something else from it.

### Sets

A set is a list of unique things.

```dart
final names = {'Foo', 'Bar', 'Baz'};
```

Sets ensure that their data is not duplicated.

```dart
var names = {'Foo', 'Bar', 'Baz'};
names.add('Foo'); // Doesn't add anything because 'Foo' already exists
```

### Maps

Maps are used to hold key-value pairs of information.

```dart
final person = {
    'age': 20,
};
```

#### Modifying Maps

```dart
var person = {
    'age': 20,
};
person['name'] = 'Foo'; // Adds a new key-value pair
person['age'] = 21; // Updates the value
```

### Summary

In this chapter, we've covered:

- `if`, `else if`, and `else` statements
- Operators (infix, prefix, assignment, arithmetic)
- Lists
- Sets
- Maps

Experiment with these concepts on your own. Read the documentation for more examples.

In the next chapter, we'll talk about null safety in Dart.

---

## Chapter 5: Null Safety

Hello everyone, and welcome to chapter number five of this Flutter course.

In this chapter, we're going to talk about null safety. In the previous chapter (chapter 4), we talked about Dart control statements and collections. Before we go on to talk about enumerations, objects, and classes, I feel it is very important to talk about null safety.

### What is Null?

Null is the absence of a value. In programming languages, you have values (like `'Foo'`, `42`, etc.) and you also have the absence of a value.

```dart
String? name = null; // Nullable string
```

### Making Any Type Nullable

To make a data type nullable, add a question mark (`?`) after the data type:

```dart
String? name = null; // This is a nullable string
int? age = null;     // This is a nullable integer
```

#### Lists of Nullable Types

```dart
List<String>? names = null; // The list itself can be null
List<String?> names = [null, 'Foo', 'Bar']; // The values can be null
```

### The Null-Aware Operator (`??`)

The `??` operator picks the first non-null value from left to right:

```dart
final firstName = null;
final middleName = 'Bar';
final lastName = 'Baz';

final firstNonNullValue = firstName ?? middleName ?? lastName; // Results in 'Bar'
```

### The Null-Aware Assignment Operator (`??=`)

The `??=` operator assigns the value on the right to the variable on the left if the variable is null:

```dart
String? name = null;
name ??= 'Bar'; // name becomes 'Bar'
```

### Conditional Property Access (`?.`)

The `?.` operator conditionally accesses a property or method if the optional value is present:

```dart
List<String>? names = null;
final length = names?.length ?? 0; // If names is null, use 0
```

### Reading Official Documentation

The official Dart documentation on null safety is excellent and I highly recommend reading it:

- `null` is at the level of `Object`
- Use `?.` for conditional access
- Use `??` for providing default values

### Summary

In this chapter, we've covered:

- What null is
- Making types nullable with `?`
- Null-aware operators (`??`, `??=`)
- Conditional property access (`?.`)

In the next chapter, we'll talk about enumerations, classes, objects, and other object-oriented programming concepts.

---

## Chapter 6: Enumerations and Objects

Welcome to chapter six of this Flutter course.

In this chapter, we're going to talk about Dart enumerations and objects. These are some of my favorite things to talk about.

### Enumerations (Enums)

An enumeration is a named list of related items. It's equivalent to making a string programmatically so that it becomes an entity.

```dart
enum PersonProperties {
    firstName,
    lastName,
    age,
}
```

#### Using Enums

```dart
print(PersonProperties.firstName); // Prints: PersonProperties.firstName
print(PersonProperties.firstName.name); // Prints: firstName
```

### Switch Statements

The recommended way to work with enumerations is using a `switch` statement.

```dart
enum AnimalType {
    cat,
    dog,
    rabbit,
}

void test(AnimalType animalType) {
    switch (animalType) {
        case AnimalType.cat:
            print('I love cats');
            break;
        case AnimalType.dog:
            print('Dogs are so fluffy');
            break;
        case AnimalType.rabbit:
            print('I wish I had a rabbit');
            break;
    }
}
```

### Classes

A class is a grouping of various functionalities into one packageable piece of data.

```dart
class Person {
    void run() {
        print('Running');
    }
    
    void breathe() {
        print('Breathing');
    }
}
```

#### Creating Instances

```dart
final person = Person(); // Creates an instance of Person
person.run(); // Calls the run method
person.breathe(); // Calls the breathe method
```

### Objects

An object is an instance of a class.

### Constructors

A constructor is a special logic in a class that constructs or initializes that class's instance.

```dart
class Person {
    final String name;
    
    // Constructor
    Person(this.name);
}
```

#### Using Constructors

```dart
final foo = Person('Foo Bar');
print(foo.name); // Prints: Foo Bar
```

### Methods

A method is a function on a class, usually referred to as an instance method.

```dart
class Person {
    final String name;
    
    Person(this.name);
    
    void printName() {
        print('My name is $name');
    }
}
```

### Inheritance and Subclassing

Inheritance allows you to define a class and then add more functionality to that class into a new class.

```dart
class LivingThing {
    void breathe() {
        print('Living thing is breathing');
    }
    
    void move() {
        print('I am moving');
    }
}

class Cat extends LivingThing {
    // Cat inherits breathe() and move() from LivingThing
}
```

### Abstract Classes

An abstract class is a class that cannot be instantiated. It's a utility class that other classes are supposed to inherit from.

```dart
abstract class LivingThing {
    void breathe();
    void move();
}

class Cat extends LivingThing {
    @override
    void breathe() {
        print('Cat is breathing');
    }
    
    @override
    void move() {
        print('Cat is moving');
    }
}
```

### Factory Constructors

A factory constructor is a way for you to construct instances of your classes using convenience functions.

```dart
class Cat {
    final String name;
    
    Cat(this.name);
    
    factory Cat.fluffball() {
        return Cat('Fluffball');
    }
}
```

### Custom Operators

You can override equality operators for your own classes:

```dart
class Cat {
    final String name;
    
    Cat(this.name);
    
    @override
    bool operator ==(covariant Cat other) {
        return name == other.name;
    }
    
    @override
    int get hashCode => name.hashCode;
}
```

### Summary

In this chapter, we've covered:

- Enumerations (`enum`)
- `switch` statements
- Classes
- Objects
- Constructors
- Factory constructors
- Abstract classes
- Inheritance and subclassing
- Custom operators

Read the official Dart documentation on these topics for more information.

In the next chapter, we'll talk about advanced Dart features such as futures, async operations, streams, and generators.

---

## Chapter 7: Advanced Dart Concepts

Hello everyone, and welcome to chapter 7 of this Flutter course.

In this chapter, we're going to talk about advanced Dart concepts:

- Extensions
- Futures
- Streams
- Async/await
- Generators
- Generics

### Extensions

Extensions allow you to add functionality to an existing class.

```dart
extension Run on Cat {
    void run() {
        print('$name is running');
    }
}
```

#### Using Extensions

```dart
final meow = Cat('Fluffers');
meow.run(); // Prints: Fluffers is running
```

#### Getters in Extensions

```dart
extension FullName on Person {
    String get fullName => '$firstName $lastName';
}
```

### Futures

A `Future` is a data type to be returned in the future.

#### Synchronous vs Asynchronous

- **Synchronous**: Returns immediately (e.g., `2 + 2 = 4`)
- **Asynchronous**: Takes time to return (e.g., going to the grocery store)

#### Creating a Future

```dart
Future<int> heavyFuture(int a) async {
    await Future.delayed(Duration(seconds: 3));
    return a * 2;
}
```

#### Using Futures with Async/Await

```dart
void test() async {
    final result = await heavyFuture(10);
    print(result); // Prints 20 after 3 seconds
}
```

### Streams

A stream is a continuous pipe of data that either completes successfully, never completes, or errors out.

#### Creating a Stream

```dart
Stream<String> getName() {
    return Stream.periodic(
        Duration(seconds: 1),
        (value) => 'Foo',
    );
}
```

#### Using Streams with Async/Await

```dart
void test() async {
    await for (final value in getName()) {
        print(value); // Prints 'Foo' every second
    }
}
```

#### Stream Controllers

A stream controller is your interface to streams—it allows you to add stuff to the stream or read stuff from it.

### Generators

A generator is a function that returns an iterable of things and internally calculates that data in a simple way.

#### Synchronous Generator (`sync*`)

```dart
Iterable<int> getOneTwoThree() sync* {
    yield 1;
    yield 2;
    yield 3;
}
```

#### Using Generators

```dart
for (final value in getOneTwoThree()) {
    print(value); // Prints 1, 2, 3
}
```

#### Asynchronous Generators (`async*`)

```dart
Stream<int> getOneTwoThree() async* {
    yield 1;
    yield 2;
    yield 3;
}
```

### Generics

Generics allow you to avoid writing the same code over and over again.

#### Generic Classes

```dart
class Pair<A, B> {
    final A value1;
    final B value2;
    
    Pair(this.value1, this.value2);
}
```

#### Using Generic Classes

```dart
final pair = Pair<String, int>('Foo', 20);
// Dart can also infer the types:
final pair2 = Pair('Foo', 20); // Pair<String, int>
```

### Summary

In this chapter, we've covered:

- Extensions
- Futures (`Future`)
- Async/await
- Streams (`Stream`)
- Generators (`sync*`, `async*`)
- Generics

Read the official documentation for more information on these topics.

In the next chapter, we'll start building our Flutter project!

---

## Chapter 8: Project Setup

Hello and welcome to chapter number eight of the Flutter course.

In this chapter, we're going to talk about our basic project setup. In the previous chapters, we've been working with Dart and laying the foundation for learning the programming language that fuels Flutter.

### Creating a Flutter Project

#### Important Considerations

- **Project Name**: The name of the entire project
- **Identifier**: A reverse domain identifier that defines the application as unique on the App Store and Play Store

#### Creating the Project

```bash
flutter create --org se.pixelity my_notes
```

The `--org` flag sets the organization name, which becomes part of the app's bundle identifier.

### Project Structure

#### iOS Folder

Contains the native bits and pieces necessary for Flutter to run on iOS devices.

#### Android Folder

Contains all the necessary files and folders required for your Android project to host your Flutter application.

#### Web Folder

Contains files for Flutter web deployment.

#### Test Folder

Where you create your unit tests, widget tests, and integration tests.

#### `analysis_options.yaml`

Configures the Dart analyzer, defining rules for code quality.

### `pubspec.yaml`

This is the control panel of your project:

- Icons
- Version number
- Name
- Dependencies

#### Key Sections

##### Name

```yaml
name: my_notes
```

##### Version

```yaml
version: 1.0.0+1
```

Versioning uses three numbers: **major.minor.build**

##### Dependencies

Dependencies are ways to bring in code written by other people to make your application function better.

- **Dependencies**: Shipped with your application
- **Dev Dependencies**: Used only during development

### Adding Dependencies

#### Firebase Dependencies

```bash
flutter pub add firebase_core
flutter pub add firebase_auth
flutter pub add cloud_firestore
flutter pub add firebase_analytics
```

#### Where Dependencies Come From

Dependencies come from `pub.dev`, which is the official package repository for Dart and Flutter.

### Summary

In this chapter, we've:

- Created our Flutter project
- Looked around the project structure
- Discussed `pubspec.yaml`
- Added Firebase dependencies

In the next chapter, we'll set up our iOS app.

---

## Chapter 9: iOS App Setup

Hello and welcome to chapter nine of this course.

In this chapter, we're going to talk about the setup of our iOS app. Two of the things we're going to do is to actually release the app in the App Store and in the Play Store.

### iOS Developer Account

You need an iOS developer account. This was covered in Chapter 1.

### Certificates and Profiles

#### What is a Certificate?

A certificate is your identity as a developer. Every application you develop will be signed using that certificate.

#### What is a Profile?

A profile identifies your app. Profiles are tied to:

- Your certificate (who you are)
- Your app (what your app is)
- Device IDs (which devices can install the app)

#### Types of Profiles

1. **Development Profile**: Allows debugging and installation on registered devices
2. **Production Profile**: Used for distributing to the App Store

#### Flavor Concept

In mobile development, you usually have at least two flavors of your app:

1. **Development (Debug)**: Used by developers for daily work
2. **Production (Release)**: Used for App Store submission

### Creating Certificates

#### Development Certificate

1. Open Keychain Access
2. Go to Certificate Assistant > Request a Certificate from a Certificate Authority
3. Fill in your email and common name
4. Save to disk
5. In the Apple Developer Portal, create a new certificate
6. Choose "iOS App Development"
7. Upload your certificate request file
8. Download the certificate
9. Double-click to install it in Keychain

#### Production Certificate

1. Follow the same process as above
2. Choose "iOS Distribution (App Store and Ad Hoc)"
3. Download and install the certificate

### Creating an App ID

1. Go to the Apple Developer Portal
2. Go to Certificates, IDs & Profiles > Identifiers
3. Click the "+" button
4. Choose "App IDs" > "App"
5. Fill in:
   - **Description**: e.g., "My Notes Flutter Application"
   - **Bundle ID**: e.g., `se.pixelity.my_notes`
   - **Capabilities**: Enable what you need (Push Notifications, etc.)

### Creating Profiles

#### Development Profile

1. Go to Profiles
2. Click the "+" button
3. Choose "iOS App Development"
4. Select your App ID
5. Select your development certificate
6. Select the devices you want to test on
7. Give it a name (e.g., "My Notes Dev Profile")
8. Download and install the profile

#### Distribution Profile

1. Follow the same process as above
2. Choose "App Store"
3. Select your distribution certificate
4. Give it a name (e.g., "My Notes Production Profile")
5. Download and install the profile

#### Installing Profiles

Copy the downloaded `.mobileprovision` files to:

```
~/Library/MobileDevice/Provisioning Profiles/
```

### Xcode Configuration

1. Open your Flutter project in Xcode (open the `.xcworkspace` file)
2. Go to the "Signing & Capabilities" tab
3. Disable "Automatically manage signing"
4. Configure:
   - **Debug**: Use development profile
   - **Release**: Use production profile
   - **Development Team**: Select your team

### Installing Cocoapods

Cocoapods is a dependency management system for iOS applications.

```bash
sudo gem install cocoapods
## or
brew install cocoapods
```

### Quicktime for Mirroring

If you want to mirror your iOS device screen on your computer:

1. Connect your device
2. Open Quicktime Player
3. Go to File > New Movie Recording
4. Choose your device from the dropdown

### Summary

In this chapter, we've:

- Created certificates (development and production)
- Created an App ID
- Created profiles (development and production)
- Configured Xcode for signing
- Installed Cocoapods

In the next chapter, we'll set up our Android app.

---

## Chapter 10: Android Setup

Hello and welcome to chapter 10 of this Flutter course.

In this chapter, we're going to look at setting up our Android phone (or any Android device) in order for us to be able to run our Flutter code on it.

### Android vs iOS Setup

Setting up for Android is a lot easier than for iOS. There are no certificates or provisioning profiles to manage.

### Screen Mirroring with scrcpy

`scrcpy` is an open-source tool that mirrors your Android phone screen on your computer and allows you to interact with it using your mouse.

#### Installing Android Platform Tools (ADB)

ADB (Android Debug Bridge) is required for `scrcpy` to work.

```bash
brew install --cask android-platform-tools
```

#### Installing scrcpy

```bash
brew install scrcpy
```

#### Using scrcpy

1. Connect your Android device via USB
2. Enable USB debugging on your device
3. Run `scrcpy`

#### Enabling USB Debugging

1. Go to Settings > About Phone
2. Tap on "Build Number" 7 times to enable Developer Options
3. Go to Settings > Developer Options
4. Enable USB Debugging
5. When prompted, allow debugging from your computer

### Fixing Android Build Issues

#### Minimum SDK Version

If you get an error about needing a higher Android SDK version, update the `minSdkVersion` in your `build.gradle` file:

```gradle
defaultConfig {
    minSdkVersion 19
    // ...
}
```

#### Multi-Dex

If you get a multi-dex error, add these to your `build.gradle`:

```gradle
defaultConfig {
    multiDexEnabled true
}

dependencies {
    implementation 'com.android.support:multidex:1.0.3'
}
```

### Screen Sleeping

While developing, you may want to prevent your Android device from sleeping:

1. Go to Settings > Developer Options
2. Enable "Stay Awake"

### Summary

In this chapter, we've:

- Installed ADB and scrcpy
- Mirrored our Android phone screen
- Fixed build issues
- Prevented screen sleeping

In the next chapter, we'll set up our Firebase backend.

---

## Chapter 11: Firebase Backend Setup

Hello everyone, and welcome to chapter 11 of this course.

In this chapter, we're going to talk about our backend setup with Firebase.

### Why Firebase?

Firebase is a product by Google that is serverless (a server without you having to write code). It's reliable, has Google's financial backing, and is widely used.

### FlutterFire CLI

The FlutterFire CLI automates the Firebase setup process, which previously had to be done manually.

#### Installing FlutterFire CLI

```bash
dart pub global activate flutterfire_cli
```

#### Adding FlutterFire to PATH

Add `~/.pub-cache/bin` to your PATH.

#### Firebase CLI

You also need the Firebase CLI:

```bash
npm install -g firebase-tools
```

#### Logging In

```bash
firebase login
```

#### Configuring the Firebase Project

```bash
flutterfire configure
```

This command will:

1. Fetch your existing Firebase projects or create a new one
2. Ask for your bundle identifier
3. Configure your iOS and Android projects
4. Generate configuration files

#### Important Files

After running `flutterfire configure`, you'll have:

- `lib/firebase_options.dart` - Contains Firebase configuration for both iOS and Android

### Enabling Authentication Providers

1. Go to Firebase Console > Authentication > Sign-in methods
2. Enable Email/Password authentication

### Summary

In this chapter, we've:

- Installed FlutterFire CLI
- Installed Firebase CLI
- Configured our Firebase project
- Enabled Email/Password authentication

In the next chapter, we'll start building our registration screen.

---

## Chapter 12: Basic Register Screen

Hello and welcome to chapter number 12 of this Flutter course.

In this chapter, we're going to create a basic register screen that talks with Firebase.

### Hot Reload vs Hot Restart

#### Hot Reload

- Applies changes without losing state
- Triggered by saving files (`Cmd+S` or `Ctrl+S`)

#### Hot Restart

- Rebuilds the application with new state
- Required when making significant changes

### Stateless vs Stateful Widgets

#### Stateless Widgets

- Cannot contain mutable data
- Are rebuild when their parent rebuilds

#### Stateful Widgets

- Can contain mutable data
- Can redraw themselves when their state changes

### Creating a Registration Screen

#### Scaffold and AppBar

```dart
Scaffold(
    appBar: AppBar(
        title: Text('Register'),
    ),
)
```

#### Text Fields

```dart
TextField(
    decoration: InputDecoration(
        hintText: 'Enter your email here',
    ),
)
```

#### Text Editing Controllers

Text editing controllers are proxy objects that allow you to read the text from a text field.

```dart
late final TextEditingController emailController;

@override
void initState() {
    super.initState();
    emailController = TextEditingController();
}

@override
void dispose() {
    emailController.dispose();
    super.dispose();
}
```

#### Buttons

```dart
TextButton(
    onPressed: () {
        // Handle button press
    },
    child: Text('Register'),
)
```

### Firebase Integration

#### Initializing Firebase

```dart
await Firebase.initializeApp(
    options: DefaultFirebaseOptions.currentPlatform,
);
```

#### Registering a User

```dart
final userCredential = await FirebaseAuth.instance
    .createUserWithEmailAndPassword(
        email: email,
        password: password,
    );
```

#### Error Handling

```dart
try {
    await FirebaseAuth.instance.createUserWithEmailAndPassword(
        email: email,
        password: password,
    );
} on FirebaseAuthException catch (e) {
    if (e.code == 'weak-password') {
        // Handle weak password
    } else if (e.code == 'email-already-in-use') {
        // Handle email already in use
    } else if (e.code == 'invalid-email') {
        // Handle invalid email
    } else {
        // Handle other errors
    }
} catch (e) {
    // Handle general errors
}
```

### FutureBuilder

`FutureBuilder` is a widget that subscribes to a `Future` and rebuilds when the `Future` completes.

```dart
FutureBuilder(
    future: Firebase.initializeApp(
        options: DefaultFirebaseOptions.currentPlatform,
    ),
    builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.done) {
            return Column(
                children: [
                    TextField(controller: emailController),
                    TextField(controller: passwordController),
                    TextButton(onPressed: register, child: Text('Register')),
                ],
            );
        } else {
            return CircularProgressIndicator();
        }
    },
)
```

### AsyncSnapshot

An `AsyncSnapshot` is a wrapper around an asynchronous computation that tells you about its state.

```dart
if (snapshot.connectionState == ConnectionState.done) {
    // The future has completed
} else {
    // The future is still running
}
```

### Summary

In this chapter, we've:

- Created a registration screen
- Used `TextEditingController` for text fields
- Integrated with Firebase
- Handled registration errors
- Used `FutureBuilder`
- Used `AsyncSnapshot`

In the next chapter, we'll work on login and email verification.

---

## Chapter 13: Login View and Email Verification

Hello and welcome to chapter 13 of this Flutter course.

In this chapter, we're going to talk about the login view and email verification.

### Login Screen

#### Signing In

```dart
final userCredential = await FirebaseAuth.instance
    .signInWithEmailAndPassword(
        email: email,
        password: password,
    );
```

#### Error Handling

```dart
try {
    await FirebaseAuth.instance.signInWithEmailAndPassword(
        email: email,
        password: password,
    );
} on FirebaseAuthException catch (e) {
    if (e.code == 'user-not-found') {
        // Handle user not found
    } else if (e.code == 'wrong-password') {
        // Handle wrong password
    } else {
        // Handle other errors
    }
}
```

### Email Verification

#### Sending Email Verification

```dart
await user.sendEmailVerification();
```

#### Checking Email Verification Status

```dart
if (user.emailVerified) {
    // User's email is verified
} else {
    // User's email is not verified
}
```

### Localization

#### AppBar Title

```dart
AppBar(
    title: Text('Login'),
)
```

#### Prompt Text

```dart
Text('Please log into your account in order to interact with and create notes')
```

### Code Cleanup

#### Removing Unused Imports

Always remove unused imports to keep your code clean.

#### Adding Padding

```dart
Padding(
    padding: const EdgeInsets.all(16.0),
    child: Column(...),
)
```

#### Adding Auto-Focus

```dart
TextField(
    autofocus: true,
    // ...
)
```

### Summary

In this chapter, we've:

- Implemented login with Firebase
- Handled login errors
- Implemented email verification
- Added localization
- Cleaned up our code
- Added padding and auto-focus

In the next chapter, we'll separate app initialization from the login and register screens.

---

## Chapter 14: App Initialization

Hello and welcome to chapter number 14 of our Flutter course.

In this chapter, we're going to separate app initialization from the login and register screens.

### Moving Register View

1. Create a new file: `lib/views/register_view.dart`
2. Move the `RegisterView` class to the new file
3. Fix imports

### Creating a Home Page

The home page will handle:

- App initialization
- Displaying the correct widget based on user state

```dart
class HomePage extends StatelessWidget {
    const HomePage({super.key});

    @override
    Widget build(BuildContext context) {
        return FutureBuilder(
            future: Firebase.initializeApp(
                options: DefaultFirebaseOptions.currentPlatform,
            ),
            builder: (context, snapshot) {
                if (snapshot.connectionState == ConnectionState.done) {
                    final user = FirebaseAuth.instance.currentUser;
                    if (user != null) {
                        if (user.emailVerified) {
                            return Text('Email is verified');
                        } else {
                            return const VerifyEmailView();
                        }
                    } else {
                        return const LoginView();
                    }
                } else {
                    return const CircularProgressIndicator();
                }
            },
        );
    }
}
```

### Git Committing

```bash
git add .
git commit -m "Step 2"
git tag step-2
git push
git push --tags
```

### Summary

In this chapter, we've:

- Moved `RegisterView` to its own file
- Created a `HomePage` that handles app initialization
- Displayed the correct view based on user state

In the next chapter, we'll talk about Git and GitHub.

---

## Chapter 15: Git and GitHub

Hello and welcome to chapter 15 of this Flutter course.

In this chapter, we're going to talk about Git and GitHub. If you're a seasoned software developer, you can safely skip this chapter.

### What is Git?

Git is a piece of software on your computer that allows you to manage various changes that you make to a code base. It keeps track of:

- The date changes were made
- The person who made the changes
- The changes themselves
- The difference between recent changes and what was already committed

#### Git Repository

A Git repository is a "bucket" that wraps around your source code and keeps track of all the changes.

#### Git Commits

A commit is a saved point in time where you've saved your work.

#### Git Branches

Branches are like train lines that allow multiple people to work on the same code simultaneously.

### What is GitHub?

GitHub is a cloud service for storing your Git repositories.

### Setting Up Git

#### Installing Git

##### Mac

- Git comes with Xcode Command Line Tools
- Or install via Homebrew: `brew install git`

##### Windows

Download from `git-scm.com`

##### Linux

```bash
sudo apt-get install git
## or
sudo yum install git
```

#### Configuring Git

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Basic Git Commands

#### Initialize a Repository

```bash
git init
```

#### Check Status

```bash
git status
```

#### Add Files

```bash
git add filename
git add . ## Add all files
```

#### Commit Changes

```bash
git commit -m "Your commit message"
```

#### View Commit History

```bash
git log
```

### SSH Keys

SSH keys allow you to securely push your commits to GitHub.

#### Generating an SSH Key

```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

#### Adding SSH Key to GitHub

1. Copy the public key: `cat ~/.ssh/id_ed25519.pub`
2. Go to GitHub > Settings > SSH and GPG keys
3. Add a new SSH key

### GPG Keys

GPG keys allow you to sign your commits, verifying that you are who you say you are.

#### Installing GPG

##### Mac

Install GPG tools from `gpgtools.org`

##### Windows

Install Gpg4win from `gpg4win.org`

##### Linux

```bash
sudo apt-get install gpg
## or
sudo yum install gpg
```

#### Generating a GPG Key

```bash
gpg --full-generate-key
```

#### Adding GPG Key to GitHub

1. Export your GPG key: `gpg --armor --export YOUR_KEY_ID`
2. Go to GitHub > Settings > SSH and GPG keys
3. Add a new GPG key

#### Telling Git About Your GPG Key

```bash
git config --global user.signingkey YOUR_KEY_ID
git config --global commit.gpgsign true
```

### Pushing to GitHub

#### Creating a GitHub Repository

1. Go to GitHub
2. Click "New repository"
3. Give it a name
4. Choose public or private
5. Create the repository

#### Connecting Local Repository to GitHub

```bash
git remote add origin git@github.com:username/repository.git
git branch -M main
git push -u origin main
```

#### Tagging

Tags are labels for important commits.

```bash
git tag step-1
git push --tags
```

### Summary

In this chapter, we've:

- Learned what Git and GitHub are
- Set up Git
- Learned basic Git commands
- Set up SSH and GPG keys
- Pushed our code to GitHub

In the next chapter, we'll talk about email verification.

---

## Chapter 16: Email Verification

Hello and welcome to chapter 16 of this Flutter course.

In this chapter, we're going to talk about email verification.

### Why Email Verification?

People can sign up with emails they don't own. Email verification ensures that users actually own the email address they're registering with.

### Verify Email View

#### Creating the View

```dart
class VerifyEmailView extends StatefulWidget {
    const VerifyEmailView({super.key});

    @override
    State<VerifyEmailView> createState() => _VerifyEmailViewState();
}

class _VerifyEmailViewState extends State<VerifyEmailView> {
    @override
    Widget build(BuildContext context) {
        return Scaffold(
            appBar: AppBar(
                title: const Text('Verify Email'),
            ),
            body: Column(
                children: [
                    const Text('We\'ve sent you an email verification. Please open it to verify your account.'),
                    TextButton(
                        onPressed: () async {
                            final user = FirebaseAuth.instance.currentUser;
                            if (user != null) {
                                await user.sendEmailVerification();
                            }
                        },
                        child: const Text('Send email verification'),
                    ),
                    TextButton(
                        onPressed: () {
                            Navigator.of(context).pushNamedAndRemoveUntil(
                                registerRoute,
                                (_) => false,
                            );
                        },
                        child: const Text('Restart'),
                    ),
                ],
            ),
        );
    }
}
```

#### Sending Email Verification

```dart
await user.sendEmailVerification();
```

#### Sign Out

```dart
await FirebaseAuth.instance.signOut();
```

#### Navigation

```dart
Navigator.of(context).pushNamedAndRemoveUntil(
    registerRoute,
    (_) => false,
);
```

### Summary

In this chapter, we've:

- Created a verify email view
- Sent email verification
- Implemented sign out
- Implemented navigation

In the next chapter, we'll create links between screens.

---

## Chapter 17: Screen Links

Hello and welcome to chapter 17 of this Flutter course.

In this chapter, we're going to create links between our screens.

### Named Routes

#### Anonymous Routes

Routes defined inline without a name.

#### Named Routes

Routes defined with a name in the main function, making them reusable.

### Defining Named Routes

#### Routes Constants

```dart
const loginRoute = '/login/';
const registerRoute = '/register/';
const notesRoute = '/notes/';
const verifyEmailRoute = '/verify-email/';
```

#### Registering Routes

```dart
routes: {
    loginRoute: (context) => const LoginView(),
    registerRoute: (context) => const RegisterView(),
    notesRoute: (context) => const NotesView(),
    verifyEmailRoute: (context) => const VerifyEmailView(),
},
```

#### Navigating with Named Routes

```dart
Navigator.of(context).pushNamedAndRemoveUntil(
    registerRoute,
    (_) => false,
);
```

#### Pushing Named Routes

```dart
Navigator.of(context).pushNamed(registerRoute);
```

### Moving Files

#### Move Notes View

1. Create `lib/views/notes/notes_view.dart`
2. Move `NotesView` to the new file
3. Fix imports

#### Move Menu Action

1. Create `lib/enums/menu_action.dart`
2. Move `MenuAction` to the new file
3. Fix imports

### Git Committing

```bash
git add .
git commit -m "Step 5"
git tag step-5
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created named routes
- Moved files to their proper locations
- Fixed imports

In the next chapter, we'll work on the main UI and logout.

---

## Chapter 18: Main UI and Logout

Hello and welcome to chapter 18 of this Flutter course.

In this chapter, we're going to work on the main UI of our application and allow the user to log out.

### Notes View

#### Creating the View

```dart
class NotesView extends StatefulWidget {
    const NotesView({super.key});

    @override
    State<NotesView> createState() => _NotesViewState();
}

class _NotesViewState extends State<NotesView> {
    @override
    Widget build(BuildContext context) {
        return Scaffold(
            appBar: AppBar(
                title: const Text('Your Notes'),
                actions: [
                    PopupMenuButton<MenuAction>(
                        onSelected: (value) {
                            // Handle menu item selection
                        },
                        itemBuilder: (context) {
                            return const [
                                PopupMenuItem<MenuAction>(
                                    value: MenuAction.logout,
                                    child: Text('Log out'),
                                ),
                            ];
                        },
                    ),
                ],
            ),
        );
    }
}
```

### PopupMenuButton and PopupMenuItem

#### PopupMenuButton

Displays a menu when pressed and calls `onSelected` when the menu is dismissed.

#### PopupMenuItem

An item in a popup menu, with a `value` and a `child`.

### Enumerations

```dart
enum MenuAction {
    logout,
}
```

### Alert Dialog

#### ShowDialog

```dart
Future<bool> showLogoutDialog(BuildContext context) {
    return showDialog<bool>(
        context: context,
        builder: (context) {
            return AlertDialog(
                title: const Text('Log out'),
                content: const Text('Are you sure you want to log out?'),
                actions: [
                    TextButton(
                        onPressed: () {
                            Navigator.of(context).pop(false);
                        },
                        child: const Text('Cancel'),
                    ),
                    TextButton(
                        onPressed: () {
                            Navigator.of(context).pop(true);
                        },
                        child: const Text('Log out'),
                    ),
                ],
            );
        },
    ).then((value) => value ?? false);
}
```

### Logout Functionality

```dart
if (shouldLogout) {
    await FirebaseAuth.instance.signOut();
    Navigator.of(context).pushNamedAndRemoveUntil(
        loginRoute,
        (_) => false,
    );
}
```

### Git Committing

```bash
git add .
git commit -m "Step 3"
git tag step-3
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created the main UI
- Added a logout button in the AppBar
- Implemented an alert dialog
- Implemented logout functionality
- Cleaned up our code

In the next chapter, we'll fix the login screen routing.

---

## Chapter 19: Fixing Login Routing

Hello and welcome to chapter 19 of this Flutter course.

In this chapter, we're going to fix the login screen so that it routes properly.

### The Problem

The login view logs the user in but doesn't navigate to the notes view.

### Fixing Login Routing

#### After Successful Login

```dart
Navigator.of(context).pushNamedAndRemoveUntil(
    notesRoute,
    (_) => false,
);
```

#### The `pushNamedAndRemoveUntil` Method

- **Push**: Pushes a new screen on the navigation stack
- **Named**: Uses a named route
- **Remove Until**: Removes all previous routes until the condition returns `true`

### Code Cleanup

#### Removing Print Statements

```dart
// Remove print statements and use devtools.log instead
import 'dart:developer' as devtools show log;

devtools.log(userCredential.toString());
```

### Git Committing

```bash
git add .
git commit -m "Step 4"
git tag step-4
git push
git push --tags
```

### Summary

In this chapter, we've:

- Fixed login routing
- Cleaned up our code
- Committed our changes

In the next chapter, we'll clean up our routes.

---

## Chapter 20: Route Cleanup

Hello and welcome to chapter 20 of this Flutter course.

In this chapter, we're going to clean up our routes.

### The Problem

Routes are hard-coded in multiple places, which makes them difficult to maintain.

### Creating Route Constants

#### Route Constants File

```dart
const loginRoute = '/login/';
const registerRoute = '/register/';
const notesRoute = '/notes/';
const verifyEmailRoute = '/verify-email/';
```

#### Using Route Constants

```dart
// Instead of:
Navigator.of(context).pushNamedAndRemoveUntil('/register/', (_) => false);

// Use:
Navigator.of(context).pushNamedAndRemoveUntil(registerRoute, (_) => false);
```

### Git Committing

```bash
git add .
git commit -m "Step 5"
git tag step-5
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created route constants
- Replaced hard-coded routes with constants
- Committed our changes

In the next chapter, we'll clean up error handling.

---

## Chapter 21: Error Handling Cleanup

Hello and welcome to chapter 21 of this Flutter course.

In this chapter, we're going to clean up error handling in our login view.

### The Problem

Currently, errors are logged to the console, which is not useful for end users.

### Creating a Generic Error Dialog

#### Show Error Dialog

```dart
Future<void> showErrorDialog(BuildContext context, String text) {
    return showDialog(
        context: context,
        builder: (context) {
            return AlertDialog(
                title: const Text('An error occurred'),
                content: Text(text),
                actions: [
                    TextButton(
                        onPressed: () {
                            Navigator.of(context).pop();
                        },
                        child: const Text('OK'),
                    ),
                ],
            );
        },
    );
}
```

### Using the Error Dialog

```dart
on FirebaseAuthException catch (e) {
    if (e.code == 'user-not-found') {
        await showErrorDialog(context, 'User not found');
    } else if (e.code == 'wrong-password') {
        await showErrorDialog(context, 'Wrong credentials');
    } else {
        await showErrorDialog(context, 'Error: ${e.code}');
    }
} catch (e) {
    await showErrorDialog(context, e.toString());
}
```

### Creating a Utilities Folder

1. Create `lib/utilities/show_error_dialog.dart`
2. Move the `showErrorDialog` function to the new file
3. Fix imports

### Git Committing

```bash
git add .
git commit -m "Step 6"
git tag step-6
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created a generic error dialog
- Replaced log statements with error dialogs
- Moved the error dialog to a utilities folder
- Committed our changes

In the next chapter, we'll clean up error handling in the register view.

---

## Chapter 22: Register View Error Handling

Hello everyone, and welcome to chapter 22 of this Flutter course.

In this chapter, we're going to fix error handling in the register view.

### Register Error Handling

#### Weak Password

```dart
else if (e.code == 'weak-password') {
    await showErrorDialog(context, 'Weak password');
}
```

#### Email Already in Use

```dart
else if (e.code == 'email-already-in-use') {
    await showErrorDialog(context, 'Email is already in use');
}
```

#### Invalid Email

```dart
else if (e.code == 'invalid-email') {
    await showErrorDialog(context, 'Invalid email address');
}
```

#### Other Firebase Auth Errors

```dart
else {
    await showErrorDialog(context, 'Error: ${e.code}');
}
```

#### Generic Errors

```dart
catch (e) {
    await showErrorDialog(context, e.toString());
}
```

### After Successful Registration

#### Send Email Verification

```dart
final user = FirebaseAuth.instance.currentUser;
await user?.sendEmailVerification();
```

#### Navigate to Verify Email View

```dart
Navigator.of(context).pushNamed(verifyEmailRoute);
```

### Adding a Route for Verify Email

#### Define the Route

```dart
const verifyEmailRoute = '/verify-email/';
```

#### Register the Route

```dart
verifyEmailRoute: (context) => const VerifyEmailView(),
```

#### Use the Route

```dart
Navigator.of(context).pushNamed(verifyEmailRoute);
```

### Updating the Verify Email View

#### Add a Message

```dart
const Text('We\'ve sent you an email verification. Please open it to verify your account.'),
const Text('If you haven\'t received a verification email yet, press the button below.'),
```

### Git Committing

```bash
git add .
git commit -m "Step 7"
git tag step-7
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added error handling to the register view
- Sent email verification after registration
- Navigated to the verify email view
- Added a route for verify email
- Committed our changes

In the next chapter, we'll ensure users verify their email before accessing the main UI.

---

## Chapter 23: Email Verification Check

Hello everyone, and welcome to chapter 23 of this Flutter course.

In this chapter, we're going to ensure that users verify their email before accessing the main UI.

### The Problem

Users can log in without verifying their email address.

### Login Verification Check

#### Get the Current User

```dart
final user = FirebaseAuth.instance.currentUser;
```

#### Check Email Verification

```dart
if (user!.emailVerified) {
    // User is verified, navigate to notes view
    Navigator.of(context).pushNamedAndRemoveUntil(
        notesRoute,
        (_) => false,
    );
} else {
    // User is not verified, navigate to verify email view
    Navigator.of(context).pushNamedAndRemoveUntil(
        verifyEmailRoute,
        (_) => false,
    );
}
```

### Testing the Flow

1. Register a new user
2. Don't verify the email
3. Try to log in
4. You should be taken to the verify email view

### Git Committing

```bash
git add .
git commit -m "Step 8"
git tag step-8
git push
git push --tags
```

### Summary

In this chapter, we've:

- Checked email verification during login
- Navigated to the appropriate view
- Tested the flow

In the next chapter, we'll create an authentication service.

---

## Chapter 24: Authentication Service

Hello and welcome to chapter 24 of this Flutter course.

In this chapter, we're going to create an authentication service.

### Why an Authentication Service?

- Separates authentication logic from the UI
- Makes the code more maintainable
- Allows for multiple authentication providers

### Architecture

```
UI -> AuthService -> AuthProvider -> Firebase
```

#### Components

1. **Auth User**: Our own user class
2. **Auth Provider**: Abstract class defining the interface
3. **Firebase Auth Provider**: Concrete implementation
4. **Auth Service**: Exposes provider functionality to the UI

### Auth User

```dart
class AuthUser {
    final bool isEmailVerified;
    final String email;

    const AuthUser({
        required this.isEmailVerified,
        required this.email,
    });

    factory AuthUser.fromFirebase(User user) {
        return AuthUser(
            isEmailVerified: user.emailVerified,
            email: user.email!,
        );
    }
}
```

### Auth Provider (Abstract)

```dart
abstract class AuthProvider {
    AuthUser? get currentUser;

    Future<void> initialize();

    Future<AuthUser> login({
        required String email,
        required String password,
    });

    Future<AuthUser> createUser({
        required String email,
        required String password,
    });

    Future<void> logout();

    Future<void> sendEmailVerification();
}
```

### Firebase Auth Provider

```dart
class FirebaseAuthProvider implements AuthProvider {
    @override
    AuthUser? get currentUser {
        final user = FirebaseAuth.instance.currentUser;
        if (user != null) {
            return AuthUser.fromFirebase(user);
        }
        return null;
    }

    @override
    Future<void> initialize() async {
        await Firebase.initializeApp(
            options: DefaultFirebaseOptions.currentPlatform,
        );
    }

    @override
    Future<AuthUser> login({
        required String email,
        required String password,
    }) async {
        try {
            final userCredential = await FirebaseAuth.instance
                .signInWithEmailAndPassword(
                    email: email,
                    password: password,
                );
            final user = userCredential.user;
            if (user != null) {
                return AuthUser.fromFirebase(user);
            }
            throw UserNotLoggedInAuthException();
        } on FirebaseAuthException catch (e) {
            if (e.code == 'user-not-found') {
                throw UserNotFoundAuthException();
            } else if (e.code == 'wrong-password') {
                throw WrongPasswordAuthException();
            } else {
                throw GenericAuthException();
            }
        } catch (_) {
            throw GenericAuthException();
        }
    }

    // ... implement other methods
}
```

### Auth Service

```dart
class AuthService implements AuthProvider {
    final AuthProvider provider;

    AuthService(this.provider);

    factory AuthService.firebase() {
        return AuthService(FirebaseAuthProvider());
    }

    @override
    AuthUser? get currentUser => provider.currentUser;

    @override
    Future<void> initialize() => provider.initialize();

    @override
    Future<AuthUser> login({required String email, required String password}) =>
        provider.login(email: email, password: password);

    @override
    Future<AuthUser> createUser({required String email, required String password}) =>
        provider.createUser(email: email, password: password);

    @override
    Future<void> logout() => provider.logout();

    @override
    Future<void> sendEmailVerification() => provider.sendEmailVerification();
}
```

### Git Committing

```bash
git add .
git commit -m "Step 8"
git tag step-8
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created an auth user class
- Created an abstract auth provider
- Implemented a Firebase auth provider
- Created an auth service
- Committed our changes

In the next chapter, we'll migrate our existing code to use the auth service.

---

## Chapter 25: Using the Auth Service

Hello everyone, and welcome to chapter 25 of this Flutter course.

In this chapter, we're going to migrate our existing code to use the new authentication service.

### Adding a Factory to AuthService

```dart
factory AuthService.firebase() {
    return AuthService(FirebaseAuthProvider());
}
```

### Using AuthService in Home Page

```dart
final authService = AuthService.firebase();
await authService.initialize();

final user = authService.currentUser;
if (user != null) {
    if (user.isEmailVerified) {
        return const NotesView();
    } else {
        return const VerifyEmailView();
    }
} else {
    return const LoginView();
}
```

### Using AuthService in Login View

```dart
final authService = AuthService.firebase();
await authService.login(email: email, password: password);

final user = authService.currentUser;
if (user?.isEmailVerified ?? false) {
    // Go to notes view
} else {
    // Go to verify email view
}
```

### Using AuthService in Register View

```dart
final authService = AuthService.firebase();
await authService.createUser(email: email, password: password);
await authService.sendEmailVerification();

// Navigate to verify email view
```

### Using AuthService in Notes View

```dart
await authService.logout();
```

### Using AuthService in Verify Email View

```dart
await authService.sendEmailVerification();
await authService.logout();
```

### Removing Firebase Imports from UI

After migrating to the auth service, you should remove all Firebase imports from your UI files.

### Git Committing

```bash
git add .
git commit -m "Step 9"
git tag step-9
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added a factory to the auth service
- Used the auth service in all UI files
- Removed Firebase imports from UI files
- Committed our changes

In the next chapter, we'll write tests for our auth service.

---

## Chapter 26: Unit Tests

Hello and welcome to chapter 26 of this Flutter course.

In this chapter, we're going to write unit tests for our authentication service.

### Why Tests?

- Ensure code works as expected
- Prevent regressions
- Make code more robust

### Types of Tests

1. **Unit Tests**: Test a single unit of code in isolation
2. **Widget Tests**: Test UI widgets
3. **Integration Tests**: Test the entire app

### Test-Driven Development (TDD)

Write tests first, then write code that passes the tests.

### Adding the Test Package

```bash
flutter pub add test --dev
```

### Creating a Test File

1. Delete the default test file
2. Create `test/auth_test.dart`

### Writing Tests

#### Test Setup

```dart
import 'package:test/test.dart';

void main() {
    group('Mock Auth Provider', () {
        test('Should not be initialized to begin with', () {
            final provider = MockAuthProvider();
            expect(provider.isInitialized, false);
        });
    });
}
```

#### Mock Auth Provider

```dart
class MockAuthProvider implements AuthProvider {
    var _isInitialized = false;
    AuthUser? _user;

    bool get isInitialized => _isInitialized;

    @override
    Future<void> initialize() async {
        await Future.delayed(const Duration(seconds: 1));
        _isInitialized = true;
    }

    // ... implement other methods
}
```

#### Testing Initialization

```dart
test('Should be able to initialize in less than 2 seconds', () {
    final provider = MockAuthProvider();
    await provider.initialize();
    expect(provider.isInitialized, true);
}, timeout: const Timeout(Duration(seconds: 2)));
```

#### Testing User Creation

```dart
test('Create user should delegate to login function', () async {
    final provider = MockAuthProvider();
    await provider.initialize();

    // Test with bad email
    expect(
        () => provider.createUser(
            email: 'foo@bar.com',
            password: 'password',
        ),
        throwsA(isA<UserNotFoundAuthException>()),
    );

    // Test with bad password
    expect(
        () => provider.createUser(
            email: 'someone@bar.com',
            password: 'foobar',
        ),
        throwsA(isA<WrongPasswordAuthException>()),
    );

    // Test with valid credentials
    final user = await provider.createUser(
        email: 'foo',
        password: 'bar',
    );
    expect(provider.currentUser, user);
    expect(user.isEmailVerified, false);
});
```

#### Testing Email Verification

```dart
test('Logged in user should be able to get verified', () async {
    final provider = MockAuthProvider();
    await provider.initialize();

    final user = await provider.createUser(
        email: 'foo',
        password: 'bar',
    );
    expect(user.isEmailVerified, false);

    await provider.sendEmailVerification();
    final currentUser = provider.currentUser;
    expect(currentUser, isNotNull);
    expect(currentUser?.isEmailVerified, true);
});
```

#### Running Tests

```bash
flutter test test/auth_test.dart
```

### Git Committing

```bash
git add .
git commit -m "Step 10"
git tag step-10
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added the test package
- Created a mock auth provider
- Written tests for our auth provider
- Run the tests

In the next chapter, we'll create a local database for storing notes.

---

## Chapter 27: Local Database

Hello and welcome to chapter 27 of this Flutter course.

In this chapter, we're going to create a local database for storing notes.

### CRUD Operations

CRUD stands for:

- **C**: Create
- **R**: Read
- **U**: Update
- **D**: Delete

### What is SQLite?

SQLite is a C language library that implements a small, fast, self-contained, high-reliability, full-featured SQL database engine. It's the most used database engine in the world.

### Database Design

#### Users Table

| Column | Type    | Description                 |
| ------ | ------- | --------------------------- |
| id     | INTEGER | Primary key, auto-increment |
| email  | TEXT    | User's email, unique        |

#### Notes Table

| Column               | Type    | Description                 |
| -------------------- | ------- | --------------------------- |
| id                   | INTEGER | Primary key, auto-increment |
| user_id              | INTEGER | Foreign key to users table  |
| text                 | TEXT    | Note content                |
| is_synced_with_cloud | INTEGER | 0 = not synced, 1 = synced  |

### Dependencies

```bash
flutter pub add sqflite
flutter pub add path_provider
flutter pub add path
```

- `sqflite`: SQLite plugin for Flutter
- `path_provider`: Gets the app's documents directory
- `path`: Provides path manipulation functions

### Database Classes

#### Database User

```dart
class DatabaseUser {
    final int id;
    final String email;

    const DatabaseUser({
        required this.id,
        required this.email,
    });

    factory DatabaseUser.fromRow(Map<String, Object?> map) {
        return DatabaseUser(
            id: map[idColumn] as int,
            email: map[emailColumn] as String,
        );
    }

    @override
    String toString() => 'Person, ID = $id, email = $email';

    @override
    bool operator ==(covariant DatabaseUser other) => id == other.id;

    @override
    int get hashCode => id.hashCode;
}
```

#### Database Note

```dart
class DatabaseNote {
    final int id;
    final int userId;
    final String text;
    final bool isSyncedWithCloud;

    const DatabaseNote({
        required this.id,
        required this.userId,
        required this.text,
        required this.isSyncedWithCloud,
    });

    factory DatabaseNote.fromRow(Map<String, Object?> map) {
        return DatabaseNote(
            id: map[idColumn] as int,
            userId: map[userIdColumn] as int,
            text: map[textColumn] as String,
            isSyncedWithCloud: map[isSyncedWithCloudColumn] as int == 1,
        );
    }

    @override
    String toString() =>
        'Note, ID = $id, userID = $userId, '
        'isSyncedWithCloud = $isSyncedWithCloud';

    @override
    bool operator ==(covariant DatabaseNote other) => id == other.id;

    @override
    int get hashCode => id.hashCode;
}
```

### Note Service

#### Singleton Pattern

```dart
class NotesService {
    static final NotesService _shared = NotesService._sharedInstance();

    NotesService._sharedInstance();

    factory NotesService() => _shared;
}
```

#### Opening the Database

```dart
Future<void> open() async {
    if (db != null) {
        throw DatabaseAlreadyOpenException();
    }

    try {
        final docsPath = await getApplicationDocumentsDirectory();
        final dbPath = join(docsPath.path, dbName);

        db = await openDatabase(
            dbPath,
            onCreate: (db, version) async {
                await db.execute(createUserTable);
                await db.execute(createNoteTable);
            },
            version: 1,
        );
    } on MissingPlatformDirectoryException {
        throw UnableToGetDocumentsDirectoryException();
    }
}
```

#### Closing the Database

```dart
Future<void> close() async {
    if (db == null) {
        throw DatabaseNotOpenException();
    }

    await db!.close();
    db = null;
}
```

#### Getting the Database or Throwing

```dart
Database _getDatabaseOrThrow() {
    if (db == null) {
        throw DatabaseNotOpenException();
    }
    return db!;
}
```

#### CRUD Operations

##### Delete User

```dart
Future<void> deleteUser({required String email}) async {
    final db = _getDatabaseOrThrow();

    final deletedCount = await db.delete(
        userTable,
        where: 'email = ?',
        whereArgs: [email.toLowerCase()],
    );

    if (deletedCount != 1) {
        throw CouldNotDeleteUserException();
    }
}
```

##### Create User

```dart
Future<DatabaseUser> createUser({required String email}) async {
    final db = _getDatabaseOrThrow();

    final existingUser = await db.query(
        userTable,
        limit: 1,
        where: 'email = ?',
        whereArgs: [email.toLowerCase()],
    );

    if (existingUser.isNotEmpty) {
        throw UserAlreadyExistsException();
    }

    final userId = await db.insert(
        userTable,
        {emailColumn: email.toLowerCase()},
    );

    return DatabaseUser(id: userId, email: email);
}
```

##### Get User

```dart
Future<DatabaseUser> getUser({required String email}) async {
    final db = _getDatabaseOrThrow();

    final results = await db.query(
        userTable,
        limit: 1,
        where: 'email = ?',
        whereArgs: [email.toLowerCase()],
    );

    if (results.isEmpty) {
        throw CouldNotFindUserException();
    }

    return DatabaseUser.fromRow(results.first);
}
```

##### Create Note

```dart
Future<DatabaseNote> createNote({required DatabaseUser owner}) async {
    final db = _getDatabaseOrThrow();

    final dbUser = await getUser(email: owner.email);

    if (dbUser != owner) {
        throw CouldNotFindUserException();
    }

    const text = '';

    final noteId = await db.insert(
        noteTable,
        {
            userIdColumn: owner.id,
            textColumn: text,
            isSyncedWithCloudColumn: 1,
        },
    );

    return DatabaseNote(
        id: noteId,
        userId: owner.id,
        text: text,
        isSyncedWithCloud: true,
    );
}
```

##### Delete Note

```dart
Future<void> deleteNote({required int id}) async {
    final db = _getDatabaseOrThrow();

    final deletedCount = await db.delete(
        noteTable,
        where: 'id = ?',
        whereArgs: [id],
    );

    if (deletedCount == 0) {
        throw CouldNotDeleteNoteException();
    }
}
```

##### Get All Notes

```dart
Future<Iterable<DatabaseNote>> getAllNotes() async {
    final db = _getDatabaseOrThrow();

    final notes = await db.query(noteTable);

    return notes.map((noteRow) => DatabaseNote.fromRow(noteRow));
}
```

##### Get Note

```dart
Future<DatabaseNote> getNote({required int id}) async {
    final db = _getDatabaseOrThrow();

    final notes = await db.query(
        noteTable,
        limit: 1,
        where: 'id = ?',
        whereArgs: [id],
    );

    if (notes.isEmpty) {
        throw CouldNotFindNoteException();
    }

    return DatabaseNote.fromRow(notes.first);
}
```

##### Update Note

```dart
Future<DatabaseNote> updateNote({
    required DatabaseNote note,
    required String text,
}) async {
    final db = _getDatabaseOrThrow();

    await getNote(id: note.id);

    final updatesCount = await db.update(
        noteTable,
        {
            textColumn: text,
            isSyncedWithCloudColumn: 0,
        },
        where: 'id = ?',
        whereArgs: [note.id],
    );

    if (updatesCount == 0) {
        throw CouldNotUpdateNoteException();
    }

    return getNote(id: note.id);
}
```

#### Get or Create User

```dart
Future<DatabaseUser> getOrCreateUser({
    required String email,
    bool setAsCurrentUser = true,
}) async {
    try {
        final user = await getUser(email: email);
        if (setAsCurrentUser) {
            _currentUser = user;
        }
        return user;
    } on CouldNotFindUserException {
        final createdUser = await createUser(email: email);
        if (setAsCurrentUser) {
            _currentUser = createdUser;
        }
        return createdUser;
    }
}
```

### Git Committing

```bash
git add .
git commit -m "Step 11"
git tag step-11
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created a local database
- Defined database classes
- Implemented CRUD operations
- Committed our changes

In the next chapter, we'll work on streams and stream controllers.

---

## Chapter 28: Streams and Stream Controllers

Hello everyone, and welcome to chapter 28 of this Flutter course.

In this chapter, we're going to work with streams and stream controllers.

### What are Streams?

A stream is a continuous pipe of data that either:

- Completes successfully
- Never completes
- Errors out

### What are Stream Controllers?

A stream controller is your interface to a stream. It allows you to:

- Add data to the stream
- Read data from the stream
- Control the stream

### Caching Notes

#### Notes List

```dart
List<DatabaseNote> _notes = [];
```

#### Stream Controller

```dart
late final StreamController<List<DatabaseNote>> _notesStreamController;

// Initialize in the constructor
_notesStreamController = StreamController<List<DatabaseNote>>.broadcast(
    onListen: () {
        _notesStreamController.sink.add(_notes);
    },
);
```

#### Cache Notes

```dart
Future<void> _cacheNotes() async {
    final allNotes = await getAllNotes();
    _notes = allNotes.toList();
    _notesStreamController.sink.add(_notes);
}
```

### Updating Cache on CRUD Operations

#### Create Note

```dart
_notes.add(newNote);
_notesStreamController.sink.add(_notes);
```

#### Delete Note

```dart
_notes.removeWhere((note) => note.id == id);
_notesStreamController.sink.add(_notes);
```

#### Delete All Notes

```dart
_notes = [];
_notesStreamController.sink.add(_notes);
```

#### Update Note

```dart
_notes.removeWhere((note) => note.id == updatedNote.id);
_notes.add(updatedNote);
_notesStreamController.sink.add(_notes);
```

### Git Committing

```bash
git add .
git commit -m "Step 12"
git tag step-12
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added caching to our notes service
- Created a stream controller
- Updated the cache on CRUD operations
- Committed our changes

In the next chapter, we'll display notes in the UI.

---

## Chapter 29: Displaying Notes

Hello everyone, and welcome to chapter 29 of this Flutter course.

In this chapter, we're going to display notes in the UI.

### Adding Email to AuthUser

```dart
class AuthUser {
    final bool isEmailVerified;
    final String email;

    const AuthUser({
        required this.isEmailVerified,
        required this.email,
    });

    factory AuthUser.fromFirebase(User user) {
        return AuthUser(
            isEmailVerified: user.emailVerified,
            email: user.email!,
        );
    }
}
```

### Notes View Setup

#### Opening the Database

```dart
@override
void initState() {
    super.initState();
    _notesService = NotesService();
    _notesService.open();
}
```

#### Closing the Database

```dart
@override
void dispose() {
    _notesService.close();
    super.dispose();
}
```

#### Getting the User's Email

```dart
String get _userEmail =>
    AuthService.firebase().currentUser!.email;
```

### FutureBuilder and StreamBuilder

#### FutureBuilder

Used for a single asynchronous operation (e.g., creating a user).

#### StreamBuilder

Used for a stream of data (e.g., listening to notes changes).

#### Connection States

- `none`: Not connected to any asynchronous computation
- `waiting`: Connected to an asynchronous computation and waiting
- `active`: Connected to an active asynchronous computation
- `done`: Connected to a finished asynchronous computation

### Displaying Notes

#### Notes List View

```dart
class NotesListView extends StatelessWidget {
    final Iterable<DatabaseNote> notes;
    final void Function(DatabaseNote) onDeleteNote;
    final void Function(DatabaseNote) onTap;

    const NotesListView({
        super.key,
        required this.notes,
        required this.onDeleteNote,
        required this.onTap,
    });

    @override
    Widget build(BuildContext context) {
        return ListView.builder(
            itemCount: notes.length,
            itemBuilder: (context, index) {
                final note = notes.elementAt(index);
                return ListTile(
                    title: Text(
                        note.text,
                        maxLines: 1,
                        softWrap: true,
                        overflow: TextOverflow.ellipsis,
                    ),
                    trailing: IconButton(
                        onPressed: () {
                            // Show delete dialog
                        },
                        icon: const Icon(Icons.delete),
                    ),
                    onTap: () => onTap(note),
                );
            },
        );
    }
}
```

### StreamBuilder for Notes

```dart
StreamBuilder<Iterable<DatabaseNote>>(
    stream: _notesService.allNotes,
    builder: (context, snapshot) {
        if (snapshot.hasData) {
            final allNotes = snapshot.data as List<DatabaseNote>;
            return NotesListView(
                notes: allNotes,
                onDeleteNote: (note) async {
                    await _notesService.deleteNote(id: note.id);
                },
                onTap: (note) {
                    // Navigate to note editing view
                },
            );
        } else {
            return const CircularProgressIndicator();
        }
    },
),
```

### Singleton Pattern for NotesService

```dart
class NotesService {
    static final NotesService _shared = NotesService._sharedInstance();

    NotesService._sharedInstance();

    factory NotesService() => _shared;
}
```

### Git Committing

```bash
git add .
git commit -m "Step 13"
git tag step-13
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added email to the auth user
- Opened and closed the database
- Created a notes list view
- Used a stream builder to display notes
- Made NotesService a singleton
- Committed our changes

In the next chapter, we'll create a new note view.

---

## Chapter 30: New Note View

Hello everyone, and welcome to chapter 30 of this Flutter course.

In this chapter, we're going to create a new note view.

### Creating the New Note View

#### Moving Notes View

Move `notes_view.dart` to `lib/views/notes/` folder.

#### Creating New Note View

1. Create `lib/views/notes/new_note_view.dart`
2. Create a stateful widget called `NewNoteView`

### Adding a Route

#### Define the Route

```dart
const newNoteRoute = '/notes/new-note/';
```

#### Register the Route

```dart
newNoteRoute: (context) => const NewNoteView(),
```

### Adding a Plus Button

#### IconButton

```dart
IconButton(
    onPressed: () {
        Navigator.of(context).pushNamed(newNoteRoute);
    },
    icon: const Icon(Icons.add),
),
```

### Git Committing

```bash
git add .
git commit -m "Step 14"
git tag step-14
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created a new note view
- Added a route for the new note view
- Added a plus button to the notes view
- Committed our changes

In the next chapter, we'll add logic to the new note view.

---

## Chapter 31: New Note View Logic

Hello everyone, and welcome to chapter 31 of this Flutter course.

In this chapter, we're going to add logic to the new note view.

### Creating a New Note

#### Note Variable

```dart
DatabaseNote? _note;
```

#### Notes Service Instance

```dart
late final NotesService _notesService;
```

#### Text Editing Controller

```dart
late final TextEditingController _textController;
```

#### Create New Note Function

```dart
Future<DatabaseNote> _createNewNote() async {
    if (_note != null) {
        return _note!;
    }

    final currentUser = AuthService.firebase().currentUser!;
    final owner = await _notesService.getOrCreateUser(
        email: currentUser.email,
    );

    final newNote = await _notesService.createNote(owner: owner);
    _note = newNote;

    return newNote;
}
```

#### Delete Note If Text Empty

```dart
void _deleteNoteIfTextEmpty() {
    final note = _note;
    if (_textController.text.isEmpty && note != null) {
        _notesService.deleteNote(id: note.id);
    }
}
```

#### Save Note If Text Not Empty

```dart
void _saveNoteIfTextNotEmpty() async {
    final note = _note;
    if (note != null && _textController.text.isNotEmpty) {
        await _notesService.updateNote(
            note: note,
            text: _textController.text,
        );
    }
}
```

#### Text Controller Listener

```dart
void _textControllerListener() {
    final note = _note;
    if (note != null) {
        final text = _textController.text;
        await _notesService.updateNote(note: note, text: text);
    }
}
```

#### Setup Text Controller Listener

```dart
void _setupTextControllerListener() {
    _textController.removeListener(_textControllerListener);
    _textController.addListener(_textControllerListener);
}
```

#### Init State

```dart
@override
void initState() {
    super.initState();

    _notesService = NotesService();
    _textController = TextEditingController();
}
```

#### Dispose

```dart
@override
void dispose() {
    _deleteNoteIfTextEmpty();
    _saveNoteIfTextNotEmpty();
    _textController.dispose();
    super.dispose();
}
```

### UI Implementation

#### FutureBuilder

```dart
body: FutureBuilder<DatabaseNote>(
    future: _createNewNote(),
    builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.done) {
            _note = snapshot.data as DatabaseNote;
            _setupTextControllerListener();
            return TextField(
                controller: _textController,
                keyboardType: TextInputType.multiline,
                maxLines: null,
                decoration: const InputDecoration(
                    hintText: 'Start typing your note here...',
                ),
            );
        } else {
            return const CircularProgressIndicator();
        }
    },
),
```

### Git Committing

```bash
git add .
git commit -m "Step 15"
git tag step-15
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added logic to create a new note
- Added functionality to delete empty notes
- Added functionality to save notes
- Added a text controller listener
- Implemented the UI

In the next chapter, we'll display notes in the list view.

---

## Chapter 32: Displaying Notes in ListView

Hello everyone, and welcome to chapter 32 of this Flutter course.

In this chapter, we're going to display notes in the list view.

### Broadcast Stream Controller Issue

A broadcast stream controller doesn't hold onto its current value for new listeners. To fix this, use the `onListen` callback:

```dart
_notesStreamController = StreamController<List<DatabaseNote>>.broadcast(
    onListen: () {
        _notesStreamController.sink.add(_notes);
    },
);
```

### Fixing Database Close on Hot Reload

Remove `_notesService.close()` from the dispose method in NotesView.

### Creating NotesListView

#### NotesListView Widget

```dart
class NotesListView extends StatelessWidget {
    final Iterable<DatabaseNote> notes;
    final void Function(DatabaseNote) onDeleteNote;
    final void Function(DatabaseNote) onTap;

    const NotesListView({
        super.key,
        required this.notes,
        required this.onDeleteNote,
        required this.onTap,
    });

    @override
    Widget build(BuildContext context) {
        return ListView.builder(
            itemCount: notes.length,
            itemBuilder: (context, index) {
                final note = notes.elementAt(index);
                return ListTile(
                    title: Text(
                        note.text,
                        maxLines: 1,
                        softWrap: true,
                        overflow: TextOverflow.ellipsis,
                    ),
                    trailing: IconButton(
                        onPressed: () {
                            // Show delete dialog
                        },
                        icon: const Icon(Icons.delete),
                    ),
                    onTap: () => onTap(note),
                );
            },
        );
    }
}
```

#### Using NotesListView

```dart
body: StreamBuilder<Iterable<DatabaseNote>>(
    stream: _notesService.allNotes,
    builder: (context, snapshot) {
        if (snapshot.hasData) {
            final allNotes = snapshot.data as List<DatabaseNote>;
            return NotesListView(
                notes: allNotes,
                onDeleteNote: (note) async {
                    await _notesService.deleteNote(id: note.id);
                },
                onTap: (note) {
                    // Navigate to note editing view
                },
            );
        } else {
            return const CircularProgressIndicator();
        }
    },
),
```

### Git Committing

```bash
git add .
git commit -m "Step 16"
git tag step-16
git push
git push --tags
```

### Summary

In this chapter, we've:

- Fixed the broadcast stream controller issue
- Fixed the database close on hot reload issue
- Created a notes list view
- Displayed notes in the list view
- Committed our changes

In the next chapter, we'll add delete functionality.

---

## Chapter 33: Delete Notes

Hello everyone, and welcome to chapter 33 of this Flutter course.

In this chapter, we're going to add the ability to delete notes.

### Consolidating Dialogs

#### Generic Dialog

```dart
Future<T?> showGenericDialog<T>({
    required BuildContext context,
    required String title,
    required String content,
    required DialogOptionBuilder<T> optionsBuilder,
}) {
    return showDialog<T>(
        context: context,
        builder: (context) {
            return AlertDialog(
                title: Text(title),
                content: Text(content),
                actions: optionsBuilder().entries.map(
                    (entry) {
                        return TextButton(
                            onPressed: () {
                                if (entry.value != null) {
                                    Navigator.of(context).pop(entry.value);
                                } else {
                                    Navigator.of(context).pop();
                                }
                            },
                            child: Text(entry.key),
                        );
                    },
                ).toList(),
            );
        },
    );
}
```

#### Dialog Option Builder

```dart
typedef DialogOptionBuilder<T> = Map<String, T?> Function();
```

#### Error Dialog

```dart
Future<void> showErrorDialog(
    BuildContext context,
    String text,
) {
    return showGenericDialog<void>(
        context: context,
        title: 'An error occurred',
        content: text,
        optionsBuilder: () => {
            'OK': null,
        },
    );
}
```

#### Logout Dialog

```dart
Future<bool> showLogoutDialog(BuildContext context) {
    return showGenericDialog<bool>(
        context: context,
        title: 'Log out',
        content: 'Are you sure you want to log out?',
        optionsBuilder: () => {
            'Cancel': false,
            'Log out': true,
        },
    ).then((value) => value ?? false);
}
```

#### Delete Dialog

```dart
Future<bool> showDeleteDialog(BuildContext context) {
    return showGenericDialog<bool>(
        context: context,
        title: 'Delete',
        content: 'Are you sure you want to delete this item?',
        optionsBuilder: () => {
            'Cancel': false,
            'Yes': true,
        },
    ).then((value) => value ?? false);
}
```

### Implementing Delete Functionality

#### Delete Note Callback

```dart
onDeleteNote: (note) async {
    final shouldDelete = await showDeleteDialog(context);
    if (shouldDelete) {
        await _notesService.deleteNote(id: note.id);
    }
}
```

### Git Committing

```bash
git add .
git commit -m "Step 17"
git tag step-17
git push
git push --tags
```

### Summary

In this chapter, we've:

- Consolidated dialogs into a generic dialog
- Created specific dialogs using the generic dialog
- Implemented delete functionality
- Committed our changes

In the next chapter, we'll add the ability to update notes.

---

## Chapter 34: Update Notes

Hello everyone, and welcome to chapter 34 of this Flutter course.

In this chapter, we're going to add the ability to update notes.

### Renaming Views

#### Rename `new_note_view.dart`

Rename `new_note_view.dart` to `create_update_note_view.dart`.

#### Rename the Route

Rename the route from `newNoteRoute` to `createOrUpdateNoteRoute`.

### Passing Arguments

#### Passing Arguments

```dart
Navigator.of(context).pushNamed(
    createOrUpdateNoteRoute,
    arguments: note,
);
```

#### Receiving Arguments

```dart
final note = context.getArgument<DatabaseNote>();
```

#### Generic Get Argument Extension

```dart
extension GetArgument on BuildContext {
    T? getArgument<T>() {
        final modalRoute = ModalRoute.of(this);
        if (modalRoute != null) {
            final args = modalRoute.settings.arguments;
            if (args != null && args is T) {
                return args;
            }
        }
        return null;
    }
}
```

### Create Or Get Existing Note

```dart
Future<DatabaseNote> _createOrGetExistingNote() async {
    final widgetNote = context.getArgument<DatabaseNote>();

    if (widgetNote != null) {
        _note = widgetNote;
        _textController.text = widgetNote.text;
        return widgetNote;
    }

    final currentUser = AuthService.firebase().currentUser!;
    final owner = await _notesService.getOrCreateUser(
        email: currentUser.email,
    );

    final newNote = await _notesService.createNote(owner: owner);
    _note = newNote;

    return newNote;
}
```

### Notes List View Callback

#### Rename Callback

Rename `onDeleteNote` to `onNoteCallback`.

#### Add OnTap Callback

```dart
final void Function(DatabaseNote) onTap;
```

#### Handle Taps

```dart
onTap: () => onTap(note),
```

### Update Note

```dart
Future<DatabaseNote> updateNote({
    required DatabaseNote note,
    required String text,
}) async {
    await getNote(id: note.id);

    final updatesCount = await db.update(
        noteTable,
        {
            textColumn: text,
            isSyncedWithCloudColumn: 0,
        },
        where: 'id = ?',
        whereArgs: [note.id],
    );

    if (updatesCount == 0) {
        throw CouldNotUpdateNoteException();
    }

    return getNote(id: note.id);
}
```

### Git Committing

```bash
git add .
git commit -m "Step 18"
git tag step-18
git push
git push --tags
```

### Summary

In this chapter, we've:

- Renamed views and routes
- Added argument passing between views
- Created a generic get argument extension
- Implemented create or get existing note logic
- Added on tap callback
- Implemented update note functionality
- Committed our changes

In the next chapter, we'll filter notes by user.

---

## Chapter 35: Filter Notes by User

Hello everyone, and welcome to chapter 35 of this Flutter course.

In this chapter, we're going to filter notes by user.

### The Problem

Currently, the notes service returns all notes in the database.

### Fixing the Update Bug

Add a `where` clause to the update function:

```dart
final updatesCount = await db.update(
    noteTable,
    {
        textColumn: text,
        isSyncedWithCloudColumn: 0,
    },
    where: 'id = ?',
    whereArgs: [note.id],
);
```

### Adding Current User to Notes Service

```dart
DatabaseUser? _currentUser;
```

### Filter Extension

```dart
extension Filter<T> on Stream<Iterable<T>> {
    Stream<Iterable<T>> filter(bool Function(T) where) {
        return map((items) => items.where(where));
    }
}
```

### All Notes Stream with Filter

```dart
Stream<Iterable<DatabaseNote>> get allNotes {
    return _notesStreamController.stream.filter(
        (note) {
            final currentUser = _currentUser;
            if (currentUser != null) {
                return note.userId == currentUser.id;
            } else {
                throw UserShouldBeSetBeforeReadingAllNotesException();
            }
        },
    );
}
```

### Setting Current User

```dart
Future<DatabaseUser> getOrCreateUser({
    required String email,
    bool setAsCurrentUser = true,
}) async {
    try {
        final user = await getUser(email: email);
        if (setAsCurrentUser) {
            _currentUser = user;
        }
        return user;
    } on CouldNotFindUserException {
        final createdUser = await createUser(email: email);
        if (setAsCurrentUser) {
            _currentUser = createdUser;
        }
        return createdUser;
    }
}
```

### Git Committing

```bash
git add .
git commit -m "Step 19"
git tag step-19
git push
git push --tags
```

### Summary

In this chapter, we've:

- Fixed the update bug
- Added current user to the notes service
- Created a filter extension
- Filtered notes by user
- Committed our changes

In the next chapter, we'll move from local storage to Firebase.

---

## Chapter 36: Moving to Firebase

Hello everyone, and welcome to chapter 36 of this Flutter course.

In this chapter, we're going to move from local storage to Firebase Firestore.

### Cloud Firestore

Cloud Firestore is a flexible, scalable, NoSQL cloud database to store and sync data.

#### Collections and Documents

- **Collections**: Groups of related documents
- **Documents**: Units of storage that contain fields

#### Test Mode vs Production Mode

- **Test Mode**: Open to everyone for 30 days
- **Production Mode**: Secure with proper rules

### Firebase Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /{document=**} {
            allow read, write: if request.auth != null;
        }
    }
}
```

### Creating Firestore Database

1. Go to Firebase Console
2. Go to Firestore Database
3. Click "Create Database"
4. Choose "Start in test mode"
5. Select a location
6. Enable the database

### Updating AuthUser

Add an `id` field to `AuthUser`:

```dart
class AuthUser {
    final bool isEmailVerified;
    final String email;
    final String id;

    const AuthUser({
        required this.isEmailVerified,
        required this.email,
        required this.id,
    });

    factory AuthUser.fromFirebase(User user) {
        return AuthUser(
            isEmailVerified: user.emailVerified,
            email: user.email!,
            id: user.uid,
        );
    }
}
```

### Cloud Storage Exceptions

```dart
abstract class CloudStorageException implements Exception {
    const CloudStorageException();
}

class CouldNotCreateNoteException extends CloudStorageException {}

class CouldNotGetAllNotesException extends CloudStorageException {}

class CouldNotUpdateNoteException extends CloudStorageException {}

class CouldNotDeleteNoteException extends CloudStorageException {}
```

### Cloud Constants

```dart
const ownerUserIDFieldName = 'user_id';
const textFieldName = 'text';
```

### Cloud Note

```dart
class CloudNote {
    final String documentId;
    final String ownerUserId;
    final String text;

    const CloudNote({
        required this.documentId,
        required this.ownerUserId,
        required this.text,
    });

    factory CloudNote.fromSnapshot(QueryDocumentSnapshot snapshot) {
        final data = snapshot.data() as Map<String, dynamic>;
        return CloudNote(
            documentId: snapshot.id,
            ownerUserId: data[ownerUserIDFieldName] as String,
            text: data[textFieldName] as String,
        );
    }
}
```

### Firebase Cloud Storage

#### Singleton Pattern

```dart
class FirebaseCloudStorage {
    static final FirebaseCloudStorage _shared =
        FirebaseCloudStorage._sharedInstance();

    FirebaseCloudStorage._sharedInstance();

    factory FirebaseCloudStorage() => _shared;
}
```

#### Collection Reference

```dart
final _notes = FirebaseFirestore.instance.collection('notes');
```

#### Create New Note

```dart
Future<CloudNote> createNewNote({required String ownerUserId}) async {
    final document = await _notes.add({
        ownerUserIDFieldName: ownerUserId,
        textFieldName: '',
    });

    final fetchedNote = await document.get();
    return CloudNote(
        documentId: fetchedNote.id,
        ownerUserId: ownerUserId,
        text: '',
    );
}
```

#### All Notes Stream

```dart
Stream<Iterable<CloudNote>> allNotes({required String ownerUserId}) {
    return _notes
        .where(ownerUserIDFieldName, isEqualTo: ownerUserId)
        .snapshots()
        .map((snapshot) => snapshot.docs
            .map((doc) => CloudNote.fromSnapshot(doc))
            .where((note) => note.ownerUserId == ownerUserId));
}
```

#### Update Note

```dart
Future<void> updateNote({
    required String documentId,
    required String text,
}) async {
    try {
        await _notes.doc(documentId).update({
            textFieldName: text,
        });
    } catch (_) {
        throw CouldNotUpdateNoteException();
    }
}
```

#### Delete Note

```dart
Future<void> deleteNote({required String documentId}) async {
    try {
        await _notes.doc(documentId).delete();
    } catch (_) {
        throw CouldNotDeleteNoteException();
    }
}
```

### Git Committing

```bash
git add .
git commit -m "Step 20"
git tag step-20
git push
git push --tags
```

### Summary

In this chapter, we've:

- Learned about Cloud Firestore
- Updated the auth user with an ID
- Created cloud storage exceptions
- Created cloud constants
- Created a cloud note class
- Implemented Firebase Cloud Storage
- Committed our changes

In the next chapter, we'll migrate from local storage to Firebase.

---

## Chapter 37: Migrating to Firebase

Hello everyone, and welcome to chapter 37 of this Flutter course.

In this chapter, we're going to migrate from local storage to Firebase.

### Commenting Out Local Storage

#### Comment Out Notes Service

Comment out the entire `NotesService` class.

#### Comment Out CRUD Exceptions

Comment out the entire `crud_exceptions.dart` file.

### Creating New Notes

#### Fixing Create New Note

```dart
Future<CloudNote> createNewNote({required String ownerUserId}) async {
    final document = await _notes.add({
        ownerUserIDFieldName: ownerUserId,
        textFieldName: '',
    });

    final fetchedNote = await document.get();
    return CloudNote.fromSnapshot(fetchedNote);
}
```

### Updating Views

#### Create Update Note View

```dart
import 'package:my_notes/services/cloud/cloud_note.dart';
import 'package:my_notes/services/cloud/cloud_storage_exceptions.dart';
import 'package:my_notes/services/cloud/firebase_cloud_storage.dart';
```

#### Using CloudNote Instead of DatabaseNote

```dart
CloudNote? _note;
late final FirebaseCloudStorage _notesService;
```

#### Create or Get Existing Note

```dart
Future<CloudNote> _createOrGetExistingNote() async {
    final widgetNote = context.getArgument<CloudNote>();

    if (widgetNote != null) {
        _note = widgetNote;
        _textController.text = widgetNote.text;
        return widgetNote;
    }

    final currentUser = AuthService.firebase().currentUser!;
    final newNote = await _notesService.createNewNote(
        ownerUserId: currentUser.id,
    );
    _note = newNote;

    return newNote;
}
```

#### Delete Note

```dart
await _notesService.deleteNote(documentId: note.documentId);
```

#### Save Note

```dart
await _notesService.updateNote(
    documentId: note.documentId,
    text: text,
);
```

#### Update Note in Text Controller Listener

```dart
await _notesService.updateNote(
    documentId: note.documentId,
    text: text,
);
```

### Notes List View

#### Using CloudNote

```dart
final Iterable<CloudNote> notes;
final void Function(CloudNote) onDeleteNote;
final void Function(CloudNote) onTap;
```

#### Accessing Notes

```dart
final note = notes.elementAt(index);
```

### Notes View

#### Removing FutureBuilder

Remove the FutureBuilder that creates a user in the database.

#### Using CloudNote

```dart
final user = AuthService.firebase().currentUser!;
final notesService = FirebaseCloudStorage();
```

#### StreamBuilder

```dart
StreamBuilder<Iterable<CloudNote>>(
    stream: notesService.allNotes(ownerUserId: user.id),
    builder: (context, snapshot) {
        if (snapshot.hasData) {
            final allNotes = snapshot.data as Iterable<CloudNote>;
            return NotesListView(
                notes: allNotes,
                onDeleteNote: (note) async {
                    await notesService.deleteNote(
                        documentId: note.documentId,
                    );
                },
                onTap: (note) {
                    Navigator.of(context).pushNamed(
                        createOrUpdateNoteRoute,
                        arguments: note,
                    );
                },
            );
        } else {
            return const CircularProgressIndicator();
        }
    },
),
```

### Git Committing

```bash
git add .
git commit -m "Step 21"
git tag step-21
git push
git push --tags
```

### Summary

In this chapter, we've:

- Commented out local storage code
- Fixed the create new note function
- Updated views to use CloudNote
- Updated views to use FirebaseCloudStorage
- Committed our changes

In the next chapter, we'll add sharing functionality.

---

## Chapter 38: Sharing Notes

Hello everyone, and welcome to chapter 38 of this Flutter course.

In this chapter, we're going to add the ability to share notes.

### Share Plus Plugin

#### Adding the Plugin

```bash
flutter pub add share_plus
```

#### Cleaning and Rebuilding

```bash
flutter clean
flutter pub get
```

### Cannot Share Empty Note Dialog

```dart
Future<void> showCannotShareEmptyNoteDialog(BuildContext context) {
    return showGenericDialog<void>(
        context: context,
        title: 'Sharing',
        content: 'You cannot share an empty note',
        optionsBuilder: () => {
            'OK': null,
        },
    );
}
```

### Adding Share Button

#### IconButton

```dart
actions: [
    IconButton(
        onPressed: () async {
            final text = _textController.text;
            if (_note == null || text.isEmpty) {
                await showCannotShareEmptyNoteDialog(context);
                return;
            }

            await Share.share(text);
        },
        icon: const Icon(Icons.share),
    ),
],
```

### Git Committing

```bash
git add .
git commit -m "Step 22"
git tag step-22
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added the share plus plugin
- Created a "cannot share empty note" dialog
- Added a share button to the note view
- Implemented sharing functionality
- Committed our changes

In the next chapter, we'll introduce BLoC.

---

## Chapter 39: Introduction to BLoC

Hello everyone, and welcome to chapter 39 of this Flutter course.

In this chapter, we're going to introduce the BLoC library.

### What is BLoC?

BLoC (Business Logic Component) is a library that helps separate business logic from UI code.

#### BLoC Components

- **BLoC**: A class that takes events and produces states
- **Events**: Inputs to a BLoC
- **States**: Outputs from a BLoC
- **BLoC Provider**: Creates a BLoC instance
- **BLoC Listener**: Listens to state changes for side effects
- **BLoC Builder**: Builds UI based on state changes
- **BLoC Consumer**: Combines BLoC Listener and BLoC Builder

### Adding BLoC Dependencies

```bash
flutter pub add bloc
flutter pub add flutter_bloc
```

#### Counter Example

##### Counter State

```dart
abstract class CounterState {
    final int value;

    const CounterState(this.value);
}

class CounterStateValid extends CounterState {
    const CounterStateValid(super.value);
}

class CounterStateInvalidNumber extends CounterState {
    final String invalidValue;

    const CounterStateInvalidNumber({
        required this.invalidValue,
        required int previousValue,
    }) : super(previousValue);
}
```

##### Counter Event

```dart
abstract class CounterEvent {
    final String value;

    const CounterEvent(this.value);
}

class IncrementEvent extends CounterEvent {
    const IncrementEvent(super.value);
}

class DecrementEvent extends CounterEvent {
    const DecrementEvent(super.value);
}
```

##### Counter BLoC

```dart
class CounterBloc extends Bloc<CounterEvent, CounterState> {
    CounterBloc() : super(const CounterStateValid(0));

    @override
    void on<IncrementEvent>(event, emit) {
        final parsedInt = int.tryParse(event.value);
        if (parsedInt == null) {
            emit(CounterStateInvalidNumber(
                invalidValue: event.value,
                previousValue: state.value,
            ));
        } else {
            emit(CounterStateValid(state.value + parsedInt));
        }
    }

    @override
    void on<DecrementEvent>(event, emit) {
        final parsedInt = int.tryParse(event.value);
        if (parsedInt == null) {
            emit(CounterStateInvalidNumber(
                invalidValue: event.value,
                previousValue: state.value,
            ));
        } else {
            emit(CounterStateValid(state.value - parsedInt));
        }
    }
}
```

##### Home Page

```dart
class HomePage extends StatefulWidget {
    const HomePage({super.key});

    @override
    State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
    late final TextEditingController controller;

    @override
    void initState() {
        super.initState();
        controller = TextEditingController();
    }

    @override
    void dispose() {
        controller.dispose();
        super.dispose();
    }

    @override
    Widget build(BuildContext context) {
        return BlocProvider(
            create: (context) => CounterBloc(),
            child: Scaffold(
                appBar: AppBar(
                    title: const Text('Testing'),
                ),
                body: BlocConsumer<CounterBloc, CounterState>(
                    listener: (context, state) {
                        controller.clear();
                    },
                    builder: (context, state) {
                        final invalidValue = state is CounterStateInvalidNumber
                            ? state.invalidValue
                            : '';

                        return Column(
                            children: [
                                Text('Current value: ${state.value}'),
                                Visibility(
                                    visible: state is CounterStateInvalidNumber,
                                    child: Text('Invalid Input: $invalidValue'),
                                ),
                                TextField(
                                    controller: controller,
                                    decoration: const InputDecoration(
                                        hintText: 'Enter a number here',
                                    ),
                                    keyboardType: TextInputType.number,
                                ),
                                Row(
                                    children: [
                                        TextButton(
                                            onPressed: () {
                                                final text = controller.text;
                                                context.read<CounterBloc>()
                                                    .add(DecrementEvent(text));
                                            },
                                            child: const Text('-'),
                                        ),
                                        TextButton(
                                            onPressed: () {
                                                final text = controller.text;
                                                context.read<CounterBloc>()
                                                    .add(IncrementEvent(text));
                                            },
                                            child: const Text('+'),
                                        ),
                                    ],
                                ),
                            ],
                        );
                    },
                ),
            ),
        );
    }
}
```

### Git Committing

```bash
git add .
git commit -m "Step 23"
git tag step-23
git push
git push --tags
```

### Summary

In this chapter, we've:

- Learned about BLoC components
- Added BLoC dependencies
- Created a counter example
- Used BLoC Provider and BLoC Consumer
- Committed our changes

In the next chapter, we'll convert our authentication to use BLoC.

---

## Chapter 40: Authentication BLoC

Hello everyone, and welcome to chapter 40 of this Flutter course.

In this chapter, we're going to convert our authentication to use BLoC.

### Auth States

```dart
@immutable
abstract class AuthState {
    const AuthState();
}

class AuthStateUninitialized extends AuthState {
    const AuthStateUninitialized();
}

class AuthStateLoading extends AuthState {
    const AuthStateLoading();
}

class AuthStateLoggedIn extends AuthState {
    final AuthUser user;

    const AuthStateLoggedIn(this.user);
}

class AuthStateNeedsVerification extends AuthState {
    const AuthStateNeedsVerification();
}

class AuthStateLoggedOut extends AuthState {
    final Exception? exception;

    const AuthStateLoggedOut({this.exception});
}

class AuthStateLoginFailure extends AuthState {
    final Exception exception;

    const AuthStateLoginFailure(this.exception);
}

class AuthStateLogoutFailure extends AuthState {
    final Exception exception;

    const AuthStateLogoutFailure(this.exception);
}
```

### Auth Events

```dart
@immutable
abstract class AuthEvent {
    const AuthEvent();
}

class AuthEventInitialize extends AuthEvent {
    const AuthEventInitialize();
}

class AuthEventLogin extends AuthEvent {
    final String email;
    final String password;

    const AuthEventLogin({
        required this.email,
        required this.password,
    });
}

class AuthEventLogout extends AuthEvent {
    const AuthEventLogout();
}

class AuthEventRegister extends AuthEvent {
    final String email;
    final String password;

    const AuthEventRegister({
        required this.email,
        required this.password,
    });
}

class AuthEventSendEmailVerification extends AuthEvent {
    const AuthEventSendEmailVerification();
}

class AuthEventShouldRegister extends AuthEvent {
    const AuthEventShouldRegister();
}
```

### Auth BLoC

```dart
class AuthBloc extends Bloc<AuthEvent, AuthState> {
    final AuthProvider provider;

    AuthBloc(this.provider) : super(const AuthStateUninitialized()) {
        on<AuthEventInitialize>(_onInitialize);
        on<AuthEventLogin>(_onLogin);
        on<AuthEventLogout>(_onLogout);
        on<AuthEventRegister>(_onRegister);
        on<AuthEventSendEmailVerification>(_onSendEmailVerification);
        on<AuthEventShouldRegister>(_onShouldRegister);
    }
}
```

#### Initialize Event

```dart
void _onInitialize(
    AuthEventInitialize event,
    Emitter<AuthState> emit,
) async {
    await provider.initialize();
    final user = provider.currentUser;

    if (user == null) {
        emit(const AuthStateLoggedOut());
    } else if (!user.isEmailVerified) {
        emit(const AuthStateNeedsVerification());
    } else {
        emit(AuthStateLoggedIn(user));
    }
}
```

#### Login Event

```dart
void _onLogin(
    AuthEventLogin event,
    Emitter<AuthState> emit,
) async {
    emit(const AuthStateLoading());

    try {
        final user = await provider.login(
            email: event.email,
            password: event.password,
        );
        emit(AuthStateLoggedIn(user));
    } on Exception catch (e) {
        emit(AuthStateLoginFailure(e));
    }
}
```

#### Logout Event

```dart
void _onLogout(
    AuthEventLogout event,
    Emitter<AuthState> emit,
) async {
    emit(const AuthStateLoading());

    try {
        await provider.logout();
        emit(const AuthStateLoggedOut());
    } on Exception catch (e) {
        emit(AuthStateLogoutFailure(e));
    }
}
```

#### Register Event

```dart
void _onRegister(
    AuthEventRegister event,
    Emitter<AuthState> emit,
) async {
    try {
        await provider.createUser(
            email: event.email,
            password: event.password,
        );
        await provider.sendEmailVerification();
        emit(const AuthStateNeedsVerification());
    } on Exception catch (e) {
        emit(AuthStateLoginFailure(e));
    }
}
```

#### Send Email Verification Event

```dart
void _onSendEmailVerification(
    AuthEventSendEmailVerification event,
    Emitter<AuthState> emit,
) async {
    await provider.sendEmailVerification();
}
```

#### Should Register Event

```dart
void _onShouldRegister(
    AuthEventShouldRegister event,
    Emitter<AuthState> emit,
) {
    emit(const AuthStateLoggedOut());
}
```

### Using Auth BLoC in Main

#### BLoC Provider

```dart
BlocProvider<AuthBloc>(
    create: (context) => AuthBloc(AuthService.firebase()),
    child: const HomePage(),
)
```

#### BLoC Builder

```dart
BlocBuilder<AuthBloc, AuthState>(
    builder: (context, state) {
        if (state is AuthStateLoggedIn) {
            return const NotesView();
        } else if (state is AuthStateNeedsVerification) {
            return const VerifyEmailView();
        } else if (state is AuthStateLoggedOut) {
            return const LoginView();
        } else if (state is AuthStateLoading) {
            return const Scaffold(
                body: CircularProgressIndicator(),
            );
        } else {
            return const Scaffold(
                body: CircularProgressIndicator(),
            );
        }
    },
)
```

### Using Auth BLoC in Views

#### Login View

```dart
onPressed: () {
    final email = emailController.text;
    final password = passwordController.text;
    context.read<AuthBloc>().add(
        AuthEventLogin(email: email, password: password),
    );
}
```

#### Register View

```dart
onPressed: () {
    final email = emailController.text;
    final password = passwordController.text;
    context.read<AuthBloc>().add(
        AuthEventRegister(email: email, password: password),
    );
}
```

#### Notes View

```dart
onPressed: () {
    context.read<AuthBloc>().add(const AuthEventLogout());
}
```

#### Verify Email View

```dart
onPressed: () {
    context.read<AuthBloc>().add(
        const AuthEventSendEmailVerification(),
    );
}
```

#### Should Register

```dart
onPressed: () {
    context.read<AuthBloc>().add(
        const AuthEventShouldRegister(),
    );
}
```

### Git Committing

```bash
git add .
git commit -m "Step 24"
git tag step-24
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created auth states
- Created auth events
- Created auth BLoC
- Used auth BLoC in the main app
- Used auth BLoC in views
- Committed our changes

In the next chapter, we'll handle exceptions in the auth BLoC.

---

## Chapter 41: Exception Handling in Auth BLoC

Hello everyone, and welcome to chapter 41 of this Flutter course.

In this chapter, we're going to handle exceptions in the auth BLoC.

### Simplifying Auth States

#### Remove Login Failure State

Instead of a separate login failure state, use a logged out state with an exception:

```dart
class AuthStateLoggedOut extends AuthState {
    final Exception? exception;

    const AuthStateLoggedOut({this.exception});
}
```

#### Remove Logout Failure State

Similarly, use a logged out state with an exception for logout failures.

### Auth State with Exception

```dart
class AuthStateLoggedOut extends AuthState {
    final Exception? exception;

    const AuthStateLoggedOut({this.exception});
}
```

### Handling Login Exceptions

```dart
void _onLogin(
    AuthEventLogin event,
    Emitter<AuthState> emit,
) async {
    try {
        final user = await provider.login(
            email: event.email,
            password: event.password,
        );
        emit(AuthStateLoggedIn(user));
    } on Exception catch (e) {
        emit(AuthStateLoggedOut(exception: e));
    }
}
```

### Handling Logout Exceptions

```dart
void _onLogout(
    AuthEventLogout event,
    Emitter<AuthState> emit,
) async {
    try {
        await provider.logout();
        emit(const AuthStateLoggedOut());
    } on Exception catch (e) {
        emit(AuthStateLoggedOut(exception: e));
    }
}
```

### Using BLoC Listener for Login Exceptions

#### Login View

```dart
BlocListener<AuthBloc, AuthState>(
    listener: (context, state) {
        if (state is AuthStateLoggedOut && state.exception != null) {
            final exception = state.exception!;

            if (exception is UserNotFoundAuthException) {
                showErrorDialog(context, 'User not found');
            } else if (exception is WrongPasswordAuthException) {
                showErrorDialog(context, 'Wrong credentials');
            } else if (exception is GenericAuthException) {
                showErrorDialog(context, 'Authentication error');
            }
        }
    },
    child: LoginView(),
)
```

### Git Committing

```bash
git add .
git commit -m "Step 25"
git tag step-25
git push
git push --tags
```

### Summary

In this chapter, we've:

- Simplified auth states
- Handled login exceptions
- Handled logout exceptions
- Used BLoC listener for exceptions
- Committed our changes

In the next chapter, we'll move routing to BLoC.

---

## Chapter 42: Routing with BLoC

Hello everyone, and welcome to chapter 42 of this Flutter course.

In this chapter, we're going to move routing to BLoC.

### New Auth Events

```dart
class AuthEventSendEmailVerification extends AuthEvent {
    const AuthEventSendEmailVerification();
}

class AuthEventRegister extends AuthEvent {
    final String email;
    final String password;

    const AuthEventRegister({
        required this.email,
        required this.password,
    });
}

class AuthEventShouldRegister extends AuthEvent {
    const AuthEventShouldRegister();
}
```

### New Auth States

```dart
class AuthStateRegistering extends AuthState {
    final Exception? exception;

    const AuthStateRegistering({this.exception});
}

class AuthStateForgotPassword extends AuthState {
    final Exception? exception;
    final bool hasSentEmail;

    const AuthStateForgotPassword({
        this.exception,
        this.hasSentEmail = false,
    });
}
```

### Equality with Equatable

Add the `equatable` package to make state comparisons easier:

```bash
flutter pub add equatable
```

#### Using Equatable

```dart
class AuthStateLoggedOut extends AuthState with EquatableMixin {
    final Exception? exception;
    final bool isLoading;

    const AuthStateLoggedOut({
        this.exception,
        this.isLoading = false,
    });

    @override
    List<Object?> get props => [exception, isLoading];
}
```

### Register Event Handler

```dart
void _onRegister(
    AuthEventRegister event,
    Emitter<AuthState> emit,
) async {
    try {
        await provider.createUser(
            email: event.email,
            password: event.password,
        );
        await provider.sendEmailVerification();
        emit(const AuthStateNeedsVerification());
    } on Exception catch (e) {
        emit(AuthStateRegistering(exception: e));
    }
}
```

### Forgot Password Event

```dart
class AuthEventForgotPassword extends AuthEvent {
    final String? email;

    const AuthEventForgotPassword({this.email});
}
```

#### Forgot Password Handler

```dart
void _onForgotPassword(
    AuthEventForgotPassword event,
    Emitter<AuthState> emit,
) async {
    final email = event.email;

    if (email == null) {
        emit(const AuthStateForgotPassword());
        return;
    }

    emit(const AuthStateForgotPassword(hasSentEmail: false));

    try {
        await provider.sendPasswordReset(toEmail: email);
        emit(const AuthStateForgotPassword(hasSentEmail: true));
    } on Exception catch (e) {
        emit(AuthStateForgotPassword(exception: e));
    }
}
```

### Updating Auth Provider

```dart
abstract class AuthProvider {
    // ... existing methods

    Future<void> sendPasswordReset({required String toEmail});
}
```

#### Firebase Auth Provider

```dart
@override
Future<void> sendPasswordReset({required String toEmail}) async {
    try {
        await FirebaseAuth.instance.sendPasswordResetEmail(
            email: toEmail,
        );
    } on FirebaseAuthException catch (e) {
        switch (e.code) {
            case 'invalid-email':
                throw InvalidEmailAuthException();
            case 'user-not-found':
                throw UserNotFoundAuthException();
            default:
                throw GenericAuthException();
        }
    } catch (_) {
        throw GenericAuthException();
    }
}
```

### Forgot Password View

```dart
class ForgotPasswordView extends StatefulWidget {
    const ForgotPasswordView({super.key});

    @override
    State<ForgotPasswordView> createState() => _ForgotPasswordViewState();
}

class _ForgotPasswordViewState extends State<ForgotPasswordView> {
    late final TextEditingController controller;

    @override
    void initState() {
        super.initState();
        controller = TextEditingController();
    }

    @override
    void dispose() {
        controller.dispose();
        super.dispose();
    }

    @override
    Widget build(BuildContext context) {
        return BlocListener<AuthBloc, AuthState>(
            listener: (context, state) {
                if (state is AuthStateForgotPassword) {
                    if (state.hasSentEmail) {
                        controller.clear();
                        showPasswordResetSentDialog(context);
                    } else if (state.exception != null) {
                        showErrorDialog(
                            context,
                            'We could not process your request. '
                            'Please make sure that you are a registered user. '
                            'If not, please register a new account.',
                        );
                    }
                }
            },
            child: Scaffold(
                appBar: AppBar(
                    title: const Text('Forgot Password'),
                ),
                body: Padding(
                    padding: const EdgeInsets.all(16.0),
                    child: Column(
                        children: [
                            const Text(
                                'If you forgot your password, simply enter '
                                'your email and we\'ll send you a password '
                                'reset link.',
                            ),
                            TextField(
                                controller: controller,
                                decoration: const InputDecoration(
                                    hintText: 'Your email address...',
                                ),
                                keyboardType: TextInputType.emailAddress,
                                autocorrect: false,
                                autofocus: true,
                            ),
                            TextButton(
                                onPressed: () {
                                    final email = controller.text;
                                    context.read<AuthBloc>().add(
                                        AuthEventForgotPassword(email: email),
                                    );
                                },
                                child: const Text('Send me password reset link'),
                            ),
                            TextButton(
                                onPressed: () {
                                    context.read<AuthBloc>().add(
                                        const AuthEventLogout(),
                                    );
                                },
                                child: const Text('Back to login page'),
                            ),
                        ],
                    ),
                ),
            ),
        );
    }
}
```

### Updating Main with New States

```dart
BlocBuilder<AuthBloc, AuthState>(
    builder: (context, state) {
        if (state is AuthStateLoggedIn) {
            return const NotesView();
        } else if (state is AuthStateNeedsVerification) {
            return const VerifyEmailView();
        } else if (state is AuthStateRegistering) {
            return const RegisterView();
        } else if (state is AuthStateForgotPassword) {
            return const ForgotPasswordView();
        } else if (state is AuthStateLoggedOut) {
            return const LoginView();
        } else {
            return const Scaffold(
                body: CircularProgressIndicator(),
            );
        }
    },
)
```

### Removing Routes

Remove all routes except `createOrUpdateNoteRoute`.

### Git Committing

```bash
git add .
git commit -m "Step 26"
git tag step-26
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added new auth events
- Added new auth states
- Added equatable for state comparison
- Implemented register event handler
- Implemented forgot password event handler
- Updated auth provider
- Created forgot password view
- Updated main with new states
- Removed routes
- Committed our changes

In the next chapter, we'll add loading screens.

---

## Chapter 43: Loading Screens

Hello everyone, and welcome to chapter 43 of this Flutter course.

In this chapter, we're going to add loading screens.

### The Problem with Loading Dialogs

Using `Navigator.of(context).pop()` to close a loading dialog can cause issues if the navigation stack has changed.

### Overlays

Overlays are displayed on top of the navigation stack and are independent of it.

### Loading Screen Controller

```dart
typedef CloseLoadingScreen = bool Function();
typedef UpdateLoadingScreen = bool Function(String text);

@immutable
class LoadingScreenController {
    final CloseLoadingScreen close;
    final UpdateLoadingScreen update;

    const LoadingScreenController({
        required this.close,
        required this.update,
    });
}
```

### Loading Screen

#### Singleton Pattern

```dart
class LoadingScreen {
    static final LoadingScreen _shared = LoadingScreen._sharedInstance();

    LoadingScreen._sharedInstance();

    factory LoadingScreen() => _shared;

    LoadingScreenController? _controller;
}
```

#### Show Overlay

```dart
LoadingScreenController showOverlay({
    required BuildContext context,
    required String text,
}) {
    final textStreamController = StreamController<String>();
    textStreamController.sink.add(text);

    final state = Overlay.of(context);
    final renderBox = context.findRenderObject() as RenderBox;
    final size = renderBox.size;

    final overlay = OverlayEntry(
        builder: (context) {
            return Material(
                color: Colors.black.withAlpha(150),
                child: Center(
                    child: Container(
                        constraints: BoxConstraints(
                            maxWidth: size.width * 0.8,
                            maxHeight: size.height * 0.8,
                            minWidth: size.width * 0.5,
                        ),
                        decoration: BoxDecoration(
                            color: Colors.white,
                            borderRadius: BorderRadius.circular(10),
                        ),
                        child: Padding(
                            padding: const EdgeInsets.all(16.0),
                            child: SingleChildScrollView(
                                child: Column(
                                    mainAxisSize: MainAxisSize.min,
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: [
                                        const SizedBox(height: 10),
                                        const CircularProgressIndicator(),
                                        const SizedBox(height: 20),
                                        StreamBuilder<String>(
                                            stream: textStreamController.stream,
                                            builder: (context, snapshot) {
                                                if (snapshot.hasData) {
                                                    return Text(
                                                        snapshot.data!,
                                                        textAlign: TextAlign.center,
                                                    );
                                                } else {
                                                    return const Container();
                                                }
                                            },
                                        ),
                                    ],
                                ),
                            ),
                        ),
                    ),
                ),
            );
        },
    );

    state.insert(overlay);

    return LoadingScreenController(
        close: () {
            textStreamController.close();
            overlay.remove();
            _controller = null;
            return true;
        },
        update: (text) {
            textStreamController.sink.add(text);
            return true;
        },
    );
}
```

#### Show and Hide

```dart
void show({
    required BuildContext context,
    required String text,
}) {
    if (_controller != null) {
        _controller!.update(text);
        return;
    }

    _controller = showOverlay(
        context: context,
        text: text,
    );
}

void hide() {
    if (_controller != null) {
        _controller!.close();
        _controller = null;
    }
}
```

### Adding Loading to Auth States

#### Auth State with Loading

```dart
abstract class AuthState {
    final bool isLoading;
    final String loadingText;

    const AuthState({
        this.isLoading = false,
        this.loadingText = 'Please wait a moment...',
    });
}
```

#### Update Auth States

```dart
class AuthStateLoggedOut extends AuthState {
    final Exception? exception;

    const AuthStateLoggedOut({
        this.exception,
        bool isLoading = false,
        String loadingText = 'Please wait a moment...',
    }) : super(isLoading: isLoading, loadingText: loadingText);
}

class AuthStateRegistering extends AuthState {
    final Exception? exception;

    const AuthStateRegistering({
        this.exception,
        bool isLoading = false,
    }) : super(isLoading: isLoading);
}
```

#### Update Auth BLoC

```dart
void _onLogin(
    AuthEventLogin event,
    Emitter<AuthState> emit,
) async {
    emit(const AuthStateLoggedOut(
        isLoading: true,
        loadingText: 'Please wait while I log you in',
    ));

    try {
        final user = await provider.login(
            email: event.email,
            password: event.password,
        );
        if (user.isEmailVerified) {
            emit(AuthStateLoggedIn(user, isLoading: false));
        } else {
            emit(const AuthStateNeedsVerification(isLoading: false));
        }
    } on Exception catch (e) {
        emit(AuthStateLoggedOut(exception: e, isLoading: false));
    }
}
```

### Using Loading Screen in Main

#### BLoC Consumer

```dart
BlocConsumer<AuthBloc, AuthState>(
    listener: (context, state) {
        if (state.isLoading) {
            LoadingScreen().show(
                context: context,
                text: state.loadingText,
            );
        } else {
            LoadingScreen().hide();
        }
    },
    builder: (context, state) {
        if (state is AuthStateLoggedIn) {
            return const NotesView();
        } else if (state is AuthStateNeedsVerification) {
            return const VerifyEmailView();
        } else if (state is AuthStateRegistering) {
            return const RegisterView();
        } else if (state is AuthStateForgotPassword) {
            return const ForgotPasswordView();
        } else if (state is AuthStateLoggedOut) {
            return const LoginView();
        } else {
            return const Scaffold(
                body: CircularProgressIndicator(),
            );
        }
    },
)
```

### Git Committing

```bash
git add .
git commit -m "Step 27"
git tag step-27
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created a loading screen controller
- Created a loading screen with overlays
- Added loading to auth states
- Updated auth BLoC with loading states
- Used loading screen in main
- Committed our changes

In the next chapter, we'll clean up the UI.

---

## Chapter 44: Final UI Touches

Hello everyone, and welcome to chapter 44 of this Flutter course.

In this chapter, we're going to add final UI touches.

### Forgot Password Feature

#### Add Auth Event

```dart
class AuthEventForgotPassword extends AuthEvent {
    final String? email;

    const AuthEventForgotPassword({this.email});
}
```

#### Add Auth State

```dart
class AuthStateForgotPassword extends AuthState {
    final Exception? exception;
    final bool hasSentEmail;

    const AuthStateForgotPassword({
        this.exception,
        this.hasSentEmail = false,
        bool isLoading = false,
    }) : super(isLoading: isLoading);
}
```

#### Update Auth Provider

```dart
abstract class AuthProvider {
    // ... existing methods

    Future<void> sendPasswordReset({required String toEmail});
}
```

#### Firebase Auth Provider

```dart
@override
Future<void> sendPasswordReset({required String toEmail}) async {
    try {
        await FirebaseAuth.instance.sendPasswordResetEmail(
            email: toEmail,
        );
    } on FirebaseAuthException catch (e) {
        switch (e.code) {
            case 'invalid-email':
                throw InvalidEmailAuthException();
            case 'user-not-found':
                throw UserNotFoundAuthException();
            default:
                throw GenericAuthException();
        }
    } catch (_) {
        throw GenericAuthException();
    }
}
```

#### Auth BLoC Handler

```dart
void _onForgotPassword(
    AuthEventForgotPassword event,
    Emitter<AuthState> emit,
) async {
    final email = event.email;

    if (email == null) {
        emit(const AuthStateForgotPassword());
        return;
    }

    emit(const AuthStateForgotPassword(
        isLoading: true,
        hasSentEmail: false,
    ));

    try {
        await provider.sendPasswordReset(toEmail: email);
        emit(const AuthStateForgotPassword(
            isLoading: false,
            hasSentEmail: true,
        ));
    } on Exception catch (e) {
        emit(AuthStateForgotPassword(
            isLoading: false,
            exception: e,
        ));
    }
}
```

#### Forgot Password View

```dart
class ForgotPasswordView extends StatefulWidget {
    const ForgotPasswordView({super.key});

    @override
    State<ForgotPasswordView> createState() => _ForgotPasswordViewState();
}

class _ForgotPasswordViewState extends State<ForgotPasswordView> {
    late final TextEditingController controller;

    @override
    void initState() {
        super.initState();
        controller = TextEditingController();
    }

    @override
    void dispose() {
        controller.dispose();
        super.dispose();
    }

    @override
    Widget build(BuildContext context) {
        return BlocListener<AuthBloc, AuthState>(
            listener: (context, state) {
                if (state is AuthStateForgotPassword) {
                    if (state.hasSentEmail) {
                        controller.clear();
                        showPasswordResetSentDialog(context);
                    } else if (state.exception != null) {
                        showErrorDialog(
                            context,
                            'We could not process your request. '
                            'Please make sure that you are a registered user. '
                            'If not, please register a new account.',
                        );
                    }
                }
            },
            child: Scaffold(
                appBar: AppBar(
                    title: const Text('Forgot Password'),
                ),
                body: Padding(
                    padding: const EdgeInsets.all(16.0),
                    child: Column(
                        children: [
                            const Text(
                                'If you forgot your password, simply enter '
                                'your email and we\'ll send you a password '
                                'reset link.',
                            ),
                            TextField(
                                controller: controller,
                                decoration: const InputDecoration(
                                    hintText: 'Your email address...',
                                ),
                                keyboardType: TextInputType.emailAddress,
                                autocorrect: false,
                                autofocus: true,
                            ),
                            TextButton(
                                onPressed: () {
                                    final email = controller.text;
                                    context.read<AuthBloc>().add(
                                        AuthEventForgotPassword(email: email),
                                    );
                                },
                                child: const Text('Send me password reset link'),
                            ),
                            TextButton(
                                onPressed: () {
                                    context.read<AuthBloc>().add(
                                        const AuthEventLogout(),
                                    );
                                },
                                child: const Text('Back to login page'),
                            ),
                        ],
                    ),
                ),
            ),
        );
    }
}
```

#### Password Reset Sent Dialog

```dart
Future<void> showPasswordResetSentDialog(BuildContext context) {
    return showGenericDialog<void>(
        context: context,
        title: 'Password Reset',
        content: 'We have now sent you a password reset link. '
                  'Please check your email for more information.',
        optionsBuilder: () => {
            'OK': null,
        },
    );
}
```

### Adding Padding

#### Login View

```dart
Padding(
    padding: const EdgeInsets.all(16.0),
    child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
            const Text('Please log into your account...'),
            TextField(controller: emailController),
            TextField(controller: passwordController),
            TextButton(onPressed: () {
                context.read<AuthBloc>().add(
                    AuthEventLogin(
                        email: emailController.text,
                        password: passwordController.text,
                    ),
                );
            }, child: const Text('Login')),
            TextButton(onPressed: () {
                context.read<AuthBloc>().add(
                    const AuthEventShouldRegister(),
                );
            }, child: const Text('Not registered yet? Register here')),
        ],
    ),
)
```

#### Register View

```dart
Padding(
    padding: const EdgeInsets.all(16.0),
    child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
            const Text('Please enter your email and password...'),
            TextField(controller: emailController),
            TextField(controller: passwordController),
            TextButton(onPressed: () {
                context.read<AuthBloc>().add(
                    AuthEventRegister(
                        email: emailController.text,
                        password: passwordController.text,
                    ),
                );
            }, child: const Text('Register')),
            TextButton(onPressed: () {
                context.read<AuthBloc>().add(
                    const AuthEventLogout(),
                );
            }, child: const Text('Already registered? Log in here')),
        ],
    ),
)
```

#### Verify Email View

```dart
Padding(
    padding: const EdgeInsets.all(16.0),
    child: Column(
        children: [
            const Text(
                'We\'ve sent you an email verification. '
                'Please open it to verify your account.',
            ),
            TextButton(
                onPressed: () {
                    context.read<AuthBloc>().add(
                        const AuthEventSendEmailVerification(),
                    );
                },
                child: const Text('Send email verification'),
            ),
            TextButton(
                onPressed: () {
                    context.read<AuthBloc>().add(
                        const AuthEventLogout(),
                    );
                },
                child: const Text('Restart'),
            ),
        ],
    ),
)
```

### Auto-Focus

#### Login View

```dart
TextField(
    controller: emailController,
    autofocus: true,
    // ...
)
```

#### Register View

```dart
TextField(
    controller: emailController,
    autofocus: true,
    // ...
)
```

#### Forgot Password View

```dart
TextField(
    controller: controller,
    autofocus: true,
    // ...
)
```

### Git Committing

```bash
git add .
git commit -m "Step 28"
git tag step-28
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added forgot password feature
- Added padding to views
- Added auto-focus to text fields
- Cleaned up UI
- Committed our changes

In the next chapter, we'll prepare for app store submission.

---

## Chapter 45: App Icons and Name

Hello everyone, and welcome to chapter 45 of this Flutter course.

In this chapter, we're going to prepare our app icons and name.

### App Icons

#### Finding Icons

1. Go to `stockio.com`
2. Search for "sticky note file icon"
3. Download as SVG

#### Generating Icons

1. Go to `appicon.co`
2. Drag your SVG file
3. Select iPhone/iPad and Android
4. Generate and download

#### Adding Icons with Flutter Launcher Icons

```bash
flutter pub add flutter_launcher_icons
```

#### Configuration

Create `flutter_launcher_icons.yaml`:

```yaml
flutter_launcher_icons:
  android: true
  ios: true
  image_path: "assets/icon/icon.png"
  remove_alpha_ios: true
```

#### Generating Icons

```bash
flutter pub run flutter_launcher_icons:main
```

### App Name

#### iOS

Update `ios/Runner/Info.plist`:

```xml
<key>CFBundleDisplayName</key>
<string>My Notes</string>
```

#### Android

Update `android/app/src/main/AndroidManifest.xml`:

```xml
<application
    android:label="My Notes"
    ...>
```

### Git Committing

```bash
git add .
git commit -m "Step 29"
git tag step-29
git push
git push --tags
```

### Summary

In this chapter, we've:

- Found an icon
- Generated icons
- Added icons with flutter launcher icons
- Updated app name for iOS and Android
- Committed our changes

In the next chapter, we'll create splash screens.

---

## Chapter 46: Splash Screens

Hello everyone, and welcome to chapter 46 of this Flutter course.

In this chapter, we're going to create splash screens.

### What is a Splash Screen?

A splash screen is displayed while the application is loading. In Flutter, there are two stages:

1. Loading the application binary
2. Loading the Flutter engine

### iOS Splash Screen

#### Using Figma

1. Create a design in Figma with dimensions 1284 x 2778
2. Add a background color
3. Add the app icon
4. Export as PNG (1x, 2x, 3x)

#### Adding to Xcode

1. Open the iOS workspace in Xcode
2. Go to `Runner/Assets.xcassets`
3. Find the "Launch Image" asset
4. Drag and drop the PNG files
5. Update constraints in `LaunchScreen.storyboard`

#### Constraints

- Set content mode to "Aspect Fill"
- Add constraints for leading, trailing, top, and bottom

### Android Splash Screen

#### Exporting Assets

Export the splash screen for:

- mdpi (1x)
- hdpi (1.5x)
- xhdpi (2x)
- xxhdpi (3x)
- xxxhdpi (4x)

#### Adding to Project

Place the exported files in the appropriate `mipmap` folders.

#### Updating Styles

Update `android/app/src/main/res/values/styles.xml`:

```xml
<style name="LaunchTheme" parent="Theme.AppCompat.Light.NoActionBar">
    <item name="android:windowBackground">@mipmap/splash</item>
</style>
```

#### Updating Theme

Update `android/app/src/main/res/values/theme.xml`:

```xml
<style name="LaunchTheme" parent="Theme.AppCompat.Light.NoActionBar">
    <item name="android:windowBackground">@mipmap/splash</item>
</style>
```

### Git Committing

```bash
git add .
git commit -m "Step 30"
git tag step-30
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created splash screens for iOS
- Created splash screens for Android
- Committed our changes

In the next chapter, we'll submit our app to the App Store.

---

## Chapter 47: App Store Submission

Hello everyone, and welcome to chapter 47 of this Flutter course.

In this chapter, we're going to submit our app to the App Store.

### App Store Connect

#### Creating an App

1. Go to App Store Connect
2. Click the "+" button
3. Choose "New App"
4. Enter app name (must be unique)
5. Choose primary language
6. Select bundle ID
7. Enter SKU
8. Set user access

#### Screenshots

Required screenshots:

- 6.5 inch display (iPhone 13 Pro Max)
- 5.5 inch display (iPhone 8 Plus)
- 12.9 inch display (iPad Pro 12.9")

To take screenshots:

1. Run the app on a simulator
2. Remove the debug banner
3. Wait for the caret to disappear
4. Press Cmd+S

#### App Information

- Name: My Awesome Notes
- Subtitle: Store and store your notes securely
- Support URL: Your support URL
- Promotional Text: Use My Awesome Notes...
- Description: This free app allows you to store your notes securely
- Keywords: notes, secure, cloud
- Copyright: 2023 Pixelity AB. All rights reserved.
- Contact Information: Your contact info
- Category: Productivity > Utilities
- Age Rating: 4+

#### App Privacy

- Data Collection: Yes
- Email Address: Yes, linked to user identity
- Other User Content: Yes (notes)
- User ID: Yes, linked to user identity
- Privacy Policy: Required

#### Build

1. Open the iOS workspace in Xcode
2. Select "Any iOS Device"
3. Product > Archive
4. Distribute App > App Store Connect
5. Upload

#### Submit for Review

1. Select the build in App Store Connect
2. Fill in app review information
3. Submit for review

### Git Committing

```bash
git add .
git commit -m "Step 31"
git tag step-31
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created an app in App Store Connect
- Uploaded screenshots
- Filled in app information
- Set up app privacy
- Created and uploaded a build
- Submitted for review

In the next chapter, we'll address the security issue.

---

## Chapter 48: Security Issue Fix

Hello everyone, and welcome to chapter 48 of this Flutter course.

In this chapter, we're going to fix the security issue in our app.

### The Problem

Currently, the `allNotes` method reads all notes in the collection, then filters them by user. This means that even though the user only sees their own notes, the app is still downloading all notes.

### Fixing Firestore Security Rules

#### Current Rules

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /{document=**} {
            allow read, write: if request.auth != null;
        }
    }
}
```

#### Updated Rules

```javascript
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /notes/{document} {
            allow create: if request.auth != null;
            allow read, update, delete: if request.auth != null &&
                request.auth.uid == resource.data.user_id;
        }
    }
}
```

### Fixing the Code

#### Update allNotes Method

```dart
Stream<Iterable<CloudNote>> allNotes({required String ownerUserId}) {
    return _notes
        .where(ownerUserIDFieldName, isEqualTo: ownerUserId)
        .snapshots()
        .map((snapshot) => snapshot.docs
            .map((doc) => CloudNote.fromSnapshot(doc)));
}
```

#### Remove getNotes Method

Remove the unused `getNotes` method.

### Updating Build Version

#### Update pubspec.yaml

```yaml
version: 1.1.0+1
```

#### Clean and Rebuild

```bash
flutter clean
flutter pub get
```

### Re-submitting

1. Create a new build in Xcode
2. Upload to App Store Connect
3. Remove the old build
4. Add the new build
5. Submit for review

### Git Committing

```bash
git add .
git commit -m "Step 32"
git tag step-32
git push
git push --tags
```

### Summary

In this chapter, we've:

- Fixed Firestore security rules
- Fixed the allNotes method
- Updated the build version
- Re-submitted to App Store

In the next chapter, we'll submit to Google Play Store.

---

## Chapter 49: Google Play Store Submission

Hello everyone, and welcome to chapter 49 of this Flutter course.

In this chapter, we're going to submit our app to the Google Play Store.

### Google Play Console

#### Creating an App

1. Go to Google Play Console
2. Click "Create App"
3. Enter app name
4. Choose default language
5. Choose app or game
6. Choose free or paid
7. Create

#### App Access

- All functionalities available without special access

#### Ads

- No ads

#### Content Rating

1. Start questionnaire
2. Enter contact email
3. Choose category
4. Answer questions
5. Submit

#### Target Audience

- 13-15, 16-17, 18+
- No children under 13

#### News App

- No

#### COVID-19

- No

#### Data Safety

1. Encrypt data in transit: Yes
2. Data deletion: No
3. Data types: Email address, Personal identifiers, Files and documents
4. Data use: App functionality, Account management

#### Privacy Policy

- Provide a URL to your privacy policy

#### App Category

- Category: Productivity
- Tags: note, notebook

#### Contact Details

- Email address
- Phone number

#### Store Listing

- Short description: Store your notes securely
- Full description: With this application, you can store your notes in the cloud...
- App icon: 512x512
- Feature graphic: 1024x500
- Screenshots: Phone and tablet screenshots

#### Screenshots

Required screenshots:

- Phone (7-inch and 10-inch tablets)

To take screenshots:

1. Run the app on the correct device
2. Use ADB to take screenshots:

   ```bash
   adb -e exec-out screencap -p > file1.png
   ```

3. Upload to Google Play Console

### Creating a Release

#### Build App Bundle

```bash
flutter clean
flutter pub get
flutter build appbundle
```

#### Signing Key

Create a signing key:

```bash
keytool -genkey -v -keystore upload-keystore.jks \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -alias upload
```

#### Key Properties

Create `android/key.properties`:

```
storePassword=your_password
keyPassword=your_password
keyAlias=upload
storeFile=../upload-keystore.jks
```

#### Build Gradle

Update `android/app/build.gradle`:

```gradle
def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file('key.properties')
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

android {
    // ...

    signingConfigs {
        release {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile file(keystoreProperties['storeFile'])
            storePassword keystoreProperties['storePassword']
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

#### Upload to Play Console

1. Go to Production > Create New Release
2. Upload the App Bundle
3. Add release notes
4. Review and rollout

### Git Committing

```bash
git add .
git commit -m "Step 33"
git tag step-33
git push
git push --tags
```

### Summary

In this chapter, we've:

- Created an app in Google Play Console
- Filled in store listing
- Uploaded screenshots
- Created a signing key
- Built an app bundle
- Uploaded to Play Console

In the next chapter, we'll add localization.

---

## Chapter 50: Localization

Hello everyone, and welcome to chapter 50 of this Flutter course.

In this chapter, we're going to add localization to our app.

### What is Localization?

Localization is the process of making your app more accessible to people in different countries by translating the UI into their language.

### Adding Localization

#### Dependencies

```bash
flutter pub add flutter_localizations --sdk=flutter
flutter pub add intl
```

#### Update pubspec.yaml

```yaml
flutter:
  generate: true
```

#### Add l10n.yaml

Create `l10n.yaml`:

```yaml
arb-dir: lib/l10n
template-arb-file: intl_en.arb
output-localization-file: app_localizations.dart
```

#### Create ARB Files

Create `lib/l10n/intl_en.arb`:

```json
{
    "login": "Login",
    "register": "Register",
    "logout": "Log out",
    "notesTitle": "{count, plural, =0{No notes yet} =1{One note} other{{count} notes}}",
    "@notesTitle": {
        "placeholders": {
            "count": {
                "type": "int",
                "example": "3"
            }
        }
    }
}
```

Create `lib/l10n/intl_sv.arb`:

```json
{
    "login": "Logga in",
    "register": "Registrera",
    "logout": "Logga ut",
    "notesTitle": "{count, plural, =0{Inga anteckningar än} =1{En anteckning} other{{count} anteckningar}}",
    "@notesTitle": {
        "placeholders": {
            "count": {
                "type": "int",
                "example": "3"
            }
        }
    }
}
```

#### Update iOS Info.plist

Add `CFBundleLocalizations` to `ios/Runner/Info.plist`:

```xml
<key>CFBundleLocalizations</key>
<array>
    <string>en</string>
    <string>sv</string>
</array>
```

#### Update main.dart

```dart
import 'package:flutter_gen/gen_l10n/app_localizations.dart';

MaterialApp(
    supportedLocales: AppLocalizations.supportedLocales,
    localizationsDelegates: AppLocalizations.localizationsDelegates,
    // ...
)
```

#### Using Localizations

```dart
extension Localization on BuildContext {
    AppLocalizations get l10n => AppLocalizations.of(this)!;
}
```

#### Using the Extension

```dart
Text(context.l10n.login)
```

### Pluralization

#### ARB File

```json
{
    "notesTitle": "{count, plural, =0{No notes yet} =1{One note} other{{count} notes}}",
    "@notesTitle": {
        "placeholders": {
            "count": {
                "type": "int",
                "example": "3"
            }
        }
    }
}
```

#### Using in Code

```dart
Text(context.l10n.notesTitle(count: notesCount))
```

### Git Committing

```bash
git add .
git commit -m "Step 34"
git tag step-34
git push
git push --tags
```

### Summary

In this chapter, we've:

- Added localization dependencies
- Configured localization
- Created ARB files
- Added iOS localization support
- Used localization in the app
- Added pluralization
- Committed our changes

---

## Conclusion

Congratulations on completing this Flutter course! You've learned:

- Dart programming basics and advanced concepts
- Flutter widget development
- Firebase authentication
- Cloud Firestore database
- Local database with SQLite
- CRUD operations
- Streams and stream controllers
- BLoC state management
- Navigation and routing
- Error handling
- Unit testing
- App icons and splash screens
- App store and Play Store submission
- Localization

You now have the skills to build and release your own Flutter applications. Thank you for taking this journey with me!
