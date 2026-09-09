# Fireship Shorts

## Five Essential Linux Command-Line Tips

This cooking trick recently changed my life: if you just drop an egg to crack it instead of tapping it while holding it, you'll never get shells in the result. Mind-blowing. But now, here are five Linux command tricks that will change your life if you're a programmer.

1. Use `mkdir` to create multiple combinations of folders by surrounding the path with segments and braces.

```bash
mkdir -p project/{src,dist,tests}/{components,utils,styles}
```

1. Now, `cd` into a deeply nested path and instead of using `cd ..` a bunch of times, use `cd -` to go back where you started instead.

```bash
cd /very/long/path/to/project/src/components
## do some work
cd -  ## instantly returns to previous directory
```

1. Now I want to create 100 files that could take all day unless you know how to run `touch` with a range of numbers and braces.

```bash
touch file{1..100}.txt
```

1. One of these files is a log file that's constantly changing. I can read the end of that file with `tail`, but instead of constantly rerunning the command, I can use `-f` to follow changes and automatically get updates in real time.

```bash
tail -f app.log
```

1. Pretty cool, but if you already forgot all these tricks, just run `history 5` to print out your last five commands.

```bash
history 5
```

---

## Seven Common Website Features with Negative User Impact

Every modern website needs seven features:

1. Legally, you need the user to accept cookies to exploit their privacy for advertisers. Provide multiple options to make this as confusing as possible.

2. Use the Geolocation API to request their location so we know exactly where they live and where they're going.

```javascript
navigator.geolocation.getCurrentPosition(position => {
    console.log(position.coords.latitude, position.coords.longitude);
});
```

1. Get permission for push notifications because who doesn't love getting unsolicited notifications from some random website?

2. Launch an obnoxiously animated modal window to harvest their email for the newsletter.

3. Auto-play a video but make sure to disable the controls so it can only be stopped by a skilled JavaScript programmer.

```html
<video autoplay muted loop controls="false">
    <source src="annoying.mp4" type="video/mp4">
</video>
```

1. This user might be a bot, so let's verify them with an impossible CAPTCHA.

2. At this point, the user might try to leave. To prevent this and still get a conversion, disable the back button, launch a pop-up that says the user has violated the government, and provide a link to your Bitcoin address to resolve for a nominal fee.

---

## Correct Pronunciations of Common Linux Terms

GNU is actually pronounced "guh-NOO" like the animal. GNOME also takes a hard G: "guh-NOME." It's not "Ubuntu" like a sandwich but "Oo-BOON-too" like the Zulu word for kindness. Debian is actually "DEB-ee-an" based on the names Deborah and Ian. Don't say "metis" like a pirate, say "mate" like the tea. It's not "Zeus" like the doctor, instead it's pronounced "Susa." And finally, the `sudo` command actually means "super user do," and that makes "soo-doo" the proper way to say it. Now like, comment, and subscribe if you want to see more shorts on this channel.

---

## A Day in the Life of a Prompt Engineer

Hey guys, my name is Jeff and welcome to a day in the life of a 25-year-old prompt engineer making 369k total comp here in beautiful San Francisco.

I do my daily standup and today is pretty chill. I'll be building seven web apps, three iOS apps, 22 new JavaScript frameworks, a custom compiler, and a new operating system.

**Kell**: To build our first web app, we prompt the image AI for some design files which look amazing. I then prompt Copilot (formerly known as Copilot) to bang out all the code for it. It also needs some content, so we prompt the chat AI to write some articles. Then for e-commerce, we generate some realistic-looking humans to model the product. The whole process took about 4 minutes, so now we can prompt the accounting AI to invoice the client for $770,000.

Next, I go to lunch on the perch and have a pretentious salad which is so yummy. When I look down at the city below, I see a tent city filled with former software engineers which is so sad, so I prompt my AR glasses to remove them from the scene.

Uh, hey guys quick update — I just got laid off. Apparently, the AI learned how to prompt itself, so I had to downsize to this $2500 a month studio.

---

## Error Handling with Async/Await and Try-Catch

`async/await` feels like heaven because it avoids the callback hell or pyramid of doom by writing asynchronous code in a clean line-by-line format. That is, until error handling comes into play because you end up with the try-catch tower of terror. All your beautiful one-liners magically expand to at least five lines of code:

```javascript
async function getData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Something went wrong:', error);
    }
}
```

If you find yourself here, the easy way out is to append the `.catch()` method to the end of each promise:

```javascript
fetch('/api/data')
    .then(res => res.json())
    .catch(err => console.error(err));
```

