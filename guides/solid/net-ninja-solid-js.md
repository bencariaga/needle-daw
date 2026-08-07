# By Net Ninja

---

## 1 - What is Solid?

Hey there gang, and welcome to your very first Solid.js tutorial!

Okay then, so first up let's talk about what SolidJS is, and the simple answer to that is that it's a front-end JavaScript framework for creating fast, interactive, data-driven, and reactive websites—like a blog or a portfolio site or whatever else it might be. It's been gaining a lot of popularity within the dev community over the last year or so because it's really fast, it's fun, and it's intuitive to use.

Now, if you're familiar with other front-end frameworks like React, Vue.js, Angular, or Svelte, then you might be thinking, "What is the point in me learning yet another framework to do exactly the same thing?" Likewise, if you've not got any experience at all with a front-end framework, you might be thinking, "Well, why would I learn Solid.js instead of learning something with a big ecosystem and a bigger community and support around it like React?"

I'm gonna attempt to answer both of those questions in this video. Just before I do that, I am trying to aim this series towards two kinds of people: either people completely new to front-end frameworks, or people who are coming from another framework like React. So, I will be making comparisons with those other frameworks along the way.

So then, first of all, what makes Solid.js different from React? This question and answer is geared towards people coming from React, so if you have no experience with React or other frameworks, don't worry if this doesn't make sense yet.

The way that React works under the hood is by using something called the Virtual DOM, and it uses the Virtual DOM to keep track of changes that need to be made in the real DOM in the browser. React makes a Virtual DOM for the application when it first renders, and then every time we need to make a state change in a component, React will rerun that entire component and all of its nested components to recreate an updated Virtual DOM. Then, by comparing the new Virtual DOM with the old Virtual DOM, it can see which real DOM nodes in the browser it then needs to update—and it does that. This process of comparing VDOM versions is called "diffing."

The byproduct of this approach is that every single time there's a state change in a component, React reruns that entire component tree to make the updated Virtual DOM, even if that state change only affects one tiny, tiny part of it in one place. When state changes happen frequently, it means we're constantly running and rerunning component functions, which isn't really optimal. It can sometimes lead to unexpected behavior as well if you're not well-versed in the underlying mechanism of how all of this process works.

Now, in contrast to that, Solid.js doesn't use a Virtual DOM. Our component functions are only ever run once to compile our JSX templates and insert them into the DOM, as well as set up any reactivity for future state changes. Then, Solid.js just gets rid of the functions completely. It doesn't need to rerun them whenever any component state changes or events occur. Instead, it essentially memorizes any locations in the DOM that it might need to update in the future when any component state changes, so that it can surgically update those places when that happens. It does this using its own reactive system.

The benefit of this approach is that we don't need to keep running component functions over and over, which in turn leads to a better performance. So that would be one of the main reasons you might want to learn it. On top of that, making Solid applications actually feels very similar to making React applications in the way that we make components that return a JSX template, attach event listeners, use props, etc. So if you already know React, learning Solid will be really, really easy, and I think that you'll love it. It's not really like having to learn a completely new framework from scratch.

That actually brings me to the second question: If you're new to front-end frameworks completely, why learn Solid instead of React, which has a bigger ecosystem around it?

Well, ultimately, that's a choice that you need to make, and it depends on a lot of different things. To be honest, you could learn either; I'm not going to say one is better than the other. But what I will say is that if you were to learn Solid first, then by the time that you're comfortable with it, you'll find that learning React is going to be really, really easy as well. Again, like I just said, the developer experience in both React and Solid is pretty similar, and I think that we're going to find this more and more with any new frameworks that come out in the future.

I feel like all new JavaScript frameworks are now trying to provide a more unified developer experience, whether someone uses Solid or Qwik or whatever other framework is on the horizon. Because so many developers are used to making applications with React and they generally like making them that way, it seems like new frameworks are trying to coalesce around making the coding experience quite similar to React in terms of component functions that return a JSX template, using props, and attaching event listeners—all that kind of stuff.

But it's the underlying mechanisms and how the frameworks work under the hood that seem to be changing and evolving more over time, and that's how I kind of see Solid. On the surface, well, yeah, it is quite similar to how we make React applications in the way we create components and build up a component tree to make an application. But under the hood, it works in a completely different way that is more performant, and in some places, it just feels more intuitive as well.

So my friends, in this series, we're going to be building something like this using SolidJS. It's a simple storefront application, and you can see we've got a lot of products right here. I can view those products, I can add them to the cart—let's add something else as well like this thing right here, in fact, we'll add that twice—and then if we go to the cart, we can see how many items are in the cart, by the way, up there. If we click on this, we can see all the items and then the total as well, and where we have duplicates, we see "times two" right here.

This is what we're going to be building throughout this series, and to do this, we're going to be learning Solid from the ground up. We're going to be learning things like signals, how to use the Solid Router, and we're also going to look at Solid Context as well.

Now, to follow along with the series, you will need Node.js installed on your computer. So if you've not already got it installed, head to nodejs.org and download one of these versions, then install it. I am also assuming you have at least a basic understanding of JavaScript, because we will be writing quite a lot of JavaScript in this course—it's a JavaScript front-end framework, after all.

Now, I've also created course files for every single lesson in this series. They're all up on this repo, "solid-js-tutorial," so this link is going to be down below the video. I've created code for each lesson, so if you want to see the code for a specific lesson—for example, lesson 9—then click on the lesson 9 branch, and then you can see all of the different files and code down here. You can also download a zip folder of lesson 9, or whatever lesson you choose, by going to the code button and then downloading a zip right here.

So there we go, my friends, that's your introduction to Solid.js. In the next lesson, we're going to go ahead and create a brand new Solid application.

By the way, if you want to watch this entire course now without YouTube adverts, you can do so—it's all up on the Net Ninja website, netninja.dev. You can buy the course for two dollars to get instant access to all of it, or you can sign up to Net Ninja Pro and get instant access to all of my courses without adverts, as well as premium courses not found on YouTube, including my Udemy ones. That's nine dollars a month, and you can get your first month half-price when you use this promo code right here.

So, I'm going to leave this link down below in the video description for you to sign up. I really hope you enjoy this series, and please do not forget to share, subscribe, and like the videos—that really helps a lot. And I'm going to see you in the very next lesson!

---

## 2 - Making a New Solid App

All right then, so let's create a brand new Solid application.

So I've gone to solidjs.com, and if you go to Guides and then Getting Started, you're going to end up on this page right here. If we scroll down, we can see how we can set up a brand new Solid application. Now, you can use JavaScript or TypeScript if you wish—it's entirely up to you. I'm going to be using JavaScript purely because I want to keep the barrier to the series quite low, and I don't want to assume everyone already knows TypeScript. But if you prefer to use TypeScript, that's fair enough. I'm going to use this command right here; TypeScript users, you can use this one.

But essentially, we want to copy up to this bit right here because we're going to name our application something else. So we're going to be using `degit` to basically grab a Solid.js template—a starter template. So copy that little command there, go to wherever you want to create this project in a terminal, and then paste this in. We're going to call this `ninja-merch`—it doesn't matter what you call it, to be honest. Press enter, and this is going to start to install a brand new Solid.js project for us.

Alright, so once it's done that, we can `cd` into that new folder, `ninja-merch`. So `cd ninja-merch` like so, and we want to install all the dependencies now. We do that by typing `npm install` and pressing enter. That's going to install all the project dependencies for us. Then, once we've done that, I'm going to open it up in VS Code by typing `code .` and pressing enter, and it's going to open up this starter project for us right here. So let me just zoom in a little bit so we can see everything a bit clearer.

All right, so let me just take a couple of minutes now to walk you through this starter application, and then we'll fire it up and preview it in a browser.

First of all, we have the `node_modules` folder for all of the project dependencies—it's pretty standard. Then we have the `src` folder, which is where you'll be writing about 99% or more of your code. It's in this folder you're going to make all of your components, any stylesheets, and probably any other helper files as well. Any assets like images can go inside the `assets` folder if you want to use them in components later down the line.

To begin with, in this `src` folder, the starter project already has a few files which we'll run quickly through. The `App.jsx` file is a Solid.js component, and in fact, it's the root component, meaning it's going to sit at the very top of the component tree. Now, at the minute inside this file, we've got some imports at the top, we have a component function, and a JSX template returned from that function. This template ultimately gets compiled and injected into the DOM so we can view it in a browser. Also notice that we export the component function, and that's how we can import the component into other files later on if we need them. Now, we're going to talk more about this file and components in general in the next lesson. For now, let's move on.

We also have the `App.module.css` file, which is a CSS module, and that's used to apply styles that can be scoped to the `App` component. So if we open the `App` component up again, we can see that we actually import that CSS module, and they're used to style this component template.

All right, so the `index.css` file is a global stylesheet for the entire application, so any global styles go in here.

The `index.jsx` file is the file that essentially kick-starts the whole application, and it does that using the `render` function right here that we import from Solid. We grab an element from the HTML page, which coincidentally is over here outside of the `src` folder. This is the HTML page that gets sent to the browser, and if we open it up, we can see that there's actually pretty much no content in it at all, except this `div` right here with an ID of `root`. It's got no content in it because Solid.js uses the `render` function we just saw to ultimately inject our templates into this `div`. So if we go back to the `index.jsx` file, we grab that `root` element from the HTML page right here, and then down at the bottom of the file, we use that `render` method to render the `App` component into that `root` element. Remember, the `App` component is that component we saw a minute ago, `App.jsx`. So we're taking that component template and we're injecting it into this `root` element inside the HTML page. We're also importing the `App` component up here so that we can use it in this file, and we import the global `index.css` file too, otherwise they wouldn't take effect.

After this file, we also have an SVG logo that gets used in the `App` component. We don't really need that, so delete it if you want to, and that's pretty much it for the `src` folder so far. Outside of that, we have the HTML file, we also have the `.gitignore` file, a `jsconfig.json` file which contains some compiler options, our package files, a README, and a `vite.config.js` file.

So that's pretty much it for the starter project overview. Hopefully now you've got at least a basic idea of what these different things are. Next up, let's try and run this in the browser.

To run the project, open up a brand new terminal, make sure you're in the root directory—`ninja-merch` in my case—then we're going to run `npm run dev` and press enter. So this is going to spin up a local dev server for us, which we can view at this address now.

If we view that in the browser, we can see we actually get an error over here, and it says "logo is not defined." That's to do with me actually deleting that logo file. I also deleted the import inside the `App.jsx` file, but I don't think I deleted it where we use it in the template. So it's trying to use this thing right here in the source, but we don't have it. Let's get rid of it right here as well and save that.

Now, in the browser, we can see that works! All of this content here—this is basically all of the content that was coming from that `App.jsx` file, all of the template.

Okay, so in the next lesson, we're going to talk a little bit more about components and how we can use components to build up an application.

---

## 3 - Components

Okay then, so in this lesson we're going to talk about components, and just like with a lot of other front-end frameworks, we build applications in Solid using components.

For those unfamiliar with components, they're just a way to break different parts of our applications up into their own standalone sections that kind of come together to make the website. Pretty much everything that you're going to see in your website is going to be a component or part of a component. For example, the navbar of your site could be a component. If you've got a footer, that could be its own component. The page itself—the page content in between the header and the footer—could be a component. You might also have reusable UI components that can appear multiple times in your website, like a card component.

You can also nest components within each other. For example, these card components are nested within the main page component. So generally speaking, your entire application is made from this combination of different components that can be nested within other components, and all together they make what's known as a component tree.

This idea of a component tree is nothing new; it's used in loads of other front-end frameworks like React, Vue, Svelte, Qwik, etc. Breaking an application down this way into components just makes it easier to manage different sections of the website and make these sections more reusable as well.

So let's take a quick look at how to make some components in Solid.js.

