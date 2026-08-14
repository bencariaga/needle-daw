# Making New Programming Languages With LLVM

---

## LLVM in 100 Seconds

LLVM is a toolkit used to build and optimize compilers. Building a programming language from scratch is hard: you have humans who want to write code in a nice, simple syntax, and machines that need to run it on all sorts of architectures. LLVM standardizes the extremely complex process of turning source code into machine code. It was created in 2003 by grad student Chris Lattner at the University of Illinois, and today it's the magic behind Clang for C and C++, as well as languages like Rust, Swift, Julia, and many others.

Most importantly, it represents high-level source code in a language-agnostic form called Intermediate Representation, or IR. This means vastly different languages like CUDA and Ruby produce the same IR, allowing them to share tools for analysis and optimization before they're converted to machine code for a specific chip architecture.

A compiler can be broken down into three parts:

* **Front end:** Parses the source code text and converts it into IR.
* **Middle end:** Analyzes and optimizes this generated code.
* **Back end:** Converts the IR into native machine code.

To build your own programming language from scratch right now, install LLVM, then create a C++ file. Now, envision the programming language syntax of your dreams. To make that high-level code work, you'll first need to write a lexer to scan the raw source code and break it into a collection of tokens like literals, identifiers, keywords, operators, and so on. Next, we'll need to define an abstract syntax tree (AST) to represent the actual structure of the code and how different tokens relate to each other, which is accomplished by giving each node its own class. Third, we need a parser to loop over each token and build out the abstract syntax tree.

If you made it this far, congratulations, because the hard part is over! Now we can import a bunch of LLVM primitives to generate the intermediate representation. Each type in the abstract syntax tree is given a method called `codegen`, which always returns an LLVM `Value` object used to represent a single static assignment register—which is a variable for the compiler that can only be assigned once. What's interesting about these IR primitives is that, unlike assembly, they're independent of any particular machine architecture, and that dramatically simplifies things for language developers who no longer need to match the output to a processor's instruction set.

Now that the front end can generate IR, the `opt` tool is used to analyze and optimize the generated code. It makes multiple passes over the IR and does things like dead code elimination and scalar replacement of aggregates. And finally, that brings us to the back end, where we write a module that takes IR as an input that emits object code that can run on any architecture.

Congratulations, you just built your own custom programming language and compiler in 100 seconds! Hit the like button and subscribe if you want to see more short videos like this. Thanks for watching, and I will see you in the next one.

---

## An Example Newly Made Programming Language From Computerphile

We are going to have a look at making a little programming language. So, we're going to try and make a full little programming language, if that makes sense. I'm going to try and thread a needle here, because if I make the language too small, it'll look like gobbledegook and no one can tell what I'm doing. Now, if I make it too big, well, we would run out of YouTube's budget for disk space! So, I'm going to try and find that sort of little bit in between, and what I'm going to try and do is build up bit by bit so that we kind of can see, "Oh, this makes sense," and then we'll add a bit more.

So where are we going to start? Well, I'm going to make what's called an interpreter. People get very religious about compilers versus interpreters—call it what you want, it's an interpreter, it doesn't matter too much. What we'll start by doing is just making a little calculator, effectively, that can do little integer expressions, and then we're going to build up from there.

But before I do that, I make tons of mistakes when I'm programming, so I'm going to start very simple, because otherwise I'll get it wrong. So let me... I'll use Python today. Sean, I'm feeling like a Python day—don't know why!

We're going to make our little programming language. It's going to read in from a file, so I'm just going to check that I can read in from a file correctly, in case I've forgotten how to do that. So I'm going to make an evaluation function that's going to be able to take in a string I've read from a file and give me back a number after it's evaluated things.

I'm just going to be very, very, very simple at first. I'm going to say that I'm going to call the evaluation function... By the way, you know from our time together in front of the judge that I cheat monstrously, so I will not be doing some things that I probably should. There'll be no error checking—you do anything wrong, you get to find out what happens. And I'll probably make some mistakes, very few of which will be deliberate! So let me try this and see where I've gone wrong.