Better, but that can still get repetitive. Another option is to create a function that implements one try-catch to replace all the others. It first resolves the promise then returns an array where the first element is the data and the second element is an error. But if there's an error, then the data is `null` and the error is defined:

```javascript
async function safePromise(promise) {
    try {
        const data = await promise;
        return [data, null];
    } catch (error) {
        return [null, error];
    }
}
```

Now when you call this function in your code, you can destructure it to get a clean one-liner with error handling:

```javascript
const [data, error] = await safePromise(fetch('/api/data'));
if (error) {
    console.error('Oops:', error);
} else {
    console.log('Success:', data);
}
```

Or use a regular `if` statement if you want to do something else with the error.

---

## Generating User Avatars with DiceBear

When a new user signs up for your app, you could assign them with the same grayed-out default avatar that everybody else gets. But humans like to feel special. You are my friend, you are special.

One option is to generate a random abstract pattern. Or better yet, if you know their name, use their initials and a random background color. Or you might bring things to life with a random robot or monster character. Or if you know gender, draw some random pixel art for that human.

Looks awesome, but how do I even program something like that? The answer is: you don't. There's a free and open-source tool called **DiceBear** that's already done all the hard work for you. Just give it a theme and string as a random seed, and it will return you with an awesome and unique avatar for every user in your app.

```javascript
// Example: generating an avatar with DiceBear
const seed = user.email || user.id;
const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
```

---

## Understanding Big O Notation with a Card Deck Analogy

If you want to get a job as a programmer, you need to know Big O.

Imagine you have a shuffled deck of cards. If you want to pop one card off the stack, that's extremely fast — **O(1)** or constant time.

But if you then want to count the cards, you'll need to loop over the entire deck, resulting in **O(n)** or linear time.

But now let's imagine we need to sort the deck in perfect order. That's going to require a strategy or algorithm like bubble sort, where we loop over the deck repeatedly and swap out adjacent cards until the entire thing is perfectly sorted. Worst case, we loop over it 52 times, giving us **O(n²)** or quadratic time.

Alternatively, if you're stupid, you could throw the cards up in the air and hope that they land perfectly sorted on the ground. That's called BOGO sort and gives you **O(n!)** — the worst possible time complexity.

But now we want to find the eight of hearts in the sorted deck. Instead of looping through every card, you could do a binary search by splitting the deck in the middle. If the shown card is greater than nine, go left; otherwise, go right. Continue that process to cut your work in half after every step, thus giving you **O(log n)** or logarithmic time.

```javascript
// Binary search implementation
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

---

## Implementing a Payment Reminder Script in JavaScript

I built this beautiful website, deployed it, then my client mysteriously vanished without paying the bill. I tried calling the police, but they didn't know what a JavaScript was.

Luckily, I'm a developer with a very particular set of skills — skills I've acquired over a very long career, skills that make me a nightmare for people like you.

Before I deployed, I wrote a JavaScript poison pill — a script that checks my API for the payment status, and each day it's past due, it subtracts `0.01` from the `opacity` on the `body` tag. At first, you barely notice, but each day the website fades out just a little bit. By 100 days, it's gone completely, and the content is replaced with a friendly payment reminder.

```javascript
// The poison pill
async function checkPaymentStatus() {
    const response = await fetch('/api/payment-status');
    const { daysPastDue } = await response.json();
    const opacity = Math.max(0, 1 - (daysPastDue * 0.01));
    document.body.style.opacity = opacity;
    
    if (opacity === 0) {
        document.body.innerHTML = '<h1>Please pay your invoice 💰</h1>';
    }
}

setInterval(checkPaymentStatus, 86400000); // Check daily
```

---

## Database Sharding Explained

Databases can scale up in two ways. Vertically means the database lives on a single physical machine and is given more CPU cores and RAM to handle more traffic and throughput. The problem is that a machine can only get so big.

The most high-traffic apps in the world often use NoSQL databases like Redis and Cassandra that can scale horizontally with **sharding**. Data is distributed across multiple machines that can handle read/write operations in parallel, closer to the end user.

What's confusing though is that it's still possible for a database to completely fill its pants, which is referred to in the industry as **database sharting**.

---

## Creating Hand-Drawn SVG Animations

SVGs are cool, but even cooler when they look like they're being drawn in real time.

**Step 1:** Create an SVG path that is styled with a stroke and then export it to your HTML. Then add an `id` to the path you want to animate.

**Step 2:** Add a dash to the stroke using the `stroke-dasharray` property, but make the dash the same length as the path itself. You can get the exact length of the path by opening up the SVG in the browser, then grab the path with the `id` and call `getTotalLength()`.

**Step 3:** Make the dash invisible by moving it or offsetting it by the same length using `stroke-dashoffset`.

**Step 4:** Create a keyframes animation that animates the `stroke-dashoffset` back to zero. Assign it to the path and make sure the `fill-mode` is `forwards` so that it ends with the fully drawn SVG.

```css
@keyframes draw {
    to {
        stroke-dashoffset: 0;
    }
}

