# Introduction To Alpine.js  

Hello guys! Today I want to introduce you to a new, small JavaScript framework called Alpine.js. You might think, "Another framework to learn? Come on, are you kidding me?" But trust me, it's really small and useful.

Imagine the case where you have some kind of page, like a welcome Laravel page, and you want to make something dynamic but really small without any Vue.js, jQuery, or heavy libraries. For example, you click a link and text appears or disappears. Imagine that the link to the documentation wouldn't lead to the Laravel page, but instead, it would open some kind of text here. What would you do? You probably would use something like an inline JavaScript `onclick` handler, or jQuery as a separate script below. If you did that, you would have to load jQuery, or you would use something like Vue.js.

Wouldn't it be cool to have something inside the HTML? So, you write your HTML and you write some kind of `if` statement as a parameter that shows or hides something. That is exactly the typical use case for Alpine.js—writing dynamic JavaScript syntax directly inside your HTML tags.

To load Alpine.js—and by the way, the fact that it's really small is proven by its documentation fitting entirely in a single README file; there is no separate Alpine.js documentation website, it's all right here in the README on GitHub—all you need to do is add it from a CDN. I already did that in my project here. On top, you can see it's a default Laravel project homepage, and I've added that script tag.

Next, let's add it instead of the Laravel docs link here. Let's change that to a button here, and then we add:

`@click="textOpen = true"`

Now, we define that `textOpen` variable in the parent block, which is probably this one, and we do:

`x-data="{ textOpen: false }"`

By default, it is false. Then we set that to true on click. That text should appear only if `x-show="textOpen"` is true. Let's try it out! Refresh the page. It's not appearing, but if I click, it does appear!

The only thing missing is preventing the default hash behavior from appearing in the URL. Similar to Livewire—not sure if you're aware of that—or Vue, there is a click modifier called `.prevent`, which prevents the original link action from happening. So we reload the page again, and now the documentation text is present.

As you can see, Alpine.js is a really good, sweet, and small framework. If you look at the documentation, the most simple examples are very similar to my example: `x-data` and then setting `open` to true or false. There are also tab examples where you can play around with variables and their values. You can add a click listener, assign some value to a variable, and then show a specific tab or section depending on that variable's value.

In a sense, Alpine.js is very similar to Tailwind CSS. With Tailwind, you write utility classes directly inline in your HTML—look at that long set of classes! The goal is that you don't ever have to leave your HTML; you rarely need to go to a `.css` file and add styles directly because everything is right here. Alpine.js shares that exact same goal: to add dynamic behavior without leaving your HTML, without switching your workflow, and still achieving the exact same results.

Let's take a look at another example from one of our demo projects. My colleague Karlis implemented this specific feature in both jQuery and Alpine.js, and I will show you the difference. Imagine a form where you need to enable a field whenever a checkbox is checked. So, if the "meat" ingredient is present, then you may enter the amount. If it's unchecked, then that field becomes disabled with no value.

An implementation of that in jQuery looks something like this: you have an input with a `data-id`, and then on a click event, you play around with that `data-id` to check whether it's checked, and then you manually add or remove attributes.

Now, look at how it would look in Alpine. See, I've changed the code, so this is the old code—that script section is completely irrelevant anymore—and this is the Alpine code:

`x-data="{ enabled: false }"`

Because that form is used both in a create and an edit form, we assign the initial value. Then we assign `x-model`. It's similar to `wire:model` in Livewire; basically, we're binding the variable. So `enabled` becomes true or false depending on whether it's checked or not. Then on change, we remove the value if it was present. For that text box, we assign the `x-model` value, and `disabled` is assigned to `!enabled`, which hooks directly into this variable. And that's it! Just a few variables, a few assignments, some quick data binding, and you have the exact same behavior instead of having a completely separate script for jQuery, Vue.js, or whatever.

That's another great example of Alpine.js. There are also bigger structures available, like loops using `x-for`. For that, you need to use a `<template>` HTML tag. You attach `x-for` to the template block, and then you can iterate over and show every item.

In total, there are only about 14 directives to learn, but you don't even need to learn all of them; it's enough to just have three or four in your arsenal. There are also magic properties and some more complex examples, but that's getting to the edge of what it's meant for.

In my personal opinion, Alpine is great for small changes like the two examples I just showed you. However, if your logic gets more complex, I would probably step up to something like Vue.js because a bigger chunk of logic is much more readable as a separate class or component file.

By the way, did I mention that Alpine.js was created by the same guy who created Laravel Livewire? Caleb Porzio created Alpine and then tied it together tightly with Livewire. Livewire by itself makes it a bit hard to interact with native JavaScript, jQuery components, or browser UI logic in general. Alpine.js bridges that gap perfectly. Within Livewire, for quick dynamic things in JavaScript, you don't actually need to use jQuery, Vue, or vanilla JS wrappers—you can just use Alpine.

Not only that, if we scroll down the documentation, you can see you can interact with Livewire directly from Alpine using shared variables. There is a really strong connection between those two ecosystems. You can't natively interact with Livewire seamlessly from any standard JS, jQuery, or Vue.js instance, but Alpine allows you to do that natively. There are more examples on this page covering shared state and more complex implementations.

I highly advise you to think about Alpine.js the next time you have some small, dynamic interactions to build on your web page. This mini-framework is incredibly popular already, pulling in over 12,000 stars on GitHub, and it could be a great addition to your developer toolbox.

