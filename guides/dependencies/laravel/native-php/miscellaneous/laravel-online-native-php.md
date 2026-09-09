# By Laravel Online

## Introduction

Hello YouTube, my name is Shane and I just got back from a really exciting trip to Laracon US in Nashville, Tennessee. I just got back a couple days ago and there were a lot of really cool things about just being around all the people that you see all their tweets all the time and other packages coming out. It was just super exciting just to be around all those people and the energy that you get from being within that community is just so inspiring.

Now a lot of cool things came out at Laracon US this year but one of them that I think has gotten a lot of people's attention is NativePHP. And as you can see here, NativePHP is a new way to build native applications using the tools you already know, which for us Laravel developers it's going to be a Laravel application.

---

## Initial Setup and Environment Challenges

While NativePHP is currently in an alpha release right now, there are some bugs. Actually my other computer is not even capable of getting it to work, at least I couldn't figure out some of the things. I couldn't get it to really build actually on my Mac Studio, but I did get it to work on my MacBook Pro. So I wanted to show everybody a few things that I was able to do and just kind of go through the docs a little bit and test things out so that we can see how this is performing. Not really showing how it works necessarily, but just showing how kind of we can put some things together.

Let's go ahead and get started. While using the docs up here, I'm going to go ahead and just start a brand new Laravel application:

```bash
laravel new native-php
```

The other thing that I'm going to be using is Livewire, so we'll go ahead and pull that in:

```bash
cd native-php
composer require livewire/livewire
```

Livewire is just kind of like my drug of choice here. As the docs mentioned, there's a lot of different ways that you can build any front-end application with any back-end technology inside of a Laravel application to get this to kind of work. There's no limits as far as what you're using for the front end—it could have been Vue, React, just vanilla HTML, JavaScript, etc. But I prefer Livewire, so let's go ahead and play around with that.

Then I will go ahead and open that up in PhpStorm.

---

## Installation and Dependency Management

So let's go through these docs, we'll do this together. Let's install it. One of the things that I noticed here on my MacBook is with some of these next commands, things are actually still not working—it's just not seeming to work. So I think that there's some sort of environment discrepancies, whether that's like an npm version or a Node version. I don't think that it's the processor because my MacBook Pro is the older Intel processor while my Mac Studio is Silicon, but I don't think that's really what it is because I'm pretty sure Marcel Pociot—who created this—was using Silicon. So there's some dev issues or some environment issues, but I'm not entirely sure what that is.

Actually, it looks like since the last time I installed this and started playing with it, he's released another little bump in the versioning, so maybe some other bugs have been fixed. I'm just going through the docs, we `composer require`d it, and now we're going to run this command:

```bash
php artisan native:install
```

It's going to ask if we want to install the npm dependencies, which we do. Now that's going to take a minute—it's not showing any kind of status indicator here, but that's going through and downloading a lot of the npm modules that we're going to need to make Electron work with inside of our Laravel application.

And there we go. "Do you want to start now?" So let's actually just see if this works and we'll cross our fingers. We'll wait for just a minute. You can see it's fetching latest dependencies and see if it just kind of spurs up or if we get any errors.

Hey, looks like it's working—check that out. All right, so we've got some kind of console showing up here, which I'm not entirely sure why. The last time I was playing with this again on that 0.1.0, I wasn't seeing this, so I'm not entirely sure. But nonetheless, we're going to ignore that for now—we're not building anything for production today. I just wanted to take you through some things and honestly just to get things kind of rolling.

I'll be playing around with some things that I haven't even played with yet on this video, but yeah, we'll just go back to the docs and take a look around. Did look like there was an error there, didn't it? Yeah, interesting. Okay, so obviously it's not keeping it from working, but there are some issues again—it is an alpha release, so we're not going to put too much stock into it right now. We're just going through the concepts of what this is and how it's kind of put together.

One of the things that I've seen some other people on YouTube or on Twitter do something kind of similar to this, and I think that being at Laracon and seeing Marcel's demo himself, it kind of gave me a little bit of an edge as far as how this is put together or at least how he started doing the demo and some different things. The docs may not be so super clear as to how you're supposed to be putting things together, and I'll explain that.

---

## NativePHP Service Provider and Windows

Let's go into windows. Windows are just that—when you click this, this is a window. It's got a size, it's got a position, it's got content inside of it, and we can do some really cool things with windows.

One of the things that we're going to do though is take a look to see where it's talking about the native application life cycle. While this isn't really the focus of this, I did want to point out that NativePHP boots your application by running the `boot` method on your Native App Service Provider. It also broadcasts an event dispatch, which we're not going to play with right now—we're not going to do too much with the events here.