.path {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    animation: draw 2s ease forwards;
}
```

And that is how a professional web developer signs their name.

---

## The Full-Stack Development Abstraction Layers

If you build a website in 2021, you'll likely use a framework like React, Angular, or Vue. The actual code will be written with something like TypeScript or Babel, which itself is an abstraction on top of JavaScript or ECMAScript.

That code needs to run somewhere like a browser or Node.js, which are runtimes that rely on a JavaScript engine like V8 to create an Abstract Syntax Tree and compile machine code, which is a set of instructions that can be executed directly by the CPU.

The CPU uses a bunch of logic gates to compute things and manage memory, which are formed by transistors that use electrical signals to represent ones and zeros, which is made possible by the laws of quantum mechanics, which is perceived through something we don't understand at all: human consciousness.

---

## Introduction to Grep

There's a reason `grep` is installed on every Linux distro and was copied on Windows PowerShell with `findstr` (which is honestly a much better name), because `grep` is all about finding strings across multiple files.

Let's imagine you're being spied on by the CIA and you need to quickly delete all those files referencing the Apollo Moon missions. `grep` can help you by taking a string or regex pattern followed by a file name, then return all the lines that contain that text.

```bash
grep "Apollo" mission_files.txt
```

Use the `-n` flag to also print the line number:

```bash
grep -n "Apollo" mission_files.txt
```

Or use `-v` to invert it and show all the lines without that text:

```bash
grep -v "Apollo" mission_files.txt
```

Use `-r` to search an entire directory:

```bash
grep -r "Apollo" /var/log/
```

It also acts as a filter when piped into other commands like `ls`:

```bash
ls -la | grep ".log"
```

But if the feds have already busted down your door and shot your dog, it's too late. You should have watched a video about `sed` or `awk`, which are similar tools that also support find and replace.

---

## Efficient HTML Authoring with Emmet

HTML is my favorite language for programming website documents, but writing it by hand is no fun. If you want to go fast, there's a tool called **Emmet** that's built into VS Code and is like snippets on steroids.

`!` + `Tab` — and we've got a basic HTML page.

`Ctrl + G` to go to line 10. Type the name of any element followed by a period and a class, or a hash to add an `id`. Hit `Tab` to expand.

Don't touch the mouse yet. Hit `Ctrl + Enter` for a new line.

This time I want a `header` plus a sibling `article` element. In that `article`, I want an unordered list that contains a list item. No, 5 list items. And I want to put some dummy text in each one.

```html
header+article>ul>li*5>lorem
```

Amazing! But oh no, I forgot something. I'll just use the "Balance Outward" command to select the next parent element, then use "Wrap with Abbreviation" to include the element that I forgot.

---

## How Big Is a Yottabyte?

In the year 1956, the cutting-edge IBM 350 could store about 3.5 megabytes of data — or one photo from your iPhone. But today, you can fit about 200,000 photos on a terabyte, the size of your thumbnail.

Now multiply that by 1,000 to get a petabyte, which takes up about one slot on a server rack. Get yourself a thousand of these, and now you have one exabyte — about the size of a small data center.

A thousand of those, and now we're talking about zettabytes. All human activity generates about one of these every three days. Multiply that by a thousand to get a yottabyte, which is big enough to store all the information ever produced by humans since the dawn of man.

---

## Simulating Flocking Behavior with the Boid Algorithm

Just look at this block of birds, it's so majestic. But how do they all fly together in unison like that? It's not magic — it's an algorithm built into nature, and we can easily reproduce it in computers by programming three simple rules.

Imagine we work for the government's top-secret bird program, but currently the birds fly around randomly. Our algorithm needs a rule for **separation** that tells the bird not to run into its flock mates.

Still too random. Now let's write a rule for **alignment** that tells each bird to steer towards the average heading of the flock. Now they move together in a straight line.

But if we add one more rule for **cohesion** that tells them to steer towards the average center of mass, we get these cool patterns that simulate flocking behavior in nature. Congratulations, you just implemented Boid's algorithm.

```javascript
// Simplified Boid algorithm
class Boid {
    separation(boids) {
        // Steer away from nearby boids
    }
    
