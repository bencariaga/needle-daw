# By Jordan Dalton

## Introduction

So let's talk about NativePHP, which is giving us as PHP developers the ability to build desktop applications with PHP. I think as developers—especially PHP developers—we have longed for this day to come, and it's nice to know that it's happening. Hopefully in the next few years, maybe we'll even be able to somehow do this with mobile apps, because if we can do that, that would be like one of the most holy grail things that could come about in our ecosystem. But this was just released this past week at Laracon; it is in an alpha version, so understand that in alpha versions of software, the likelihood of experiencing something or having something that works perfectly—there's a chance of that, and this is just the development process. But it's nice to know that they're staying as bleeding edge as they can to where we can get the coverage, the adoption, and get people using this now. With it being alpha, you don't want to use this in any sort of production environment.

---

## Installation and Setup

What I've done is I've already created a Laravel application using Jetstream. I chose Jetstream because I can use Livewire, because in my experimentation yesterday with NativePHP, I learned that Livewire is going to be the way you're going to want to do this; it just makes it super simple. So what we're going to go through now is getting NativePHP installed. But something I will say: when you go to create a NativePHP application, understand that it requires a SQLite database. So what we've got to do to get us past this one little step is you just go into your environment file, comment those things out, and just put `sqlite` (however people want to pronounce it). Then what we'll do is we'll go into the application and say:

```bash
php artisan migrate
```

It's going to ask, "Well, one doesn't exist, would you like to create?" Say yes. And let's see if we have that SQLite database file. We do have it, because there were times in my experimentation yesterday where it wouldn't generate this file, but it's working right now, which is good.

If we go back here, we have our app. And just to note, you can have NativePHP and this running side by side, but I'm just going to have `yarn dev` running in the background just so I can maybe get some hot reloads. But with that said, let's get started.