So it's created this Native App Service Provider. Let's go into inside of our `app/Providers` directory and we'll see this `NativeAppServiceProvider`. We can see this is kind of like that start code for making all this work.

```php
<?php

namespace App\Providers;

use Native\Laravel\Facades\Window;
use Native\Laravel\Menu\Menu;
use Native\Laravel\Menu\MenuItem;
use Native\Laravel\Menu\Submenu;

class NativeAppServiceProvider extends \Native\Laravel\Providers\NativeAppServiceProvider
{
    public function boot(): void
    {
        Window::open()
            ->width(800)
            ->height(800)
            ->route('/');
    }
}
```

You can see that this is just a stub that came from the package that was put here. You can see that we have this window opening, it's got a width of 800 by 800, and it seems to default to the slash route. So just like the entry of your application. If we go to `web.php`, we can see that's just returned this view `welcome`, which is the standard Laravel application from start.

But we can see that there's some other things here. So it's got this menu—it's creating a new menu, an app menu, submenu. We can see that if we click on this, we have this menu up here, so we have About, and here's that Beyond Code and Simon Hamp, and you can see that those are actually coming from this stuff right here inside of this submenu. And then there's this other submenu called View, and again if we click on this we can see View and we can toggle full screen and we can learn more, and all that is coming right from here.

```php
Menu::new()
    ->submenu(
        'App',
        Submenu::new()
            ->items([
                MenuItem::about(),
                MenuItem::separator(),
                MenuItem::quit(),
            ])
    )
    ->submenu(
        'View',
        Submenu::new()
            ->items([
                MenuItem::toggleFullScreen(),
                MenuItem::separator(),
                MenuItem::link('Learn more', 'https://nativephp.com'),
            ])
    );
```

I would venture to think if we created another submenu called Test and we can look at some other functions that we can run here in a moment, but that's pretty cool that it gives you just a shortcut method here for toggling the full screen and then a separator.

---

## Customizing Menu Items

Let's get rid of those and we'll just put "Shane Rosenthal.com" and "Learn about Shane":

```php
MenuItem::link('Learn about Shane', 'https://shanerosenthal.com')
```

It gives you this third parameter for a hotkey, which we're not going to do right now. We'll play around with that in a little bit, but because this is set up for live hot reloading, it's just reloading it and you can see now we have this test, "Learn more about Shane," and that should open in the browser my website. Which is really cool—just right out of the box it's ready to go and ready to run just like that.

But like I said, let's go back to windows. While we're here, we can set some defaults for windows. So like it's already got the width and the height, but maybe you don't want it to be able to be shrunk down—you can go all the way down to this, right? That's not a good app experience obviously. So we can do like min height, min width.

Let's look here: `minimizable`, `minimizedEvents`, which is really cool. So let's go `minWidth` and `minHeight` here and we'll go ahead and set these attributes and save. And that's gonna reload and we can see now it will actually not go any smaller than this size. Perfect!

We can also do `alwaysOnTop`:

```php
Window::open()
    ->width(800)
    ->height(800)
    ->minWidth(400)
    ->minHeight(500)
    ->alwaysOnTop()
    ->route('/');
```

And now if I'm working on an application and I want to be able to code at the same time, I can come back here, go to the code, and jump back and forth and it's always going to remain on top. So we've got that shortcut method as well, which is really helpful.

We also can do stuff like `position`, and again this is all in the docs and I'll be referring back to the docs here in a moment. But `position` allows you to set the position on the screen. Let's actually see what that does. I don't like it jumping right in the middle of the screen here, right? So let's try `position(100, 100)`. It seems to be like an X/Y coordinate. So it should be `alwaysOnTop`, and now it's—yeah, it looks like maybe an offset.

I wonder if we put like `0, 0` if that's going to put it on the right side. I'm sure if we do `0, 0` it's going to be the top left, right? Yeah, all the way in the top left. Maybe nope, that didn't seem to do it. Let's do like a really big number then, how about just like `5000, 5000` or `5000, 0`—X 5000, that's all the way to the right. Let's see if that works. It's all the way in the top—that works for me.

I also want this to be just for this little demo. Let's make this smaller, let's make the width like 200 and the height will make it like 300, and we'll make the min 200 and the height 300. So now you really can't resize it basically. Cool. All right, so I'm cool with that. Again, I'm not really worried right now at least about the content inside—we'll be getting to that though in a second.

Actually, let me go ahead and make this a little bit bigger: 400 by 500. Yeah, okay I can work with that.

So cool, we have this little app and now as we're reloading it's going to stay here on top and I can write code and every time I save my code it's going to pop up here and I can start building an actual native application. So cool.

