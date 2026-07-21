# Web & Bundle

## Summary

This guide covers Core Web Vitals, browser performance auditing, assets preloading & caching strategies, image lazy loading, and application bundle size minimization.

---

## The Ultimate Guide for Web Performance

If I don't capture your attention in the next five seconds, you're not going to watch this video. Humans today have extremely short attention spans thanks to the nearly unlimited number of ways to get instant gratification and pleasure. And because of that, web developers need to be obsessed with initial page load performance. If your website is slow, it will lose money because people won't get their instant gratification and then bounce.

But achieving optimal performance is complex. Like, do you really understand things like Largest Contentful Paint, First Input Delay, and Cumulative Layout Shift? By the end of today's video, you'll understand what these are, but more importantly, how to measure and optimize them in your own project. And I'm not just talking about Lighthouse here, but I'll show you how to use some tools you've never heard of, like Unlighthouse and the new Web Vitals Chrome extension. And we'll use them to analyze popular websites in the real world, like Amazon, Google, and of course...

In order to use these tools effectively, though, we first need to understand Core Web Vitals. Let's start with the Largest Contentful Paint. Simply put, this metric is most important for measuring loading performance. When a website loads, it needs to fetch a bunch of assets from the internet somewhere, like your CSS, HTML, JavaScript, images, and videos. Initially, you'll get the First Contentful Paint, then gradually the web page will load all the images and videos, which will be your Largest Contentful Paint. To achieve good performance, Google says you need to get to LCP within 2.5 seconds. Anything beyond 4 seconds is bad and will likely have an impact on things like search engine optimization.

The most basic way to analyze it is to open up the network tab in your browser and examine the network waterfall. This will show you how each asset is loaded, and you can identify bottlenecks because they'll have a really wide bar in the chart.

So once you've identified an issue, how do you actually optimize for Largest Contentful Paint? Well, there's quite a few things we can do. The first and most obvious thing is to reduce the resource load time. If you have massive images and assets, they're going to take longer to load. Make sure your images are compressed, and you likely want to use modern formats like WebP. Same thing goes for fonts, and you should only use the bare minimum number of fonts that you need to render the page. That's step one.

But in production, you'll also want to make sure you're serving your assets from a Content Delivery Network. If you deploy to a place like Firebase or Vercel, it'll handle all the CDN magic for you automatically.

The other big potential issue is render-blocking JavaScript. For example, maybe you need to run some JavaScript before you display the actual image in the page, which will delay LCP. You should try to avoid this at all cost, and it's one of the reasons that server-side frameworks like Next.js have taken favor over single-page applications like plain React. Because on initial page load, single-page applications need to run a bunch of JavaScript before they can render the main content.

That's good to know, but there's at least one more cool optimization we can make. In modern browsers, you can optimize resource priority by using preload links to make sure that important assets are discovered first. In addition, you can change the fetch priority on images to either high or low, so that low-priority images at the bottom of the page won't get loaded before the more important ones.

Unfortunately, though, Largest Contentful Paint isn't the only thing we need to worry about. We also have First Input Delay, which measures interactivity. A website needs to have a First Input Delay of 100 milliseconds or less, and at 300 milliseconds, it becomes bad. What it's measuring is the amount of time it takes from the moment a user interacts with the page, like when they click on a button, to the time it takes the browser to process event handlers for that interaction. Basically, you don't want a website to render if the actual things on it don't work.

Measuring it is a little more tricky, but I'll show you how to do it in just a minute with the new Web Vitals plugin. And basically, the only way to optimize it is to reduce your JavaScript execution time. But one does not simply just get rid of their JavaScript. You can use tools like Web Workers and PartyTown to move some of your JavaScript into a worker, or most JavaScript frameworks have the option for lazy loading, like React.lazy for example. Or there are frameworks like Qwik that are optimized for instant interactivity by using highly aggressive lazy loading.

But that brings us to our final metric: Cumulative Layout Shift. It measures visual stability, or in other words, elements on the page shouldn't be jumping around in unexpected ways. You can measure it by generating a Lighthouse report in Chrome DevTools or with the Web Vitals extension, as we'll see in a minute.