Philosophically speaking, I wasn't a big fan at the beginning of 2020 of adding even more frameworks to a developer's everyday life. But as 2020 progressed, all these separate modern frameworks became so much stronger. We have Livewire, Tailwind CSS, Vue.js, and now Alpine. On top of standard Laravel—which this channel is primarily about—we do have to learn or at least understand these modern frontend tools so we can pick the exact ones we need to suit each project best.

In the case of Alpine, it's not a huge thing to learn. I've explained the main concepts to you in just this short video. Try it out when you have some time if you haven't already, and I'll see you guys in the next video!

---

Hello guys! What you're about to see in this video is one free video from my new online course about Alpine.js, "Practical Alpine.js from Scratch."

Lately, I've been quite fascinated by examples of Alpine.js that I've seen in the wild, both in Laravel projects and not necessarily in Laravel. I have compiled practical examples—around 15 practical examples like showing/hiding something, modals, progress bars, and a lot of that stuff with Alpine. Now you will see the first video of just explaining what Alpine.js is and comparing that to jQuery or to plain vanilla JS. If you want the full course, the link will be in the description below. I will publish a few more free lessons on this YouTube channel in the upcoming weeks from that course, and I hope you will like Alpine.js as much as I do. Now, let's get into the video.

So, we start our journey with Alpine.js based on a very simple example: behavior comparison between Alpine.js versus plain vanilla JS and jQuery. Also, you could compare it with frameworks like Vue.js or React, but I will not do that, and I will explain why at the end of this video.

So what is Alpine.js, plain JS, and jQuery for the same behavior, which is just showing or hiding some content? For example, you toggle that and the contents show; you toggle back and it's hidden. Same thing with plain JS or jQuery. I will show you in the code the same behavior, and I will show you why Alpine is beneficial for such simple dynamic operations.

To show you the code, I will actually not show the IDE or PHPStorm or VS Code or whatever. We'll just view source in the browser because it's HTML. This is the source in my Chrome, and all you need to use Alpine is to load that from a CDN. This is all the Alpine code—that's all you need. There's no script down below, there's no separate functions or something like that.

But actually, let's start with the plain JS and jQuery. How did we use to do those show/hide operations back in the day?

First, playing JS, vanilla.js without any frameworks. You have your ID on some element, you have your style—which may be CSS, but in this case, I used an inline style for simplicity—and then you have `onclick` and some function. That function is down below where you introduce some variables, for example, `open` or not. Then you have a function of changing the variables, and then based on those variables, you show or hide elements referencing them by `getElementById` and calling directly the style `display` feature. So that was way back in the day of plain JavaScript.

Then when jQuery came onto the scene, it allowed us to perform some operations in a shorter way. For example, instead of `getElementById` and style `display`, you could just do the ID and then toggle something like this. Also, for jQuery, there wasn't a need to define `onclick` on some element; you could just define the ID or class or something and put something like this: select the ID, listen for `.click()`, and then call some feature or some function of jQuery. But essentially, this is the same logic: a script down below with some kind of functions, variables, and operations. Same with jQuery—it looks a bit longer just because the click event is separated from the HTML code here.

As a side note, I know that those things could be accomplished without the `open` variable here. For example, you could just toggle here, and you don't define that toggle method here or toggle method here. But I just wanted to show you an example with scope specifically with some variables because they may affect other elements, not just toggling the contents' show or hide, but also opening some sidebar or opening some other elements. It's just a more complex behavior with a variable, not just toggling visually.

Now, Alpine is fundamentally different in such a way that it performs all its operations—or it may perform all its operations—inside of the same HTML element that you want to work with. That's the main benefit of Alpine versus JS or jQuery. Let's take a look step-by-step.

First, you install Alpine from a CDN. In this case, there are other ways to install, but this is probably the most simple one. We're using version 3 in this case. Then, wherever you want to have that dynamic behavior, specifically on that HTML element, you define `x-data`, which would be the scope of variables and methods for that particular HTML element. Then you don't need to look anywhere else in some kind of external script. You *may* divide that into an external script, and we will take a look at those more complex examples at the end of this course, but generally, the beauty of Alpine is that it's kind of like inline styles—it's really readable what is happening inside.

So you define `x-data` with the variable `open: false`, and then you define `@click`, which is a shorter version of the same syntax `x-on:click`. Inside of here, you have a function, which in this case is just one sentence, so you just define that inline. Then here, `x-show` is basically showing or hiding that element, and `open` is a reference to the variable inside of the same `x-data` scope.

This is just a very simplified example of the main usage of Alpine. See, it's all happening inside of the same component. It kind of reminds me of the Tailwind CSS philosophy with inline styles. When you write Tailwind, you write just classes, and you don't really go to some external CSS file, so it doesn't take away your attention from writing code. Similar with Alpine: you just write all your logic kind of like inline styles or inline scripts with Alpine syntax like `x-something` or `@click` or something. It makes your workflow quicker to define small dynamic behaviors.

In the beginning of this video, I mentioned you can compare the Alpine.js framework to something like Vue or React, but in fact, it would be an unfair comparison because Vue and React are bigger frameworks with components and a lot more structure. To perform something like this in Vue or React, you would need to create external components, define something in—for example, `resources/js/app.js` in Laravel—then run npm commands, `npm install`, `npm run dev`, all the compilation and stuff. That would be a total overkill for such a small behavior.

If your project contains just small dynamic behavior, as I mentioned previously, Alpine is a great fit for that. Throughout this course, later on, we will see many more examples of Alpine, so let's dive in!
