# Efficiency Strategies in Cascading Style Sheets

## 10 CSS Pro Tips - Code This, NOT That

### CSS as being too hard is a myth

In my recent poll with over 75,000 responses, CSS topped the list as the most painful technology web developers have to work with. They say it's broken, chaotic, and too damn hard. There's even a conspiracy that it's bad by design to protect the app stores. But I think CSS is awesome. It's definitely bloated and difficult to learn comprehensively, but that's only because it's had to evolve over the last 25 years. It came out at a time when Netscape was the top browser and the idea of a responsive layout was more than a decade away. As more browsers hit the market, they all implemented CSS in different ways, leading to code that works in one browser but not the other, requiring you, the developer, to write a bunch of confusing vendor prefixes in your code just to make it work across all browsers. So I totally get why you would hate CSS, but today is a therapy session where you'll learn how to write clean CSS using modern features while avoiding the bad code that you shouldn't have to write in 2026. If you're new here, like and subscribe, and leave your favorite CSS pro tip in the comments. I'll pick a few of them to win this one-of-a-kind T-shirt next week. The first thing you need to know:

### 1. Learn the box model

Is how to learn CSS. The way not to learn CSS is to use a framework like Bootstrap or Tailwind. They're sexy tools that can help you get a nice-looking UI quickly, but if you use something like Tailwind in your project, it's like getting married. For one, you won't learn CSS fundamentals, you'll learn Tailwind. And two, if you ever change your mind, you'll have to go through a very nasty divorce. You want a divorce? I have wings, Tally, I want to fly. When you learn basic CSS, you'll have more control over your code, creativity, and freedom. The best piece of advice that I didn't receive until well into my web development career was to learn the CSS box model because when you understand it, everything else in the language starts to make more sense. In fact, it's so easy, I'll just teach you the box model right now. Think of every HTML element as a box. Inside that box, you have the content, which can have a width and height. You can add padding around that box to squeeze the content. Then you can add a border around the outside, then additional invisible space around the border called a margin. Everything in CSS related to layout and position is influenced by the box model. If you open up Chrome Dev Tools, you can see how the box model is computed for any element on the page, and that brings me to tip number two.

### 2. Firefox is amazeballs

Don't use Chrome when debugging CSS. Instead, check out Firefox. Their Dev Tools are generally superior, especially when it comes to CSS. If I inspect an element, I have a breakdown of the box model like I do in Chrome, but I can also edit properties on it directly. And Firefox gives me a breakdown of all the properties that are influencing the box model. It also provides useful annotations in the HTML, like when one element is causing another element to overflow. And Firefox also provides really nice graphics for Flex and Grid layout. Speaking of which, layout, or the positioning of elements relative to each...

### 3. Flexbox is fantastic

...other, has historically been one of the most challenging aspects of CSS. Like the age-old question of how do I center a div both horizontally and vertically? One option is to give the child absolute positioning, then move it to the bottom right corner by using the top and left properties, then translate it back 50% to put it in the center. That can work, but it's incredibly unintuitive. A much better approach with modern CSS is Flexbox, which allows you to create a flexible column or row anywhere in the UI. When an element has `display: flex`, it also has an X and Y axis on which you can align its children. The children flow one way, which is known as the main axis, and can be aligned in the center with the `justify-content` property. Perpendicular to that is the cross axis, and we can move our element to the center with the `align-items` property. Flexbox is usually the first tool I reach for when it comes to layout, but it does have one major drawback. If you have a big, complex UI with many intersecting rows and columns, you may end up with a lot of container or wrapper elements in your HTML. These elements have no semantic meaning and are just there so your CSS code has something to attach itself to. Luckily, there's a modern CSS feature...

### 4. Grid is great

...called a grid that can obliterate much of your code. Unlike Flexbox, which only deals with individual columns and rows, a grid allows you to think about the big picture layout. If you've been a web developer for a long time, it may look familiar because it's very similar to table layout way back in the day. It's just much more developer-friendly. When you set an element to `display: grid`, you can then define its children as a bunch of columns and rows. Columns have a width, which can be defined with the `grid-template-columns` property. We have three values here separated by spaces, which means our grid has three columns. Notice the `fr` value, or fractional unit, which will responsibly share the available space with other columns in the grid. We can also define some rows, and now every element inside the grid will be positioned automatically. But the important thing to notice is the amount of HTML and CSS that we've eliminated compared to Flexbox layout or, God forbid, table layout.

### 5. Clamp it down

Now, 90% of the time when we talk about responsive layouts, we're just talking about changing the width of something based on the available space on the device or viewport. There are many ways you might do that. For example, you might have an article that has a preferred width of 50%, but on small screens you want to make it fixed at 200 pixels or fixed at 800 pixels on large screens. You could do that by writing media queries that will apply CSS conditionally based on the viewport size. The only problem with this is that media queries will make you want to off yourself as the project grows larger. The good news, though, is that you can turn the tables by using functions like `min`, `max`, and `clamp`. We could refactor this code to set the width to a clamped value that has a minimum of 200 pixels, a max of 600, and then a preferred value of 50%, turning 13 lines of code into one for a 92% code reduction. Speaking of code...

### Bonus: Impress your boss

...reduction, here's a little bonus tip. In CSS, we often end up with these very long, hard-to-read class names. But did you know that you can use emoji characters as class names? Instead of `flexible-container`, why not just use a flex emoji? Or instead of `red-text`, why not red lipstick? Is that a good idea? I don't know, give it a try at your job and let me know what your boss says about it. We have sort of a problem here. Yeah. Now...

### 6. Aspect ratio one-liner

...this next tip is really going to blow your mind. If you've ever had to code a responsive image or video that maintains a certain aspect ratio, I had to do this recently on fireship.io to embed videos with a 16x9 aspect ratio, which requires this hack where you put 56.25% padding on the top, then give the child absolute positioning. Today, we can use the `aspect-ratio` property. Instead of that padding nonsense, we can just define the aspect ratio on the video, and we're done. Eliminating CSS code is a big part of making it more enjoyable.

### 7. Variables for variables

But of equal importance is making your code more flexible so that refactoring is not a total nightmare. A great way to achieve that is with CSS custom properties or variables. Notice how we're using the same color value in multiple places. If we decide to change the color, we need to modify every line of code that references it. A better approach is to define a global variable on the root selector, which can then be referenced wherever it's needed. And now when you decide to change it, you only have to modify one line of code. Variables cascade like everything else in CSS, which means you can override them by redefining them somewhere deeper in the tree. You can also combine them to compose more complex values. For example, we might define our RGB color based on the value of three other variables, and this flexibility will really change your life by allowing you to quickly swap out different themes for your website.

### 8. Fancy calculations

Now, CSS is not really a programming language in the traditional sense, but it does have the ability to run basic calculations using the `calc()` function. It allows you to calculate a value with some basic math, but the really cool thing about it is that you can combine different units. Like you might want to subtract 50 pixels from the current viewport width. In our code here, we have an animation where elements drop in from the top, but we want to stagger them so they come in one after the other. One way to achieve that is by applying a different animation delay for every single element, but that's very repetitive and hard to refactor. A more sophisticated approach is to define an inline CSS variable for every item that defines its order. Then we can define the animation delay as a calculation of the order variable times 100 milliseconds. And now we can handle an infinite number of elements without increasing our CSS footprint thanks to the combined powers of `calc()` and variables. Now, I know I just said CSS...

### 9. State management counter

...is not a programming language, but did you know that it actually has a state management mechanism built into it? You can keep track of a running count in your CSS code without ever writing a line of JavaScript. If you want to number headings in your HTML, the naive way to do it is to manually add those numbers in the HTML itself, because if you ever want to splice in a new heading, you'll have to renumber everything manually. A smarter approach might be a CSS counter. You can create a counter in your code using the `counter-reset` property. Give it a name of anything you want, then increment it whenever the desired selector is applied. It'll start from 0, then add 1 to every `h1` element in the DOM, and now you never have to worry about numbering things in your HTML.