So let's save that little file. Maybe I should make that a little bigger—that's probably better. And let me write our first program on our little program.

I'm just going to write a lot of calculators, but mathematical notation, as we know, is completely bonkers! When you say `2 + 3 * 4`, you have to remember all these weird rules about what does the plus and the star precedence bind to. We waste our time, and it's actually quite annoying to program. So I'm going to cheat and say we're going to use what's called Reverse Polish Notation. So instead of saying `2 + 3`, we're going to say `2 3 +`.

If you're familiar with the idea of a stack machine, this says: when you run this expression, you see the integer 2, push it on a stack; see the integer 3, push it on a stack; when you get `+`, take the last two things, add them, put back the answer: 5. Computer scientists, when they looked at Reverse Polish Notation in the late '40s and early '50s, just thought all their Christmases had come at once!

Good news: I can read in the string from a file. Excellent! So I keep my little program at the top there, just so I remember it.

Now, a programming language implementation: the first thing it has to do is take in text and parse it. Now, we could do about 9 hours on that. Good news: we're going to cheat! And the way we're going to cheat is the following: Python strings have a function called `split`, and if I just say `s.split()`, it happens to do exactly what I want. It will split my input on the whitespace. So it's going to—well, I'll show rather than tell—it'll split my input up and put those little `2 3 +`s into a list with three items: the integer string `'2'`, the integer string `'3'`, and the `'+'` operator. It's just done that naturally, and it happens to be exactly what I want.

So, as I said, with Reverse Polish, we need a stack, so we'll make an empty stack. And then we're just going to go over all of these tokens that we split and put into the individual elements split by whitespace, and just put them on the stack or take them off as appropriate.