    alignment(boids) {
        // Steer towards average heading
    }
    
    cohesion(boids) {
        // Steer towards average position
    }
}
```

---

## Avoiding Console.log in Production

As JavaScript developers, we often make prolific use of `console.log()` to get our code working. Everybody's doing it, but that's not exactly something we like to brag about. More cultured back-end developers who print to the standard output might laugh at you for using a silly debugging toy like `console.log`.

Luckily, there are two ways to avoid `console.log` shaming.

**Option 1:** In ESLint, you can use the `no-console` rule to warn you before this pointless code ends up embarrassing you in production.

```json
// .eslintrc.json
{
    "rules": {
        "no-console": "warn"
    }
}
```

**Option 2:** Replace `console.log`s with log points in VS Code. Right-click next to a line number, choose "Add Log Point," add your message, and use braces `{}` to add expressions or variables from your code. Now run it in a debugger, and you get all the benefits of `console.log` without the code.

---

## Detecting Memory Leaks in JavaScript Applications

Are you a webmaster with a slow, janky, or frozen website? It sounds like you might have a memory leak.

You see, normally a JavaScript app allocates memory to the heap, uses it, then disposes of it automatically with the garbage collector. But if your code references objects that are no longer needed, then the garbage collector can't do its job.

Go to the Performance panel in Chrome DevTools and hit record as you use your website. It records CPU usage, frames per second, and takes a bunch of screenshots along the way. But we're interested in this blue line which shows the amount of memory in the heap. If it goes up, up, and up, you may want to go to the Memory tab in Chrome, record a heap snapshot, and inspect the actual values in it. That's how you find a memory leak. Now it's up to you to fix it.

---

## Exposing Localhost to the Internet with Tunnels

I built a really cool website. To see it, you can visit `http://localhost:3000`. The only problem is that URL only works on my local computer.

I could go out and buy a domain name, web server, and SSL certificate, then figure out how to get my code to work on the internet. But what if I just want to share a quick preview of this website with a friend, or maybe test a service worker over HTTPS?

That's where tunnels come in. You can use free tools like **ngrok** or **Cloudflare Tunnels** to set up a secure but temporary connection between your `localhost` and the internet.

```bash
## Cloudflare Tunnel example
cloudflared tunnel --url http://localhost:3000
```

Just download the Cloudflare Tunnel CLI tool, run the tunnel command, and point it to the localhost port you want to serve, and it will spit out a URL where now anybody can view your `localhost` on the internet.

---

## A Developer's Reflection on Their Development Environment

Um, I just realized I wrote some Microsoft TypeScript code using Microsoft VS Code along with a few Microsoft npm packages. When I was done, I uploaded that code to Microsoft GitHub, which automatically built and deployed that code to Microsoft Azure.

I use Arch, by the way, in the Windows Subsystem for Linux.

"It's not your fault."

Don't [**] with me, alright. Don't [**] you. It's not your fault.

---

## JPG vs. PNG vs. WEBP vs. GIF vs. SVG

JPEG, PNG, WebP, GIF, and SVG — what's the difference between these image formats? Let's simplify the equation by separating the raster formats from the vector formats.

A **raster** or bitmap is like a grid of pixels, best suited for complex pictures like the ones you take on your camera. But they require lots of memory at high resolution and lose their clarity when scaled up.

**JPEG** and **PNG** are the OGs from the '90s. JPEG is smaller because it doesn't support transparency and uses lossy compression, while PNG has transparency with lossless compression. **GIF** (not "JIF") is similar but can also combine frames to make animations. **WebP** is a new format from Google that has the best of all worlds with smaller, transparent, animatable images.

On the other side, we have **vector** image formats that are good for flat graphics like logos and icons because they use geometry and code to represent the image, which means it can be scaled to any size without losing resolution — hence the name Scalable Vector Graphics.

---

## JavaScript Variable Declaration: var vs. let

Let's play "Does Your Code Suck?" — JavaScript Variables Edition.

One of these code examples does something annoyingly weird. Can you tell which one?

```javascript
// Example 1
console.log(x); // ReferenceError
let x = 5;
```

```javascript
// Example 2
console.log(y); // undefined
var y = 5;
```

Nope, you're wrong. It's the bottom one. The code with `var` doesn't throw an error, but that's actually why it sucks. Variables with `var` get hoisted to the top of their scope by the JavaScript engine. However, only the declaration is hoisted, not the value assigned to it, which means this confusingly logs out `undefined`. In a large codebase, that can be a nightmare to debug.

`let`, on the other hand, can only be accessed after the declaration. Everything above it is called the Temporal Dead Zone, so what we get is a nice clear error that can be easily debugged.

