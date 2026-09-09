# By Tilly The Coder

## Introduction

What's up everyone? So, we are live. So, today we're going to for the first time I'm going to be trying out NativePHP v2 on the mobile one. So, I've not set anything up for this 'cause I'm trying this from scratch. I want to share my first-hand expressions. We're not building anything super fast. We're just testing it out and trying out NativePHP v2. So, the first thing I want to do in this case is actually let's go over here and add in Laravel. And let's go ahead and add a new project in here. I'm going to use Livewire and I'm going to call this `native-v2`. We're going to use the built-in authentication system. We're going to use Laravel Herd. We're just going to set up the project and let's head into NativePHP. Let's head into the mobile documentation.

> **Code example:** To create a new Laravel project with Livewire and authentication, you can run:
>
> ```bash
> composer create-project laravel/laravel native-v2
> cd native-v2
> composer require livewire/livewire
> php artisan install:api
> php artisan make:auth
> ```

By the way, do you have a Black Friday deal on? I would highly recommend going and getting a license.

---

## Installation and Configuration

Now, let's get to the installation. So, the first thing is we need to have this repositories bit. So, while this is installing over here, let's open up the project. There we go. Let's open up the terminal and let's go into our `composer.json`. Let's have this repositories and the be required. It's been installed as well now. So that's great. Let's just wait for this to happen.

> **Code example:** In your `composer.json`, add the repository for NativePHP:
>
> ```json
> {
>     "repositories": [
>         {
>             "type": "composer",
>             "url": "https://nativephp.com/composer"
>         }
>     ],
>     "require": {
>         "nativephp/php": "^2.0"
>     }
> }
> ```

Okay. So, let's take a look at what's going on in here now in NativePHP. So, in here in the documentation, the first thing we can look at is the web view. I think it's I think it was introduced part of v1 if I'm not mistaken, but it's still a good one to look at 'cause it kind of with the view and all of that. So if we go ahead and say `php artisan native:install`, we install for both platforms. We don't need Filament installed. Just going to let this run. `php artisan native:run` and we need to set the app ID and the `env` file. So let's do that. `com.example.laravel` – that's fine. Let's run this on iOS. It's going to take a moment to set up.

---

## Running the Application

So meanwhile, I'm just going to go in and take a look at this in the documentation. So what we have essentially is this viewport. And we essentially can disable assuming for examples use a scalable no and then the fundamental building building blocks are a set of four values known as insets. These are injected into your pages. This has the following CSS variables in the top, bottom, left, and right. So, it's a nice NativePHP safe area class. So, we can just add into the body. Let's just do this for the welcome page to start with. Actually, let's just go into our welcome page, apply `native-php/safe-area` and just see what happens once it's running. Just run it on a 16. Let's make it run.

> **Blade example:** In your `welcome.blade.php`:
>
> ```blade
> <body class="native-php-safe-area">
>     <!-- Your content -->
> </body>
> ```

So, it's going to take a moment. Let's run `npm run build` while this is doing its job. Do let me know if you have any things you want me to test out today. I'm not going to go through necessarily all the components, but I want to go through a few of them at least. So, let's take a look at it. And do let me know if you have anything you particularly want me to try. [clears throat] Um, let's just hang on, still building it. So what we can look at some of the new components. So they have introduced a top bar which I think we should try to add into application. A top bar with title action and buttons. So we could just try to have something in here with just one action to start with and see how that looks like. Bottom navigation, sidebar, and icons.

Okay, so the build failed. Okay, so that's because I need to download and install the components from Xcode. So that's going to take a moment. So I'll do that. Um, while we just run `dev` here, let's open up the application to start with. So we call this native feature too. Let's take a look at this native safe class that we've applied. And quickly also take a look at this here. Let's actually try to do the run again quickly and maybe something we can try here.

---

## Exploring NativePHP v2 Components

Okay. So, let's try to add in this bottom navigation to start with. Let's add that into our welcome page. And let's actually go ahead and just use X layouts. And then we can add in the bottom navigation there.

> **Blade example:** Adding a bottom navigation component:
>
> ```blade
> <x-nativephp::bottom-navigation>
>     <x-nativephp::bottom-navigation-item icon="home" label="Home" url="/" />
>     <x-nativephp::bottom-navigation-item icon="profile" label="Profile" url="/profile" />
> </x-nativephp::bottom-navigation>
> ```

Okay. So, still failing. Uh, I don't know if I don't have Android installed. So, we need to try see if we can fix the fires. Let's see what happens if we render this in a web view. May not work. Um Let's just um yeah, it didn't work. So, let's try go back to documentation quick start. Instead of `native:run`, we could do `php artisan native:run` actually. Okay. And then installation. You don't need a development team ID, but it's recommended to add in for testing. Uh okay. So let's see configuration. And let's also have a look in here. development actually. So, let's try to open it up virus. Okay, I'm downloading a simulator now. So, um let's take a look here. Outside of that, we have this site navigation which basically looks um like this. We have this um NativePHP sync app which um I'm actually in. So, I'll show you that. So, I was uh asked if I could give a um funny quote and I'm in that one. So, let's do that. Just find that bit in here. There you go. So, in the app they ask bunch of developers for quotes and I put mine in there.