### 10. Finding focus-within

And that brings us to our final tip. When building a complex dropdown menu, you might assume that some JavaScript is involved to manage the open and closed state of the menu, but you might be surprised at how far you can get with just plain CSS. Now, you're most likely familiar with the `:focus` pseudo-class, which is applied to an element when you go into a form input or click on a button. The problem is that when building a dropdown, you might use focus to open a menu, but then when you click on something inside that menu, it loses focus and closes. And that's when you reach for JavaScript to manage state. However, there's another pseudo-class called `:focus-within`, and it stays active if any children also have focus. And that one simple feature can eliminate a lot of JavaScript used to toggle on and off states. And with that, you have 10 ways to make your CSS code more enjoyable to work with.

### Bonus: Treat an incurable disease

But remember those browser vendor prefixes I mentioned earlier in the video? Well, that stuff's like herpes, it's not going away. Luckily, we do have effective medications that will make it barely noticeable. A tool you should know about is PostCSS, which itself uses a tool called Autoprefixer to add all the vendor prefixes automatically. In addition, it allows you to use modern CSS features even if they're not supported on your targeted browsers. In addition, you may look into pre-processors like Sass, Less, or Stylus, but we'll save those for a future video. Make sure to be a subscriber and leave a comment below because next week I'll announce the winners of the T-shirt giveaway. Thanks for watching, and I will see you in the next one.

---

## 4 More Life-Changing CSS Tips

A few days ago I shared 10 of my favorite CSS techniques, and you guys responded with nearly a thousand comments of your own pro tips. Tips that are so good that they deserve their own video.

---

### 1. Responsive relative units

The first one from Skylark Murphy is really simple, yet really powerful. Basically, it boils down to use **relative units** when possible over static pixel values. For example, when designing a responsive layout, you might have headings or containers with fixed pixel values for margin and padding. Then you might have a media query to change those values on smaller screens. Not only is this difficult to maintain, but it doesn't work very well on devices that scale fonts automatically.

Instead of fixed units like pixels, we can use relative units like **`em`** or **`rem`**. `em` will calculate the size automatically based on the font size of its nearest parent. If the parent has a font size of 16 pixels, then `2em` would compute to 32 pixels. As an alternative, you could use `rem`, which is relative to the root font size. I generally find that one more useful when working with margin and padding. But most importantly, notice how that got rid of the media query.

---

### 2. The `ch` clamp trick

One thing I'll add is that there are more relative units than just `em` and `rem`. One of which is **`ch`**, or character width. Now, if you're really serious about design, you may have read "The Elements of Typographic Style" by Robert Bringhurst, which says that the optimal size for a paragraph is between 45 and 75 characters. A cool trick is that we can enforce that rule using the **`clamp()`** function I showed you in the previous video. Use it to make the min width 45 characters, the preferred width 50, and the max width 75 characters. And now every paragraph will be the absolute perfect width.

---

### 3. HSL color magic

Now our next tip is also very simple, but also one that will change your life. Dimitra says to use **HSL colors** over hex or RGB. RGB stands for Red Green Blue, where each mix of the color can be a value from 0 to 255. Hexadecimal contains the same information but in a more compact format that's even harder to interpret. HSL, on the other hand, stands for **Hue, Saturation, and Lightness**, and that format makes it way easier to compute a nice-looking color palette. If you have a hex color in VS Code, go ahead and hover over it, then click on the top to bring up HSL mode. On the right, you'll notice we have our hue control, which controls the color itself. Then on the main box, if you move from left to right, it will control the saturation or intensity of the color, and if you move up and down, it will control the lightness or brightness of it. And optionally, you can add a fourth value for opacity. What's really cool, though, is if you want to make a color palette quickly, you can simply choose a saturation and lightness, then increment the hue by a certain amount, like 25 in this case. And now we have a bunch of colors that look like they belong together.

---

### 4. Scroll padding quick fix

And that brings us to our fourth tip from Nsharma. An issue I often see on websites that have a fixed nav bar is that when you go to an anchor link, the page will automatically scroll, but then the heading is covered by the fixed nav bar. It turns out there's an obscure property called **`scroll-padding-top`** (or just `scroll-padding` for all the other sides), which will add additional padding when the browser automatically scrolls to that anchor. And that gives us an easy way to fix a very common yet very annoying bug.

If you saw your comment in this video, hit me up via email or Slack because you just won yourself a free T-shirt! Thanks for watching, and I will see you in the next one.

---

## CSS just changed forever, plus 7 new features you do not know about yet

If you decide to become a developer, you'll be introduced to a wide variety of new types of headaches, triggered by the stressors of blue light exposure, excessive sitting, and unrealistic deadlines. But the worst type of headache you can experience is the one that's triggered when attempting to update some legacy CSS code. Luckily, though, CSS just got a massive update that will help you forget about all of its pain points: a beautiful new logo in the color of Rebecca Purple, a color with a special backstory. In much the same way flame stickers make your car go faster, this new logo will make CSS not suck anymore, because it serves as a reminder that CSS is actually awesome when you use features on the modern baseline path, which is supported by all major browsers. In today's video, we'll look at seven new features you can use as a web developer that you didn't know existed. It is November 18th, 2024, and you're watching the Code Report.

I'm not going to sit here and beat a dead horse showing you a bunch of memes about how to center a div, because those memes are now totally obsolete, thanks to the `align-content` property, which doesn't require Flexbox or Grid, and just works in any block layout. Why nobody thought to make this a thing 25 years ago, I have no idea. But that's not the only game-changer.

Another new feature you need to know about is the `@property` at-rule, which is a part of CSS Houdini. We can easily create a variable in CSS like so, but the problem here is that the browser interprets its value as a string, and that makes it impossible to achieve certain types of animations with variables, like the percentage of a gradient. With `@property`, you can now give your variables a specific type, like `number`, `color`, `percentage`, and so on, which not only makes your code safer, but also allows the browser to use that value in animations.

Speaking of animations, another powerful new at-rule is `starting-style`, which allows you to define a style when an element is first rendered in a page. It's especially useful when you have something like a dialogue or popover, or anything hidden with `display: none`, because once you flip `display: none`, it immediately appears in the page, even if you defined a transition animation. That's pretty annoying, but now with `starting-style`, we can easily position an element as the starting point for an animation. Like, for example, we might translate a dialogue off the screen, but then transition it into the middle of the screen when it's open.

Now, the haters out there will tell you that CSS is not a real programming language, but I disagree. You can already do math directly in CSS, but now there's additional math functions: `round`, `rem`, and `mod`. `rem` and `mod` work like the modulus operator in JavaScript, and `round` lets you use different rounding strategies, like `floor`, `ceiling`, and `trunc`. It that could come in useful, but one little feature that's way more powerful, in my opinion, is `light-dark`. When you have a website that toggles between light and dark mode, it can be really annoying to manage the styles for these two modes. But now you can easily write these styles side-by-side by providing two different values depending on whether or not the user's system is set to light or dark.

But one thing that's even more difficult than dark mode is designing the UI for form validation. It's already possible to render conditional content using the `valid` and `invalid` pseudo-classes. The problem, though, is that these pseudo-classes are triggered immediately, which means your form might show an error message before the user has even touched it. But now, now we have pseudo-classes for `user-valid` and `user-invalid`, which will only trigger after the user has actually interacted with a form, and that provides a better user experience with far less code. Pretty cool.