One of the easiest ways to get bad CLS is to use images without dimensions. When using images, they should always have a width and height, or alternatively use the CSS aspect-ratio property. That's usually an easy fix, unless you have responsive images that need to change their aspect ratio based on the viewport. In that case, you'll likely want to use srcset to use different images under different conditions. In addition, you might get bad CLS as a result of advertisements being injected into the website or from poorly designed animations that try to do too much.

We could talk all day about performance, but I think these three metrics are the most important to understand. Now that you know how they work, let's do some real-world analysis.

The Chrome team at Google just released a new Web Vitals extension, and go ahead and install it and then also go to the settings and enable console logging. After that, go to your favorite web page like fireship.io and open up the console. You'll notice that we now get console logs for CLS and LCP.

When it comes to Largest Contentful Paint, it will tell us exactly which element is affecting that metric, which is extremely important because that's the thing you want to optimize. In addition, it will break down the time for its subparts like Time to First Byte and element render delay. Then, when it comes to layout shift, it will give us the elements in the DOM that are affecting that metric, so we might want to investigate those and see if we can do anything to optimize them. If we then click on something, we'll also get a log for First Input Delay, and we'll also get measurement checks for any interactions thereafter. This will allow you to pinpoint any bottlenecks with interactivity.

I've only been using this extension for a couple of days now, but it's been a game changer for analyzing performance on my own website, primarily because it's so good at pinpointing the exact things that need to be fixed. But when you have a website that has hundreds or thousands of different pages, it's impossible to go through and analyze performance on every single page.

And that's why you should know about this other tool called Unlighthouse. It's an open-source tool that runs a Google Lighthouse report on every single page in your website, and it does everything in parallel, so it only takes a couple of minutes to analyze hundreds of pages. To run it, simply create a new directory and then run `npx unlighthouse --site` with your website address. It'll bring up a UI to show you how bad your website performance is in real time. And while I was happy to find that most pages had great performance, there were some unexpected pages that had very poor performance, and I never would have known that otherwise.

I thought that was pretty interesting, so I went ahead and ran Unlighthouse on a variety of popular websites. First, I tried amazon.com. I expected it to have relatively poor performance just because it's relatively complex with tons of images, but it actually did quite well, although when using the Web Vitals plugin I noticed a lot of Cumulative Layout Shift issues on Amazon. Google, as expected, performed very well because they're the ones that create all these performance rules in the first place. And almost every major website I analyzed, including Reddit and GitHub, all performed extremely well with an average performance of around 90.

The one website that really crushed it in performance, though, is astro.build, the homepage for the Astro framework. It almost got perfect 100s across the board, so it really does live up to its claims for awesome performance. What's cool about Unlighthouse, though, is that it also has an SDK, so you can integrate it into your continuous integration pipeline as well.

If you want to learn more about stuff like this, become a Pro member at fireship.io for even more content. Thanks for watching, and I will see you in the next one.

---

---

## How Does This Website ([McMaster-Carr](https://www.mcmaster.com/)) Perform So Fast?

How is this website, which is 100 years old—it's not 100 years old, but a 100-year-old company—how do they have the fastest website on the internet? That's a tweet from Kenneth Cassel last night. I did a quick look into why this website feels so fast, and I thought, let's make a quick video detailing why it is.

From a high level, it looks like an old website and you think, "Oh, good old HTML is nice and fast." But that's not the case. I believe that the engineers behind McMaster-Carr's website are doing everything possible to make this website as fast as they possibly can, and they are using all of the tricks in the book. So, let's dig into how I figured that out, as well as explaining how a lot of these things work.

---

### Server Rendered HTML

First of all, they are server rendering all of their HTML. It's not using any JavaScript framework or anything like that; the server simply returns HTML, and the browser is very good at rendering out HTML.

---

### Prefetching HTML

They are also prefetching HTML. Watch when I clear this out and I hover over some of these links here: you'll notice that my network is going crazy, and if you click on one of those, you'll see that it is returning some HTML.

What's happening is when you hover over top of a link, they send the request to get the HTML for that page. Then, if you do end up clicking on it, they're able to render it instantly. Watch when I click on these anchors right here; watch the URL bar and watch the actual page. The page renders before the URL changes. What's happening there is they are simply just taking this HTML and swapping out what they call a "shell." I understood from viewing the source that they're just replacing the part of the website that does change. Things like the nav and your shopping cart don't change from page to page. Obviously, they change that—that's not new, we've been doing that for a long time with `pushState`—however, they are doing that so it feels nice and snappy. So, between pre-rendering it, pre-downloading it, and then using `pushState` to put it on the page, it flies.