In its simplest form, a component in Solid is just a function that returns a JSX template. Like this one here: the `App` component is just a function called `App` that returns a JSX template, and we export this function. By the way, JSX stands for JavaScript XML, and it just allows us to write this HTML-like code within these JavaScript functions, which can then be compiled and inserted into the DOM as HTML elements so that we can see them in a browser. You can see over in the file name that it actually has a `.jsx` extension too.

This is all very similar to how React looks so far as well, where components are just functions that return a JSX template. Also, if you wanted to use TypeScript instead of JavaScript in Solid, you can do so, but in that case, these files would have a `.tsx` extension instead of `.jsx`. We're going to use JavaScript because I want to keep the barrier for learning Solid quite low, but feel free to use TypeScript if you prefer.

This `App` component that was already made for us when we started this project is the root component, and that means it sits at the very top of the component tree. All other components will ultimately be nested inside this one or, further down the tree, nested inside child components. Now, the reason it's the root component is because this is the component that's rendered in the `index.jsx` file over here. So this file that basically kick-starts the application renders the `App` component right here, and whatever component is rendered here is going to be the root component. It's the one that ultimately gets injected into the DOM at this location in the HTML page. Remember, that HTML page is down here outside of the `src` folder.

So anyway, let's go back to the `App` component and take a look at what else is inside it.

First of all, the name of the function, `App`, starts with a capital, and this is a naming convention Solid wants you to stick to. So when you make new components, always use PascalCase when you name the component function. PascalCase just means start every word with a capital letter, like this.

Then we have the JSX template right here which gets returned, and that represents the content that we see in the browser when we preview this. But also inside this function, we can write other JavaScript, like functions or store variables, etc. Now, we're going to look into all of that a little bit more as we go along, but for now, I want to flesh out this template a little bit more and also maybe make another component too, which we can then nest inside this component as well.

Okay, so to begin with, I'm going to get rid of this import up here—we don't need that anymore. In fact, we can just delete the `App.module.css` file as well. Now I'm going to delete all of this template inside here too. And now we're down to basics, right? We have the function that's returning nothing at the minute, so we need to return a JSX template.

The first thing I want to note is that when we're returning a template, we have to return only one root element. That means, for example, we can have a `div` right here and other stuff inside that, but on the same level as this `div`, we can't have another element, for example, another `div`, and return two root elements inside this template. We can't do that; we have to have a single root element. So in our case, that's going to be a `div`.

But what if you didn't want a `div` or any other kind of tag? Well, you can use a fragment instead if you want, which is basically just an empty tag, and then you could have multiple different elements inside here. It doesn't matter now that these are all siblings on the same level, because we have the one single fragment surrounding all of them. All right, so that's important—we just need one root element inside this return template.

Okay, so we've got a `div`, and then the first thing I'll do is a `header`. Inside that header, we'll just do an `h1` for now, which is "Ninja Merch." Then after the header, we'll maybe do an image, which is a banner or something. What I'm going to do is actually bring an image into the assets folder: `banner.png`. Now, this is up on the GitHub repo if you want to grab this as well, but now we can import that image up here in our file. So I'm going to say:

```javascript
import banner from './assets/banner.png';
```

So now we can use this banner as the source over here. Now, we're outputting something dynamic, so we use curly braces, and inside here we can just say `banner`, which is this thing right here. So now the source is going to be resolved to this thing right here, and for the `alt` we'll just say "Site Banner." All right, so let's save this now and preview it in the browser.

Okay, and in the browser we can see now we have the title over here and the banner here as well. Awesome.

Now, the next thing I want to do is to create another component and nest that component inside this `App` one right here. So what I'm going to do is create a new folder over here called `components`. Typically what I do is any UI components or reusable components that I make, I put them inside a `components` folder. You don't have to do that, that's just what I do. Then inside here, we're going to make a new component called `Card.jsx`.

So this is going to be a UI component eventually, where the style of it is going to look very much like a little card, and we can put different content in it depending on where we want to use it. For now, let's keep this really simple. I'm going to export something:

```javascript
export default function Card() {
    return (
        <div>
            <h2>Card Component</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.</p>
        </div>
    );
}
```

The reason we're exporting this is just so we can import it in other files, and then we're going to return a template inside here: return parentheses, and then it's going to be a `div` that surrounds some content—an `h2` for example, this is just going to say "Card Component." Beneath that, we'll do a paragraph tag, and this paragraph is going to have some Lorem Ipsum—so we'll say `lorem15`, and that's just 15 words essentially.

Save that, and now we can use this `Card` component inside our `App` component. So what I'm going to do is come down here and output `<Card/>`. I'm going to click on this, and it imports it up here at the top for us. This is self-closing at the minute because we don't need an opening and closing tag for the card, because nothing at the minute is going in between it. Later on we'll look at that, but for now we don't need to. So this is going to be self-closing to begin with. In fact, we'll output it three times, and we can do that—we can reuse these different UI components as many times as we want, wherever we want. So let's save that and preview again in the browser.

All right, cool! So now we can see these three card components: the title and the paragraph in each one. Now, everything looks crap at the minute, and that's because we've not styled it. We're going to look at that later on, but at least we know how to get these different components now onto the page.

Now, there's one more thing I want to mention about these component functions in Solid.js: they only ever run once in the browser, and then they're pretty much destroyed. When they first run, Solid.js compiles the template inside the component, and it also tells Solid's reactive system about everything in the component that needs to be tracked. Then it gets rid of the component completely.

So if I were to use some reactive values in this component and maybe use those values in the template as well, the component would essentially tell Solid's reactive system to track those values when the function first runs, and then after that, the component never needs to run again. This is because the reactivity is handled outside of the component by Solid's reactive system, which now knows about those tracked values and it can surgically update the DOM whenever those tracked values change. You can kind of think of the component function in Solid as just a setup function that sets things up for Solid, and it only ever runs once.

Now, that's in contrast to React, where if you use state or reactive values inside a React component, the whole component and all child components rerun when those values change, which could be considered one of the drawbacks of React. So again, in Solid.js, the component functions only ever run once, and that does have implications. If I was to run some kind of `console.log` in this component up here to log, I don't know, some kind of state that I might have later on, or even some other code entirely, then that code would only run once as well when the component function first runs, because after that the component function is essentially destroyed. Now, you can get around this by using an effect, which we will look at later on, but on its own, it would only run once. So that's something to be aware of if you are coming from a React background, because it's a bit different. Also, we will talk a little bit more about this kind of behavior and Solid's reactive system using signals later on in the course, so don't worry if this doesn't make too much sense right now.

All right, cool! So now we've seen how to make and also nest components. Next up, let's look at how we can add some CSS to these templates to make them look a little bit nicer.

---

## 4 - Global Styles and Tailwind

All right then, gang! So now we know about how to work with components a little bit, let's try adding some styles to them so they don't look so bad.

Now, in Solid.js, you can style your templates in a lot of different ways. We can use inline styles if we want, we can use the global stylesheet right here—the `index.css` file—we could use CSS modules to scope styles to specific components, or we could just organize our styles into different CSS files and import them where we need them, but they would still essentially be global; they wouldn't be scoped. On top of that, you could use third-party CSS libraries like Bootstrap or Tailwind if you wanted to. So there's many, many different ways to approach this, and I just want to focus on a couple of ways for this series because I don't want to get too distracted with CSS.

The way we're going to look at it is we're going to use a global stylesheet for any global UI elements like buttons or something, and then we're also going to install Tailwind CSS as well, which is going to make styling our different components really easy because we can just use Tailwind's utility classes to do it. We will also be seeing how to add conditional classes to elements as well so that they can be styled differently dependent on certain conditions. Maybe in the future, I will do a video at some point about using CSS modules with Solid, too.

Anyway, let's start by going to the global stylesheet `index.css`, and we'll just edit that a little bit. So let me get rid of all this junk first of all, and we'll start off with a brand new `body` selector. The margin for this is going to be 40 pixels, and then we'll also give this a `background-color` property, which is going to be light gray, `#ddd`.

All right, so after that, I want to make a selector called button, or `.btn`, and this is going to be for any elements that we want to make look like a button. Inside here, we'll say the `background-color` is going to be orange, and then we'll say, for example, the padding will be, I don't know, 10 pixels in the Y direction and then maybe 15 pixels in the X direction. We'll also give this a margin, and it's going to be 10 pixels top and bottom, 0 left and right. The `display` is going to be `inline-block`, and then we'll say it's going to have white text, so `color` is going to be `white`. We'll also say that the `border-radius` is going to be about 5 pixels, and we'll also—in fact, that'll do for now, we can change this later, it doesn't really matter. I just want to make some global styles, and the reason this is going in the global stylesheet is because we might use this button later on in different pages in different components, so it's not going to be for one specific component, right?

So then, now we have this class, let's make a button somewhere. Let's go to the `Card` component and let's add a button right here that says "Click me!" We need to give it that class. Now notice we don't need `className` like in React; we can just use `class` like so, and the class is going to be `btn`. All right, so fingers crossed this doesn't look terrible. Let's go over here. Okay, and now we can see this button right here. Let's get rid of that border because it doesn't look good. Let's open up the—oops, not that one—`index.css`. We'll say the `border` is going to be 2 pixels, and it's also going to be orange like so. Save that. Okay, looks a bit better. Cool.

Okay, so now we've styled these buttons, I think to be honest we don't need to put anything else in the global stylesheet for now. So now what I'd like to do is show you how to install Tailwind CSS. I'm just on the Tailwind docs right here, and if you go to Guide and then Solid.js, it's going to show you how to install Tailwind with Solid.js. This is just starting up a new Solid.js template, which we've already done, and then down here we have to install Tailwind like this, and then we have to use `npx tailwindcss init` to create a Tailwind config file.

So we'll copy those two commands right here. Then after that, we need to insert this stuff into the `content` array inside the Tailwind config file, and then after that, we have to put these three directives inside our global `index.css` file.

Let's go back to the project and open up a terminal. I'm going to cancel out of the process first of all, and I'm going to paste in these two commands: `npm install -D tailwindcss postcss autoprefixer` and then `npx tailwindcss init`. Press enter; it's going to do both of those things for us, hopefully.

All right, cool! So now we can cross this off. We should see down here the Tailwind config file, which we do. So the next step is to come down here and grab this thing, copy it, and we want to paste it inside here. All right, good. Then we want to grab those directives—these core directives—copy them, and we want to go to our `index.css` file and at the very top, we want to paste those in.

All right, so now we've done that, we can start up the dev server again. So let me just clear this to get some room. Press up a few times, `npm run dev`, just to start up the server. Once we've done that, now we can start to use the different Tailwind utility classes in this project. Now, this is not going to be an in-depth Tailwind tutorial. If you want to learn more about Tailwind, I've got a whole course about that, so I'll leave the link down below the video—you can check that out. But what we will do now is use some of these classes in our different components.

Okay, so let me first go to the `App` component right here. So for this `div`, we'll apply some classes, some of these utility classes. The first one is going to be `container` to bring everything into a central column, and then `mx-auto`. So that means that we're now going to have a central column of content. Again, don't worry too much if you don't understand these Tailwind classes; this is purely just to make it look a little nicer in the browser. I'm sure you're here to learn Solid and not Tailwind, I just want to quickly run through this to make it look okay.

Okay, so after that, we'll come down to the image. We'll give this a class, and inside here we will say `rounded-md`, so that's the medium strength that gives it a border radius. I think that will do for that. Down here, we'll surround all of these things with a `div` because I want to output these in some kind of grid. So I'm actually going to copy all these now and paste them in here, and then for this `div`, we can apply some classes. The first one is going to be `grid`—that displays as a grid. Then we say how many columns by saying `grid-cols-4`, so four columns even though there's only three items, and then the gap between those items, `gap-10`, and then margin in the Y direction for each—or rather just for this thing—is going to be a strength of `my-4`.