---

## Meta's Segment Anything Model (SAM)

New AI model named SAM from Meta just dropped. It stands for **Segment Anything Model** and is capable of outlining objects in an image in just 50 milliseconds. It was trained on a massive dataset of 1 billion image masks.

But what makes it unique is that it's **promptable**. A user can provide foreground/background points, a bounding box, or just freeform text to determine which objects to segment.

This is huge because it will make extracting objects from images much easier, and even for lifting them into 3D in the near future. When we all have VR headsets surgically attached to our faces, this tech could quickly identify undesirable objects like ugly faces, then use generative image models to beautify them in real time. Or when walking down the streets of San Francisco, homeless people could be easily erased from the landscape, thus making the world a better place.

---

## Re-enabling Paste Events in Browsers

One of the most annoying things in the world is when you go to a website and the developer has disabled paste because they think you're too stupid to copy the right password or the right routing and account numbers from your bank.

You can stand up to this tyranny by writing a function that captures the `paste` event and stops immediate propagation. This ensures that other event listeners — like the one the developer wrote to prevent paste — will not be called.

```javascript
// Take the power back
document.addEventListener('paste', function(e) {
    e.stopImmediatePropagation();
    return true;
}, true);
```

Now take this untrusted code you just learned from some guy on the internet, run it in the browser console, and take the power back.

---

## Infinite Loop Demonstration

CPU goes brrrrr.

I opened this project from last year which contains code that I'm embarrassed to say I even wrote. What's weird though is that I left this comment that says: "Jeff, do not run this code under any circumcisions." I think that's a typo though.

It looks like just a regular `for` loop, although it is missing any control expressions. But under no circumstances do I listen to code comments. Talk to the hand.

```javascript
// Jeff, do not run this code under any circumcisions
for (;;) {
    console.log("CPU goes brrrrr");
}
```

Here's what happens when I run it: the terminal freezes up and...

---

## The Debugging Process: From Frustration to Success

So I'm coding along just fine, then out of nowhere this error comes up. Man, I hate programming.

I know I should have written a test first, but it's too late now. I could try to fix my code, but I have no idea what I'm doing. Let's just Google it. Zero results. This is bad. Really bad.

I could ask on Stack Overflow, but I'll probably get downvoted into a deep depression. Maybe there's some kind of Udemy course or a hundred-second video about it. Maybe I should have gotten that computer science degree. Maybe I'm just not cut out for this. Nobody likes me. Why do I even exist?

Wait a second... I think... I think it's working again.

Man, I'm a genius. I love programming.

---

## CSS Overview Tool in Chrome DevTools

Have you ever landed on an ugly website and wondered what their designers were thinking? "He's so ugly, I love him."

Chrome has an experimental feature called **CSS Overview**. Enable it from the DevTools settings, then click the button to run it. It breaks down the color palette and will even point out contrast issues. It also links you to the CSS for every font style and media query, and it even breaks down unused declarations — aka useless styles that have no effect on the elements they're applied to.

Nice. This tip has been made possible by viewers like you. Thanks for watching.

---

## Turing Completeness Explained

About 100 years ago, people got sick of doing math by hand. In 1936, a guy named Alan Turing came up with a concept he called an "automatic machine."

Imagine an infinitely long piece of tape, then divided up into cells that can hold a one or zero. That tape runs through a machine that can read or write the data in one cell at a time. A machine like this can support loops and conditional branching, which in theory is all you need to build any app or solve any computational problem — as long as you have enough memory, that is.

You would be considered **Turing complete** if you can simulate this machine. All modern programming languages make the cut, but your pocket calculator does not. And I apologize if this offends anybody, but HTML combined with CSS does.

---

## The Rise of AI-Generated Content and Deepfakes

I was in a virtual meeting yesterday, and this dude would not stop making eye contact with me. It was creepy, but also fake. He used NVIDIA's new Eye Contact AI.

I was reading up about it on CNET, then found out that ChatGPT replaced human authors there months ago, and nobody even noticed. This made me depressed, so I cuddled my Mofflin artificial pet to get some fake emotional gratification.

I then went to my local art gallery, but I only found artificial art generated by Midjourney — like this Bob Ross piece, minus the happy little accidents.

When I got back to my sleeping pod, I was hungry, so I pushed a button to generate some nutrient paste formulated for my body based on biofeedback from my Neuralink.

Finally, I settled down with my VR headset to watch Mission Impossible 23, but realize Tom Cruise actually died 42 years ago and we just keep deepfaking him thanks to FaceSwap on GitHub.

---