And there's a bunch of other CSS features I could have mentioned in this video, like container queries, subgrid, or the `has` selector. But the thing I'm most excited about is this little property called `interpolate-size`. If you've ever built a dropdown menu, one thing you might want to do is animate the height when the user clicks to open or close it, but you'll be disappointed to find out that that's not possible when you have the height set to `auto`. Well, now with `interpolate-size`, you can use the `allow` keywords option to easily animate that property, or really any other value that doesn't have an explicit size. Awesome.

But at the beginning of the video, I mentioned that there's something special about the color of the new CSS logo. Rebecca Purple is actually named after the daughter of prolific CSS pioneer and writer Eric Meyer. It was originally going to be called Becca Purple, but at the age of six, she wanted everyone to start calling her Rebecca and made it to six for almost 12 hours before she passed away. As the parent of a six-year-old myself right now, I can't even imagine the pain, but it's cool to know that her memory will likely outlive all of us for hundreds of years as a standard color in CSS. This has been the Code Report. Thanks for watching, and I will see you in the next one.

---

## 21 Awesome web features you are not using yet

If you're a web developer, be prepared to have your mind blown. Did you know it takes longer to say "www" than it does to just say "World Wide Web"? And that one little change could add hundreds of milliseconds to your productivity. Had I known that 15 years ago, I'd probably have my own space exploration company by now, but instead I'm still just building crappy websites. Speaking of which, while we've all been distracted by the terrifyingly overhyped rise of artificial intelligence, the web platform has landed some game-changing new features that you probably haven't heard of yet, and will change the way we build websites forever. And that's not even hyperbole.

The first feature on this list is huge: the native HTML **dialog**. I first mentioned this feature about a year ago, but now it's fully supported on all major browsers, and what it does is make it way easier to build your own modal windows. Normally, to build a modal from scratch, you need a full-screen backdrop, then a window that sits on top of it, and a bunch of hacked-together JavaScript to show and hide these elements. It's always felt way harder than it should be, but now we have the `<dialog>`, which is just a regular HTML element that you can reference by its ID and has a few built-in JavaScript methods to show and hide it. For example, to show the modal, we can run the `showModal()` method, and it magically appears in the UI with a backdrop. The backdrop itself has its own pseudo-element that can be styled with CSS. We can then close the modal by either submitting a form inside of it with a method of "dialog", or by calling its `close()` method on some other event. This makes life so much easier because you can animate it using simple CSS transitions.

And speaking of making your life easier, today's sponsor is Clerk, who provides the most beautiful user authentication solution I've ever seen. By dropping a few components into your favorite full-stack framework, you get a professional UI that can handle a variety of different sign-in methods, like passwords, magic links, social sign-on, and multi-factor auth. Once signed in, developers can easily access the current user from both front-end and back-end environments. In addition, Clerk provides the UI for users to customize their own data and handles advanced security requirements like session management per device—features that could take weeks to roll out on your own. And the UI is fully customizable. I had a lot of fun switching from retro to neo-brutalism. These components can be dropped into any React framework and play well with popular backends like Firebase, and it has a free tier up to 5,000 users. Give it a try with the link below.

Native modal windows are great, but another feature that's annoying to implement is the **popover**. Luckily, native popovers are also coming to the web. As of today, this feature is experimental, so you'll need to enable it with a flag, but basically it provides a couple of attributes like `popovertarget` and `popover`, which allows you to show and hide content without the need to write any JavaScript or tricky CSS that uses `focus-within`. Just match the element ID to the `popovertarget`, and you're done. That'll be a nice quality-of-life improvement.

But the next feature, **WebGPU**, is easily the most important feature on this list, even if you never use it. It's basically the successor to WebGL, allowing browsers and web applications to take advantage of GPUs. It is under an experimental flag today, but many libraries like Babylon.js fully support it already, and support for Three.js is underway. And that means 3D graphics and games are about to get way faster on the web. I'm using it right now with Babylon.js, and as you can see, the WebGPU version is far more majestic. And not just that, but libraries like TensorFlow.js support it, which means developers will be able to build web apps where end-users can train machine learning models without the need to download a bunch of Python libraries or use a notebook in the cloud. That's pretty cool.

But for most web developers, the biggest challenge is writing good CSS. Next on the list, we have **container queries**. To build responsive websites, developers often use media queries, where you apply different styles to an element based on the size of the viewport. The problem is that in many cases you're not worried about the viewport, but you're worried about the parent container of an element, and that's always been really hard to deal with until now. With container queries, you first create a containment context with a `container-type` property. Then from there, you can use the `@container` at-rule, which can apply different styles based on the nearest ancestor container. In addition, there are a bunch of new units like `container-query-width` and `container-query-height` that allow you to compute the proper size of the children directly in the CSS. In the past, you might run into situations where you have to actually get the bounding box from JavaScript, then solve some crazy differential equations to get the div in the right place. And you'll be happy to know that there's an official Tailwind container queries package that allows you to declare these containers directly in your HTML.

Another cool CSS feature you might not know about is **`color-mix()`**. I've used tools like Sass to mix colors in the past, but now we can do it natively in CSS. It's a function that takes two color arguments and mixes them in a specified color space. Like in this example, if we mix red and blue in an RGB color space, we get purple as a result. That's not very useful on its own, but it makes it easier to do effects like this, where I have a list of items that mix red and white together to create a gradient effect that occurs over multiple elements.

But speaking of features from Sass, another huge one is **CSS nesting**. I can't believe it's taken this long, but it's almost fully supported in all modern browsers. It's purely an ergonomic feature that allows you to write styles in a far more concise and readable way by nesting them inside a parent, just like a kangaroo in a pouch, which eliminates tons of duplicated class names from your code.

But another very interesting new feature is **color fonts**, also known as chromatic fonts, that use multiple colors inside of a single glyph. This opens up a whole new world of possibilities, because now you can customize the entire color palette of a font and create some crazy effects like 3D gradients. What's cool about this is that they're still interpreted as regular fonts in the browser, whereas previously stuff like this would only be possible with your own custom vector graphics. There are only a few color fonts at the moment, but it will be interesting to see what else comes out in the future.

But the next thing I want to look at is performance and the new **Web Vitals plugin for Chrome**. You can measure the performance of any website by running a Lighthouse report, but the process is kind of slow and cumbersome. This plugin will console log performance metrics as you use a website, and it can pinpoint performance issues like layout shift and point you to the exact element that's causing the problem. There's a ton of things to consider when it comes to performance, and I have a full video on that topic on my second channel if you want to learn more.

But now it's time to talk about some new JavaScript features, like **Array `at()**`. If you come from a language like Python or most other languages for that matter, you might find it absurd that to get the last element in a JavaScript array, you have to take the array length and subtract one. You can't just use negative one or last until now, because `at()` makes this code obsolete. Now we can just say `at(-1)` to get the last element, or second to last with `at(-2)`. That's pretty cool.

But **deep copy** is even more useful. One thing you'll eventually have to do is copy an object in JavaScript. Objects are passed by reference, which means if you assign one to a new variable, you're still going to reference the same original object. If you modify a property on B, it will also modify the property on A, because they're the same object reference. Now most of the time we use `Object.assign()` or the spread syntax to create a new object, but the problem here is that it only does a shallow copy, and that means if an object has any nested objects on it, those nested objects will still maintain the reference to their original object. But in many cases that's not what you want, and what developers have been doing for years is using `JSON.stringify()` to turn the object into a string, and then `JSON.parse()` to parse it back into an object. That's a completely ridiculous hack that creates a new object reference in memory, but I'm happy to report that life doesn't have to be this way. There's now a global function called **`structuredClone()`** that can clone an object into a new reference, making it way easier to transfer data from one object to another. And that gives us 10 awesome new web features to take advantage of.