---

### CDN Caching

Now, they are also using caching pretty aggressively. If we take a look at the headers of one of these requests, you can often see headers that will tell you if it's been cached or not. This one looks like it was not a cache hit, but you're often going to see something like "Hit" or "Miss" in here.

This Akamai Technologies header also tells you that they're using a CDN to store the pre-rendered HTML. The `TCP_HIT` or whatever that means—that's using something called Squid cache, which is just a little proxy that will cache a lot of your HTML.

---

### Client Caching With Service Worker

They are also using a service worker for the HTML. If you take a look at your network here, if I clear it out and click on the homepage again, you're going to see that in that case, it took 65 milliseconds to load that page. That's very, very fast for coming from the server. But I think if I refresh this page here, you'll see now it's 7 milliseconds. That is because they're caching it both on a CDN around the world, but they also are caching it in your browser using something called a service worker.

What that allows us to do is intercept requests with a service worker and then serve up the cached version. That's especially helpful for offline Progressive Web Apps. I believe they're using this to power their iOS app, and the mobile app is also really, really good.

---

### Preloading Assets

Viewing the source on here, you take a look around at what they're using. These capital letters tell me immediately they're using ASP—that's just a thing that ASP.NET does quite a bit. But there are some good clues into what's going on right here, specifically these `link rel="preload"` and `dns-prefetch` tags.

These preloads tell the browser, "Hey, I'm going to need this." Right here, that's their logo, and these are all web fonts. It's telling the browser, "Hey, I know you don't know this yet, but I need you to go ahead and pre-download these fonts for me so that when I do need them, they're going to load instantly." If you don't do this, what tends to happen is the HTML will load, and once it has downloaded all the HTML, it will start to parse it out. The parsing of it will often come across things that it needs, like links to external CSS, links to JavaScript, and links to images. What often happens is a waterfall effect: "Oh, I found a CSS file." Then inside the CSS file, "Oh, I found that I need a web font." It takes two or three waterfall requests before you actually get to it. By preloading it in the head before it even knows it needs the CSS, it will already have those files hot and ready for you, like Little Caesars.

This `dns-prefetch` is also crucial. Part of the request cycle, of course, is downloading the actual image, but part of that is simply just finding out where the image is. If an image is on `images1.mcmaster.com`, where is the server for that? It has to do a DNS lookup, and that takes some time. You can tell the browser, "Hey, figure out these domain names and figure out where those actually live so that when I make a request for an image, you already know that part." There's not going to be a DNS lookup, and it's going to be much faster. They're doing a whole bunch of other preloading here as well. We'll get into how they do images in just a second.

---

### Critical CSS

What is also kind of interesting is their CSS. If you scroll and scroll and scroll, and if you look for a CSS file on the page, you're not actually finding any `link` tags that load in external CSS. What they're doing here is they are loading their CSS in a `style` tag before you even get to the body.

What that does is provide what is called "critical CSS." The browser has already downloaded the CSS, doesn't need to stop and go get it, and just has to parse all of that CSS before it even loads any HTML on the page. The benefit of doing this is that as soon as this HTML is rendered to the page, the browser already knows what CSS to apply to it, and you're not going to get any weird page jank. It just renders immediately.

There also is some JavaScript here that looks like it loads in additional CSS that is needed, but the stuff to load the actual homepage and the basic layout is loaded right inline as part of the HTML. They must have some process for figuring out what is actually needed.

Also with CSS, if you take a look at the performance tab here, you'll see 174 milliseconds for their LCP (Largest Contentful Paint). That's how long it takes the browser to render the largest element on the page. If you have a bunch of CSS, and then it loads in an image, and then that moves, and then it downloads some more CSS, and then a web font, the browser has to re-render several times. This is extremely fast—174 milliseconds—because they have that preloaded CSS and there's no jank. Look at this: the only thing you see change is a split second while these images are downloading, but nothing else moves on the page when we're doing that.

---

### Fixed Size Images