Okay, so if we preview this so far, let's take a look at that. Okay, it's not working. So let's refresh, hopefully... Okay, no. Let's go down here, and I think we've opened this up on a different port. So let me change this to the correct address and press enter, and yep, now this is working. So we can see these have rounded corners over here, this banner, and also this is in a grid now.

Now the cards themselves don't look great, so let's go and apply some classes to the `Card` component. Let's open that up. All right, so let's come to this `div` which is the card itself, give this some classes. So first of all, a background of white, `bg-white`, then `p-4` for some padding, `text-center`, and `rounded-md` to give it some border radius again. Then also we'll give this a shadow—a box shadow, medium strength, `shadow-md`—and I think that will pretty much do. Let me save that, and now we have some nicer styles for those cards. Awesome!

Now there's one more thing I want to show you, and that is how we can basically just apply some classes in the CSS file itself. Let's go to `index.css`, and you see how we have these regular CSS properties right here? Well, instead of that, what we can do is use `@apply`, and then we can basically have a list of different classes that we want to apply to this—the classes we've been using so far, for example. So I'm going to paste those in, and it's like this: we have `bg-amber-600`, `py-2`, `px-3`, and `my-2`, `inline-block`, `text-white`, `rounded-md`, `border-2`, and `border-amber-600`. So we're basically now not using those default CSS properties, but instead applying some different Tailwind classes to the selector. Let me save that and preview, and now we can see the buttons still look okay, but we're just applying the styles this different way.

All right, cool then! So I think now we have pretty much done everything we can do with the styles. I think what we'll do is move on to the next lesson now, where we're going to look at how we can pass props into components.

---

## 5 - Using Props

Okay then, my friends, so Solid.js, much like other front-end frameworks, makes use of something called props. Props are basically just a way to pass custom properties or values into other components. For example, I might want to pass some custom values into one of these card components so that we can use those values inside the component, and every time we use a card component, we can pass different values into it so they might be different each time around.

The way we do this is almost identical to how we do it in React: we would just pass in a prop name, and we'd set it equal to some kind of value. Now, that value could be a string or some other type like a number, a boolean, an object, etc. If it's a string, then we can just pass that string as a value in quotes. But if it's a different type, then we need to put the value inside curly braces instead. This is how we output some kind of dynamic value or code in Solid, so if I passed in a number, that would be in curly braces, and the same would be true for a boolean or an object or anything else that's not a string.

For now, what I want to do is pass a prop into this component called `title`, which is a string, and the value of that could be "Ninja T" for t-shirt.

Now, we can accept that prop in the component by just using the `props` argument inside the component function that we automatically get. If you're coming from React, this is where it's a little bit different, because in React we'd probably just destructure values from the props object. But inside Solid, we shouldn't do that because it could break its reactivity. So make sure you don't destructure the props; just keep it as `props`, and then we can access the title prop on this props object in the template if we wanted to.

So now, if we go to the browser, we can see that title right here, the value "Ninja T." It's not in the other cards because we didn't pass it through, but if we wanted to, we could go back and we could add a title to each one of these, and they could be different each time around. So for example, this could be "Ninja Tote Bag," and then down here we could do another title which would be "Ninja Hoodie," like so. So now if we save this, we can see "Ninja Tote Bag" and "Ninja Hoodie." So this is a way to pass different data into the components.

Okay, so that's the title. Now, also, what I'd like to do is pass in some options for the card itself. For example, we have all these different styles right here. Now, what I'd like to do is maybe have some props in these cards whereby we could say, "Do we want a shadow?" or "Do we want rounded corners?" or something like that. So that's what we're going to do now.

What I'll do is I'll just comment out one of them because we only need two for this. So we'll keep the titles, but also I want a couple more props. Those two props are going to be `rounded`, and we're going to set that equal to `true`, and then also `flat`, and we're going to set that equal to `false`. So this `rounded` one is going to be whether we want the card to have rounded corners—the border-radius, if you like—and this one right here is telling us whether we want the card to be flat or not, and that refers to the box-shadow. So in this case, we do want rounded corners because this is true, and we don't want it to be flat, so we do want that box-shadow. We're going to do something similar for this card down here, but we'll have different values: `rounded` is going to be `false`, and `flat` is going to be `true`.

Okay then, so let me save this. Now we need to use these different props over here in the `Card` component, and remember they're attached to this `props` object. Now, the way we're going to work with this is by using some conditional classes because we want to conditionally output classes on this `div` dependent on the values of those props. The way we do that in Solid is by using the `classList` attribute, or rather property. So we can say `classList`, and we set that equal to something dynamic. In fact, it's an object, and the way this works is we have properties and values. Now, the properties are the class names we want to conditionally apply to it, and the values of those are true or false. If the value is true, we apply that class; if the value is false, we don't.

The classes or the property names we want here are going to be `rounded-md`—and that's for this one right here, `rounded`—and also `shadow-md`, because, oops, I think that should be `shadow-md` all right, not `shadow-ms`. So `shadow-md`, and that's for this prop right here, `flat`.

Then we'll say in quotes `'rounded-md' : props.rounded`, and that's going to be true or false, this thing right here, yeah? Then the next one is going to be `'shadow-md' : !props.flat`, and it's an exclamation mark because it's the opposite of this, right? So if `flat` is false, then we do want the class, so we reverse it.

Okay, and now we can take them off here because we don't want to apply them to every card, only to cards based on these prop values. All right, so let's give this a whirl. We should see that the first card is rounded and also has the shadow; the second one shouldn't be rounded and shouldn't have the shadow. So let's check it out. All right, yeah! Rounded at the corners with a shadow; not rounded and doesn't have a shadow. Awesome!

Okay, cool, so now we've seen how we can pass these props into components, but using props like this does have its limitations. For example, what if I wanted to have lots of different content inside each of these cards—so not just a different title, but also maybe a different paragraph of text, maybe a different image, even a totally different template? Well, then props wouldn't really be able to efficiently solve that because we don't want to be making props for loads of different content templates, images, all that kind of jazz. That would get really messy, right?

But what we can do is pass in custom content and templates using the `children` property on the `props` object. So let me show you how that works.

I'm first going to get rid of the `title` prop in each of these components—we don't need that anymore, and you'll see why in a second. If we go to the component, we can take out the `props.title` as well—we don't need that. In fact, I'm going to cut all of this, so now we just have a `div` with no content inside the `div`—just a `div` with classes.

Now, if we go back to `App.jsx`, what I'd like to do is make this so it's no longer self-closing, so we have the closing tag as well. Now I want to make it so we can pass a custom template and custom content into this card by nesting it inside these tags. So I could paste in this content right here, and I could put in a title, for example, "Ninja T - Black," like so.

Now let me just scoot that in. I'm going to copy that again, and I'm going to do the same thing down here: add a closing tag, and then inside that, I'm going to output this template again. We'll change the title, and that's going to be "Ninja T - White." We'll change the order of the content as well, so let's grab that button and let's put it up here instead, and maybe we'll put a price at the bottom: "Only £10" or something like that, and we'll change the button text to "View." We'll do that on both.

So now we have different content going into each of these cards, and we want to output that content inside this `div` right here. The way we do that is just by using curly braces because we're outputting something dynamic, and then saying `props.children`. This `children` property on the `props` represents whatever children we pass into the card, and these are all the children right here—the children elements, if you like. So it takes all of this content, and it outputs it right here where we output `props.children`.

Now we should see that content—this and this—inside the cards. So let's take a look. And we do! Awesome. So that's a nice way to pass custom templates and content into other components.

---

## 6 - Signals

All right then, gang! So in this lesson, I want to talk a little bit about state management in Solid.js, and the way we create states in components.

For those unsure by what I mean when I talk about state, I mean any kind of dynamic data or values we might use in components. Now, that could be an array of blogs that we want to output to the browser, where each blog will be an object; it could be a boolean value which toggles true and false when a user clicks on a button to show or hide some kind of UI element like a modal; or it could be something like the username of the currently logged-in user. Basically, state is any kind of data we could use in components that may or may not change over time and have some kind of an effect on the UI. When that state does change, because of how reactive frameworks like Solid, React, and Vue work, those values are automatically updated anywhere they're used in our templates.

Now, in Solid.js, we use signals to store reactive data or states. If you're coming from React, then this is a little bit like the equivalent of React's `useState` hook, but using signals can be more performant because they allow granular updates wherever that signal data is used—unlike `useState` in React, which causes a complete rerun of entire component trees where the state is used.

I don't want this to be a big deep dive into signals and how they work under the hood, but just so you have a basic mental model, the general premise is this: whenever we use a signal like this to store a value, that signal can automatically track any location which uses its value. That might be in one place in the template like this, or it could be in several places around your application—that doesn't really matter. The signal will just track each location that uses its value.

Notice also that when we do access the value, by the way, we actually use a function to get that value. That's because the `createSignal` function actually returns a getter function right here and not the value directly. So to access the value, we invoke that getter function whenever we need it, like down here in the template, and that will get the value for us and output it in the template. So we might have several different places that use this bit of state—this signal—by invoking that getter function. Then, when that signal value changes, it notifies all of those different places in the application that use it, and those places can then be surgically updated with the new value. So when the signal value changes, there's no need to rerun entire component functions again to re-render everything, unlike in React with `useState`, which does rerun the entire component tree.

So on the surface, you can think of `createSignal` as a more performant version of `useState` if you're coming from React. If you're not coming from React, then just think of signals as a way that we can locally store and track any data or values that might change in our application over time, and we can then use those values in the template, or in functions, or wherever else in the application we might need them.

So let's have a look now at a few examples.

Before we do that, just two things. Notice I've been calling this "useSignal," but it's actually `createSignal`—that's just because I've been using React too much and `useState`, so I call everything "use whatever." But no, this is `createSignal`. And the second thing is we're actually on the Solid.js playground right now, so this is just a place we can play around with Solid.js—it's just playground.solidjs.com, so it's good for practicing.

Okay, so what I'd like to do now is change this value, and the way we change this value is we use this setter function, which is the second value, rather, that we get back inside this array. So let us now use a `setTimeout` to fire a function, and that function is going to fire after a certain amount of time. So let's say after 1,000 milliseconds, which is one second, we just call that `setName` function and pass in the new value. That's all we do, and that's going to update the value. So I'm going to go to Output over here and then back to Result, so this starts again, and notice after one second it goes from Luigi to Mario. So it updates this place in the template surgically when this changes. Awesome!

Let's do another example. So this time I'm going to say:

```javascript
const [bool, setBool] = createSignal(true);
```

This is me being super inventive. `createSignal`, which by the way has to be imported from `solid-js` if we want to use it. So this is going to be `true` to begin with. And again, we're just going to use a `setTimeout`, I think. So let me copy this and paste it down here and get rid of this because we don't want to set the name anymore; instead, what we want to do is set the bool. So `setBool`, and it's currently `true`, is it? Yep, so then let's change it to `false`.

By the way, if we want to output this down in the template, we can do so. I'm just going to do another paragraph tag right here, and inside that we'll say: "The boolean is " and then if we output the boolean, it would be `bool`, right? And we would invoke that. Now, we don't get a value here, and that's because it's not a string—we can't just output a boolean. So we have to use the `toString()` JavaScript method to do that. And now we can see it's `true`, but it changes to `false` after one second. I'm going to change this to two to stagger those changes.

Now I also want to show you different ways we can update the state or the signal. The first way is just to pass in the new value directly. Another way is we can use the previous value, so I could say `setBool` and inside here I could say `!bool()`. This is getting the current value of this signal and we're reversing it because we use this exclamation mark. So if it's `true` to begin with, then it's going to become `false` after two seconds. So what I'm going to do is go to Output and come back over here again, and we can see it's `true` to begin with, then it becomes `false`. Awesome! Now if it's `false` to begin with, it should become `true`—so `false` and then `true`. So that works.