---

## Window State Management

There's also this `rememberState` which I also think was really cool, and this was something that Marcel demoed. So `rememberState` will know if you've moved the position of the application, if you resize it at all.

```php
Window::open()
    ->width(400)
    ->height(500)
    ->minWidth(400)
    ->minHeight(500)
    ->alwaysOnTop()
    ->rememberState()
    ->route('/');
```

Let's just like force the—let's put this down here, let's just like put an enter here or something. This will force the reload and it should appear back over here in this size. Actually the first time was telling it to remember the state, so let's go ahead and just move this over here. And now if we do—let's see what does—perfect, yep! And it should do the size as well. So just put an enter here, save, and it should—perfect, exactly what you would expect. It's remembering the last site that it was in as far as the position and the size of it.

And then there's also that other method we just saw down here which is `resizable` and set that to false. So we can make it so that it's just not resizable and that way we can't ever move it around. So perfect.

```php
Window::open()
    ->width(400)
    ->height(500)
    ->minWidth(400)
    ->minHeight(500)
    ->alwaysOnTop()
    ->rememberState()
    ->resizable(false)
    ->route('/');
```

---

## Menu Bar and Dock Menu Considerations

Now that we've got this window open and we've played around a little bit with the menu—which I'm not even sure what App Menu does—one of the things that I had a hard time with and we're going to skip for now is the menu bar. So menu bar is up here—this is your menu bar on the Mac. This is where there's like Herd kind of running right now. And so you're supposed to be able to get your application to be run as a menu bar, at least have a menu bar option, windows opening up inside of it, etc. We're not doing that right now because I couldn't get it to work. We could play around with it though maybe on another video if I can get some success going with it—you know, that'd be pretty cool.

So this Dock Menu is something that I was looking at as well. So the Dock Menu is if you have an app that's running inside and you can see it within your dock. That means you can have menu bar exclusively—menu bar applications like Herd—you can click on something to open it up but you don't see the Herd application running in the dock, right? You don't see it in my dock. The Herd application we see it up here, and if we wanted to go into any settings or anything we would get to it through this menu bar icon.

Since we have currently at least this application set up as a window and it is in the dock, this dock can have its own menu. I'm pretty sure now these events aren't wired up at all yet, but you should be able to like right-click and go to settings, or help, about, learn more, etc. Like I said, these are not wired up currently, but I'm pretty sure if we do another one like again "Test," that's going to refresh and now if I right-click we should have this test here. And so we can hook into that event and in another video we'll get into event listeners and seeing if this is triggered, then firing off an event that will open up another window altogether.

I think that's pretty cool the way that's kind of working, especially because it's Laravel and we're all in the Laravel community—we already know how most of these things work. So you should know how events and listeners work anyway. It's really just giving all this added functionality with literally the same knowledge that you've already got, just adding another API or library to your repertoire. And now you can build native applications—really, really cool.

---

## Livewire Integration

Let's go ahead and let's sub out—let's make a Livewire component and we'll set that to the root. So let's go ahead and stop this and we will run:

```bash
php artisan livewire:make Home
```

I've already started the repo so I'm going to say no to that. And if we go to `web.php`, let's make this home and let's go ahead and run this again. So instead of `native:install` we can do `native:serve` and that should get everything running and give us our home.

```bash
php artisan native:serve
```

Cool, so it's going to squawk right now because we did not set up Livewire locally. Livewire does look for a `layouts.app.blade.php` or `layout.app.blade.php`. So we'll go into `resources/views` and we will go into—we'll make a new directory called `layouts`. I'll do another file called `app.blade.php` and right now we'll just do nothing for it.

Or, you know, we could do—let's go ahead and go to this welcome and I'm not going to take the time right now to pull in like Tailwind, which I would normally do and I probably will in another video again. But let's just bring in some of this CSS over here, we'll plop this in here, and instead of this whole body, let's delete that and we can put our `{{ $slot }}`.

```blade
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Laravel</title>
    <style>
        /* styles here */
    </style>
    @livewireStyles
</head>
<body>
    {{ $slot }}
    @livewireScripts
</body>
</html>
```

And then if we go back into this Livewire component that we created, we should be able to say "This is the home component."

```blade
<div>
    This is the home component
</div>
```

So cool, let's stop that and we'll restart it. Just then when I saved it it didn't do the hot reload, so we'll just do that.

So cool, there we go—"This is the home component," perfect.

---

## Routing and Navigation

Now we also should be able to in a number of ways—we can do just an anchor tag:

```blade
<a href="/about">About</a>
```