## Using 3D View in Browser DevTools for Debugging

If you're an HTML programmer, you've likely seen crazy nested code like this. Ugly code is one thing, but the real problem is that your UI disappeared because you've got a bunch of other junk stacked on top of it.

This might make you want to gouge your eyes out, but luckily there's a better approach. First, find **3D View** in your browser DevTools. You see, the browser needs to go through multiple steps to turn your code into actual pixels on the screen. The composite view will visualize how these steps take place in 3D, which is super useful for debugging animations.

But when something doesn't show up in the DOM, the typical solution is to increase the `z-index` until it shows up. But don't do that blind, because in 3D View we can visualize the `z-index` of every single element.

And finally, **DOM Mode** allows us to visualize HTML hell. It creates a heatmap that shows how all the elements are nested, and you can even customize the colors. The more complex the result, the more it means your website sucks.

Pretty awesome, but to use 3D View there's just one catch: it's only available in Microsoft Edge.

---

## Reverse Engineering CSS Animations

The best way to convince your friends you're a good web developer is to put fancy animations on your homepage. And the best way to do that is to reverse engineer other websites — like this animated loading sequence on the Gatsby home page.

Open Chrome DevTools, then hit `Ctrl+P` to bring up the **Animation panel**. It automatically records every CSS animation on the page, allowing you to visualize and modify the keyframes.

Now double-click to highlight an element in the DOM. If necessary, you can right-click and force its state if it's a hover animation. Now go to the Styles tab and play around with the CSS code.

Then animate like a pro by using your mouse to do a right-click, copy, then go into your project and do a right-click, paste.

---

## The PATH Environment Variable

When you run a command like `cat` from the terminal, it just works. But when you try to run `dog`, it says "command not found."

That's because your file system is like a big maze. The `PATH` environment variable is like a map that tells your computer where to find the binaries that actually execute these commands.

In Linux, print the `PATH` by putting a dollar sign in front of it:

```bash
echo $PATH
```

Notice how it contains a bunch of directories separated by colons. When you enter a command, the computer will search through these directories, then run the first binary it finds with a matching name.

If the command is not found, you may need to update your `PATH` by concatenating a new directory to it:

```bash
export PATH=$PATH:/new/directory
```

---

## A Brief History of Web Development Frameworks

- **1990:** HTML is invented.
- **1994:** CSS invented to fix HTML.
- **1995:** JavaScript invented to fix HTML and CSS.
- **2006:** jQuery invented to fix JavaScript.
- **2010:** AngularJS invented to fix jQuery.
- **2013:** React invented to fix AngularJS.
- **2014:** Vue invented to fix React and Angular.
- **2016:** Angular 2 invented to fix Angular.
- **2017:** WebAssembly invented to fix this madness.
- **2019:** Svelte invented to fix React, Angular, and Vue. React Hooks invented to fix React.
- **2020:** Vue Composition invented to fix React Hooks. Solid invented to fix React, Angular, Svelte, and Vue. HTMX invented to fix React, Angular, Svelte, Vue, and Solid.
- **2021:** React Suspense invented to fix React again.
- **2023:** Svelte Runes invented to fix Svelte.
- **2024:** jQuery is still used on 75% of websites. 75% of websites.

---

## CrowdStrike and the Parody Website Incident

You guys remember that time CrowdStrike pushed a prod on a Friday and then 8.5 million Windows machines entered Blue Screen of Death mode, causing the world's biggest IT outage ever? And then the stock lost 45% of its value, which prompted lawsuits from customers and shareholders, and then they tried to apologize by offering $10 Uber Eats gift cards to everyone?

Well, that screw-up motivated some random web developer to create a mildly insulting parody website on the `clownstrike.lol` domain, which featured the trademark CrowdStrike logo wearing a clown hat.

This egregious act motivated CrowdStrike brand damage control henchmen to issue a DMCA takedown of the website in hopes that your eyeballs will never see these pixels. Unfortunately, parody is protected under the Fair Use doctrine, and this abuse of DMCA could open them up to even more lawsuits.

If you care about CrowdStrike's feelings, please don't go to this website and further exacerbate the Streisand effect.

---

## The Practice of Rubber Duck Debugging

It's 3:00 a.m. Your code is broken. You have no idea where your kids are, and you're starting to wonder if building your own operating system kernel from scratch was a bad idea. When this happens, it's time to whip out your rubber duck.

What you do is teach your imaginary friend how your code works, line by line. The duck is a great listener who won't judge and criticize you. Normal people will think you're crazy — which you are — but verbalizing your thought process out loud is a weirdly effective way to trigger a higher level of cognitive functioning.