Now, the third way we can update this is by using a function inside `setBool` right here, and then we can pass into this a function that returns a new value, so it could return `true`, for example, and that would set it to be `true`. You can see that right here. Okay, now if we get rid of this, what we can do is also take in the previous value, so I could say `prev` right here—and you can call this what you want—and I can say `!prev` like so. So it will take the previous value and it will reverse it essentially. So it was `false`, if we go to Output and then Result, you can see `false`, it should go to `true` after a couple of seconds, which it does. Awesome!

All right, so let me do another example. This time we'll use a number, so we'll say:

```javascript
const [age, setAge] = createSignal(25);
```

And we're going to set that equal to `createSignal` again, and the age is going to be 25 to begin with. Now I want to output that down here, so I'll say: "The name is {name()} and the age is {age()}"—remember to invoke it. So we can see the age is 25 now. And same again, I want to change this age after a certain amount of time, but I want to keep on changing it. So instead of a timeout, let's do an interval: `setInterval`, and we're going to fire a function every one second will do. Every one second we basically want to increase the age by one, so I could say `setAge(age() + 1)` each time. So let me go to Output and Result again so we get rid of those errors, and now you can see every second it's increasing by one. Awesome!

Now, so far we've been using some simple types inside `createSignal`: a string, a boolean, and a number. We can also use objects and arrays, but `createSignal` is not really optimized for deeply nested objects or arrays. So let me show you that we can do it first of all. I could come down here, and I'm going to paste in this `const` right here:

```javascript
const [person, setPerson] = createSignal({
    name: { first: 'Brandon', last: 'Sanderson' },
    age: 45
});
```

So we call it `person`, then we have a setter function called `setPerson` equal to `createSignal`, and then we pass in an object right here. The first property is the `name` property, which is also an object, and the first name is Brandon, the last name is Sanderson, the age is 45—apologies if that's too old, I don't know his age, just totally guessed! But we have an object now stored here, and this is a signal.

Now if we wanted to output this object or the different values from the object, we could do so. I could say: "Name is " and then in curly braces it would be `person().name.first`, because the `name` property then the first name. Then after that, we'll output the second name, so we'll say `person().name.last`. So you should be able to see over here we see Brandon Sanderson. Okay, so that's good.

However, what if we want to update just the last name? How would we do this? Well, we'd have to basically recreate this whole object, wouldn't we? So I'm gonna copy this and I'm going to use a `setTimeout` again: `setTimeout`, and then we will fire a function, and this will be after three seconds. Then inside here we're going to use `setPerson`. I just want to copy this object, rather—so let me grab that—and then I'll say `setPerson` and then I'll paste in this object. Now then, all we want to do is update the last name, so I could say "Williams," and that's what we'd have to do. We couldn't just pass in the last name into this, or we couldn't say `name.last` is equal to "Williams" or something like that; we'd have to basically rewrite the value here.

So that's the kind of drawback, that's why these signals—`createSignal`—is not really optimized for deeply nested objects or arrays, and there is another function we can use instead called `createStore`, and we'll look at that later on in the course. But this still works—you can see it's changed to Williams now, it's just that this way of updating it isn't great. So this is not fully optimized for objects or arrays, but it is good for these kind of values. For objects and arrays, we'll look at `createStore` in future lessons.

---

## 7 - Event Handlers

All right then, my friends! So in the last lesson, we had a little look at `createSignal`, and to change these, we use these functions, but we did it by creating `setTimeout`s.

Now normally, you're not going to do that in your website. You would probably change any kind of signal or state value when a user does something, like click on a button, for example, or maybe enter something into an input field. So let's have a look at how we can react to those different events, and it's dead simple to do.

So let's create a button down here first, and let's spell this correctly as well:

```javascript
<button onClick={changeName}>Change the name</button>
```

Now, if I want to attach a click event listener to this, I can just say `onClick`, and then we set it equal to something in curly braces. Now, this could be an inline function where we do something, or it could reference another function that we create up here, for example. So I could say:

```javascript
const changeName = () => {
    setName('Peach');
};
```

So now I can just reference that function `changeName` like so, and when we click on this, you can see it updates to Peach. Awesome!

Now, what if we want to pass in an argument so it would become the argument—the name? Well, we need to pass it in down here, and that could be, for example, "Bowser". But when we do that, notice it's going to do it straight away, and that's because when this is being evaluated, it's running this function right away because we're invoking it. So what we need to do is wrap this inside another function which isn't invoked automatically. So we do an arrow function, and then we change the name inside that:

```javascript
onClick={() => changeName('Bowser')}
```

And now, when we click on this, it's going to run this function, and inside that, we invoke this `changeName` function right here. Okay, so now that works.

So we can also react to other events. For example, I could do an input field right here with a `type` attribute equal to "text", and what I'd like to do is type into this input, and when I type into that, it updates the name in real time. So the way I can do that is say `onInput`, and when we do that, we're going to fire a function, and all we'll do is set the name to be equal to whatever the current value is inside here. Now, in order to do that, we need the event property, which we get automatically inside whichever handler function we pass in here. Here, it's an inline function, so we get that. So right here, I can say `e.target.value`. So now if I start to type in "Sean", you can see it update over here. Awesome!

Now, in order to get that kind of two-way data binding, we can say the `value` is equal as well to the name, but we need to invoke that like so: `value={name()}`. And now you can see, because the name is Luigi right here, it becomes Luigi here. And if I click on the button and it changes to Bowser, it becomes Bowser right here. But it still works the other way—if I type in "Sean", it becomes Sean. All right, so there's the basics of reacting to these kind of events on a click and on input.

Now let's do this inside our project.

Okay then, so first of all, I just wanted to show you that inside the index file in the head, I've already pasted in a link to the Google Icons Library—Material Icons. And that just means I can use Material Icons inside our components using the `material-icons` class or the `material-symbols` class.

So what I'm going to do is come to the app component first of all, and we're going to create an icon, because when we click on this icon in the future, it's going to do something. So this is a `span`, and I'm going to give it a class, and the class is equal to `material-symbols-outlined` and then also a Tailwind class which is `cursor-pointer`, just so when we hover over it, it goes into that pointer cursor. All right, so now inside here, we need to use the icon keyword, which is `light_mode`. I'm going to save that just to preview it so far, and we can see this little Sun icon right here.

So I want to make it so that when we click on this, it's going to toggle a bit of state, and that state is going to be for a dark theme—so that's going to be true or false. Now let me create that first of all. I'm going to say:

```javascript
const [DarkTheme, SetDarkTheme] = createSignal(false);
```

Click on that to import it up here from `'solid-js'`, and then invoke this—the initial value is going to be `false`. And then when we click on this thing around here—or is it this one?—I want to make it true. So I'm going to now attach some kind of event to this. So let me say `onClick` and set it equal to `toggleTheme`.

Now, that's going to be a function up here, so we'll say:

```javascript
function toggleTheme() {
    SetDarkTheme(!DarkTheme());
}
```

So whatever it currently is, change that to the opposite. Okay then, so now what I'd like to do is when we have a value of true for this, I want to style the header slightly different.

Now to begin with, let me just apply some basic styles to the header. So the class is going to be `my-4`—so margin in the y direction—`p-2` for padding all the way around, `text-xl` to make the text a bit bigger, and we're going to set the display to be `flex`, `items-center`, and then `gap-4`. Now if I save this and preview over here, we can just see that these now sit next to each other.

Now, when I click on this, it's going to be toggling that state, but we want to do something in reaction to that. So what we can do is use `classList` to dynamically apply different classes dependent on this condition—what the value of this is. So an object, and the first class I want to conditionally apply is `bg-neutral-900`—and that's like a really dark kind of gray color, nearly black but not quite—and we're going to apply that if `DarkTheme` is true. So if we invoke this to get the value, if that's true, then it's going to apply this; if it's false, it won't. So let's also do another class, and that's going to be `text-white`. Again, these are just Tailwind classes. And again, that's going to be if we have a value of true for `DarkTheme` like so.

So let me save this now and preview here. I'm going to click on this, we'll get the dark theme so it colors it dark—the header. Click on it again, it toggles it back. Awesome!

So that's a very simple example of using a click listener right here and also a signal and these conditional classes. Now, it is a really, really simple example, and all we're doing is coloring the background of the header black, so it's not really a dark theme, is it? But you could take this further, and you could apply different conditional classes to different elements depending on the value of this thing right here, or you could even just apply a class conditionally to the overall div wrapper and then style things differently dependent on that class inside your global CSS or something.

---

## 8 - Solid Router

All right then, gang! So in this lesson, what I'd like to do is show you how we can fetch data from somewhere and then inject that data into our component templates.

So what I want to do is fetch a list of products and then cycle through those products and output a card for each product, where inside the card we can dynamically output a title, maybe a description, could be a price, and a button to view more about that product.

You could get this data from any kind of third-party API or your own API—entirely up to you. What we're going to do is get it from a local JSON file. Now, I've already created that. I've created a `data` folder over here and inside that a `db.json` file. Inside that JSON file, we have a `products` property and the value of that is an array, and inside the array, I've got loads of different product objects. So each product object has an `id` property which is unique, a `title`, a `description`, `price`, and an `img` source. Now, the image source is just basically a link to the images from my real merch store. If you want to grab all of this JSON, you can do it—it's on the GitHub repo over here. So you can just go to lesson nine, then go into `data`, then `db.json`, and just copy it all from here and paste it into this local file.

The way we're going to use this is by using a package called `json-server`. What `json-server` does is it allows us to watch a JSON file locally and wrap that with API endpoints, so we can treat it a bit like an API and fetch that then from our components. You need `json-server` installed on your computer to do this. So open up a terminal and you want to say:

```bash
npm install -g json-server
```

Once that's installed, we can run it by saying:

```bash
json-server -w ./data/db.json -p 4000
```

Now, the reason I'm doing this is because the default port number is 3000, and when we run `npm run dev` inside the Solid project, that actually uses Port 3000, so I'm specifying 4000 right here. Then we need a path to the file we want to watch, so that's dot forward slash into the data folder, then `db.json`. When we do that, it's going to give us an endpoint for the different resources that we have, and the resources, by the way, are just the property names—`products` in this case. So we could click on this, and that's now going to show us all of the products in the browser. So this is all the JSON data. Cool! So we know that's working, and now we can use this endpoint inside our home component and fetch that data.

To fetch data inside a Solid component, Solid actually gives us a function called `createResource`. The way this works is as follows: we say `const [products] = createResource(fetchProducts);` or some kind of value. You can call this data if you want; I'm going to call it `products`, but ultimately this will be the data we get back when we make the fetch, and we set it equal to `createResource` like so. Now we need to import that as well at the top, so let's do that:

```javascript
import { createResource } from 'solid-js';
```

Okay, so we have this, and what we need to do is pass a function into this function right here, and it will use that function then to go out and fetch the data. We could do that inline, but we could also create the function up here as well, which I'm going to do:

```javascript
const fetchProducts = async () => {
    const res = await fetch('http://localhost:4000/products');
    return res.json();
};
```

So now we're going to fetch the data from right here. We want to then return something—we're going to return `response.json()` like so, so it's going to resolve this for us. We need to pass the function in here: `fetchProducts`. So when it sees this function, it's going to run this for us automatically. It's going to fetch the data, we're returning the JSON right here, it's going to resolve that, and then we're going to get the products data right here.

Now what I'd like to do is show you that this has worked. Now, I cannot `console.log(products)` like this because remember, functions only run once in Solid.js, and if we do this, because this takes some time, the function has already run. We're not going to have any products by the time this console log runs. I can show you that if I save it and come over here, we're going to open up the console, I'm going to go to the home page, and we can see `products` is undefined at the minute.

So what I'm going to do instead, because we've not looked at client effects yet, is I'm going to come down to the bottom of the template outside of this card, and I'm just going to create another paragraph tag. I'm going to output some dynamic content here, and all I'm going to do is run some JavaScript:

```javascript
<p>{console.log(products()), console.log(products.loading)}</p>
```