So if you go to [nativephp.com](https://nativephp.com) which is the website, you'll click on "Getting Started" and of course there's some stuff they tell you about, but for the sake of demonstration we're going to get straight to the installation. So they have an Electron package that you've got to pull in:

```bash
composer require nativephp/electron
```

Give that a few seconds. The requirements are PHP 8.1, Laravel 9 or higher, and you've got to have npm. So the next one we're going to run is:

```bash
php artisan native:install
```

This is the one that asks you if you want to pull in the npm dependencies. In my case we'll say yes. Now the first time you ever do a NativePHP install and you run this, it's probably going to take a little bit of time, so be forewarned. But when it happens, just go make a cup of coffee or something—it needs a few minutes to do it. When it's done, it's going to ask me if I want to run the development server, and we're going to say yes. This should bring up a window here in a moment.

We have a window now. Something I will also mention is that in my experimentation yesterday I didn't get these warnings, so I'm not sure what that's about; for the sake of the demo we're just going to close this out. So we have our desktop app—that's what we're looking at right here right now. You'll see up top we have navigation or menus, just like any other app would. So far so good.

---

## Creating a Livewire Component and Basic Window Operations

Now since this is just going to be a demonstration, I don't want us creating a bunch of views. How about we do this: we're going to take the layout and copy the app layout to guest, and all I'm going to take out here is just the reference to a header and some navigation because some of these things require information from the user session. Then we'll snag a little copy from here; since we did the guest layout we'll leave welcome in there. Let's see if we get anything. Normally we're supposed to get a little hot reload, but it doesn't seem to be doing it just yet. That's okay. All we've got to do to get to where we want to be is stop that server and start it back up, but it does do hot reloads—it's alpha, sometimes it's going to happen, sometimes it won't.

Now we're showing what would have been essentially like the dashboard, but this is in the welcome component. To get us going, though, we're going to need to create a Livewire component:

```bash
php artisan make:livewire Windows
```

I don't have much Livewire experience, so we're going to use `Windows` plural because some of the names of what we're going to be using in NativePHP might have some conflicts. I'll just say that was a little bit of hassle. Now we're going to go to our Livewire component, `Windows`. So now we have `welcome`; we want to say it's a Livewire component—I believe there's the syntax for this. We want to add some stuff here: let's create just a `div`, make it rounded, give it a bunch of padding, give it a shadow. Now we're going to create a button; this button when we click on it we're going to want to open a window. We'll add the support for this, but let's just create ourselves a little button—make it black, make it twice as wide on the padding as it is tall, make it fully rounded, text white—and then we're going to say "Open Window". And if I'm not mistaken, with Livewire the buttons have to be in a `div` or something—I think that's right. Forgive me, I don't have much Livewire experience, but because of NativePHP I'm going to get to that.

So we have our component, but this isn't going to do anything because there's no Livewire method set to connect this to. So we're going to go to `Livewire/Windows` and let's create one—say we want to open the window. As you notice, it's doing that hot reload I was talking about. We're going to go to `Windows` and we want to open a window. Well, I'll tell you that this first one won't work because there is already a window that's open. You have to sort of take this into account—the windows that are already open. So what we're going to do is just open one like `Window::open('settings')`—actually I thought it was going to be like `name` or something, but heck with it, we'll roll with it and just call it `settings`. Then you want to bring in the facade:

```php
use Native\Laravel\Facades\Window;
```

So we have this, and if everything goes right when I click this button we should get another window—and we do. It's still getting that warning, but that's okay. So we have a window, which is cool.

Now let's start messing around with windows. That was opening a window. What we could do is add a close window. I'm not quite doing that—I have to, for the sake of the demonstration, not click or hit save because every time I hit save it does it. It's okay, no big deal. Let's give this thing just a little bit of spacing, now we're going to say "Close Window". If we do this correctly, now if I open a window we get the window, and if I click close we close it—pretty cool.

So that's basic window operations. You can do a thing where you can resize a window. Let's do that: we'll stick with the settings and this will be a resize. Now obviously when we're clicking open it's opening up just a copy of the page that we're on; we did close. Now if we do a resize, we get a different size window and we'll be able to adjust these size properties and things like that. You can say which window you want to retrieve, like if it's the current one, you can give it a page to go to. We could say go to the NativePHP website. We'll have to see if the window open part's going to be applicable. We're just having a little fun here, just doing a few things to try.

We get a little hands-on with it: open native PHP website. I think it's because we don't have an alias. Now the thing is, if I say `open`, I have to give this thing an alias—we'll just call it `settings` as well. Now if we do it, there we go, it opened up another window. So we have some basic operations.

You can give the windows titles, you can control their height, their maximum/minimum height, you can do those. Here's a good one: positioning of a window. Let's call this "Repositioned". If I say `open` and see—I think this is why it was doing that thing a second ago. So if I say `show all`, there we go, that's the one it had open. We're going to say open window right now, we want to reposition it—why is it not repositioning? Let's try `reposition` with coordinates, e.g., 200 by 300. So reposition isn't necessarily doing what I would like for it to do. If I open reposition again—some of these things, they're not going to be entirely working yet. Forgive me.

But you're able to do resize, you can make them focusable, you can move them, you can make them to where they don't even have a shadow. Since that other one's not working, we'll just replace it. I will tell you this: you'll see here that I'm going to say `noShadow`, but I hate the way a window looks without a shadow. Look at that—see how there's nothing behind it? How hideous is that? But it's a feature, so we can—I'm not complaining. Always on top, you can change background colors. So that's windows.

---

## Working with Menus, Dialogues, and Notifications

Now menu bars—I'm going to be honest with you, I couldn't get this one to work yesterday, but you know what, let's just run it. If it works, I'll be happy, but this was something I just could not get to work yesterday. What's the alias? It must have a different path or something. I think `use Native\Laravel\Facades\MenuBar;`—let's create one. I'm going to say `menuBar`, but I don't think it's going to work because I don't know what the issue is here. The other thing I'm noticing is when I click—where's it go? We'll just fire it back up because I noticed that up here with the file menu, you see how it says on the top left "Laravel" or "About View"? When I said menu bar, see how it says "phpstorm"? Maybe there is something that is actually doing here, so maybe let's go a little further with this. I just want to add some stuff. We'll try this because it is doing something. I need the menu—is there a menu like this? I bet there is. Facade not found—could you recommend it? Forget me here, I know we're probably going way too fast here, but I don't know about the whole thing. I'm not going to spend much time on a menu bar given we're having those issues. I'm not going to mess with menus either.

Dialogues—which are sort of cool. So let's change this to say `Dialog` and then we'll go up here and then did I change the name of it? Yeah, `dialog`. So we're going to say `dialog` there. This would be like if you wanted to open a menu to obtain a file, so you can do stuff like that. Of course you can have different dialogues such as one for selecting a file; this one you can figure a button using, so when a user confirms their selection, there is some sort of response that you get back from it with a hidden file. So yeah, you get the idea about dialogues.

Now the one that I want to hopefully get to work today is notifications. The hard part about this demonstration is I have a very large screen or monitor, so you'll see stuff here on the left, but the notifications on a Mac show up on the right. But I'm dying to see if this is gonna work because I had to put a ticket in yesterday because the issue I ran into is that if you go to this pathway—damn, sorry about that, re-looking—it's not there. The reason behind this is if you go to `vendor/nativephp/laravel/src/Facades`, there is not a `Notification` facade. If you go up a level there is a `Notification` class. So you end up having to do this. Let's go find—somebody had pointed out a thing on the issues. Where am I? Here—I got "Not showing up", this timeline is not synced with the documents. Okay, so they have responded. What we're going to do here is exactly like they say—they changed the title, but okay, forget my little frustrations.

So we're going to do this and then we're going to go here and we're going to say `notify`. Now I'm clicking notify and we're getting there—we're getting there—but if I click this, it's doing the stuff that it should do right? I'm not sure about the port numbers, but it's still not doing its thing. Yeah, client notification—we're following it. That was one I was really hoping that we could get it to go. I'm just a little surprised why this comment was left: "make sure you aren't broken as well with within the electron since you're using our semantic or just using via your resume thing to receive in them" and then of course "make sure you allow notifications from electron or even oh and or not silencing them." Well, I don't have the answer.

---

## Global Hotkeys, Clipboard, and Conclusion

See what else we got here: Global hotkeys—oh, this is kind of cool. So you may define multiple global hotkeys; unlike hotkeys made to define a job—so they're saying basically you type something on a keyboard and then you can get it to do something. A lot of hotkeys are used to open menus, so that's one of the reasons why you might want to do those. And then you can do stuff with the clipboard, which is sort of cool. They do have stuff that talks about broadcasting from WebSockets, browser events—I'd say probably let you all do this. I know this demo is running a little bit long, but nonetheless, for an alpha version, it's not bad.

There is a what is it—by LaraJobs that was doing it—oh, it's because I'm not logged into Twitter, but LaraJobs was doing this thing where they're doing like this little bounty where somebody built a desktop notifier for LaraJobs, you could win like 500 bucks. So if you want to get hands-on with NativePHP today, I'd say do that. It's going to be hard to pull off with the notifications because if you have to fire it from within Electron—meaning the desktop app—well ideally it should be that I should be able to do a cron job that goes and obtains the jobs from LaraJobs and then trigger a notification from that—that's how it should be. So to see what the solution some of these people are going to come up with, it's gonna be really interesting, but hopefully someone can build something that can do that within this alpha state. I don't know if that'll be achievable, but we'll see.

Nonetheless, NativePHP—it's a good start. I'm excited to see what people are going to do with this. I do have some plans to build some NativePHP apps—one for the Spoolup service that I started a month or so back, and the other for some of the AI stuff that I'm doing. So there's some stuff that I do plan on doing; I'm just looking forward to when this thing reaches a more stable state before I really get into it. But if you've enjoyed this video, leave me a like, comment, share it, retweet it, the whole thing—it's fun to get back to making content, and I hope the rest of you enjoy the rest of your day, and until next time, take care.

---

### Additional Code Example: Livewire Component for Window Operations

To clarify the basic window operations mentioned, here is a simplified example of a Livewire component that uses the `Window` facade:

```php
<?php

namespace App\Http\Livewire;

use Livewire\Component;
use Native\Laravel\Facades\Window;

class Windows extends Component
{
    public function openWindow()
    {
        Window::open('settings')
            ->title('Settings')
            ->width(800)
            ->height(600)
            ->route('settings');
    }

    public function closeWindow()
    {
        Window::close('settings');
    }

    public function resizeWindow()
    {
        Window::get('settings')->resize(400, 300);
    }

    public function repositionWindow()
    {
        Window::get('settings')->position(200, 100);
    }

    public function render()
    {
        return view('livewire.windows');
    }
}
```

And in the Blade view:

```blade
<div>
    <button wire:click="openWindow" class="bg-black px-8 py-4 rounded-full text-white">Open Window</button>
    <button wire:click="closeWindow" class="bg-black px-8 py-4 rounded-full text-white">Close Window</button>
    <button wire:click="resizeWindow" class="bg-black px-8 py-4 rounded-full text-white">Resize Window</button>
    <button wire:click="repositionWindow" class="bg-black px-8 py-4 rounded-full text-white">Reposition Window</button>
</div>
```