But wait, there's more! Like the **Transform Stream API** that allows you to pipe one fetch call into another. Or how about **import maps** that allow you to declare a bunch of JavaScript modules all at once? And I didn't even mention that there's a TC39 proposal that will allow you to import JSON directly into a JavaScript file in the future. Oh, and let's not forget that we also now have **individual CSS transform properties**, allowing you to modify scale, translation, and rotation more easily. And we have new **trigonometric functions in CSS** like `sin()`, `cos()`, and `tan()`, which is incredibly useful if you have circles in your design. We also now have a **CSS `initial-letter` property**, which you might use to make the first letter in an article bigger, just like in a magazine. I should also probably mention new **viewport units** designed specifically for mobile that can take into account if toolbars are opened or not. Also, let's not forget **`focus-visible`**, which is a more accessibility-friendly way to handle focus in form inputs and buttons. Speaking of focus, there's also now an **`inert` property** that you can use on elements to show they lack the ability to move or be focused on. That one's kind of boring, but a way more exciting experimental technology is the **View Transitions API**, which allows developers to create animations between web pages. You make websites behave more like mobile apps that keep the user in context. And finally, we have **`animation-timeline`**. As of today, it's experimental, but it gives you the ability to control animations based on the scroll position in the browser—a feature that everybody does but always feels way more complicated than it should be.

And with that, we've looked at 21 new features on the web. If you knew every single one of them, congratulations! You just won the grand prize: one free web development job, redeemable at the company of your choosing. Just present this certificate during your interview and they should let you right in, no questions asked. Thanks for watching, and I will see you in the next one!

---

### CSS Variables in 100 Seconds

CSS variables, or custom properties, allow you to reuse values throughout your stylesheets. They increase your efficiency, reduce code duplication, and there's all kinds of cool tricks you can do with them, as you'll see in this video. We can define global variables that will be used throughout the entire website on the `:root` element. Start with the double-dash (`--`) followed by whatever name you want to use for the variable. Then you can use any valid CSS value here. You can now put the variable to use using the `var()` function. If you wanna be extra safe, you can provide an argument to `var()` as a fallback value. If `text-color` is undefined or invalid, it will use pink instead. Now when you use this variable in multiple places, then decide to change the value, you only have to update it once.

Variables cascade downwards, which means you can override them in the children. If we have a `card` class and change the `text-color` variable to red, all the children of a card will use this value instead of the root value. And this means we can change the appearance of our site by simply tweaking variable values. This concept is especially powerful when combined with media queries. As the viewport gets smaller, we may want to decrease the margin between elements. Instead of updating potentially hundreds of individual CSS classes, we just let our media query change a variable value. And we can even use the `prefers-color-scheme` media query to toggle between a light and dark theme based on the user's device preferences. Variables also work great with `calc()`. Define one as a regular number, and then use it to calculate actual pixel values in your other styles.

Another cool thing is that you're not limited to a single variable in a property value. Notice how I'm building up a red, green, blue color by using three different variables. And it's things like this that make CSS variables extremely useful for building themes. Because when we bring JavaScript into the equation, we can change these variables on the fly, and the browser will automatically repaint the styles that the user sees on the screen. In our next project video, I'll show you how to build a theme toggler similar to the one that you see on Alligator.io. This has been CSS custom properties or variables in 100 seconds. Make sure to hit the like button and share this video with your team. It really helps out these short videos. Thanks for watching, and I will see you in the next one.

---

### CSS Pseudo-elements in 100 Seconds

#### Intro

Pseudo-elements: there's more to your HTML than meets the eye. There are parts of the UI that you can style with CSS that don't actually exist in your HTML markup. Take for example a form input.

#### Pseudo-elements

That has some placeholder text. The placeholder value is defined as an attribute on the element, so how do we get a hold of the placeholder to style it? The answer is we target a pseudo-element in our CSS. They always have a double colon (`::`) to distinguish them from pseudo-classes. The difference is that a pseudo-element represents an actual part of the DOM, whereas a pseudo-class represents the state of an element based on the user's interaction with it. Pseudo-elements can make your code much more efficient. Take for example this HTML, where the first letter in each paragraph is being wrapped in a `<span>` so it can be styled. A far more efficient way to solve this problem is by targeting the `::first-letter` on the paragraph element. The end result is much cleaner, semantic HTML. That's cool, but by far the most powerful pseudo-elements are `::before` and `::after`. Many, but not all HTML elements can have content inserted before or after their inner content, handled entirely from your CSS code. For example, we can target `::before` and provide an empty string as the `content` property.

#### Styling

Now that we've targeted this element, you'll notice that it shows up in the browser's inspector. We can style this element as if it were an empty `<span>` or `<div>` in our HTML, and that can be very useful for creating advanced animations without polluting your HTML markup. Imagine we have a big unordered list, and before each list item, we have an emoji character. Instead of duplicating it in the markup, we can simply add it as the `content` property to the `::before` selector, and once again, we're left with code that is far more maintainable. There's a few other pseudo-elements that you should know about. `::selection` allows you to change the background and color of highlighted text. In some browsers like Chrome (but not Firefox), you can customize the scrollbar on scrollable elements. Before using the pseudo-element, always check for browser compatibility. Ones like `::spelling-error` might sound cool, but they don't really have any browser support yet. This has been CSS pseudo-elements in 100 seconds. Make sure to also check out pseudo-classes. Thanks for watching, and I will see you in the next one.

---

### CSS Flexbox in 100 Seconds

Flexbox, a flexible way to layout items as either a column or a row. Start with a container like a `div` and give it a `display` property of `flex`. The flex container now has control over how its immediate children are laid out. By default, the `flex-direction` is set to `row`, and a row has a main axis that runs horizontally and a cross axis that runs vertically. If we add items to the row with a fixed width, they'll sit in the top left corner. That's because the main axis starts at the left and the cross axis at the top. The items will be laid out one after the other from the main axis starting point. The amount of space that each item takes up on the main axis is known as the main size. In this case, each item has a fixed width of 50 pixels. But if we change the item width to 100, the flexible container will distribute the items evenly across the main axis. You can now think of the sizing in terms of a ratio where each item takes up one unit of space. You can change that ratio by setting the `flex` property on an individual item. If we set `flex` to two on the middle item, it now takes up 50% of the available space because there's a total of four flex units at play.

Now you'll often want to control the way items are spaced or aligned along the main axis. Use `justify-content` to space your items evenly, maximize the space between, or push them to the flex endpoint. You can also use these same techniques along the cross axis with the `align-items` property. And that means we can easily align things both horizontally and vertically by both aligning and justifying the items to the center. We can easily convert our row into a column by setting the `flex-direction` to `column`. The only thing that changed is that our main axis now runs vertically and the cross axis horizontally. Everything else works exactly the same. Just tilt your head sideways. This has been CSS Flexbox in 100 seconds. Make sure to hit the like button if you want to see more short videos like this. Thanks for watching, and I will see you in the comments.

---

### CSS Grid in 100 Seconds

CSS Grid, a system for laying out items across a movable set of horizontal and vertical lines. Inside a grid, we have invisible lines that divide columns and rows. The space between two parallel grid lines is known as a grid track, and the space between four lines is known as a grid area. In your HTML, start with a parent element to serve as your grid.

#### CSS Grid

Container, then all of its children will automatically become grid items. Let's imagine we wanted to build a website with a holy grail layout. In the HTML, if we have a container with five elements inside, we'll start by setting the container's `display` property to `grid`.

#### Visualization