On this right here, we get a `loading` property, and that will either be true or false. So I'm going to log that as well. So we'll say after products, `products.loading` as well. That's going to be true to begin with, then false once we actually have the products. Now, this is going to be undefined to begin with, but once it changes, it's going to update because it's in the template right here. We're going to see the update in the console and we should see a list of products.

Let me save that now, and you can see to begin with we get undefined and true because it's loading, then we get the data which is a list of product objects. Awesome! And false because it's no longer loading because we have those products now.

So now what I'd like to do is instead of outputting all of this stuff right here, I'd like to cycle through the products and output a better template for each product. But I'm going to show you how we do that in the next lesson!

---

## 9 - Fetching Data

All right then, gang! So in the last lesson, we saw how to fetch some data using this `createResource` function, whereby we passed in another function to fetch the data, returned it, and then we get that data right here. Now, in the template, we logged out that data and also this `loading` property on the data as well.

Now, remember to begin with this was undefined, and it's only after the fetch is complete that we get a value for `products`. So in this lesson, I want to do two things. The first thing I want to do is conditionally output some templates after we have a value for the products—so I want to wait until we have that value and then try to output them. The second thing I want to do is loop through the products, because we have an array of data here, and I want to output a bit of template for each product in that array.

So let's start with the first thing: conditionally outputting some kind of template when we have a value for the products. So how do we do that? How do we conditionally output something in Solid? Well, we have a special component for that, and it's called `Show`. So all I need to do here is use the `Show` component, and I'll take the closing tag and place it at the end of this `div`.

Now we can place a condition in here by using the `when` prop, and whenever this thing in here evaluates to true, then it's going to show whatever's inside it; when it's false, it's not. So I'm going to say:

```javascript
<Show when={products()} fallback={<p>Loading...</p>}>
    {/* Content goes here */}
</Show>
```

So when this is undefined, it's not going to show this content, but when this has a value—it's truthy here—it's going to show this content. Now, we can also place a `fallback` prop right here, and this would be some kind of fallback template, so I'll do a paragraph tag that says "Loading...". This is going to show while this is false—so it shows loading to begin with while this is false—but then while this is true or has a truthy value, then it's going to show this instead.

Okay, so let's see if this works in the browser. I'm going to go over and I'm going to refresh. We should see a loading flick up for literally a split second, because it doesn't take long to fetch the data, and then we'll see the content. So refresh... yep! I mean, we didn't really see it at all, did we? But you can kind of see something flashing in—it is there, believe me. So that's the first thing we've done.

The second thing I want to do is, instead of manually outputting all of these cards for each product, I want to cycle through the products, and I want to output a single card for each one of those products. So the way we do that in Solid is really, really simple again. We use a built-in component this time called `For`. This is a bit different from React, because in React we'd use something like `products.map` and then we could map through the products and return a bit of template for each one. This essentially does a very similar thing, but we use this built-in component instead.

So we say `For`, and then we say `each` right here, and we pass in what we want to cycle through—well, that's going to be the product array that we have. Then inside this `For` component, we use a function: curly braces first, and then a function. This function is going to fire for each product that we have inside this array, and we get access to each product right here, so I'll call it `product` like so. Then we just return a bit of template for each product.

So what I'd like to do is return a `Card` component, and inside the card, we want to output the product data. But first of all, we'll pass the props through: so `rounded` is going to be equal to `true`—spell this correctly—and then also we'll say `flat` is equal to `true` as well.

Okay, so inside the card, I want to output the product image, so the source of that image is going to be the image property on the product. Remember, if we go to the JSON file, each one of these products has an `img` property which is the source of the image. So I will say `product.img` like so, and then for the `alt` we will just say "product image"—it could be the product title, really doesn't matter.

Then down here, we'll do an `h2`—this is going to be for the product title. Let me say the class of this is going to be `my-3`—so margin in the y direction—and it's going to be `font-bold` as well. Inside the `h2`, we'll output `product.title` like so:

```javascript
<For each={products()}>
    {(product) => (
        <Card rounded={true} flat={true}>
            <img src={product.img} alt={product.title} />
            <h2 class="my-3 font-bold">{product.title}</h2>
        </Card>
    )}
</For>
```

And that's pretty much it, my friends! So we have this `For` component, we say `each={products()}`, so it's going to cycle through the products. For each one, we fire a function, and we return some template for that particular product, and the template we return is a card. So now in the browser, we should see eight cards because we have eight products. So let's go and have a look... and we do! We can see all of those different products. Awesome!

So there we go, my friends, dead simple. We use the `Show` component to conditionally show content based on a certain condition using the `when` prop, and then we use the `For` component to cycle through data and output some templates for each item in that data.

Now, one more thing. You might be thinking, if you're coming from React, "Why don't we need a `key` prop right here and use some kind of unique value like the ID of the product for the key?" And that's because in Solid.js, we don't need to do that!

All right, so now we're outputting all of that data. I think in the next lesson, what I'd like to do is maybe add a link to each one of these cards as well for each product, and that link would go to a product details page for that particular product. Now, in order to do that, we're going to have to talk a little bit about route parameters, so we'll do that in the next lesson!

---

## 10 - Conditional Rendering

Okay then, gang! So now we're listing all these products on this page. Next, I want to add a link to each of these products that goes to the product details page for each one of these.

Now, in order to do that, we need to make just a single product details component, and then inside that component fetch whichever product that we need. So the product data will be different in that component when we go to different product pages, but the component itself can be the same for each product—there's no need to make it multiple times. The only thing we need to do in that component is get the ID of the product that we need to fetch each time, and that ID can be something we put in the route path. For example, the route to a product details page could be forward slash `product`, maybe then forward slash the ID of whatever product that we want to see. So that could be `1`, `2`, `3`, or `500`, or whatever.

Now, that ID part of the route would change, right, each time depending on what product that we click on on the home page, but no matter what that ID is, we always want to show the same product details component. Inside that, we can figure out a way to get that ID from the URL and then use that to fetch the right product for us and inject it into the component.

Now, the name for a changeable part of a route like this is called a route parameter, and we can work with them really easily in Solid. So first of all, we need to set up a component for this product details route. So I'm going to create that inside the `pages` folder. I'm going to call this `Product.jsx`, and inside here we need to export default our function:

```javascript
import { createResource } from 'solid-js';
import { useParams } from '@solid-js/router';

const fetchProduct = async (id) => {
    const res = await fetch(`http://localhost:4000/products/${id}`);
    return res.json();
};