Um so other things that's new is essentially the microphone ability and the network one. So with microphone we can use NativePHP and be able to use it in here. We can basically say microphone records that microphone stop, pause, resume, check the status, get the ID and so on. We also have the network one where in here we have status connected type X expensive is constrained and so on. And then um there's a share one here as well. I think that's new. So yeah, there's a fair few new things in here. Um there's also I think video in here which is probably on the camera on so you can kind of see video recorded and not recorded. And also we can see check handle video recorded cancel handle media selected and so on. Yeah. So there's a bunch of new features in NativePHP v2.

---

## Edge Components and Inertia Integration

I think they're also doing plugins as a nice thing with the edge components is basically element definition and generation engine is NativePHP for mobile's component system that transform Blade template syntax into platform native UI elements. And we have um a few available components as we just go through the basically frame with beautiful platform dependent UI components. These familiar navigational elements will give you user to feel immediately home basically. Um, and you can use it with Inertia. Each link in an edge component will do a full post back to PHP, which may not be what you want using Inertia. To transform these requests into Inertia link and router to your window object, you need to do a global declare.

> **JavaScript example:** To integrate Inertia with Edge components, you can add this to your `app.js`:
>
> ```javascript
> window.Inertia = require('@inertiajs/inertia');
> window.InertiaLink = require('@inertiajs/inertia-react').Link;
> ```

Um and then we have the icons which you could add in different ones. Um so you could for example have a home icon with a click. Don't think there's anything new in concepts. Deep links was there on the previous one. I'm pretty sure. And have you done anything new with app icons or simplified that? No. So I think the main thing is edge components and APIs. And it kind of blows my mind that you can now run native components in NativePHP v2 and how it works. It's just absolutely amazing. Absolutely amazing what work you've done.

---

## Building and Troubleshooting

Let's try to run it again. I think we should try with the bottom navigation as the first component really. Then we can look in here for running. Um So we wanted to find the `npm run`. I think we should do `npm run build -- --mode=ios`. So another thing with NativePHP v2 I think if we go and check on the plugin site um yeah that is this different plugins let's see there's an example from Shane who has made excellent work at NativePHP Um, let's see. Yeah. So, basically detecting what something was using um plugins, which is pretty cool. So, we can actually start integrating it with multiple things.

I think it's now fully installed. So, I had some installation I needed to do 'cause it was deleted for the simulator. I think that was why it wasn't working. Unfortunately, it's just taking a minute to do. Seems like it's probably going to work now.

So, we got Ricky from Italy. Nice to meet you. You got anything you'd like to see about NativePHP v2? Yes, you can use Vue.js in NativePHP. Um so, if we take a look at it, it will use Inertia. But if you look at it in v2 here, you can see um let's see actually let's go back here. Configuration. But yeah, you can use Vue basically on it. Uh we can run `npm run build -- --mode=ios` or `--mode=android`. If we look at edge components for example, uh you can see for Inertia you may need to add this in for it to work as you would expect.

We have an app running now. Finally. Always takes a moment. Attempt to read property name on null. So we actually do have the sidebar here. Um it is actually working but it's also an error. So, if we um take a look in here and we actually go ahead and um see this that's just one error here, but we have the sidebar. It does work. Uh not the sidebar, then the subnavigation. So, the other thing I really wanted to look at is the top bar. You can see that it's actually working fine here. Um, it's not showing it up here. Um, so in this case, I think we should look at adding a top line. And let's just have a button in here.

---

## Testing and Adjusting Components

Um, let's go back in. There is a view kitchen sync app as well. You can use Vue.js and Inertia. There's just some complications to using it from what I understand. Um there's definitely an intention to have that in. Um so the homepage currently links to route search. So, let's just have that to slash and this one to slash profile. And then let's do `php artisan native:watch` that will watch for changes basically. So, it's running for simulators. It's finding iPhone 16. Then, let's check. And then if we go into web p, we have this welcome one here. So, we could in theory just change this over to be root home. Oh, that's why still giving a fall for but we have to sit bottom bar there. is pretty neat. So, let's try to see if we can fix that. Attempt property name or not. And that will actually be me being silly here. It's in the sidebar the Blade PHP and we have name for the user. So, let's just put this inside and off. Um, and then in here we put end off. Um, let's just actually have one here. `npm run dev -- --mode=ios` and let's just see if there's any other profile. There we go. We can also just change the name in here to be native v2. And for profile photo, you just need to or not proper photo, sorry, excuse me. But for the icon, you just need to essentially go ahead `public/icon.php` PNG for the icon to add in for now. We're just planning on making it run. Not really. I think if we for now just um get [clears throat] rid of this header. And we just need to have the web view again. Let's have this view port in here. And then let's add this safe area in here. And then I'm going to go ahead and do `php artisan native:run`. Just running it again. And we have the safe area in here. We're just having a very basic page component. bundling it up and it will take a minute for it to work. We've also changed the name. So because we changed the name in the environment, but again it takes a minute to basically build and run this. So it's not immediate.