Now open your app in Firefox to visualize the grid lines, tracks, and areas. It helps to imagine your website as an Excel spreadsheet. In each individual cell, add a label that represents the element that should appear there. Each cell in the grid represents one fractional unit. In the middle, we have an advertisement, the main content, and the sidebar. Then we have the top bar taking up three cells on the top and a footer on the bottom. Notice how this represents a three by three grid, and we can use this as the value for the `grid-template-areas` property. Now we need to tell the children which grid area that they take up. We can do that by providing the name to the `grid-area` property. That gives us the right layout, but now we want to adjust the size of the rows and columns. Currently, each column is taking up one-third or one fractional unit of the available space. We can change the width of the middle column by setting it to a fixed pixel value or change the ratio by giving it three fractional units. Likewise, we can change the height of rows using the `grid-template-rows` property. If we want to add spacing between our grid lines, we can use the `grid-gap` property. And we can center the children vertically or horizontally using `justify-items` or `align-items`. And make sure to check out the `minmax()` and `repeat()` functions to avoid duplication on larger grids. This has been CSS Grid in 100 seconds. Stay tuned for a full grid project in a few days. And make sure to hit the like button if you want to see more short videos like this. Thanks for watching, and I will see you in the next one.

---

### The Joy of CSS Grid - Build 3 Beautifully Simple Responsive Layouts

Today you'll learn the basics of CSS Grid by building three different grid layouts from scratch. The first example is a responsive 12-column grid. It replaces most of the use cases that you'd find in a grid system like Twitter Bootstrap, but it does so with only three lines of code and removes the need for all this crazy markup from your HTML. Next, we'll build a responsive photo gallery, and third, we'll build an explicit grid that has this fancy staggered intro animation. By the end of this video, you should know enough about Grid to start putting it to use in your own projects. If you're new here, like and subscribe, and feel free to grab your mouse and keyboard to code along with us. "When you start, just have a good feeling and be happy and in love with life in the world and sit down and begin playing."

I'd like to start off by sharing my own experience with Grid, because on Fireship.io, I was previously using a Flexbox-based system like you would find in Bootstrap and many other CSS frameworks. Now there's nothing wrong with using a third-party solution, but when you use Grid, you don't have to add any additional CSS to your bundle size. The Grid system just works natively in the browser. But the much more important benefit was how much it simplified the codebase. My HTML markup had a bunch of columns, each with its own collection of classes to make that column responsive. After moving to CSS Grid, I was able to remove all these classes and implement my own Grid system with just three lines of code. And on top of that, beautiful designs that you would normally only find in a magazine are much easier to implement with Grid, because the system itself is inspired by print-based grids. Now I should warn you that Grid is pretty weird to learn at first, so let's jump into some examples and understand what every line of code is doing. You can follow along by opening your editor and creating an HTML and CSS file, or you can clone the project from GitHub, and you'll see that each grid is broken down into its own HTML and CSS files.

#### Responsive Columns

This first grid we're building is basically an infinite set of responsive columns, and that's really useful if you have something like a feed of cards, like the lesson feed on Fireship.io. And a grid like this will also replace many of the use cases for something like Twitter Bootstrap Grid. Go ahead and open an HTML file in VS Code, then start typing `html` to autocomplete the boilerplate code. Next, I'm going to go into the head of the document, add a `style` tag, and an import our base CSS as well as our basic grid for this example. The base CSS file is just something that I'm going to share across all the examples. If we open that file, you'll notice that it has a class that defines a Flexbox that aligns its content in the center. None of this code is actually required for your grid to work, it's just there to make things look nice, so feel free to copy it from the main repo. Now going back to our HTML, we'll go into the body and set up a section that will serve as our main grid container. Then all of the immediate children inside of this container are known as grid items. Now for this demo, I'm adding 12 children to the grid, but I'm assuming the content inside the grid is dynamic, meaning we might have three items in there, 50 items, or whatever. So what we need is an implicit grid that can figure out the right number of columns and rows based on the content size and the viewport size.

The first step is to set `display: grid` on the container, and you'll notice right now everything is just stacked up in a single column. Let's start by giving our children a little bit of spacing. We can do that with the `gap` property instead of setting margins on the children that will guarantee that we always have one `rem` of spacing between the items both horizontally and vertically. Now one way to create columns is to use the `grid-template-columns` property. Let's start by creating an explicit grid, or a grid that has all of its columns defined in advance. Now since we're talking about columns, think about the width of the grid. `1fr`, or one fractional unit, represents one part of the available space. Currently, we have one column, so `1fr` is 100% of the available space. We can add another column by simply adding another `fr` unit, and now `1fr` equals 50% of the available space. And we can keep doing this for as many columns as we need, or in our case, 12 columns. The end result is an explicit grid that always has 12 columns, but there's a few problems here. First of all, this grid is not responsive, and this code is really ugly. Fortunately, CSS Grid has a helper function called `repeat()`. Instead of writing out each column manually, we can simply call `repeat(12, 1fr)` and then pass in the unit that we want to repeat. This code is identical to the code above, but much more concise and readable.

Now currently in the demo, each column is too thin. Let's look at how we can set a minimum width of 240 pixels. We'll try again by repeating 12 columns, but this time use the `minmax()` function. This is like saying, "Make sure my columns don't go below 240 pixels in width, but allow them to expand as big as one fractional unit will allow." What you'll notice is that our cards are no longer too skinny, but we now have another problem: they're overflowing on the horizontal axis. So the question becomes, how do we make these columns break down into additional rows when there's no longer available space? The answer is by creating an implicit grid. When we call `repeat()`, instead of repeating 12 times, we'll repeat with `auto-fit` and then use these same `minmax` values as before. What `auto-fit` does is tell Grid to calculate the number of rows and columns on the fly. And now you can see that we have a truly responsive grid. It only took three lines of code and no additional markup or classes in our HTML. It's worth noting that there's also an `auto-fill` option. The difference is subtle but important. Notice here in the demo how the top `auto-fill` option is going to create additional columns when there becomes additional space, but `auto-fit` on the bottom will expand its children to take up all of the available space. Now when you're working with Grid and things aren't going the way you expect, open up Firefox Dev Tools. It has a really good Grid and Flexbox inspector, and you can see here how it allows me to visualize the lines and tracks on the grid. Now it's time to move on to example number...

#### Responsive Mosaic

...two: a responsive mosaic photo gallery. What you'll notice about this example is that some of the photos are bigger, some are taller, and some are wider, and they also reposition themselves gracefully when the viewport size changes. Let's start by going into the HTML and setting up a grid container. Inside the container, we have 12 divs like we did in the previous example, but each div has a photo URL as its background, and by the way, these are free-to-use photos from Unsplash. Now if we go into the CSS, we'll use the code from the previous example as our starting point, but you'll notice the rows in the grid are very short. That's because they're being automatically sized to the text content in the children. Now when you have an implicit grid like this, it can be useful to set the size of the row. If we want all of our rows to be exactly 240 pixels tall, we can set the `grid-auto-rows` property to that value. And now each automatically created row will be fixed to that height.

Now our goal is to change the sizing of individual grid items. Let's create a class called `card-tall`. Any item with this class should span across multiple rows vertically. We can do that with the `grid-row` property, and then `span 2` will tell it to span across two rows from its starting position. We can use a slash to also specify its ending point, which in this case can be figured out automatically by the Grid algorithm. So the `grid-row` property is like saying "start here / end here". It makes more sense when you look at your grid in Firefox. Display the grid line numbers. If we look at the first photo, you can see it starts at column 1, row 1, then ends at column 2, row 2. If we want to make this photo taller, we can do so explicitly with the `grid-row` property, like saying "start at horizontal line 1 and end horizontal line 4." And now you can see that photo spans across 3 rows, and everything else was repositioned accordingly. But since we don't want to use the line numbers explicitly, we'll use `span 2` to say "start wherever, span 2 rows, and then automatically end wherever." So that's how we can make an item taller. If we want to make an item wider, we can use the `grid-column` property, and we can implement it with the exact same value. And now we can go into our HTML and start applying these classes to the items. The end result is a responsive photo gallery, but there is one slight problem: at smaller sizes, spanning two grid lines doesn't work very well. Notice how the items on the right are way too skinny. We can easily fix this by wrapping our classes in a media query. This means the classes will do nothing on smaller screen sizes and will only be applied if the `min-width` is greater than 600 pixels in the viewport. And now things will look much better on small devices. And that brings us to grid...