Now let's talk about the actual images on the page. One thing they're doing, if you inspect element on these things here, is they have fixed widths and heights for their actual images. What that allows you to do is prevent layout shifts. If the browser doesn't know how large an image is going to be, it's going to give it 0 pixels by 0 pixels, and then it downloads, and then it has to push down the content. That's another re-render. But if you explicitly give an image tag—or in this case, they're using background images, I'll get to that in a second—if you explicitly give it a spot, and then the image loads and fits exactly that spot, you don't get any jank on that actual page.

By the way, I know I'm going to make performance people mad about this because I'm not a pure performance guy, but I do know how to make websites fast. I might not be using all the correct words, but I'm not too worried about that.

The actual images on there use an age-old technique called a CSS sprite. Look at this: if you open this up in a new tab, this is all of the images for that page in a single image file. What that does is it cuts down on the amount of requests that are actually needed to download them. It just downloads one image that is 193k. Yeah, 193k worth of actual images—pretty nifty. That's probably smaller than a single image on Amazon.

---

### JavaScript

Let's talk about the actual JavaScript needed on the page. If we go to our network tab, do a hard refresh of the page here, and filter for JS, you'll see they are loading quite a bit of JavaScript. This one is a browser extension, but everything else is code where they are figuring out exactly what JavaScript is needed on what page, and they're only loading that specific JavaScript on that page.

I called that dependency injection in a tweet, and people got mad. They're essentially saying, "I need these dependencies for this page, so only load them on this page." If you take a look, if you start clicking around here and look at one of the product pages, in the response there will often be some data in this little metadata that tells it what pieces of JavaScript it actually needs. Here we go: `JS include file paths`. They must have some tooling on the backend that will split up the JavaScript by page. That's very easy to do if you're using like a server-rendered React framework, and you don't have to worry about it, but there are lots of websites out there that simply just load all the JavaScript on all the pages because it's too hard to figure out what JavaScript is actually needed. I don't know much about ASP.NET—this might be just part of their web framework—but the server knows about their CSS, their images, and their JavaScript, and they're able to bundle it in such a way where they only load the actual necessary JavaScript on the page.

---

### jQuery and YUI

What JavaScript are they actually using? I took a dip into that as well. If we go to our JavaScript tab here and take a look at some of these, first of all, if you see `window.performance` and `performance.mark`, you know that they care a lot about this type of stuff. They are measuring absolutely everything on this page to make sure that it works really well.

But I was clicking around trying to see what they're using, and they're using YUI, which has a copyright of 2008. This is a very, very old library—a free, open-source JavaScript and CSS library for building richly interactive web applications. This is from a long, long time ago; it was from Yahoo. They also are loading in jQuery on this page as well. I'm not sure if you can see it from the console or not, but yeah, there's jQuery right there. So, a wicked fast website does not care what framework or whatever you're using. You can be using 15-year-old tech, and it's still loading a fair amount—I think it was 800k of JavaScript—but it feels fast because they're doing it in such a way that it's not getting in the way of the actual important stuff, which is loading the HTML on the page and not blocking, and not rendering, or doing a whole bunch of funky stuff. This stuff can be done with server-rendered React, or this stuff can be done with 20-year-old ASP tech, which is really interesting to me.

---

### Slow Pages

There are parts on the website where they will be slow because I'm sure they have 700,000 products on here. They have to do database lookups, which can be slow. I'm sure they spend a lot of time improving the performance on that, but they have to render it all out and they've got to cache it all.

Look at this: so in that case, there was a pretty good spinner showing on that page. It wasn't brutal, but I'm on pretty fast internet here and I'm sure I'm close to it.

---

### Wrap Up

But because they're using all the techniques that we just talked about, the website feels really fast, it works really fast, and the people that are using this website here love it. They need to be able to find lid support hinges that have gas springs and work up to 392 degrees, and they need a 19.49-inch version of that. Being able to quickly dive into this catalog and absolutely get all of the information is key.

The people that are visiting this website are fat-fingered machinists and fabricators. They have an OtterBox on their six-year-old iPhone that is very, very dirty. They don't want to fuss with a slow UI; otherwise, they're going to pick up the phone and try to call them to actually order, or they're going to go back to the paper catalog because that's what they want.