export default function Product() {
    const params = useParams();
    const [product] = createResource(() => params.id, fetchProduct);

    return (
        <div class="my-7">
            <Show when={product()} fallback={<p>Loading...</p>}>
                <div class="grid grid-cols-5 gap-7">
                    <div class="col-span-2">
                        <img src={product().img} alt={product().title} />
                    </div>
                    <div class="col-span-3">
                        <h2 class="text-3xl font-bold mb-2">{product().title}</h2>
                        <p class="mb-4">{product().description}</p>
                        <p class="text-2xl font-bold">£{product().price}</p>
                    </div>
                </div>
            </Show>
        </div>
    );
}
```

Alright, so all I'm going to do inside this template is a `div` first of all, and all I'll do is just say "product details" so we know that this is the product details page.

Now inside the `App` component, we need to register a route for this product details page. So let me duplicate this, then change the path to forward slash `product`, forward slash something or other. So when we're creating a route parameter in the path, we use a colon then the name of the route parameter. In this case, it's going to be `id`, but it can be whatever you want it to be—it can be `abc` if you want it to be. I'm going to call it `id` because we're going to use the ID of the product inside the route path, and the component we load for this is going to be the `Product` component, which should be imported now up here. Yeah, okay!

So this means that if we go to forward slash `product`, then forward slash `1` or `2` or `3`, then it's going to show this product details component. So let's test that out first of all. I'm going to go to forward slash `product` then forward slash `5`, and we see product details. If it's `1`, it will be product details; if it's `500`, it will be product details. Okay, so this is working.

The next thing I'd like to do is I would like to, from the home page, place some kind of link in each product card so it would go to the product details component for that product. So to do that, we're going to use the `A` component. Remember, that needs to come from the Solid Router. So over here, I'm just going to copy this and paste it inside the home component at the top, and get rid of the other two things—we don't need those—but keep this `A` component.

So we have this component. The `href` of this is going to be equal to forward slash `product`, but then we want the ID on the end of this so we need this to be dynamic. So I'm going to place curly braces around this like so, and then after forward slash `product`, another forward slash, and then we can concatenate—so just a plus sign—the `product.id` property. And that's coming from this product—remember we have the ID property right here. So we will just say inside this anchor tag something like "view product", it doesn't really matter. And I'm also going to give this a class as well equal to `btn`, which was the global class we created earlier, so it looks a bit better.

Let's go to the home page now. We can see these buttons, "view product", and when we click on one of these, it goes to whatever ID we have for that product. So that was `3`. If I go to this one, it's `5`. So this is all working.

Now, the next thing we need to do is get this ID inside this product component right here, and the way we do that is by using a function called `useParams`. So inside here, we're going to say `const params = useParams();` and invoke it like so. Now that needs to be imported from the SolidJS Router package, so up at the top: `import { useParams } from '@solid-js/router';`.

Okay, so now we have that, we should now have an `id` property on this `params` object, and the property name will match whatever you've called the route parameter down here. So we called it `id`, so we'll have an `id` property; if you called it `abc`, it would be an `abc` property. Either way, we can extract any route parameter we use. So now what I'll do is a dash, and then I'll output `params.id` just so we can see the ID of the product that we've landed on. So we can see right here it's `5`. If we go home, click on this one, it should be `1`. Yeah. If we click on this one, it's `4`. So this is all working.

Now we have access to this ID parameter, and we can use that therefore to fetch the correct product that we need from this file and then show that data in the template.

So the first thing I'm going to do is create a function up here that is going to be able to fetch that individual product. And because I'm super lazy, I'm going to go to the home page, copy this function that gets all of the products, and place it in here. We'll just edit this so it's `fetchProduct` instead of `fetchProducts`, and then also we need to make it so it fetches a single product, not all of them—so forward slash and then we would concatenate some kind of ID.

Now, where do we get that ID from? Because this function is outside the scope of this function right here. So what we're going to do is we're going to use the `createResource` function again. So I'll say `const [product] = createResource(..., fetchProduct);` like so, and we need to import that. So let me go over here and grab this import, and I'm going to paste it right here as well. Then inside this, we pass in this function `fetchProduct` like so. Now also, as the first argument in fact, we can pass in some kind of value or signal, and that value now can be passed in here as an argument. So we'll receive whatever we pass in here inside this function, and we can use it. So we're passing in the ID parameter; therefore, we can accept it as an argument and use it inside this endpoint right here. So we're now fetching that individual product.

All right, so now we have that, we can output it inside the template. So let's get rid of this, and let's in fact give this a class right here of `my-7` to give it some margin in the y direction. And then inside here, we only want to output the product when we have the product data. So remember, to conditionally output something we use the `Show` component: `Show`, and then that's going to be when we have a value for `product()`, and the `fallback` is going to be equal to a paragraph tag that says "loading...".

All right, so inside the `Show` component, we want to output some data for the product. Now what I'm going to do is just copy this template from my course files so you don't have to watch me type it all out, but then I will walk through it after I've moved this in a little bit.

All right, so first of all we have a `div` right here which is display grid, five columns, gap seven. On the left, spanning two columns, we have an image, and we're using the `img` property from the product—so that's the source. Then on the right, we have another `div` which spans three columns, and we have the title right here—the product title, that's what we're outputting—the product description (remember all of these properties are on the products), and then finally the product price down here, and outside that a little pound sign as well. So we should see the image on the left, and then on the right the title of the product, the description, and also the price.

Okay, so let's save that and preview, and if we go over here we should see... yeah, we saw loading first, then the image and all the information on the right! Go back home and choose a different product—you see loading, then the image and all of the information on the right. Awesome!

So this is all working, my friends. Now we have a product details page for each of the products!

---

## 11 - Route Parameters

All right then, gang! So in this lesson, I want to talk about another way of managing the state using something called stores. I mentioned those briefly back when we talked about signals earlier on in the playlist, and I said that although we can use signals to store objects and arrays, they're not optimized as well as stores to deal with them.

So instead of using signals for deeply nested objects and arrays, we can use stores instead, which are a little bit more optimized for those types of data. This is because stores treat each object property as its own signal, or each property value as its own signal. It's the same with arrays—it would treat each item in an array as its own signal, essentially. So when we're updating the values of these objects or arrays, it lets us pinpoint exactly the one part of them that we need to update, and we don't have to treat it so much as a single value as we would when we're using `createSignal`.

So let's have a look at some examples of stores now in this Solid.js playground. Now, I've already created a couple of stores here for us to play around with, and you're going to see we've used this function `createStore` to create them, and we've imported that up here at the top as well. This is pretty much the only difference on the surface of things at the minute, because before this was `createSignal`, but we still pass in the same object into this, and we still get two values back in array format: we have `person` to access the store data, and we have `setPerson` which is a setter function to set the new value.

Now, we also have an example down here using an array as a value. `createStore` again—we pass in the array, and each item in the array is just an object with a `title`, a `price`, and an `id`, and we call those `products` and the setter function is `setProducts`.

Now, the first difference is when we come to access the values, because these are no longer essentially getter functions, but kind of proxy objects, and we don't need to invoke `products` in order to get it. We don't need to invoke `person` in order to get it. Instead, we just say `person` and then dot whatever value we want, so `.name.first`, `.name.last`. Down here, we use a `For` component to cycle through the products—again, we don't invoke it—and we output a bit of template for each product, just a paragraph tag where we get the title and the price, and we can see those here, and the names right here.

The real difference now, apart from non-invoking this, is how we update things. Because like I said a minute ago, Solid.js, when we're using stores, treats each property value as its own signal, so we can update those independently of the entire value. So I'm going to show you how we can do that now.

So first of all, I'm going to come down here and I'm going to place a button at the bottom of the template, and this button is going to be used to maybe, I don't know, change one of the products—update a product. In fact, we'll do one for the name as well. So let's do a button up here like so, and close this off, and in this one we will say "change the last name"—so we're going to click on this to update the last name of the person—and then down here we'll say "change a product".

Okay, so we'll do the name one first of all. So I'm going to say `onClick`, and we set that equal to some kind of function. Now, I'm going to call that function `changeName`, and we need to make it up here. So let's do a function below the store for the person:

```javascript
function changeName() {
    setPerson('name', 'first', 'Mario');
}
```

Inside here, we want to use this function `setPerson` to update the name. So we say `setPerson`, and previously when we used signals, we basically passed through the entire object again, so we'd copy all that, or you'd pass it in here and we'd just change the first name or something. Now we don't have to do that when we're using stores. Instead, we can pinpoint which value or which property we want to update. So I could say, for example, first I want to access the `name` property, which is this, then as a second argument I would want to access the `first` property, which is this, and then once I've reached my destination, the new value of that will be the third argument, and that could be "Mario", for example. So this right here is a path to whatever property we want to update.

So now when we click on this button down here, `changeName`... is that working? Okay, I've used a capital here. Change the last name—let's change this to first. So, "change the first name". Click on that, and it changes it to Mario. So you can look at this as a path to whatever property you want to update.

All right, so let's do another example with the products. So down here, I'm going to create another function:

```javascript
function changeProduct() {
    setProducts(0, 'price', 25);
}
```

What we'll do is we'll pass in the ID of the product that we want to change. We're not going to use it originally right now, but we will do in a minute. So I'm going to say `setProducts` in here, and again we have like a path to the product that we want to update. This time it's an array, so we can pass through the index first of all of the item we want to update. So I could say `0` to get the first item in the array, and that's what I want to update. Then it would be the property, so I could change the `price` property, for example—so I'd specify that as the second argument—and then finally the value, which could be `25`, like so. So now we're updating this 10 value to 25.

I'm going to get rid of that ID because we don't need it just yet, but down here I'm going to say `onClick` and I'm going to set that equal to `changeProduct` like so. So let me come down here, "change the product", and you can see this is now 25 pounds. Awesome! So again, when we're working with arrays, this is like a path to the value that we want to update.

Let me comment this out and do one more example, because as well as a path right here to the array number—the index—we can also use a function, and we can use that for any argument to specify or to work out what position or what property we want to update. So let me do an example:

```javascript
function changeProduct(id) {
    setProducts(
        (p) => p.id === id,
        'price',
        50
    );
}
```

Now, the first argument is going to be a function right here which finds one of these items, so it will fire a function for each of these items and do a check. If we return true for that particular item, then it will select the item in the array—does that make sense?—and update that one.

So what I'm going to do is wrap this inside another inline function just so we can pass through an ID property. So say, for example, I want to update the product with the ID of `2`, which is this one right here. So now we get the ID as an argument, and we can use the ID in this function. So like I said, this function fires for each product, and we get access to that product as an argument, which I'll call `p`. And I want to return true where `p.id` is equal to the ID that we pass in. So I'll say `p.id === id`, and that means that it's going to return true for this one, because `p.id` of 2 is going to equal 2. So it will select this object right here at this position in the array. For the second argument, again, I'll just say I'll update the `price`, and then the new value, which is going to be `50`.

So I think that's pretty much it. So now if I change a product down here, it should be this one that changes to 50, which it does. Awesome!

So hopefully you can see how much easier it is to update different properties or different array elements, and properties in those array elements, using stores instead of signals. And we're going to be using stores in our project in probably one or two lessons' time. But for now, this should give you a general overview of how we create stores and how we update different properties in those stores!

---

## 12 - Using Stores

So before we move back to the project that we've been making, there's one more thing I want to talk about, and that is client effects.

Now, client effects are basically functions that run in the client—the browser—when a certain tracked state value changes. For example, you might have a signal called `count` that stores a number, and that `count` value might change. When it does change, you might want to run some code to do something, and that code would be a client effect.

Now, if you're coming from React, this is going to be a bit like using the `useEffect` hook. But whereas in React we have to manually add different effect dependencies to track them so the effect knows when to rerun, in Solid.js we don't have to do that. Solid automatically tracks any signals that we use inside the effect and then runs the effect anytime one of those changes.

So let's have a look at some examples. So first off, we have this signal right here, `count`, which starts at zero. If we take a look at the result tab, you can see zero right here because we output it in the template. We also have the store for the person, and we output the first name and the last name right here as well. But we're going to do an example using this `count` signal first of all.

So what I'm going to do is uncomment this, and it's just a `setInterval` which fires a function every one second, and that function uses the `setCount` function—the setter—to update the value of the count. So it takes the current count and adds one to it. So every second it's being increased by one, and we see that over here.

Now, what I'm going to do is create an effect. So `createEffect` like so, which is going to run a function every time the count changes:

```javascript
import { createEffect } from 'solid-js';
```

We have to import `createEffect` up here from `solid-js`, and we pass a function as an argument. This function is going to fire every time one of its dependencies changes. Now, if I just say `console.log` here, for example, and put `"hello"`, then it's going to run that, and we see it down here in the console. But it's never going to run again because it doesn't have any dependencies, and this is only going to rerun when any of its dependencies change.

Now, by dependencies, I mean any kind of reactive values. So for example, this could be a dependency right here: this `count` value. So if I instead log out the count value like so:

```javascript
createEffect(() => {
    console.log(count());
});
```

Then every time it changes, it's automatically going to rerun this function right here. This is now a dependency. And like I said, in React you had to manually add a dependency array right here—you don't have to do that in Solid.

So what I'm also going to do is do a little live check right here, and I'm going to say if the count is going to be equal to five, at that point I want to clear the interval so it stops going up. And at that point, this function is going to stop running because it's only re-running when its dependencies—the `count` value in this case—changes. So I'm going to say `clearInterval(int)`, which is the name of this constant. Take a look at this: it's going to go all the way to five, and then when it gets to five, it's not going to go up anymore because we've cleared that interval, and this effect stops running.

All right, so let's do another example. I'm going to come down here and say `createEffect`. In fact, what I'll do is I'll comment out this code right here because we don't need that anymore. Inside `createEffect` here, I'm going to fire a function, and that function is going to output the person: `console.log(person);`. Remember, that is this thing—let me just get rid of that—that is this thing up here. All right, so it should then log this every time the person changes, right?

Well, let's try changing that. I'm going to create a button and close this off. Inside the button, I will just say "update the name," and then I'm going to add a click event to this: `onClick={changeName}`. Now, I've already created a function `changeName`, so I'll copy that and paste it in here. Now, this function uses `setPerson` to go into that person, change the `name` property, then the `last` property, and it changes it to "Finch"—so this right here. So we're changing the name of the person, and in that case, surely when we do that, it's going to run this effect function right here because we're changing the person and this is a dependency.

Well, let me try this out. I'm going to go to output then back over here, and we don't see the button. Let me see why that is... I'm going to scroll up and it says `createEffect` is not defined. Okay, we've made a spelling error: `createEffect`. All right, so we see it once there. Now if I click on this, the name updates, but we don't see this run again.

And why is that? Because the person is a dependency, so this should run again. But remember when we talked about stores, we said that every different property value is basically its own signal, so it doesn't see this as a whole value that's changing—it sees this as its individual value that's changing. So just because we're using `person` here, it's not going to trigger a rerun. We have to be kind of granular in our dependencies that we're using.

If I say `person.name`, that's still not going to be enough, because if I try to update the name, it's not going to run down here, okay? Even though we're updating the name and we're specifying here `person.name`, we have to be more granular. We have to say `last` because that's the property we're updating: `person.name.last`.

And now what I'm going to do is go back over here and load this again, click "update the name," and now we can see it outputs "Finch," which is the last name that we changed. So we have to be really specific when we're using our dependencies inside `createEffect`.

Now you might be thinking, "Well, what are the different use cases of this `createEffect` thing?" Well, one such use case could be to have an effect redirect a user if they ever log out. So there might be a button on a website where they log out, it sends that request, logs them out, changes some state in a component or in the application, and that state would be a dependency in `createEffect`. When that changes and goes to null, we could then redirect the user programmatically inside this `createEffect` function. So that's just one use case. Now, we've not looked at redirects or anything like that; I just wanted to outline some of the use cases for `createEffect`. We might use `createEffect` in our project as well for other things in the future.

I think in the next lesson, I want to go back to our project—because I know we've been using the Solid.js playground for the last two lessons—and I want to talk about something called context, and we're going to use a store with that context!

---

## 13 - Effects

Okay then, my friends! So in this lesson, I want to make some state which is going to keep track of any products that we add to the shopping cart.

Now, on each product page, I'm going to add a little button, and when we click on that button, that's when we want to add a product—that product—to the cart. And the way that we'll do that is by making a store to keep track of all of those products that we've added to the cart. So the store value will be essentially just an array of product objects, and every time we click on a button to add a new product to the cart, a new object is going to get added to the store.

But we need to think a little bit about how this is going to work, because we're going to need to access this store on various pages. We're going to need it on the product page so that we can add new products to the store, but also on the cart page so that we can access all the products in the store and list them out. Also, in the header, we'll eventually be showing how many items are in the cart as well, so we need to access the store inside the header.

So then, if we need to access the store in multiple pages and components in the application, where's the best place to make the store? Well, there's two options: we could just make a store in a new file, export it, and then just use it in all the different locations we need it, because stores and signals don't have to be tied to specific components. So we could do that, but instead, I want to take this opportunity to talk about context in Solid.js, because a context and a context provider can allow different pages and components to share state.

The way this works is very similar to how it works in React applications. We make a new component, and inside that component, we make whatever state it is that we want to share between other components. In our case, that would be the store which holds an array of products in the cart. So this component at the minute is just like any other Solid component that contains a store inside it. Next, we make a new context object using one of Solid's built-in functions, and on that context object, we have access to a special provider component which is used to provide the context to other components.

So inside our own custom component we made, we return this context provider component in the template, and then we wrap that around `props.children`. That means that when this component that we just made wraps any other components in our application, those other components are the `props.children`, and they get output right here nested inside the provider component. So whatever components are inside here now will now be provided with values that they can use, and the values that they can use are determined by the `value` attribute right here. So in our case, that would be our store and our set store function.

This component could wrap our root `App` component, and therefore it's wrapping our entire application, and that means that any component in our application will be able to access this context value—this store. So our product page could access it, the cart page could access it, and any other component inside the app could access it. And the way it accesses it is by using a function called `useContext`, so we'll see that later.

But for now, let's set up our context to look a little bit like this. So the first thing I'm going to do is create a new folder inside `src`, and that folder is going to be called `context`. Any context files we create are going to go inside here. So new file, and we'll call this `cartContext.jsx`. Inside here, we pretty much need to do everything we just did in the Solid playground. So let me go over there, and I'm going to copy all of this stuff right here and paste it in, and we also need to import a couple of things as well—so these two things at the top. Let me grab those, and we're going to paste those in as well.

```javascript
import { createContext, useContext } from 'solid-js';
import { createStore } from 'solid-js/store';