#### Grid Template Areas

...number 3. It has this intro animation, and notice how each grid item comes in clockwise until it gets to the center. You'll also notice the color changes as it's being animated in, and the middle columns are responsive based on the viewport size. Now again, we have the same basic HTML structure: just a bunch of divs inside a grid. We'll set the display to grid, give it a gap, but this time we're going to create an explicit grid using `grid-template-areas`. This is a really cool property that allows you to create an explicit grid by giving names to the different areas in the grid. Notice how we have the letter 'A' in the top left, and if we follow that clockwise, it goes all the way to 'L', and then in the middle we're actually using emojis to represent the main content. And a shout-out to Paul Newton, who commented on the last video explaining how you can get even more abstract with your grid area names. Notice how he's using shapes to define the grid areas, making it extremely clear which part of the UI each grid area is for.

Now, once you have your grid template areas defined, you can set some sizing for the rows and columns. In this example, the grid container has a fixed height, so we'll have each individual row take up exactly 25% of the height using the `repeat()` function. When it comes to our columns, we'll give the first column a fixed width, the two middle columns the `auto` property to automatically resize based on the viewport, and then the last column a fixed width also 240. Then the next step is to place the children in their appropriate grid area. Now because I have all the children laid out in a logical order, I'm going to use `nth-child()` to select them, but you could definitely use your own custom class names here as well. The important thing to notice is that we're applying `grid-area: A` to this element. No matter where it sits in the container, it will take up that `grid-template-area` you defined above. Now we'll repeat this process for every single area in the grid. The end result is this grid with all the children in the appropriate spots.

And now how do we impress our friends with this fancy staggered intro animation? Well, the first thing I'm going to do is set up a variable for the staggered delay. This will allow us to change the timing without having to manually update the delay for all 13 elements. Next, we're going to need a `keyframes` animation. If you're not familiar with `keyframes`, they basically allow you to move from one set of properties to another. `from` as the starting point, `to` as the ending point. We want to start with an `opacity` of zero or invisible, a `scale` of 0.3, and then we'll also rotate the color by 180 degrees. That's how I create that rainbow-like color change when the items are animated in. When the animation is complete, the `opacity` should be 1, the `scale` should be 1, and the `hue-rotate` should be 0. Now CSS will automatically interpolate between the starting and ending values based on the amount of time that we specify for the animation. We can apply this animation to all the cards by setting it as the `animation-name`. Then we'll also give it a `duration` of 700 milliseconds and a `timing-function` of `ease-out`. Now one last important point here is that we also need to set the `animation-fill-mode` to `backwards`. This will set the elements to their first keyframe value, which in our case will be invisible. Otherwise, the cards would be visible before the animation starts, and that just wouldn't look right at all. That takes care of the animation, but now we want to stagger it, and we can do that by setting an `animation-delay` on each individual element. But we want to do this in a smart way, so if we decide to change the delay, we don't have to update all 13 items. To help us, I'm going to use the CSS `calc()` function. It can perform basic calculations on numeric values. For the first item, we'll say `1 * var(--stagger-delay)`. For the second item, we'll say `2 * var(--stagger-delay)`, and we'll keep increasing that for all 13 items. And there's still obviously a lot of code duplication here, but you could make this much more efficient by using something like Sass, where you can run a programmatic for loop. And that's basically all there is to it. We now have this unique animated grid without any JavaScript or external CSS framework. I'm going to go ahead and wrap things up there. If this video helped you, please like and subscribe, and make sure to grab the full source code on fireship.io. Thanks for watching, and I will see you in the next one.

---

### Top 3 Ways to Center a DIV with CSS

The most difficult thing a web developer ever has to do is center a div both horizontally and vertically with CSS.

#### Absolute Positioning

There are hundreds of ways to get the job done, but the classic approach is to use absolute positioning, then move it down and to the right by 50% by using the `top` and `left` properties, then move it back the other direction by translating it 50%.

#### The Gold Standard

This confusing hack was the gold standard until Flexbox came around.

#### Flexbox

Where we can make the parent div a flexible column or row, then align and justify the children in the center. That's a great option, but today we can do it with even fewer lines of code using Grid layout.

#### Grid Layout

Just define the parent div as a grid, and then tell it to place the items in the center. Yes, it's just that simple.

---

## 7 Ways to Deal with CSS

When you get started with web development, they say you gotta learn the CSS fundamentals. I agree. But when you get out into the real world, you'll find that one does not just use plain CSS to build an app. The left side's getting lower than the right side. I can see what's happening now. Twist it. All right. It's just too painful. There are literally hundreds of libraries that attempt to make CSS better, but so far there's no universal solution. Today, we'll take a look at seven different ways to write CSS, specifically in a React app using Next.js. But most importantly, we'll look at the trade-offs of each approach so you can decide what's best for your project. If you're new here, like and subscribe, and check out my full courses on fireship.io to learn even more by building complete projects. Now let's talk about CSS.

### Global CSS

Here I have a pristine Next.js app, and the most primitive way to style it is to create global CSS that applies to the entire application. That might work okay for a small application, but it doesn't scale well at all. The first problem you'll run into is that naming things gets really hard because CSS cascades. To address this, you'll likely need to use a naming convention like BEM, but it's not going to be very fun. It's hard to do perfectly, and you'll probably end up using `!important` everywhere because you've got more important things to do than figure out how to not use `!important`. The other problem is that it generally results in a very large and inefficient CSS bundle. The larger the bundle size, the slower the app loads. Luckily, Next.js supports a tool called CSS Modules out of the box.

### CSS Modules

A CSS Module file looks just like regular CSS, but it can be scoped to an individual component, and that means you don't have to worry about name collisions when writing your code.

### No Collisions

In other words, you can have two different module files that define the same class name, but because they're scoped locally, you don't have to worry about them interfering with each other. In addition, it tells Next.js exactly which CSS to load for a given page, which can reduce the bundle size. Now that may sound inefficient because you may want to share styles between multiple components, but modules have a special `composes` property that can...

### Share Code

...import and override code from a different module. Overall, modules will make your life much easier, but we're still dealing with plain CSS here, and one thing it lacks is programmatic features like loops, functions, mixins, and things like that. The classic way to make CSS better is to use a preprocessor.

### Preprocessor

Which allows you to write a different syntax like Sass, Less, or Stylus, then use a compiler to convert that code back into plain CSS. The most popular version is SCSS, which is a superset of plain CSS, allowing you to write regular CSS with additional features on top of it. In Next.js, all you have to do is install the Sass compiler, then change the file names in your project. All the compilation will happen in the background for you automatically, and now you can use features like variables, mixins, and functions to make your code way more concise and efficient. Sass is great and all, but the problem is that it's an entirely different language to learn, and it's completely decoupled from our main application code. We already have our JavaScript and HTML together. Why not add our CSS there as well? And that's where your CSS-in-JS libraries...

### CSS-in-JS