So, this is a very, very impressive website. I thought it was fun to dip into it. Let me know if you see anything else about it!

---

---

## Increasing Page Loading Speed with One Line of HTML Code

One of the most important factors in the process of web design and programming is page loading speed. A website with a higher page loading speed will be highly appreciated. To check the page loading speed of a website, you can right-click and select Network, then refresh the page to see its full information, including how many kilobytes it takes for the browser to load the page and how many seconds it takes.

Let's say your website contains an image. Well, the browser has to spend more than 900 kilobytes to load your website. But no website has only one image. For example, here I will create up to 20 images, and so right now, it will take the browser 10 megabytes to load your page completely. In the video, you can see that it doesn't take much time. That's because the image library is already on our computer, but when it is uploaded to the real website, it will take a lot of time to load the page.

One of the professional solutions in this case is to use the lazy load technique. The purpose of this technique is to delay loading images that are outside the frame that the user can see. For example, in this case, when loading the page, the user only sees the first two images, so the browser only needs to load these two images, and the other images will be loaded later when the user scrolls the page. This will reduce the initial page loading time. No need to use any framework or library—just one lazy loading HTML statement, everything will be solved.

And the current page is still 10 megabytes to load. It's not a browser error because this HTML feature works with almost all browsers today. The reason is that we haven't met its requirements yet. This HTML feature will delay page loading, but not to break the website interface. The system will need to know how big the image is to keep the space, ensuring the design doesn't break when this image is missing. Therefore, to be able to use this magical feature, the images used must fully declare information about width and height so that the system can use it as a placeholder, helping to delay loading the image but not break your design.

And it worked. On the first load of the page, the browser only loaded the three images closest to the screen, and it took less than 3 megabytes to load our website. When the user scrolls the page, the remaining images are loaded one by one. Compared to the original megabytes, we have optimized it to only megabytes with just one line of lazy loading HTML code. It's impressive, right?

Here is the code before, unstyled and not properly loaded:

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>

    <body>
        <img src="img/1.jpg">
        <img src="img/2.jpg">
        <img src="img/3.jpg">
        <img src="img/4.jpg">
        <img src="img/5.jpg">
        <img src="img/6.jpg">
        <img src="img/7.jpg">
        <img src="img/8.jpg">
        <img src="img/9.jpg">
        <img src="img/10.jpg">
    </body>
</html>
```

Here is the code after, styled and lazily loaded:

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>

        <style>
            img {
                width: 100%;
                height: 100vh;
                object-fit: cover;
            }
        </style>
    </head>

    <body>
        <img src="img/1.jpg" loading="lazy">
        <img src="img/2.jpg" loading="lazy">
        <img src="img/3.jpg" loading="lazy">
        <img src="img/4.jpg" loading="lazy">
        <img src="img/5.jpg" loading="lazy">
        <img src="img/6.jpg" loading="lazy">
        <img src="img/7.jpg" loading="lazy">
        <img src="img/8.jpg" loading="lazy">
        <img src="img/9.jpg" loading="lazy">
        <img src="img/10.jpg" loading="lazy">
    </body>
</html>
```

---

---

## Making the Bundle Size of the Built / Compiled Website / Application as Small as Possible

### For React.js

Hey friend! That video from The PrimeTime hits the nail right on the head. He's talking about the famous **14kB rule**, which exists because of the TCP slow start algorithm. When a browser first connects to your server, the server sends an initial burst of about 10 packets—which equals roughly 14kB of data—and then pauses to wait for an acknowledgment before doubling the speed.

If your initial bundle fits under 14kB (after Gzip/Brotli compression), it renders in exactly one network round-trip. But as Prime mentions, a standard React library on its own can easily blow past that budget before you've written a single line of your own code.

If you want to compile your React application down to the absolute absolute minimum footprint, you need to attack it from multiple angles. Let’s look at how to get this done.

#### 1. Route-Based Code Splitting

Stop forcing your users to download your whole application on the very first page load. Break it up so they only download what is visible above the fold or on the current route.

```tsx
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./routes/Home'));
const Dashboard = lazy(() => import('./routes/Dashboard'));

export default function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
```

#### 2. Swap React for Preact