export const cartContext = createContext();

export function CartContextProvider(props) {
    const [items, setItems] = createStore([]);

    return (
        <cartContext.Provider value={{ items, setItems }}>
            {props.children}
        </cartContext.Provider>
    );
}

export function useCartContext() {
    return useContext(cartContext);
}
```

So we're creating the cart context right here using this function `createContext` that we import, and then we create this function which is a component called `CartContextProvider`, and we're taking the props. We set up a store which is an empty array at the minute—we will add an item in that in a second—then we return a template which is the cart context provider which comes from this, and we pass a value to everything.

Now, at the minute we get an error right here, and that's because stupidly I've tried to return two values here, and they should be wrapped in an object so they're properties on an object. So now we have an `items` property on that object and a `setItems` property, which are these two things right here. So we wrap this around all the children, and we need to export these things actually. So I'll export this at the top—this `cartContext`—because we might need it in another file, and also this one. We do need this in another file because this is going to wrap our `App` component inside the `index.jsx` file.

So I think that's pretty much it for now. Let's save this and let's go to `index.jsx`, and down here in between the router and the app, let's do the `CartContextProvider`—this thing right here. That's going to import it for us, and let's put the closing tag after the app like so.

Alright, so now this app is being wrapped by this context provider, meaning it's going to have access to these values right here. So how do we do that? How do we access those values in other components inside our project? Well, the way we do this is by using a built-in function called `useContext`. So let me go to the cart page where we want to use that context, and I'm going to use that function. So we say `const` and then we destructure what we want back from the context. In our case, I want the `items` right here. So I will say `const { items } = useContext(cartContext);` and invoke that. Now we need to import that from Solid, so up here we'll say:

```javascript
import { useContext } from 'solid-js';
import { cartContext } from '../context/cartContext';
```

Okay, so inside here we need to say what context we want to use. Well, in our case, that's this context right here: the `cartContext`, and we export it so we can use it over here. So we'll say `cartContext`. We click on this to import it, and now we're getting the items back from that context.

Now, at the minute that's going to be an empty array, but we could add some kind of dummy element in here. So I could do an object, and we could do a `title` and we'll just say `"test product"`, and then we'll do a `quantity` property which is going to be how many of these we've got in the cart, and that could be `2`. Then we'll do an `id` that can be `100`—doesn't really matter—and then we'll do a `price` of the item which could be `15`, again doesn't really matter.

So now we have this product inside the `items` array. What we could do is use that product by grabbing the items and then cycling through the items down here. So I'm actually going to paste this in because we've seen this kind of code before:

```javascript
<For each={items}>
    {(item) => (
        <p>{item.title} - £{item.price} x {item.quantity}</p>
    )}
</For>
```

So we'll use this `For` component, and we'll say `each={items}`, and then for each item we fire a function and grab that item. We output a paragraph for each one where we output the `item.title`, the `item.price`, and the `item.quantity` at the end. Okay, so I'm going to save this now and see if this works. Let me go to a browser and... okay, we can see now we have that test product in the cart, and there's a quantity of two here as well. Awesome! So that's working.

However, there's a better pattern of using context in a component. Because at the minute, what we're doing is we're using this import right here—let me just cut it—and we're also using this import right here. So we're importing two things to use the context right now. What we could do instead is go back to this context file, and we could make a little helper function which we export. So let me say `export function useCartContext()` like so, and all it's going to do is return `useContext(cartContext)` like so.

So we're doing the same thing right here as we are right here. What that means is we can get rid of these imports right here, get rid of that, and then over here we need to import the `useContext` thing from Solid, so let me put that there. And what we can do now is just use this thing right here, `useCartContext`, inside the component now. So I could paste this in—in fact, what I'll do is delete some of that so that I can click on this to import it. So we're importing that one thing now, and we invoke that, and that's going to return the same things to us: `const { items } = useCartContext();`. And that's a bit easier in whatever component now that we want to use this in—we just have to import the one function. So you might see that pattern a little bit.

All right, so now we have the items, we're doing the same thing, we're going to cycle through those... yep, that works! What I'm going to do is add one more item. So let me copy that and paste it down here. We'll say test product 2, quantity 3, ID 101, and the price is 25. Save that, see if it works. I'm going to refresh... yep, we get a test product 2 as well! Awesome!

So that's how we can create a context, and now we could use that context value in any component. It's shared between the different components anywhere in the application we can use it. So in the next lesson, what we're going to do is we're going to access the context in the product page—the product details page—and use the `setItems` function to actually update this store value so we can add items to the cart!

---

## 14 - Context (Part 1)

Okay then so, in the last lesson we talked about context and we set up a new context and context provider in this context file. This `CartContextProvider` is wrapping our entire application so that any component inside it can access the store value. So we did that from the cart page and it worked, but we also want to access this store from the product details page so we can edit it and add new products to it whenever we click on the "Add to Cart" button.

So let's go to the `Product` component to do this. The first thing I want to do is create a button down here so that when we click on that button, we can add a product—that product—to the cart. So we will say "Add to Cart" inside that button. We also need to give this a class of `btn` because we added that global style in the `index.css` file, remember? And also we will say `onClick` is equal to some kind of function—we'll call that `addProduct`.

Now we need to make that function up here, so we'll say `const addProduct = () => { ... }`. It's inside here now that we need to use this thing, `setItems`. Now actually, I'm also going to get rid of these products—these dummy ones—because now we're going to start adding real products instead. So let me save that.

But yeah, we need to use this `setItems` function inside here, but we also need the `items` as well. So we need both of these values inside the `Product` component. I'll tell you why we need this shortly, but to do that, we can use this function `useCartContext`. So let me go back to the `Product` component, and up here we shall say:

```javascript
const { items, setItems } = useCartContext();
```

Click on this to import it at the top like so, and invoke it.

So what do we want to do inside this? Well, basically we want to add the new product to the array—the `items` array—and we can use `setItems` to do that. However, I want to do one more thing first: I want to check if this product already exists inside that array, because if it already exists in the array, then I don't want to add another object with the same product in it. Instead, what I would like to do is use that `quantity` property on the product and increase that instead. Does that make sense?

And that's why we grabbed this `items` thing right here, to check: "Do we currently have a product with this ID—this particular product—in this `items` array?" If we do, then just increase the quantity property by one. If we don't, then we'll just add the item to the array.

So first of all, we want to check if the product exists. So we'll say:

```javascript
const exists = items.find((p) => p.id === product().id);
```

This is just a JavaScript array method, and we fire a function for each item in the array. Each time we fire a function, we grab the product that we're currently iterating and we can do something with it. So I'm going to say inside this function, `p.id === product().id`.

So what am I doing? Well, we're trying to find if the current product which we have access to exists in this array. So we use the `find` method to do that. We fire a function for each product in this array. If we return true for that particular product, then it means it's in the array. And we're going to return true if `p.id`, which is the current product we're iterating inside this array, is equal to the ID of the product right here, because that's what we're viewing on the page.

So if this is true now, then it means that we have that product—it exists. So what I will do is say:

```javascript
if (exists) {
    setItems(
        (p) => p.id === product().id,
        'quantity',
        (q) => q + 1
    );
}
```

We just want to increase the quantity of that product. So to do that, we can say `setItems`, and we'll set it using a function whereby we get access to the previous value. Remember, first of all we need to pinpoint which position in the array that we want to update. So to do that, we will say grab the product whereby the product ID is equal to the product ID, similar to what we did here. So that's the element we want to update. Then after that, what property do we want to update? Well, it's the `quantity` property. And then after that, we want the new value, and we'll update that value using a function whereby we take the current quantity value and we add one to it—so return `q + 1`. Does that make sense?

So we're setting the items. This first argument dictates which position in the array we're updating—well, it's the one where the product IDs match. Then we're updating the quantity property, and then right here we fire a function to update that quantity property. This is the previous value of the quantity, and we're returning quantity plus one to increase it.

All right, so that's if it exists. Now, if it doesn't exist:

```javascript
else {
    setItems([...items, { ...product(), quantity: 1 }]);
}
```

Then we'll do something different, and all we want to do is add the new product in this case. So again, we'll use `setItems` to do that, and then inside here we'll do an array, and we just want the current items—so dot dot dot `items`—and then add the new one as well. So that's going to be dot dot dot `product`. We're taking the current product for this page, and then we also want a `quantity` property on that, if we can spell it, and it's going to start out at `1` because this is the first one we've added. And now that it exists, if we try to add a new one, we'll do this instead and just increase the quantity.

So that's done, I think! Let's now try this out in a browser.

I'm going to go to the home page, and I'm going to try adding some products. So let's go to this white t-shirt. Add to cart—in fact, we'll add it twice—and then let's go to the cart, and we can see we have two white t-shirts. All right! Let's try something else like a hoodie. Then we'll go to the white hoodie, then we'll go and add another black hoodie, in fact—so we should have two of those. And now we can see two black hoodies, two white t-shirts, and also one white hoodie.

Awesome! So this is all working. Cool!

---

## 14 - Context (Part 2)

All right then gang, so in this lesson I want to talk about derived values, which is another way of saying computed values. And derived values are basically values that depend on other signals. For example, I've got a signal here which is storing a count, and that's going to increase by one every time I click on this button. Now I'm also outputting the double of whatever the count currently is right here, and this is what's known as a derived value because it's derived from some of the signal value—it depends on it.

The way we create these derived values is by wrapping them in a function, and because we use the count signal inside this function, Solid knows to rerun this when the count changes to update the return value of this double function, and therefore we see that update over here as the count updates. So derived values are just functions that return a value that depend on the value of other signals. And also, you can have derived values which use store values as well, and the principle is exactly the same—we just make a function that returns a value based on some other store property value. So that's the basics of derived values, now let's put this into action.

Okay, so back in our project, what I'd like to do is show how many items are currently in the cart. Now if we think about it, we're not actually storing that number explicitly anywhere because if we go to our context, then it's just an array of products. Now each product has a quantity property so we can add all those up, which is what we're going to do, but there's no actual value directly that we can access that says how many items are in it. So this is going to have to be a derived value.

Let's go to the home page because that is where the header is, isn't it? No it's not, sorry—it's in the app page of the `App` component. So this is the header right here and we have the cart right here, so I want to show just here in parentheses how many products we have in the cart. To do that, we're going to have to use the cart context because we need access to all the items inside it. So let's do that. We'll say:

```javascript
const { items } = useCartContext();
```

Hit enter to import that right here so now we have the items. Now we need to create the derived value, which is a function. So we say `const quantity` and set that equal to a function, and inside here we just return a value. Now that's just going to be one number. Now in order to work this out, we have to cycle through each item in this array, tot up how many we have in total using that quantity property, and then just return a single number. So what I'm going to do is paste something in right here and then explain it:

```javascript
const quantity = () => {
    return items.reduce((acc, item) => {
        return acc + item.quantity;
    }, 0);
};
```

So we're returning a value, and we're taking the items and we're using the `reduce` method on it. The `reduce` method basically just cycles through an array, looks at all of the different values in that array, and we can reduce everything into one single value essentially. Now the value we're reducing to is going to be a number, so it fires this function right here for each item in the array.

The second argument is the accumulator, so this is the value we're reducing to, and it starts off at zero. So each time we fire this function, we get access to the current value of the accumulator but also the current item in the items—so it's going to start off as the first item, then the second, and the third and so forth. Now each time we fire this function, we return a value, and that return value becomes the accumulator for the next iteration. Does that make sense?

And then after all iterations—after we've gone through every item in the array—whatever this is, is the value this returns. So we take the current accumulator, which starts off at zero, and then the current product and look at the quantity of that and add them together. So zero plus the quantity of the first product—so that might be two—so then this becomes two for the next iteration. Then we cycle on to the next product and we say this is two now, and the quantity of the current product—the second one—could be four. So we take two and we add four and it becomes six, and so forth. So by the end of it, we're going to have a number, and that's the amount of items inside the cart.

All right, so hope that makes sense. Now we can use that down here, so inside curly braces we can say `quantity` and invoke him: `{quantity()}`. Save that and come over to the browser, and we can see we have five items in the cart. Well we do—two plus two plus one is five. And if we go to another product and start adding them: six, seven, eight... let's try something else, add to cart: 9, 10, etc. So this is working!

I'm also going to do another derived value inside the cart page, which is going to be the total price, and that's based on all of these items right here. So let's go back to the cart page to do this. We already have access to the items right here, so we just need to make that derived value, which is a function. I'm going to call it `total`, and we set that equal to an arrow function:

```javascript
const total = () => {
    return items.reduce((acc, item) => {
        return acc + item.quantity * item.price;
    }, 0);
};
```

Inside here we need to return the total amount that this is going to cost—so 2 times 12 plus 2 times 21 plus 21, etc. So what I'm going to do again is just paste something in, and we're using the `reduce` function again on the items to cycle through them. And this time, we're taking the accumulator and we're adding this thing each time around: the product quantity times the product price. So in this case it would be 2 times 12, and then we add that to 2 times 21, then we add all that to 1 times 21, etc., until we've done them all and then we have a figure for the total amount.

Now we can output that right down here at the bottom, and I'm just going to copy this from my repo because there's lots of Tailwind classes in it:

```javascript
<p class="mt-8 text-right p-4 border-t border-gray-200 font-bold">
    Total cart price: £{total()}