...come in. There are many different libraries out there, like styled-components, Emotion, JSS, Styletron, and many others, but the characteristic they all share is they allow you to write CSS in your JavaScript code. That allows you to do many of the programmatic things you can do in Sass, but you have the full power of JavaScript at your fingertips. But more importantly, it makes it easy to create dynamic styles based on the state of your application. In Next.js, there's a homegrown solution called `style.jsx`. To use it, all you have to do is open up a style tag and a component, use the `jsx` attribute, then write your CSS as a template literal string. The cool thing about this is that you can now compute or interpolate values directly inside the style, which means you can dynamically change the styles based on state changes to the application. In addition, these styles are scoped to the location where they're defined, which means that like modules, they won't bleed out to affect other styles. That's pretty cool, but we still have one major problem: we need to figure out how to write code that will make the application actually look good. One way to address that is to...

### Utility Classes

...bring in a utility class library like Tailwind or Windy CSS to provide a huge collection of utility classes that can help us rapidly build out a good-looking UI. Tailwind is very powerful, but it does require some additional tooling and configuration to get started. Once installed, you'll be able to style your components with utility classes instead of writing the CSS directly. In my experience, this tends to be a much faster way to implement the design you're going for because all your styles are right at your fingertips with IDE Intellisense. In addition, it can purge all of your unused CSS automatically to result in a very efficient bundle size. But not everybody likes the utility class approach because your component HTML code can get out of control very quickly. It is a big commitment, and you'll have to learn how to organize your code properly. The other thing about Tailwind is that it doesn't provide pre-built components for you, so you still need to do a lot of work on your own. There are other popular CSS...

### CSS Framework

...frameworks out there, like Bootstrap or Bulma. What makes it different than Tailwind is that it provides pre-built components, giving you a solid collection of styles for things like buttons, cards, and so on. To use it in Next.js, all you have to do is install it with npm, then import the Bootstrap stylesheet from your `node_modules`. It doesn't have the tooling that Tailwind does, but to use it, all you have to do is start referencing the classes in your components. It's simple, effective, and has a minimal learning curve. However, if you're only using the Bootstrap stylesheet, you might find yourself creating your own components to wrap those styles in a way that can be efficiently used with other components, like you might have a Bootstrap button component to avoid repeating the same class names over and over again. Another problem is that using Bootstrap like this will result in a large bundle size because there are a lot of unused classes that will get included in the final CSS. When it comes to React, a more tightly integrated...

### Component Library

...approach is to use a full-blown component library. There are ones that already do that for Bootstrap, but the React ecosystem has many other design systems that you'll want to check out. An awesome one I've been using lately is Mantine. Not only does it handle much of your CSS, but it provides a ton of utilities to handle things that you would otherwise have to do in JavaScript as well, like hooks to use the Intersection Observer API to know when an element is visible. It also has tools to manage modals and notifications, calendars, and a ton of other stuff. Now, libraries like this tend to be fairly opinionated, so make sure to choose one that you really like. Other ones worth checking out are Ant, Material Design, Rebase, Chakra, and Tamagui. That's not a complete list, so let me know your favorite library in the comments. Congratulations, you now know seven different ways to deal with CSS in React. Keep in mind that you can mix and match all these different techniques to use whatever works best for your application. If you want to learn more advanced concepts with full project courses, become a pro member at fireship.io. Thanks for watching, and I will see you in the next one.

---

## Cross-Document View Transitions in CSS

CSS can now animate between two separate HTML pages. So, a normal link can feel like a smooth app transition. You can fade between pages, slide content in and out, or even animate one image into a new position like this.

But how can we do this with just CSS? To enable cross-document transitions, you need the `@view-transition` rule. Here, you apply `navigation: auto;`. This will apply a default animation (crossfade) between pages:

```css
@view-transition {
    navigation: auto;
}
```

Once you do that, you already get a default crossfade between pages. So, when I have a multi-page website and click on a link, the old page blends into the new page.

Now, there are a few important things. First, this will not work between two different domains, but it will work between pages on the same website as long as both pages use the same CSS setup. That is why I use one shared CSS file for all the HTML pages in this demo.

### Keyframes and Pseudo-Elements

Now, how can we make this animation more interesting? First, you need to learn about a few pseudo-elements.

The `::view-transition-group` is the shared wrapper around the page transition. Here, we use the `root` parameter because we want to address the entire page. Later, I will show you how we can use a different name here to animate only specific parts of the website, not the entire website. In here, we can change the animation duration to 1 second, for example, to make the default blend slower. So, now the browser still uses the same default transition, but it takes longer.

But what if you want a more complex view transition? In that case, you can describe your animation like any other keyframes animation. For example, a slide-out:

```css
@keyframes slide-out {
    to {
        transform: translateX(-100vw);
    }
}
```

Here, I animate to a translate value of minus 100 viewport width. So, I move the old page off-screen to the left. Now, this animation needs to be applied to the page that is leaving the screen. For that, we need the pseudo-element `::view-transition-old(root)`. This represents the old page snapshot. So, here I use `animation-name` to assign my `slide-out` keyframes animation.

And then, I just need the same thing again for the new page. So, I create another keyframes animation called `slide-in`, and here I animate from a positive 100 viewport width. So, the new page starts off-screen on the right and moves back into its default position. And now, I need the `::view-transition-new(root)`, which is the new page, to assign this animation name, `slide-in`.

Now, as you might have noticed, I'm using three different pseudo-elements. On the `::view-transition-group`, I define everything that has to do with the entire animation—so, with both the old and the new page, like the animation duration, the timing function, and everything else I want to set up. And only the animation names, `slide-out` or `slide-in`, are applied to the individual pages.

Let's try this out on the browser. When I navigate to another page in my nav bar, I can see my old page sliding out and my new page sliding in. It kind of feels like a single-page application, but we're using separate HTML pages here.

### Scoping Transitions with Named Groups

Now, one thing that annoys me about this animation is the nav bar. Right now, the nav bar is moving off-screen, even though it exists on both pages. And for me, that just feels wrong. The nav bar should stay still and only the main content should move. How can we do this in CSS?

For that, we have to use a different parameter here. The `root` will address the entire page, but instead, we can choose our own name, for example, `page-content`. You can name this however you like. And then, you address the part that you want to animate—in this example, the `main` content:

```css
main {
    view-transition-name: page-content;
}
```

Here, I define that `view-transition-name` as `page-content`. It has to match exactly. So, here I'm creating a named transition group for the main content. And instead of animating the `root`, I animate this `page-content` in all three pseudo-elements (e.g., `::view-transition-old(page-content)` and `::view-transition-new(page-content)`).

If I try this out on the browser, the slide animation only applies to the `main` element and the nav bar stays in place. So, if you want to, you can create very complex animations and give each section a different view transition name to animate them differently. But most of the time, a simple animation will probably look the best.

### Shared Image Transitions

Now that you know how to isolate certain parts of the animation, we can do the most impressive example: shared image transitions. How do we transition an element that exists on both pages?

Here, I have an article image inside a card, and this card is a link. So, when I click on it, I get to the article page where the same header image is used again. Now, I want to create a view transition where the card image crossfades into the hero image. How can we do that?

This is actually easier than the slide animation because now we only need to address both images—the card image and the hero image. Since both pages use the same CSS file, I can address them both in this selector, and then both of them get the same view transition name: `article-image`.

Now, the browser creates a separate transition group for this image. It compares the old position and size with the new position and size of the image and then animates smoothly between those two visual states. But since this animation looks kind of messy right now with everything else moving, we can comment out the sliding transitions we defined earlier so we don't have too many things happening at the same time. Now, only the article image transition will happen in the browser. If I click on the card, the image expands beautifully into the article header.

### Crucial Implementation Concerns

Before you start using this feature in your own projects, here are a few concerns:

* **Uniqueness:** A `view-transition-name` has to be unique on the current page. So, if you have multiple blog cards, each post image needs to have its own unique transition name. For this demo, it works because I only have one card.
* **Accessibility:** Some users don't want flashy animations or big parts of the website moving around. So, if they have reduced motion enabled on their device, we should respect that. That is why I would put the whole view transition setup inside this media query: `@media (prefers-reduced-motion: no-preference)`. Only if the user has not requested reduced motion do we apply these transitions.
* **Browser Support:** Cross-document view transitions currently work in Chrome, Edge, and Safari, but not natively in Firefox yet. During development, you can have some problems with live servers or weird glitches happening in Chrome, which is why I used Microsoft Edge in this video.

Still, I would treat this as a progressive enhancement. If a browser doesn't support it, the page will simply navigate normally without a transition, so it's a wonderful nice-to-have feature.

---

Now, if you like the way I teach on this channel, you might learn a lot from my courses on Udemy. You can check them out in the description. And if you want to learn another cool concept, watch this video right here. My name is Fabian and this was *Coding to Go*. Have fun coding!

---

## Field Sizing in CSS

An input that grows in size based on the amount of content in it requires a ton of JavaScript and math, and you're looking at hundreds of lines of code just to make this single input. This has been incredibly difficult to build. That is until the brand new CSS `field-sizing` property came out, which lets me do all of this complicated JavaScript in one single line of code. In this video, I'm going to show you what that property is, all the different edge cases related to it, and the really cool things that it can do.

Welcome back to WebDev Simplified. My name's Kyle, and my job is to simplify the web for you so you can start building your dream project sooner. And to demonstrate how this property works, I just have a couple of inputs on our page because it works differently with different types of inputs.

We have a standard text input, and that's going to kind of take the place of like email and all the other standard text-style inputs. Then we have a select box, and finally, we have a text area. Right now, the only CSS styles that have been applied to this entire project are just some styles on the actual input group itself just to stack these vertically over top of each other. But the actual input, select, and text area have absolutely no CSS being applied to them at all.

## Understanding `field-sizing`

Now, what I want to do is I want to add this brand new property and show you how it works by default. So we can select our input, our select, and our text area, and all I'm going to do is add that `field-sizing` property.

Now, this `field-sizing` property takes two values:

* `fixed`: This is the default value, where it is a fixed-size element.
* `content`: This is the new value being added to this, and that essentially allows it to scale to the size of the content inside of it.

```css
input, select, textarea {
    field-sizing: content;
}

```

Now, when I save, you'll notice something kind of interesting happens. Our bio down here shrinks down to essentially one pixel wide. It shrinks down to the exact same size as our cursor, and that's the default behavior. If you don't have any width, minimum, or maximum set on an element, it's just going to shrink down to the smallest possible size for the element.

If we have a placeholder, you can see it shrinks down to the size of that placeholder, but as soon as I put some text inside of here, it's now just going to be exactly the same size as the text that I have inside of here. And then, of course, when I have no text, it'll be that placeholder size.

Our select box here changed slightly as well. You may not have noticed it, but now, no matter what option I select, it's actually going to change the physical width of my select box to fit the size of that specific option. Whereas when I had this property set to `fixed` before, my select box was always the size of my largest element inside of it—meaning it would always be the same width as the word "moderator". But when I say that the `field-sizing` should be `content`, it's going to be based on whatever the size of the currently selected element is instead of the largest one.

## Setting Constraints (Min and Max Widths)

Obviously, this isn't super useful unless we actually give it some minimum and maximum sizes. So, generally, what you're going to want to do if you want a normal input that expands in width, you're going to want to give it a minimum width. So, we'll come in here with our input element and we'll say that we're going to have a `min-width`. Let's just say we want our minimum width to be `100px`.

Now, no matter what, my element is always going to be at least 100 pixels wide. As I type inside of it and it gets larger than 100 pixels, you can see the width of this container just grows and grows and grows. In fact, it's actually going to keep growing right off the edge of my page.

I generally don't want that, so a `max-width: 100%;` is probably something that you want so it stays within the bounds of its parent container. Now, it'll always be at least 100 pixels wide, and as I fill more content inside of it, it's going to grow until eventually it's too large to fit in its container—and then it'll actually become scrollable like a normal input would be.

Personally, I find that this `field-sizing: content;` rule is only somewhat useful on standard inputs because generally, you don't need scaling-sized inputs. They're just going to be 100% width all the time. And again, they're not super useful on select elements because I don't generally like the size of my select element changing layout flow based on the content inside of it; I just want it to be one size all the time.

## The Best Use Case: Textareas

Where this really comes into effect is the text area. That's where I find this the most useful. Let's come in here with a text area and see how this actually works, because it not only grows horizontally, but it'll also grow vertically as well.

Let's say our `min-width` is `100px` and let's set our `max-width` to just be `300px` so we can see this without me having to type in so much text. By default, we just have one row of 100-pixel-wide text. If we grow this past 300 pixels, you can see it's going to wrap onto the next line. I can hit enter a few times, and again, it's going to wrap onto the next line. It's just going to constantly be wrapping and filling however much space I need. You can see here my text area is just as large as it needs to be to fit my content. As soon as I delete it, you can see it shrinks back down.

Generally, when I'm using a text area, what I do is I just hardcode the width to be something like `100%`:

```css
textarea {
    width: 100%;
    min-height: 3rem;
    field-sizing: content;
}

```

Now I just have a text area that grows in height based on how much content I have inside of it. A lot of times I may come in here with like a `min-height` of `3rem` just to make sure that it looks like a general text area out of the gate, but you can see it actually is able to grow vertically beyond that based on the amount of content inside of it.

## Validation Interactions and Browser Support

Now, this already covers a lot of the content you need to know about the `field-sizing` property. There's a few extra things you should probably know about it, specifically related to some things with validation.

Let's say we have an input here and I specify a `maxlength="10"`. That means I can have at most 10 characters inside of here. Well, the browser is actually going to use that property in tandem with `field-sizing`, and it's going to make sure the input stops growing as soon as I get to that maximum length. If I come in here and type `1 2 3 4 5 6 7 8 9 10`, as soon as I try to type anything else, you'll notice my box is just going to stop at that exact size. No matter what other content I try to type, nothing else is going to get put inside of there. If I take a bunch of text that's much longer than 10 characters and I paste it inside of here, you see it's only keeping those first 10 characters. So, our size is never going to be larger than this particular max length because I can't put any additional content inside of here.

Another really important thing to note is how this actually works with browser support, because right now it's only supported in Chromium-based browsers. That means Chrome, Edge, and so on. It's not supported natively in Firefox or Safari, which is a bit of a bummer.

But the nice thing about this is that in many cases, this is considered a **progressive enhancement**. Imagine that you had a form just like this where you had a bio field that people could type some information inside of. Normally, if you didn't have your `field-sizing` property active, you would just have this fallback minimum height of `3rem` or maybe a little bit larger, like `5rem`. You can type about five lines of text inside of here before it has to create a standard scroll bar. This is generally fine and completely usable for most users.

But if they're using a Chromium-based browser and they have this `field-sizing` property enabled, now this actual box can dynamically fill in whatever size they need based on the content they type inside of it. So, it's a really great progressive enhancement where you can throw it into your site, and even if the person's browser doesn't support it, it just pretends that this line doesn't exist, and they get a normal text area that scrolls. Meanwhile, if it does exist, you can see you get this nice growing text area. It's a fantastic way to add functionality to a lot of different sites without writing tons of JavaScript—because in the past, this would take hundreds of lines of JavaScript to do right, and now it's just one single line of CSS.

---

Now, if you want to stay up to date with all the latest and greatest CSS features, I highly recommend checking out my *CSS Simplified* course. It covers everything you need to know about CSS from an absolute beginner all the way up to advanced and intermediate concepts—even bleeding-edge, brand new CSS concepts. I'm going to link that course down in the description for you. Again, I highly recommend you check it out if you want to learn and master CSS. With that said, thank you very much for watching and have a good day.

---