Even Seneca knew this 2,000 years ago, who said: "While we teach, we learn."

Magically, that missing semicolon on line 6233 becomes glaringly obvious. Not only does rubber duck debugging make you more productive, but it's also a great way to prepare for all your upcoming technical interview failures.

---

## Juggling as a Cognitive Enhancer for Programming

There's a programming skill that can literally change your brain chemistry and prime it for higher dimensions of focus. This might sound ridiculous, but multiple peer-reviewed studies have shown this activity increases white matter or axons in the brain — which is the stuff that connects neurons together.

So what is this amazing skill? **Juggling.**

Yes, that kind of juggling. Learning how to juggle is not much different than learning how to code. It takes extreme focus and many hours of practice. Not only will it make you smarter, but it also relieves stress, gets your arms jacked, will make women want to be with you and men want to be you (or vice versa), and will make your resume stand out.

So grab some parabolas and get ready for my upcoming "Juggling for JavaScript Developers" course.

---

## Best Practices for Code Comments

The best developers don't need to comment on their code because they write self-describing code that is so elegant that it reads like a haiku. The rest of us though, need comments like this:

```javascript
// Dear future me, please forgive me.
// I can't even begin to express how sorry I am.
```

The most useless comments though are the ones that tell you exactly what the code does:

```javascript
// This is a variable for storing a number
let x = 5; // So you think I did good?
```

Your teammates don't care what the code does, but they do want to know why it's breaking the build. Use comments to explain why your code is there, and use industry standards like JSDoc to have comments appear in your editor's IntelliSense.

```javascript
/**
 * Calculates the total price
 * @param {number} price - The base price
 * @param {number} tax - The tax rate
 * @returns {number} The total price
 */
function calculateTotal(price, tax) {
    return price * (1 + tax);
}
```

When your code is truly unfixable, make sure to add a warning for other developers and give them a counter to increment the number of hours wasted:

```javascript
// WARNING: DO NOT TOUCH THIS CODE
// Hours wasted: 42
// If you're reading this, you're already part of the problem
```

If the project itself is inherently flawed, make sure to write out a manifesto like this guy: "My hate for PSD has grown to a raging fire that burns with the fierce passion of a million suns. PSD is not my favorite file format."

---

## Three CSS Techniques for Centering a Div

The most difficult thing a web developer ever has to do is center a `div` both horizontally and vertically with CSS. There are hundreds of ways to get the job done.

### Approach 1: Classic Absolute Positioning

```css
.parent {
    position: relative;
}

.child {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
```

This confusing hack was the gold standard until Flexbox came around.

### Approach 2: Flexbox

```css
.parent {
    display: flex;
    justify-content: center;
    align-items: center;
}
```

Just make the parent `div` a flexible column or row, then align and justify the children in the center.

### Approach 3: Grid

```css
.parent {
    display: grid;
    place-items: center;
}
```

That's a great option, but today we can do it with even fewer lines of code using Grid Layout. Just define the parent `div` as a grid and then tell it to place the items in the center. Yes, it's just that simple.

---

## TypeScript Template Literal Types

In TypeScript, use the `type` keyword to create your own custom types. Use a bar (`|`) to make it a union type, allowing it to accept multiple different values.

```typescript
type Status = 'pending' | 'approved' | 'rejected';
```

That's cool, but what if you have another union type and want to combine them into every possible combination? In TypeScript 4.1, we got a magic new feature called **Template Literal Types**.

```typescript
type Color = 'red' | 'blue' | 'green';
type Size = 'small' | 'medium' | 'large';

type ColorSize = `${Color}-${Size}`; 
// "red-small" | "red-medium" | "red-large" | "blue-small" | ...
```

Create a third type, but this time use string interpolation and add the other two types to it. You just got yourself 25 types for the price of one.

---

## AI-Powered Search Engine for Developers

Just as I predicted a few weeks ago, a brand new search engine for developers has emerged. If you ask ChatGPT to write you a tutorial with the latest Next.js version that dropped last week, it'll fail because of its training cutoff.

But this tool can get the job done perfectly because it polls all the latest documentation from the web while citing its sources. And you can tailor it to give you a long-winded expert tutorial or a concise, to-the-point answer. It's basically your own programming tutor.

And that's not good news for me. So if you guys know of any coal mines that might be hiring right now, please let me know.

---

## Using Path Aliases in VS Code with jsconfig.json

One thing that sucks about JavaScript development is that when your code lives in different directories, you'll need to import modules by writing out big long relative paths. It's outrageous. Egregious.