There we go. It's loading. And let's see if we have got anything more useful now. There we go. Um, so we got this search icon here and we got uh a bit of text and we got this profile on here. Still doesn't work perfectly. There's still a few issues to look at, but it's still mind-blowing that we now have this ability to have native components rendering in NativePHP v2.

---

## Additional Features and Capabilities

Again, I'm really just reacting to the components in this video. This is not going to be a long live stream where I'm building a project or anything. I've got more of those coming. I just wanted to react to it and hear if anyone else has anything they wanted me to try out or was excited to try out. Um, so we have essentially got yeah a bunch of decent things in here. We can now use top bar and bottom bar and you could use side navigation or rather want to go with that. Um yeah and again for NativePHP v2 we can go ahead and add in a splash screen for example. So you just have `public/splash.png` and a dark mode one if you have that on. So you add these two images in and app icon you can do the exact same thing.

And for assets, when you're compiling them for React, Vue, or any JavaScript library or Tailwind CSS tool that requires your frontend to be built by tooling like Vite, you need to run your build process before compiling the native application. So `npm run build`, `php artisan native:run`.

> **Command example:** To build assets and run the app:
>
> ```bash
> npm run build
> php artisan native:run
> ```

Um you can get public files. So if your application proceeds files from the user either generated by your application or input from elsewhere such as the photo gallery, you may wish to render these to the web view so they can be played or displayed as part of your app. For this to work, they must be in the public directory, but you may also wish to persist these files across app updates. For this reason, they are stored outside of the public directory in a persistent storage location. And this folder is symlinked to `public/storage`. You can then access these files using the `mobile_public` disk. And you should probably set filesystem to `mobile_public` in your `.env` file as well. that will be recommended here for it to work.

---

## Component Props and Customization

Um, if we take a look at this top action, we could take a quick um look if there's any other props wise we can add into them. So the props that it takes in is `title`, `show_navigation`, `icon`, `label`, `background_color`, `face_color`, `elevation` (sort of shadow def for Android), and then you have `id`, `icon`, `label`, and your all for the bottom navigation, `id`, `icon`, `label`, `url`, `active_badge`, `news`. And for the side navigation, there's a fair bit more to go over as well.

So yeah, is there anything people would want me to go over in a future video where I build something with NativePHP now that we have these native components in them making it a bit more fun to build? Do let me know in the comments or um let me know in the live stream if there's anything you particularly want me to go and try before I end this live stream. We can go over again more stuff later on.

---

## Future Plans and Course Announcement

I am planning to build um a few things with NativePHP. I have a course already that's coming out early for people on my website that subscribed where we are essentially going to be building a note-taking app. Um so let's find out that in this one we have um basically a note-taking app. Now, this was before some of these things came out. So, I will be updating this course because it's not fully done to recording to use NativePHP v2. And we will maybe take advantage something like this top bar in it. So, it can feel a bit more native 'cause back then I was doing some workarounds for things when um those functions didn't exist. So yeah, we're going to be essentially this one building a note-taking app and we can look at [clears throat] building other apps as well.

I think I think um I may be doing a recipe app someone suggested on Twitter um and we can look at that building that it is right without a real device you can't test many things. I haven't at the moment got a hold of um an App Store license 'cause I don't have any apps on the App Store, but I am looking at essentially building and setting that up.

I think authentication is a really good one to add in. So I think we should definitely I probably do a course on how to do authentication and how to kind of interact with NativePHP and an API or other backends. So because you in NativePHP only store things in the database, you would need to basically connect to another API to get the relevant information and authenticate someone. You can't rely on just doing it locally for getting information because you can't just connect to database and `.env` file. That would be unsafe. You would only usually use SQLite for the local database. And it has advantages for local-first apps. But um it kind of just works like anything like React Native, but that you need to call an API and you probably would want two applications running at the same time. When you do is you would have the mobile app and you would have a server with an API on that users would call to get information like list of users or authentication details updating profile and so on. So I think we should definitely do a course on how to actually do a proper authentication system in NativePHP v2.

---

## Conclusion and Promotional Offer

All right then. I think um the only other thing I was going to mention is that if you are wanting to watch my courses early before they go live on YouTube and get access to premium articles and other content, you can get that with 55% discount which is only valid till tomorrow. So, there's not long left before this um ends where you get 55% off lifetime membership yearly for or monthly. This is in pound, but it has pricing for USD and euros as well. So, thank you very much for watching this live stream and I'll see you in the next one.
