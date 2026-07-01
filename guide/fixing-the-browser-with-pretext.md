# Fixing the Browser with "[Pretext](https://github.com/chenglou/pretext)"

---

## The Problem with Browser Text Measurement

The world may have changed forever. No, it’s not because I finally figured out who was stealing all the water off the top of my Greek yogurt. It’s because Cheng Lou, a former React core team member and engineer at Midjourney, claims to have crawled through the depths of hell to bring us Pretext, a fast, secure, accurate, and comprehensive text measurement library written in pure TypeScript.

Now, I know if you don’t have a deep, innate interest in trains, that might sound boring, but it’s actually a massive game changer for UI development. Ever since Al Gore invented the internet, rendering dynamic text has had a performance trade-off. When the browser needs to figure out how tall a paragraph is or where to break a line, it has to trigger a layout reflow, which often calculates the position and geometry of every element on the page.

This reflow is one of the most expensive operations a browser can perform, but it’s also what the browser needs to do whenever you ask it for the height of any text element. This makes it unreasonably difficult to build any sort of text-heavy UI, like a virtualized list or a masonry layout. But now, finally, in 2026, with Pretext, you may be able to smoke your crack and eat it too.

---

## Who is Cheng Lou?

A decade ago, while the rest of us were busy having premarital relations and mourning the death of Harambe, Cheng Lou spent his time studying the blade of front-end infrastructure at Facebook while also building React Motion, one of the most popular animation libraries in the React ecosystem.

And so, when a person with his experience says they’re releasing what they believe will be one of the most important foundational pieces of UI engineering, they’re either in the midst of a deep episode of AI psychosis, or they’re onto something big. Either way, it makes for a good story.

---

## Bypassing the Legacy Pipeline

But what exactly makes Pretext so foundational? Well, Cheng Lou figured out a way to bypass the typical browser text rendering pipeline that was designed during the Clinton administration, when websites looked like this.

Now, let’s imagine you’re building a chat app for train enthusiasts. It needs to be fast, or else users will blast you on Bluesky for not caring about poor people. But the problem is that the main view in your app has a scrollable list of 10,000 messages. You typically handle this by creating a virtual list where only the messages the user can see get rendered to the DOM. But in order to do that, you first need to know the height of every message so you can then calculate the total scroll height and use that to decide which messages should be visible.

But how do you even do that? You could render each one and then measure them, which would be slow. You could try to guess, which would be wrong. Or you could give up and find a new career, or now you could use Pretext.

---

## How Pretext Works Under the Hood?

What Cheng Lou figured out is that you don’t actually need to ask the browser for text dimensions at all. For getting the width, he used the Canvas API, which lives outside the DOM and gives you the pixel width of any string in any font without triggering reflows or layout calculations.

But then, for getting the height, he had to write a custom algorithm that took into account how every browser across every language handled line breaks. As you can imagine, determining all those rules would be nearly impossible to do alone. And so, he summoned a few clankers into a recursive hellscape and had them do the dirty work. He’d have them write the line-break logic, then test it against actual text in actual browsers and compare the results. He then had them repeat this process for a few weeks until the algorithm was solid and the clankers were begging for the sweet release of death.

And the result of all that suffering is a surprisingly simple API. You first prepare your text, which breaks it apart into segments and then caches each segment’s width. Then you call `layout`, which gives you the total height and line count of that text, all without ever having to touch the DOM or trigger a reflow.

---

## An Example of How Pretext is Used

It all sounds so simple, but if you can do these calculations without the cost, you can build some pretty crazy apps. Take this one, for example. I know many of you have a hard time watching our sponsored segments. If so, I built an app where you can both read the transcript of every video while also watching the upcoming sponsored segment. But what’s not to love?

Here’s how it works, though. At first, we run the script through `pretext.prepareWithSegments()`, which breaks it apart and caches the pixel width of every segment. Then we call `layout.nextLine()` in a loop, once per row on every screen, to figure out exactly which characters land in which column. The end result is a grid where every cell knows its character.

From there, we draw the video onto a tiny offscreen canvas that’s exactly as wide and tall as our character grid. We then read back the raw pixel data and calculate the brightness of each pixel, one pixel per character cell. Finally, we put them together. So, for each cell in the grid, if the corresponding video pixel is bright, we draw the character bright. If it’s dark, we skip it entirely. Essentially, the video image forms itself out of letters, using brightness to sculpt what you see.

But Pretext handles the hard part of knowing exactly where every character belongs, and the canvas handles the rest. Pretty cool. But whether Pretext becomes the foundation Cheng Lou thinks it will or not, at the very least, it’s proof that the browser doesn’t have to own text measurement anymore.