You can put an end to this madness with VS Code by creating a `jsconfig.json` file. Inside the file, you can map paths in your project to a keyword of your choice.

```json
// jsconfig.json
{
    "compilerOptions": {
        "baseUrl": ".",
        "paths": {
            "@components/*": ["src/components/*"],
            "@utils/*": ["src/utils/*"]
        }
    }
}
```

Now the components directory is mapped to `@components`, and we never have to worry about relative paths ever again.

```javascript
// Instead of:
import Button from '../../../components/Button';

// We can do:
import Button from '@components/Button';
```

---

## The First Website and Its Origins

What you're looking at right now is the first website ever made. It was created at CERN in Switzerland — you know, that place where they try to tear the fabric of space-time.

A British scientist named Tim Berners-Lee wanted a better way to share documents with other scientists around the world, so he coded up an app using Objective-C for his NeXT computer system and named it "WorldWideWeb."

He invented the world's first web browser, and you can actually try it out yourself right now with my link in the comments. Pretty cool, right?

---

## Floating-Point Arithmetic Limitations

I always thought computers were better at math than people, until I tried to add `0.1` to `0.2` and got an answer of `0.30000000000000004`. What the hell?

```javascript
0.1 + 0.2; // 0.30000000000000004
```

JavaScript is just a toy language, so I figured it was a bug and tried the same thing in Python:

```python
0.1 + 0.2  ## 0.30000000000000004
```

But it also gave me the same wrong answer. Then I discovered that these languages aren't actually broken — they just do **floating-point arithmetic**.

Computers have a limited amount of memory and need to make a trade-off between range and precision. In JavaScript, all numbers must be stored within 64 bits. That means we can have integers accurate up to 15 digits and a max of 17 numbers after the decimal point.

It's called a "floating point" because there are no fixed number of digits before or after the decimal point, allowing it to represent a wide range of numbers both big and small. The problem is that computers use a base-2 system (binary) while humans use a base-10 system. That leads to rounding errors when all the memory has been used up.

And that's why your computer sucks at math.

---

## Additive vs. Subtractive Color Models

In kindergarten, they taught us that the primary colors were red, blue, and yellow. But that was a lie.

When you print something, it starts with white paper, then makes a bunch of little dots using **cyan, magenta, and yellow** (CMY) to create new colors by subtracting light from the reflective surface.

But computer screens are black and emit their own light. Thanks to the 23-year-old Isaac Newton, we know that combining red, green, and blue light creates white light. Makes sense, because you're adding the peaks of the visible spectrum together.

Modern displays have millions of individual pixels that change the intensity of red, green, and blue light to render the images that you're looking at right now.

The truth is that **CMY are the primary subtractive colors** and **RGB are the primary additive colors**. And your teachers also lied about that apple that fell on Isaac Newton's head.

---

## Understanding Abstract Syntax Trees (AST)

**Interviewer:** "What is an Abstract Syntax Tree?"

**You:** When we write code, we want to use text that is as concise as possible. But things like compilers want a lot more information to fully understand your code.

First, we perform **lexical analysis** to tokenize all the different parts of the code — like variables, operators, functions, and so on. It's like finding all the nouns and verbs in a sentence.

We then take that list of tokens and **parse** it into a tree that represents the structure of the code. This **Abstract Syntax Tree (AST)** can then be safely used by compilers to generate a different type of code — like turn TypeScript code into JavaScript, or C++ into machine code.

```javascript
// Code
const x = 5 + 3;

// AST (simplified)
{
    type: "VariableDeclaration",
    kind: "const",
    declarations: [{
        type: "VariableDeclarator",
        id: { type: "Identifier", name: "x" },
        init: {
            type: "BinaryExpression",
            operator: "+",
            left: { type: "Literal", value: 5 },
            right: { type: "Literal", value: 3 }
        }
    }]
}
```

---

## File Systems: FAT32, NTFS, APFS, and ext4

Yo, yo mama so FAT32, she can't even store files over four gigabytes! And she's so ugly, she makes SSDs turn floppy.

If you don't get that joke, you best recognize that a file system is mostly just a lookup table that keeps track of where files are stored on a disk.

In the early days, we had the File Allocation Table (FAT), but it was too small and didn't support permissions. It was upgraded to **FAT32**, which is commonly used on USB flash drives today. But now we also have **exFAT** to support even larger drives.

Windows has its own file system called **NTFS** (New Technology File System), while macOS has the **APFS** (Apple File System), and Linux has the **ext4** (Fourth Extended File System) — all of which support journaling, encryption, and other advanced features.

And now you can file this useless information away in that file system you call your brain.