So we'll say: for token in the tokens, if we're looking at a number (it's a number as a string, so it consists of all digits), what we're going to do is push onto the stack the integer value of that token. So that'll push on 2 and 3.

Else—and you can see here, if you write an incorrect program, God knows what's going to happen—if you hit the plus operator... And I'm going to do something that will seem weirdly pedantic at first, but there might be a reason for it later if we're lucky: we're going to take off the items in what seems like the wrong order. I'm going to pop the elements off the stack, so I'm going to say pop the right-hand side off the stack, and then pop the left-hand side off the stack. And then I'm going to add them together and put the value back on the stack. So I'm going to put `left_hand_side + right_hand_side` on the stack. Okay?

And once I've finished, if I've got it right and the program's correct, if we're lucky, the stack will have one element. We can print it out and see the number.

This is never going to work first time... Okay, embarrassingly, it works first time! It actually worked—it actually prints out 5! Let me check I'm not completely lying: we'll change the 3 to a 4, if I can do that. So it really prints out 6. Very good.

So that's the first little bit. So now what we've got is—we'll call that an expression evaluator. It's a little, simple mathematical expression, and it works.

A programming language has lots and lots of lines in your file; it doesn't just have one line. So what we'll do now is we'll build it up so we can have multiple mathematical expressions on multiple lines. There's a ton of ways I can do this, so I'll just jump straight in.

I'm going to make a class, because that will be a little bit useful for me later, I think. I'm going to call this function here... I think I'll give this a different name. I'll say this is the evaluator of an expression: `eval_expr`. And now I'll say this is a new function I'm writing here called `eval`, that's going to be my top-level evaluator that will take in lots and lots of expressions and do something with them.

Now I've got to take my file in, and let's actually make this do something. So we'll now say `4 5 +`. Let me just keep the plus to keep it simple. So we've now got two expressions in input. So I've now got to break my input file up by newlines. And I think this might be a theme of this video: we're going to use the `split` thing again, which is just this wonderful cheaty function for today's purposes.

So what we're going to do is we're going to say split the input by newline characters, so that will hopefully give me two lines. But I want to throw away empty lines, because those cause me problems. So I'll just write this out, because it's kind of fun, right? So that gobbledegook there, if I've got it right, says: split the thing into newlines and throw away any empty lines. It's using this particular syntax in Python, so I'm not going to explain in too much detail, but hopefully that works.

And then I'm going to say: for each line in my file, evaluate the expression, and then we'll change the print here into a return.

Okay, now we can see what I've got wrong. Yes, of course, I haven't done `self` in the class there! So fine, `ev.eval()`. Right, yes, I should have added `self`. Programming is just basically a continual reminder that I can't do anything correctly. And I need to save the file as well.

Okay, that has actually worked! We've evaluated both lines in the file: the first line prints out 6, the second line prints out 9. So we can now slowly get something that looks a little bit more like a programming language than a calculator, because we've got multiple things, and you can only do one thing at a time in a calculator. So that's nice!

Still doesn't feel much like a programming language to me—I don't know about you, Sean—so I would say probably the most obvious next difference between the two is that a programming language has variables. So I'm going to add variables in—I think that's fun and kind of useful.

So I'm going to change my programming language so I can now say things like:
`x = 2 4 +`
and I'm going to say:
`y = x 5 +`
So I can define a variable, and I can read from variables. If I can get this working, I feel like it will look more like a programming language.

Now, that means I'm going to have to change more of my little evaluator, so it's starting to get a little bit more complex here. I am again going to misuse the `split` function, and it has a special thing called `maxsplit`. If I just say `split()` a line, it'll split everywhere there's whitespace. But if I say only split the first *n* entries, it'll split the first ones and then say, "I won't split anymore," even if they've got whitespace or whatever in them. And that's going to be exactly what I need here.

For each line, I'm going to assume each line is `variable = some_arbitrary_length_expression`. So I'm going to say split the line, and split it at most twice. That will give me back three things: it will give me the variable name, the equals sign (so I'm going to assign that to underscore `_`, throw it away, don't care), and the expression.

So now, hopefully, if I've got this right, we'll see... and we'll just do a little bit of debugging here to see if I've got it right. This will splat on the second line in some way—that's fine—but it does print out that `x` is 6. Good.

So now we're going to have to store our variables so we can read them later. So I'll just say: fine, I'm going to have a very simple... Python calls this a dictionary; you might call it an associative array. Instead of having subscripts which go from, let me call it 0 to something, you have arbitrary subscripts. This data structure maps variable names to values, and this will be updated as we interpret our program.

So we'll say whenever we evaluate `x = 6` or whatever, then we set the variable `x` (whatever the name is) to the result of the evaluator. And I don't want to do print statements—that's too hard—so what we'll do at the end of our program, we'll just print out the value of all of the variables at that point, and then hopefully you can work out which one you were most interested in. I won't ask you to pick a favorite yet!

So now that will store the value of a variable, but that will still go splat because when I hit `y = x 5 +`, well, it doesn't know what to do with `x`. So we need to say how to read from a variable. And again, I'm going to make it very, very, very stupidly simple: I'm going to say if you get a token that also is a variable name, then just push onto the stack the value of that variable.

So that has now worked! So I've got `x = 2 4 +`, so that gives me 6, and then `y = x 5 +` to assign it to `y`, and I get 11. So I'm really printing out the right variable there. That actually went a little quicker than I thought it might!

So now we've got something that I feel is looking more like a programming language. I could now just keep writing lots more lines in a linear thing, but there's one thing left that I think differentiates this sort of thing (which still feels a bit like a calculator) from a programming language: here we start at the top of the file, we just keep going downwards, and execute each line once.

Branching? Maybe is that what we're looking for?
Yes! Something like branching and loops together, because I think without... if you only have loops, then it never stops; and if you just have branches, it's not as much fun. But once you get branches and loops, then you've got the flavor of something: it can execute some number of times determined by a later stage, not determined by the text you wrote.

So you're ahead of me! So that's what we're going to do. We're going to implement loops, and turns out that is going to be enough to actually allow us to write a vaguely—and I want to say *vaguely*—interesting function that you might recognize. We will implement in our little programming language—drum roll—the factorial function! Yeah, I told you it was a little!

So we'll have to add a couple of extra things in as well, but let me write out what, in our little language, the factorial function will look like, and then we'll make it work. And you'll notice there's a pattern here: I'm always updating the program I want to run, watching how it breaks, and then fixing my little language implementation.

So we're going to say that we're going to ask for the factorial of a value we put in the variable `n`. So I'll start with factorial 5:
`n = 5`
And I'll put the result of the factorial in a variable called `r`:
`r = 1`
And then I'm going to introduce `while` loops. Now, there are various ways I can express this function, but I can say the `while` loop keeps going around while `n` is greater than or equal to 1:
`while n 1 >=`

Now, immediately that means we're going to have to implement comparisons (`>=`), which means some sort of boolean thing—conditionals—and obviously then the `while` loop is going to have to loop round a bit. So we'll do that in a couple of stages.

The body of this particular `while` loop is the standard factorial, effectively. So we'd say `r` is `r * n`:
`r = r n *`
and `n` is equal to `n - 1`:
`n = n 1 -`
`end`

Saying that, whilst typing in Reverse Polish is harder than I expected!
"You did well."
Thank you very much. I'm here all day!

Okay, so with luck, that's our factorial function. So that's what we've got to get running.

So we can see immediately there's quite a few things here that we don't have in our little language implementation: we don't have multiply (`*`), minus (`-`), greater than or equal (`>=`), or `while`. So let's do the easy bits first.

So we'll do the binary operators: we'll do minus and star, and then we'll do greater than or equal. These ones all follow basically the same pattern: star, minus, plus. They will say: get a left-hand side and right-hand side, do something. We'll factor out the common bits.

We'll say: if you've got the plus operator, that's just the same as before. If you've got star (multiply), that's the same. You'll notice programming language implementation involves a lot of doing the same things—we've got to copy and paste. And then finally, we see why earlier I pedantically popped the right-hand side first: because minus, we actually have to get the right way around, otherwise we get weirdly incorrect answers!

So multiply and minus are pretty easy. Greater than or equal, we have to think a little bit, I suggest. So if you find greater than or equal, what are we going to do? Well, I'm going to just define it the following way because it's easy: we'll perform the comparison between two things; if it succeeds, we'll put 1 on the stack; if it fails, we'll put 0 on the stack. They're not exactly booleans, but they'll stand for it, and it'll work quite well for our situation.

So we'll say if we've got the `>=` token, then we'll evaluate it by saying: is the left-hand side greater than or equal to the right-hand side? If it is, we push 1 onto the stack; else, we'll put 0 on the stack. So that's our comparisons. We could put lots more comparisons, but we don't need them, thank God!

So if we're lucky, that's all of the individual expressions we've got. But now we have to do the `while` loop itself, and I think it's probably going to be helpful to get a full window here.

Before, we could just go through each line in the file: `for line in lines`, everything worked. But now we might be executing the same line many times. So what we're going to have is what's called a program counter. And this is how real languages work; it's also how CPUs execute: they know where they are in the program, and you can go back, forward, you can jump around.

So I'm immediately going to say: okay, we're going to start our program counter at the beginning of the file. I can't have a `for` loop anymore; it's going to be a `while` loop. And I don't actually know how long the `while` loop will go around—all I know is that while the program counter has not got to the end of the file, I've still got some work to do.

So I'll just say: while the program counter hasn't got to the end of the file, there's some work to do, and I have to, after every instruction, increment the program counter.

So if I just execute our old program, if I'm lucky, it should still work as before. Yeah, okay, so I haven't broken the old program. But if I run the new one (`p2`), there it goes splat!

So this is where we actually implement the `while` loop, and this is the slightly more fiddly bit. I'm going to use the `split` function again, Sean—it's really the gift! I don't know who implemented that; whoever it is, I would buy them a drink if they were here, but they're not. So yeah, thank you, whoever it was!

What I'm going to do is split a line. I'm going to assume every line in the file is either `variable = expression`, or `while something`, or `end something`. So I'm going to say: tell me what the first token on the line is, and if it's `while` or `end`, I'm going to do something; else, I'll assume it's a variable assignment.

So this time I'm just going to do `maxsplit = 1`. I'll take the first element, and I'm going to use Python's `match` syntax. So if I have a `while` loop, as in the start of a `while` case:
`case "while":`
I'm going to fill in the dot-dot-dots. If it's an `end` statement, I'll have to do something else as well—we'll fill those ones in in a minute. If it's neither of those, I'm just going to assume (and I hope the person doesn't make an error) that it's a variable assignment, and I can use my old code unchanged.

So I've just got to fill in those two dot-dot-dots. Let's start with the `while` thing.

So what we've got here: we've encountered a `while` loop. It's got a condition, so we need to check the condition. If it's true, we execute the body of the `while` loop; and if it's false, we just skip to the end of the `while` loop. That's effectively what we're going to do.

So first of all, we've got to evaluate the expression. Luckily—isn't this lucky?—we've already got an expression evaluator! So we can just say: okay, I want to ask, is the condition true? So I've got to use `split` again—chances of this working out really quite remote!

So we're going to say: if the condition is true, we go through the body of the `while` loop. That's the nice, easy case. So we just increment the program counter, go to the body of the thing. Very good.

Otherwise, if it's not true, what do we do? Well, we're going to have to search through the program to find the end of the `while` loop, and then go one after that. Now, I'm going to assume we don't have nested `while` loops for the time being to keep our life a little simple.

So what we'll say is, now in the branch I'm typing now, the condition is false—skip the `while` loop. So I'm going to look forward in the program and keep looking until I find the `end` keyword, effectively. (Actually, I should get paid money for how often I'm using `maxsplit` and so on, and `split`! Yeah, I'm not sponsored, but if anyone does want to sponsor me for using that, that's a very niche sponsorship, and I question your sanity!)

So we just say: look forward; if it's not the `end` keyword, skip a line, until eventually we get there. When we eventually find the `end` keyword, skip that as well, so we skip one extra thing. Very good. So that will deal with the case that a `while` loop condition is true or false.

But we've still got to fill in one more dot-dot-dot: it's when we execute the body of the `while` loop and... hopefully that works. Actually, let's try it—does this go splat? What happens then?

So looks like our program ran up until that point. Now we've got to go back to the beginning of the `while` loop. So it's actually the same search, more or less in reverse. So instead of looking forward for something, we go and look backwards for something. So here we'll say: go and look for the `while` keyword.

Right, okay, so notice we've had to type quite a lot of code in one go, and that always gives me the heebie-jeebies! So I normally like to check after every line I've changed. So we'll see...

Oh, so that's actually worked! Okay! So it's told me the factorial of 5 is 120!

"Choose a number that's not mean—not ridiculously big—say up to like 15 or so."
"Oh, let's go 13!"
"13? It's unlucky for some, and also I don't know what the value of 13 factorial is, because it's that very big number that looks..."
"622 million something like that..."
"There's so many zeros there, I don't know!"
"Real-time verification: 13 factorial (`13!`) = ... I'll read it: 6,227,020,800."
"I'll buy that! Very good! Nice!"

How many lines of code did we take? If we just bump the font size down, we've done it in 38 lines—or 37, because that's easier on my screen.

What have we done if we take a step back? We got simple mathematical expressions: calculator, Reverse Polish, but clearly the same, more or less, as normal expressions. Then we allowed you to have lots of them. Then we introduced variables: assigning and reading. And then we introduced `while` loops, which also, as you very correctly pointed out, introduces conditionals as well, or branches, depending on how you look at it.

That's enough to express a program that—I'm not going to claim it's, you know, going to change the world, I'm afraid it's, you know, probably not going to win awards—but you know, people do need it. Your calculator has it, and we were able to run that!

So if I put the little program up again for everyone to have a look at: that little language you've implemented actually kind of looks like a programming language you might have used! It probably looks a bit more like Ruby than Python because of the `while` and `end` keywords, and no one uses Reverse Polish Notation in a real language. But I hope if you can squint at that difference with Reverse Polish that you can see this really is the genesis, or the core, I should say, of a real language. And we've been able to boil it down!

What's that slash in the middle mean for the forward slash? Well, let's... and there's a reason I'm typing it like this, so it still says "Hello computer file", but now we can see it says `GET / index.html`, so you can see a link between the thing and the browser URL.

---