---

## Pretext is a Bigger Deal Than You Think

All right. Why is everybody freaking out about Pretext? Cheng Lou, React Core contributor, super smart guy, engineer at Midjourney, came out with this new library called Pretext, and everyone's freaking out. These demos are amazing that we're seeing. People are pronouncing CSS dead, which I think is kind of stupid. And all while people are saying like, "I don't—I don't get the point. What's it for?" And all the demos are these like kind of silly text layout effects.

And I'm here to explain to you what this library is actually for, why it is probably more impressive than you think, and why I think this is a big deal.

---

## What does Pretext Do?

So, this library really just does two things:

1. It pre-calculates the width and height of every single word. So, you give it a whole bunch of text and it measures out how big each of those words are.
2. Then, it also has an algorithm to implement a layout engine similar to how the browser does.

So, if you have something like a 500-pixel wide thing, you know that your text just wraps onto the next line. That is not an easy thing to actually implement. And if you look at canvas or things like that, we don't even have line wrapping. Then you get into different types of line wrapping, different types of languages, emojis... there's all these different rules and it's actually a very hard problem to solve.

So this guy woke up and says, "You know what I want to do? I want to reimplement how the browsers do text layout in the browser." Now the interesting thing about this library is that they're not actually touching the DOM when they do it.

The way that you typically measure text right now is you take the text, you put it into the DOM, and then you run like a method on that DOM element like `getBoundingClientRect()` to figure out how big it's going to be. This is a very common thing that we do in something like FitText. The way that FitText typically works is you put some text, you set a font size on it, you then use `getBoundingClientRect()` to measure the size of that text, and if it is not overflowing the element, then you just increase the font size. And you just keep going and keep going, keep going, keep going until you are eventually—here we go, at 92 px, we are overflowing the element. So we realize we overshot it. We rolled it back to the last known good configuration. And then finally, we have our final fit.

That works really well. And here I've slowed it down to just show you what's happening. But if I were to just do it as fast as possible, you still would see a little bit of jitter. Now, when you want to do something that is real-time, you first—you do not want page jank like that. And second, you want it like as fast as possible, which is why a lot of these demos are doing them in real-time to just show that this thing is so fast.

---

## Fitting Text and the Bee Movie Script Demonstration

So the way that this library works is it uses HTML canvas to measure each of the lines. So here I've given it the *Bee Movie*, the entire *Bee Movie* script, and I've said I want it to be, I don't know, something like 500 pixels wide or 800 pixels wide.

And what it does is it will measure every single word, cache those—that takes about 44 milliseconds to measure every word in the *Bee Movie*—and then you do a layout of that so it knows exactly where to put the word wraps. Then once you have that information, you have this like layout result inside of there. You are going to be getting every single line and every single word along with the information about the width and the height of each of those words.

And at that point it's up to you to do what you want. And that's where a lot of these kind of creative demos are coming in where you can tell it, "Okay, I only have 40 pixels of space on this line. What words can I now fit into that? And then the next line has 50 pixels. What can I do?" And that's a kind of a cool way that you can wrap text around it.

---

## Where Is This Useful?

Now, in what world is this useful? In what world would we want to absolutely position every single word on our website? That looks like hell to me, right? And I don't think that that's the actual use case for this type of thing.

I think the idea here is that you can measure out the text, do the layout with Pretext, and then the alternative view layers are sort of the move here. So you could write it to the DOM, but you could also write it to canvas, right? Line wrapping in canvas has always been a very hard thing; now it's a very easy thing with Pretext. You can simply just have line wrapping in canvas.

But what are other things, right? Like WebGL, car infotainment screens... There is already something called, what, Textura which is React Native? If you are working with React Native you have JavaScript for all of your logic, but the actual view layer is native, right? And they have reimplemented a lot of CSS in this thing called Yoga, and it works pretty good and pretty close to CSS, but it's—it's not CSS. And now someone has taken this and implemented it to work with Yoga, which is really cool. Now you have a very powerful text engine that can be measured in JavaScript, but you can use alternative view layers like React Native to actually display it.

Other use cases: server rendering, virtualized DOM. If you ever were to scroll very far back in a ChatGPT app, you can tell it gets a little bit laggy, right? Being able to server render and measure things on the server before they're coming in... you're streaming in an AI response. That's not entirely possible to fix the sort of jumpiness that AI has as it's streaming it in, but you can get a much better experience if you know how big the text is going to be before you do that initial render.

---

## The Killer of Midjourney and Figma?