If you genuinely want to get close to that 14kB holy grail without rewriting your codebase, swap React for **Preact**. It gives you the exact same Component/Hooks API but shrinks the core library size down from ~45kB to a mere 3kB.

If you are using Vite, you can configure an alias in your configuration file so your build engine swaps them out automatically during compilation:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/react-swc';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            'react': 'preact/compat',
            'react-dom': 'preact/compat',
        },
    },
});
```

#### 3. Audit and Shake Your Trees

Large dependencies are the absolute silent killer of bundle sizes. Ensure your bundler is successfully performing **tree-shaking** (removing dead, unused code).

- Swap `moment` for `date-fns` or native `Intl` browser methods.
- Swap `lodash` for individual utility functions or native modern JavaScript array methods.
- Explicitly check your `package.json` to make sure libraries don't mark themselves as having global side effects if they don't need to.

#### 4. Fine-Tune Minification and Compression

Make your bundler work harder during production compilation. If you use Vite, configure the Rollup asset chunking strategy to keep things strictly organized, and make sure your production web server serves compressed files using **Brotli** instead of older Gzip formats wherever possible.

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/react-swc';

export default defineConfig({
    plugins: [react()],
    build: {
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
            },
        },
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        return 'vendor';
                    }
                },
            },
        },
    },
});
```

### For Electron.js

That video you shared from The PrimeTime hits the nail right on the head. If web developers are sweating over every single byte to beat the 14kB TCP slow-start limit, we desktop developers have an even bigger elephant in the room when using Electron. As you probably know, Electron bundles an entire copy of Chromium and Node.js. The moment you initialize an empty project, you are already looking at a baseline of roughly 130MB to 150MB.

While you cannot delete Chromium itself, you can absolutely trim the excess weight from your bundle to ensure your app is as lean and performant as possible for production. Here is how you can strip away the bloat and get your executable down to its absolute fighting weight.

#### 1. Eliminate `node_modules` Bloat

The biggest hidden weight in production executables comes from bringing `devDependencies` along for the ride.

- **Audit your dependencies:** Make sure test runners, build tools, and bundlers are strictly inside `devDependencies` in your `package.json`.
- **Prune before packaging:** If you use `electron-builder`, it automatically tries to ignore dev dependencies, but you can explicitly use selective file patterns to ensure only the compiled front-end and necessary production backend files get packed.

#### 2. Implement Strict Bundling and Tree-Shaking

Never ship raw, un-minified JavaScript or massive source directories. Use a modern bundler like Vite or Rollup for your renderer and main processes.

- **Minify and Obfuscate:** Ensure dead-code elimination (tree-shaking) is active so that unused functions from libraries are stripped away completely.
- **Avoid Heavy Libraries:** Swap massive npm packages for lightweight alternatives (for example, use `date-fns` or native JavaScript options instead of `moment.js`).

#### 3. Compress Assets and Use ASAR

Electron uses an ASAR (Atom Shell Archive) archive format, which concatenates your files into a single archive file.

It avoids exposing your source code and speeds up loading times, but you should also compress it aggressively during compilation.

Here is a clean, optimized configuration for `electron-builder.json` to enforce high-ratio compression and strict asset matching:

```json
{
    "appId": "com.needle.needle-daw",
    "productName": "Needle DAW",
    "directories": {
        "output": "dist"
    },
    "files": [
        "dist/main/**/*",
        "dist/renderer/**/*",
        "package.json"
    ],
    "asar": true,
    "mac": {
        "target": [
            "dmg"
        ]
    },
    "win": {
        "target": [
            {
                "target": "nsis",
                "arch": [
                    "x64"
                ]
            }
        ]
    },
    "nsis": {
        "oneClick": true,
        "perMachine": false,
        "allowToChangeInstallationDirectory": false,
        "compress": "maximum"
    }
}
```

#### 4. Optimize Imagery and Native Binaries

Multimedia assets take up an enormous amount of space if left uncompressed.

- **Run assets through compression tools:** Pass every icon, image, and audio file through tools like `imagemin` or TinyPNG before building. Use SVG or highly compressed WebP formats instead of raw PNGs or BMPs.
- **Clean native dependencies:** If your app relies on native C++ node modules, ensure they are compiled cleanly and do not leave behind debug symbols or build artifacts inside your production bundle.

---