Or let's do a route about and let's make this go to about page. Let's go ahead and let's put this in a `p` tag so we got some separation. Again, not focused right now on UI at all.

And it's kind of interesting—saving my Livewire component is not in fact updating, and maybe that makes sense because maybe it's only looking at certain files and not specific directories for the hot reload.

Let's go ahead and we'll go back to `web.php` and we're going to create a new route—we'll call this about—and this is going to go to an about view.

```php
Route::view('/about', 'about');
```

So let's go do `php artisan livewire:make About` and so now we've got that, we can do about and let's give this a name of about. Perfect. Cool. And then if we go in here we can say "This is the about page."

```blade
<div>
    This is the about page
</div>
```

Let's go ahead and serve that, we'll see what happens. All right, so if we go to about page, that does take us to the about page.

Another way that we could handle that is again we have the full Livewire stack basically inside of this, so we could have a method that we do this in with the NativePHP library. So let's go back to the Home component and we'll do like a button:

```blade
<button wire:click="goToAbout">Go to about via Native API</button>
```

This will trigger a Livewire click function. Now this function doesn't exist, so we're going to have to define that on our Home component.

```php
<?php

namespace App\Livewire;

use Livewire\Component;
use Native\Laravel\Facades\Window;

class Home extends Component
{
    public function goToAbout()
    {
        Window::open()
            ->route('about')
            ->width(300)
            ->height(300);
    }

    public function render()
    {
        return view('livewire.home');
    }
}
```

And let's refer back to the NativePHP docs. I believe there's a route—yeah, so we can do this window open and it can be another a different size altogether and we can actually use some of those same functions.

Cool. So let's go, let's pull this in and we'll import the class. This should be the Facades `Native\Laravel\Facades\Window`, and it's going to open this—this is going to be called about, the route is about, and we'll do like 300 by 300. Again, I don't want to take up my whole window here.

Now this should—and I'm just going to give this a hard refresh on the app—and let's see what this does. We might need to add actually like—let's see, yeah I would like that another line, even though it probably will work just fine. Let's just do a break. Cool. And again, that's not refreshing which I don't love, but we can deal with it for now because you know what, as of like two days ago I couldn't even build native apps, so I'm not going to complain.

"Go to about via native API"—so let's see if that works. Interesting, it did not work. Let's see if that function is even firing. It should be, so on the home let's just like sign up—hello, is this doing it? Hmm, let's re-start it. Well that's interesting, isn't it? That is a button. Interesting.

So I was playing with this not long ago and that was totally working, but it's not now. Let me pause this for a minute and see if I can debug real quick and come right back to you guys.

---

## Debugging Livewire Asset Inclusion

Okay, so I forgot to include the Livewire assets. I was playing with Livewire V3 which is still in beta I believe, and you don't need to require adding the Livewire styles and Livewire scripts in your layout for V2, which I just did a `composer require livewire/livewire` so that means I'm on V2 still instead of the latest.

So this should work. I didn't try it in the app but I was trying it locally, which is again pretty cool because you can just do like `nativephp.test` locally and I can see I added some other stuff here just to make sure that we have the two-way binding and we do.

So now let's go and let's get rid of that and if all goes well, let's go ahead and restart the application and see if we are now able to use these tests.

Well, I thought—interesting. Why do you think that's like an old state? Stop that. Hmm, seems to be like caching an older state of the application, which is strange. I would think stopping it and restarting it would not cause that.

So I was complaining—let's just go back ourselves. Maybe it didn't like DOM diff or something, which is kind of strange again because it's within the same—like we restarted the application, right? So let's try this, let's put that variable back and see if it's still complaining, and it's not. Crazy.

All right, well again, it's kind of buggy still and that's actually a really good example of an issue here because I did not—I don't think I did, yeah, I don't even have that input here anymore. So let's like, what if I add a `div` just to wrap all this stuff in? Will that do enough DOM diffing to tell it that it's updated? No, weird. So it still thinks that this is here and it's clearly not. Interesting.

---

## Conclusion and Next Steps

Well, let's see if this works anyway—and it does. So that is kind of what we were really going for, but we're seeing some other issues here as well, which is why again it's Alpha and it's going to have some issues for a while.

Hopefully that gives you a little bit of a starter of how to get a NativePHP application up and running, some of the quirks with it, and some of how to use the defaults—like setting the size and position and making it always on top, etc. Once you have the basics of this up and running, you can go through the library—I'm sorry, the docs—and just take a look at everything that it's able to do.

I'd like to put out a video if I can get the menu bar to work, as well as like some notifications and event handling listeners and all that stuff. So I'll be playing with that for now and hopefully I'll have another video coming up for you guys here pretty shortly. Have a great day!