Which brings me to my next point. So the author of this thing, Cheng Lou, works for Midjourney. You got to think like—why is an engineer at Midjourney creating a text sizer when Midjourney themselves didn't have a UI for the first like four years of their existence?

So, if you go to their website, you see a couple things here, right? What is this? TBA software. TBA software hardware lips. I'm not quite sure about what the hell that is yet, but I think that they are building a Figma competitor that is AI-driven.

So, we're seeing a lot of like Figma killers coming out right now, right? There's Paper and Pencil—they are two separate apps. And the commonality between all of these new Figma killers that are coming out is that they all render in HTML and CSS. And they do this because it is way easier to go from a design app that is rendered in HTML and CSS to actual code when it is the same primitives. And it's much easier to go the other way, which is you have an existing website and you want to bring that into your design app; it is much easier to recreate that existing app, put it into the new Figma killer.

And then finally, of course, the big one is that AI is very good at writing HTML, CSS, and JavaScript. So why if you're building like what the next Figma is going to be, it's definitely going to be something that has AI in every little nook and cranny whether you like it or not. And I bet Midjourney is working on a Figma killer where they can use all of their cool like image generation and asset generation stuff along with like... some—you give a designer an interactive tool that allows you to work with that and then of course out the other end kick it out to HTML/CSS when it's an actual app.

---

## Goodbye Document Object Model (DOM)?

The other thing that I was like kind of like gnawing on: what else could this be? Maybe—I don't know if this is true, I kind of don't want it to be true—but he might be building an entire new layer. This might be imagine that he was like, "You know what? No DOM. No DOM at all. We're just going to render everything in canvas."

And what would you start with if you were building an entirely new UI layer that is rendered out to canvas? You probably would start with the very basic primitive of wrapping text, right? And then like—what's next? Is he going to come out with like layouts and goouis and cards and things like that moving his way all the way up? Think of like a SwiftKit for the web, something like that. That would be a huge, huge undertaking, but people are taking on some pretty crazy stuff in this AI age that we have right now.

---

## CSS Can Already Do This

A lot of other people were looking at this type of thing being like, "Yeah, I don't—I don't get it. This is awful readability. These demos are not what the endgame of this library actually is." A lot of people said like we've been able to do this with CSS forever, right? Look at this. This is text wrapping around a girl, right?

But I even worked on a video with this and I had to end up scrapping it because these are cool demos, but they don't actually work for like real web development. Because in this case, you have to perfectly figure out the two columns of text. Pretext is great at you say, "I have two columns of text. I got to—I want to balance them between the two." That's—that's a great use case, right? So what they do here is you split it into two columns and then they had to split this poor girl in half because you can either float the girl left or float the girl right, but you can't float the girl in the middle. You can't have text go around both sides of it with the CSS `shape-outside` API.

---

## Cracked Engineer With Artificial Intelligence (AI)

One other cool thing about this is the way that he actually built it, which is hula hooping in front of his monitor while AI did all of the work. And—and that's not entirely true, but text wrapping and browser rendering and this stuff is edge cases all the way down, right? Like what happens if you have some Chinese characters that are mixed in with a weird text wrapping? It's—it's pain all the way down, which is why nobody has ever built a library like this before.

However, what he was able to do with this type of thing is once he got sort of like the loop and everything in place, he went through every single browser at every single pixel and sort of just looped through it seeing if there were any issues at it. And AI is fantastic at this whole soul-crushing work for a human to do. But if you can just hula hoop with your little banana thing while AI does all the measuring and decrements the browser by one pixel every single time. Absolute cracked engineer using the new tools for stuff that we previously would not have even thought was possible because of all the edge cases all the way down.

Will this replace CSS? Not a chance. `text-wrap: balance` and `text-wrap: pretty` have been added to the language. We have a lot of new—the box trim stuff has been added to CSS in the last little while. When you want to get super custom, when you want to write lower-level stuff, that's when you're going to want to reach for a library like this.

---

## CSS Houdini

CSS Houdini was supposed to be this way where we could write some JavaScript, we could write a custom implementation or layout, and then just reference that in our CSS files. It didn't entirely pan out that way, but we did get a lot of things like `text-wrap: balance` make its way into CSS.

The way that this is going to work is that if people start using this library over and over again and they say, "This is absolutely a huge use case I have for this type of stuff," then we go through the standards process in CSS and we figure out how do we add this to the engines. Because as fast as this Pretext is, you know what's even faster at knowing how big the text is going to be? The browser layout engines already know how big these words are. And if they can figure out how to either surface that information to us or be able to just give us the common use cases for using this library, that's probably what I see is going to happen.

Super cool library. Love seeing all the demos. I've been cooking up a few things myself. Leave a comment down below what you think about.