</p>
```

So we have a paragraph tag with some margin, padding, border, and font bold applied to it, and we say the total cart price is the `total` right here, and then a pound sign just before that. So this grabs this value here, and remember the whole idea of these derived values is that they update whenever the items change, so it's always going to be a fresh value. So let's save this and try it out, and we can see the total cart price right here: 147. Let's add something—let's take a look at this, it's 12 so it should become 159. Yep, and it does!

Awesome! So that, my friends, is derived values.

---

## 15 - Derived Values

All right then gang, so we're reaching the end of the project now, but there's one more thing I want to do and that's to add a little message right here when we click on the "Add to Cart" button to say, "Yep, we've just added this product to the cart." And also, maybe I want to disable this button for a second or two when we're adding to the cart so we can't spam click this over and over.

So, what we'll do is go to the `Product` component, and right here we're adding a product, right? So, it's at this point that I want to do those two things—I want to show the message and maybe disable the button. Now, to do this we're going to use a signal. So, let me create that signal right about here. We'll say `const [adding, setAdding] = createSignal(false);` like so, and the initial value for that is going to be `false`. So, the idea being that this is going to be changed to true when we add a product, just for about two seconds, okay?

So, I need to make sure we're importing `createSignal`. Like so, and that comes from `solid-js`:

```javascript
import { createSignal } from 'solid-js';
```

Okay, so now inside `addProduct`, what I could do is I could set adding to be true because we're adding a product, and then I will use a `setTimeout` to fire a function, and that function is going to fire after two seconds—so 2,000 milliseconds. And all we're going to do inside this function is set adding to be false again:

```javascript
const addProduct = () => {
    setAdding(true);
    setTimeout(() => {
        setAdding(false);
    }, 2000);
    
    // existing add to cart logic...
};
```

So, basically every time we add a product, it becomes true for two seconds and then it becomes false again. Okay?

So, now we can update the UI down here dependent on that value. So, there's two things I wanted to do like I said. So, first of all, I want to make the button disabled while `adding` is true for those two seconds. So, `disabled={adding()}` like so.

And then after the button, I want to conditionally output some kind of message. So, I only want to show this message when `adding` is true. Now, to do that we can use the `Show` component. So, let me paste this in and we say `Show when={adding()}`:

```javascript
<button disabled={adding()} onClick={addProduct} class="btn">
    Add to Cart
</button>

<Show when={adding()}>
    <div class="m-2 p-2 border-amber-500 border-2 rounded inline-block">
        {product().title} was added to the cart!
    </div>
</Show>
```

So, when it's true, after we've just clicked on the button for two seconds, we show this `div` right here with these styles. So, we give it margin, padding, border amber, border two, rounded, inline block, and we show the title of the product and we say it was added to the cart. So, this is going to show for two seconds next to the button when we click the button, but then when `adding` becomes false again after two seconds, it's not going to show anymore. All right?

So, let's cross our fingers, hope this works. I'm going to add to cart and we can see this message right here for two seconds. And also, if I click on this, it becomes disabled for two seconds as well. You can tell because of the icon. You could style the disabled state a little better if you wanted to, but you can tell because the icon's an arrow while it's disabled and not the pointer.

All right? All right then gang, so that's the project pretty much complete and that's also the tutorial series complete as well. There are other features you can add to the site if you want to practice using Solid a little bit more. For example, you could add a delete button next to each item to delete those from the cart, or you could add a quantity input on the product details page to let users add more than one of a product at a time. So, definitely try adding those features yourself if you want a bit more practice.

But also, I want to show you something really quickly called SolidStart as well. And this is something I really want to make a tutorial about in the future. It's still in alpha at the moment, but when we do get a stable release, I definitely will make a course about it. So, SolidStart is essentially to Solid what Next is to React or what Nuxt is to Vue. It's a meta-framework built on top of Solid that implements server-side rendering out of the box, static site generation if that's what you want, component-based routing, API routes, etc. So, it looks really exciting and it's definitely something I'm looking forward to working with a little bit more. And like I said, when we get a stable release, I will hopefully be making a new course all about that as well. So, keep your eyes peeled.

So then my friends, I really, really hope you enjoyed this series and you learned something along the way. If you did, please, please, please, don't forget to share, subscribe, and like. That really means a lot.

And if you want to access all of my YouTube courses without adverts, also get access to premium courses and early access courses as well, you can do at netninja.dev. You can sign up for Net Ninja Pro, which is just $9 a month and also half price for the first month with this promo code right here. And for that, like I said, you get access to every course without adverts—without YouTube adverts. You also get access to exclusive courses not found anywhere else. You get access to my premium courses on Udemy and also early access to all of my YouTube courses as well. So, the link to this page to sign up is going to be down below.

Again, I really hope you enjoyed this series and I'm going to see you in the very next one.

---

## 16 - Final Touches and SolidStart Preview

All right then gang, so we're reaching the end of the project now, but there's one more thing I want to do and that's to add a little message right here when we click on the "Add to Cart" button to say, "Yep, we've just added this product to the cart." And also, maybe I want to disable this button for a second or two when we're adding to the cart so we can't spam click this over and over.

So, what we'll do is go to the `Product` component, and right here we're adding a product, right? So, it's at this point that I want to do those two things—I want to show the message and maybe disable the button. Now, to do this we're going to use a signal. So, let me create that signal right about here. We'll say `const [adding, setAdding] = createSignal(false);` like so, and the initial value for that is going to be `false`. So, the idea being that this is going to be changed to true when we add a product, just for about two seconds, okay?

So, I need to make sure we're importing `createSignal`. Like so, and that comes from `solid-js`:

```javascript
import { createSignal } from 'solid-js';
```

Okay, so now inside `addProduct`, what I could do is I could set adding to be true because we're adding a product, and then I will use a `setTimeout` to fire a function, and that function is going to fire after two seconds—so 2,000 milliseconds. And all we're going to do inside this function is set adding to be false again:

```javascript
const addProduct = () => {
    setAdding(true);
    setTimeout(() => {
        setAdding(false);
    }, 2000);
    
    // existing add to cart logic...
};
```

So, basically every time we add a product, it becomes true for two seconds and then it becomes false again. Okay?

So, now we can update the UI down here dependent on that value. So, there's two things I wanted to do like I said. So, first of all, I want to make the button disabled while `adding` is true for those two seconds. So, `disabled={adding()}` like so.

And then after the button, I want to conditionally output some kind of message. So, I only want to show this message when `adding` is true. Now, to do that we can use the `Show` component. So, let me paste this in and we say `Show when={adding()}`:

```javascript
<button disabled={adding()} onClick={addProduct} class="btn">
    Add to Cart
</button>

<Show when={adding()}>
    <div class="m-2 p-2 border-amber-500 border-2 rounded inline-block">
        {product().title} was added to the cart!
    </div>
</Show>
```

So, when it's true, after we've just clicked on the button for two seconds, we show this `div` right here with these styles. So, we give it margin, padding, border amber, border two, rounded, inline block, and we show the title of the product and we say it was added to the cart. So, this is going to show for two seconds next to the button when we click the button, but then when `adding` becomes false again after two seconds, it's not going to show anymore. All right?

So, let's cross our fingers, hope this works. I'm going to add to cart and we can see this message right here for two seconds. And also, if I click on this, it becomes disabled for two seconds as well. You can tell because of the icon. You could style the disabled state a little better if you wanted to, but you can tell because the icon's an arrow while it's disabled and not the pointer.

All right? All right then gang, so that's the project pretty much complete and that's also the tutorial series complete as well. There are other features you can add to the site if you want to practice using Solid a little bit more. For example, you could add a delete button next to each item to delete those from the cart, or you could add a quantity input on the product details page to let users add more than one of a product at a time. So, definitely try adding those features yourself if you want a bit more practice.

But also, I want to show you something really quickly called SolidStart as well. And this is something I really want to make a tutorial about in the future. It's still in alpha at the moment, but when we do get a stable release, I definitely will make a course about it. So, SolidStart is essentially to Solid what Next is to React or what Nuxt is to Vue. It's a meta-framework built on top of Solid that implements server-side rendering out of the box, static site generation if that's what you want, component-based routing, API routes, etc. So, it looks really exciting and it's definitely something I'm looking forward to working with a little bit more. And like I said, when we get a stable release, I will hopefully be making a new course all about that as well. So, keep your eyes peeled.

So then my friends, I really, really hope you enjoyed this series and you learned something along the way. If you did, please, please, please, don't forget to share, subscribe, and like. That really means a lot.

And if you want to access all of my YouTube courses without adverts, also get access to premium courses and early access courses as well, you can do at netninja.dev. You can sign up for Net Ninja Pro, which is just $9 a month and also half price for the first month with this promo code right here. And for that, like I said, you get access to every course without adverts—without YouTube adverts. You also get access to exclusive courses not found anywhere else. You get access to my premium courses on Udemy and also early access to all of my YouTube courses as well. So, the link to this page to sign up is going to be down below.

Again, I really hope you enjoyed this series and I'm going to see you in the very next one.
