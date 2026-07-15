# Naming Things in Code

## Introduction

The classic quote is, “There are only two hard things in computer science: cache invalidation and naming things.” I do agree that these are hard to get right, but they're also easy to get wrong. And we can get 80% of the way by avoiding bad patterns. We're going to talk about what I consider to be bad naming practices—practices that if you avoid, you’ll force yourself into better naming.

## Variables with a Single Letter

The classic first example you'll see is that you shouldn't name variables with a single letter. I suspect this originally came from when math and computer science were more or less the same. Mathematicians pride themselves on being terse. They like to crystallize down to the smallest, most concise way of expression. The thing is, you don't need to edit math, but you do need to edit code.

So it's become obvious to programmers that we should avoid using single-letter variable names because they don't tell you anything about the variable. But I'd argue that you should take this one step further: you should never abbreviate names, period.

## Never Abbreviate

Look at this code. Can you tell me its purpose? What about now?

Abbreviations rely on context that you may or may not have. You spend more time reading code than writing code. Forcing yourself to understand per-system naming patterns makes it much harder to dig into unfamiliar code. Abbreviations used to help because of two reasons: it saved you typing, and screens were only 80 characters wide.

But now, when we write code, we have autocomplete. It takes fewer keyboard strokes than ever to write full variable names. Plus, we have massive 4K screens now. There's no real advantage to abbreviation.

## Types in Your Names

Don't put types in your names. If you've edited older code on Windows, you'll see something called Hungarian notation. This is where you'd prefix the type to the variable name. I think this goes back to before we had good standard types in C, so everything would basically be an `int` and the type of the variable wouldn't actually tell you what was inside of it.

But now, with statically typed languages, the type should tell you exactly what you're looking at. Putting types in your variables is no longer necessary.

## Units in Your Variable Names

Related to this, it's considered good practice to put units in your variable names. For example, if you have a function that accepts a delay time and this value is in seconds, you should name the variable `delaySeconds`. This way, it's clear to the user of the function that they better be putting in seconds. It's also clearer to someone editing the class itself what unit they're working with.

But even better than that is to have a type that removes the ambiguity completely. For example, in C# you have `TimeSpan`, or `chrono::duration` in C++. The type abstracts the user from needing to understand the exact underlying unit. You need to explicitly ask for a unit back, like getting seconds back here. For dynamically typed languages like Python, you sadly can't rely on type declarations to help, so you'll need a bit of help from the variable name itself.

## Types in Your Types

Interestingly, people also add types to their types. In C#, there's this pattern of prefixing interfaces with an “I”. This is something I have never understood. Good code uses interfaces all the time, and the consumer doesn't really care whether it's an interface, a class, or an abstract class; they just want to know what methods they can call.

In this code, we animate an object on the screen. This is an interface. If I swap this to an abstract class or a concrete class, it wouldn't change this code, nor would it help the code do anything better. C# is still following this pattern, even for new .NET library code. So for your C# code, it might make sense just to follow the pattern, since bad style guidelines are better than no style guidelines. For other languages, I’d definitely avoid it.

## Naming a Class "Base" or "Abstract"

Another example of typing your types is if you find yourself naming a class with “Base” or “Abstract”. This I've never found in a well-designed standard library. If I have a `Truck` class and then realize that it might make sense to create a parent class instead, I've seen folks name the new parent class `BaseTruck`.

This isn't a great name because it doesn't help the users of the class. It still represents a truck. If you ever find yourself unable to come up with a good name for the parent class, it probably means that we should actually rename the child class instead. Instead of `BaseTruck`, let's just name the parent class `Truck`. And for the child class, let's over-specify the name; we'll call it a `TrailerTruck`. Now, if someone gets a `Truck`, they understand what they're getting—it's a truck. They don't need to know about any of the details of subclasses. If they need to know a specific type of truck, well, then they get the specific name.

## Don't Name Code "Utils"

Sometimes if you're struggling to name something, it's actually indicative that the code structure itself is to blame. A common anti-pattern I see is if there's a collection of functions used widely in the codebase, but it's all bundled up into a single `Utils` class or module. If you're thinking of naming code “utils” or “helper”, you should think if it's really the right spot for it.

Here's some code from a module that processes movies. There's a bunch of utility functions here. Firstly, we should consider whether some of these methods actually make sense as a part of their respective types instead. We can actually just move this code here directly into the `Movie` class itself. For some of these other functions, we can instead create a class that represents a collection of movies and holds the desired methods.

Finally, some of these can be separated into other classes with descriptive names. The paging functionality can be moved into its own class, and we can even make this generic if we want, so that it can operate on more than just movies. The cookie function should really just live in a `Cookie` class.

Now we don't have anything left in our `Utils` class, so we can just delete it entirely. You don't see a bundle of random utilities in standard libraries because they can all be sorted into modules that have good, descriptive names. We should do the same in our code.

## Conclusion

These few rules will help you write code that is much easier to read, maintain, and change. What naming anti-patterns would you add to this list?
