# By Andre Madarang

## Introduction

What's up, guys? Andre here, and today I'd like to take a look at NativePHP. NativePHP allows you to create native desktop applications using PHP and Laravel and all of the tooling around the ecosystem. You can think of it as a wrapper around Electron, but it also has support for bundling your app with Tauri, which is similar to Electron but written in Rust and usually results in a much smaller application size.

NativePHP is another project by Marcel Pociot and the Beyond Code team and was just launched at Laracon US. Be sure to check out Marcel's talk at Laracon, which I will link to in the description below.

So NativePHP is still in early stages and marked as an alpha release, as seen in the documentation here. There are bugs, but it's actively being worked on and new versions are being released quickly. So we'll take a look at some of NativePHP's features and eventually build out an example app, which I have running here.

We are pulling from the Reddit API – it's a subreddit that shows cute dog pictures – and you can see we have thumbnails here, we have the number of upvotes, the number of comments, and if you click into it, you'll get a bigger image. Okay, and we also have preferences here, so we can change the theme to dark mode. So again, all of this is built with Laravel and all the tools you're familiar with, but it's running in a native desktop application.

So let's go ahead and get started.

---

## Installation and Initial Setup

I have a fresh Laravel app here; all I've done is `laravel new`. First thing: make sure you have Yarn installed, as NativePHP makes use of Yarn. I actually didn't have it installed on my machine, which resulted in some errors. So you can see I have it installed here. If you don't have it installed, the command I used to install it is `corepack enable` and that installed Yarn for me.

Next, let's go ahead and install NativePHP as a Composer package. We can say:

```bash
composer require nativephp/electron
```

Let me just open this up in VS Code. Okay, and now we can install it using this command:

```bash
php artisan native:install
```

Let's go ahead and install the npm dependencies, and we'll say "no" to the dev server because we'll run that manually. To do that, we can say:

```bash
php artisan native:serve
```

This should bring up our Electron app with the default welcome Blade view, and you can see it here with the dev tools opened. Here is our welcome Blade. So again, we have the full power of Laravel running in a native desktop application.

---

## Configuration and Auto-Reloading

Let's take a look at a few files. We have a config within `config/native.php` and for now I'll just keep everything as default. We have our `NativeAppServiceProvider` which sort of bootstraps our application. If I were to take a look here, you can see we have our menu which is adding some default menu items here, and we are opening the window with this size here. There are some other options here which I will get rid of just to keep it simple.

Example of the default window configuration in `NativeAppServiceProvider`:

```php
<?php

namespace App\Providers;

use Native\Laravel\Facades\Window;
use Native\Laravel\Menu\Menu;
use Illuminate\Support\ServiceProvider;

class NativeAppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Window::open()
            ->width(400)
            ->height(400)
            ->showDevTools(false)
            ->rememberState();
    }
}
```

If you make any changes in here, it will automatically reload the Electron app. So let's make our app smaller, say `400` by `400`, save, and you can see that it automatically reloads. Now, dev tools opening is pretty annoying every time, so we can close it here: we can say `showDevTools(false)`, save that, now it's off. One more thing you might want to add to the window is if you move this and save it, by default it does not remember the position, but if you wanted to remember, then go ahead and add `rememberState()`. Save that and you can see it's in the same spot now.

In terms of automatically reloading other files like our welcome Blade, you have to set up Vite to get that working. Let me go to our welcome Blade, close the sidebar for now. Welcome Blade, let's go to documentation here. Let's add some exclamation marks, save, and scroll down because it formatted it, but you can see that it did not update here. So again, we have to set up Vite for this. For now, let me just remove everything here, let's make a default HTML page:

```blade
<!DOCTYPE html>
<html>
<head>
    @vite('resources/js/app.js')
</head>
<body>
    <div>Hello there!</div>
</body>
</html>
```

Save that again; it doesn't update here. You would think you can reload here manually and you can, but you have to set up the default application menu for that, and I'll show you that later on. I'm hitting `Command+R` here and it's not reloading. So again, we have to set up Vite the same way you would in a typical Laravel application. We can make use of the `@vite` directive within our head tag: `@vite('resources/js/app.js')`. We also have to make sure that Vite is running in our terminal. So I'm going to open up my terminal here, let's stop this, I'll make another tab here with a vertical split, and this one will be responsible for running Vite:

```bash
npm run dev
```

Let's make sure our `native:serve` is running as well, and now you see our boilerplate app here. Let's make a change: "Hello there!" with exclamation marks, and it does update. So again, we have a full Laravel application running within the context of a native desktop application.

---

## Routing and Navigation

How about we just add another page here? Let's say a div "About" in an about page. Let's say `About`. Save that. Let's go ahead and make that route. So let's go to our routes file, let me just get rid of this, I'll make use of `Route::view()`:

```php
Route::view('/about', 'about')->name('about');
```

We're going to have a Blade view for that; I'll make it called `about`. So let's go to our welcome Blade and let me just duplicate this, duplicate `about.blade.php`, and we'll change this to "Home" so we can navigate back. Because our native desktop application does not have a location bar, so be sure to keep that in mind and make sure your navigation is in place for each page.

```blade
<a href="/">Home</a>
<a href="/about">About</a>
```

And let's say "About Page" here. Okay, let me save that, hit "About", and it goes to that page as expected.

---

## Opening New Windows

Now what about opening another window? Within the context of a web app, you don't really think about opening new windows, but within a desktop app that's something common you might do. If you go back to the documentation, we have a section for Windows here, and it's the "Opening Window", and we're already opening the default one within our service provider. We can open another one within there, and you can also do things like pass it a route.

How about we open a new window with the about page we just created, open by default? Let me copy this, go back to our code, go back to our `NativeAppServiceProvider`, paste that in, and we have to give it an ID. By default I believe the ID is `main` if you don't pass it a param, but in this case let's say `window-open-about`. Let's make it even bigger so you can see it open above our current window, and we don't want dev tools, so let me put that there. Oh, and we want to open the about page by default, so we can say `route('about')`. We have to make sure to give our route a name. So right here we can say `->name('about')`. Okay, save this as well, and now you can see we have two windows opened: the default one and the new one we just created which opens the about route.

Now what if we want to do this programmatically, say when we click a button? So let's go ahead and do that. Let me close this, let's cut this, and how about we make another button – or I guess a link in this case – right here. So let's go back to our welcome Blade, let's make another link here. We have to run arbitrary PHP code here, so we can go to another route, let's say `open-window`. Let's do that for now:

```blade
<a href="/open-window">Open Window</a>
```

Let's save that, go to our routes file, we can duplicate this one, this is going to be `open-window`, and we can paste in our code to open that window. Let's make sure to import `Window` – should be the facade. Let's go ahead and save that. Okay, let's click "Open Window" and that does work. However, if you take a look here, you'll see that it navigated to `/open-window` which we don't want.

There are a few ways we can solve this. I think the best way would be to make use of Livewire. I think NativePHP and Livewire share the same vision of making use of PHP wherever you can, so they pair very nicely with each other. But I want to keep it simple and not install Livewire, at least for this video. So we'll just make use of query strings here.

Let's go ahead and do that, so we don't want to navigate to `open-window`. Let me just cut this again, get rid of this actually. So we want to stay on the same page. In this case, that's the home page, but we'll make use of query strings here. So let's go back to welcome Blade; instead of `/open-window`, let's just make it a query string: `/ ?open-window=true` (or just `/?open-window=true`). Actually, we'll do:

```blade
<a href="/?open-window=true">Open Window</a>
```

Okay, save that, and let me just make sure our window is showing the default window. So we'll go here and save that. Okay, so we're going to `/?open-window=true` but it's still the main page, so we have to check for that query string within our routes file. We can make use of the `request()` global helper to check the query string:

```php
Route::get('/', function () {
    if (request()->has('open-window')) {
        Window::open('window-open-about')
            ->width(600)
            ->height(600)
            ->route('about')
            ->showDevTools(false);
    }

    return view('welcome');
});
```

Again, this would be much easier using Livewire and `wire:click` to run some arbitrary PHP code, but this should work hopefully. Let me save this, let's open our window. Okay, that worked, but we are still on the same page here. There's also an option to always keep this window on top if you wanted to do that. I believe the method is `alwaysOnTop()`:

```php
Window::open('window-open-about')
    ->width(600)
    ->height(600)
    ->route('about')
    ->alwaysOnTop()
    ->showDevTools(false);
```

Save that, close this, and reopen it, and now you can see it's always on top.

---

## Native Notifications

Let's take a look at notifications. Native notifications on the desktop – on macOS it opens up in the top right corner. So let's go to Notifications here and see how we can do this. Pretty straightforward: we have this `Notification` facade that we can make use of; it has a title, a message, and a `show()` method. So let's go ahead and make use of this. This actually didn't work for me in a previous version, let's see if it works in this newer version.

Again we'll do the same thing: we'll call it from the main route but we'll add a query string. Let me duplicate this, make the query string variable named `notification`, get rid of all of this, and we'll paste in our notification code:

```php
use Native\Laravel\Facades\Notification;

Route::get('/', function () {
    if (request()->has('notification')) {
        Notification::new()
            ->title('User Created')
            ->message('A new user has been created.')
            ->show();
    }

    return view('welcome');
});
```

Let me save that, import the `Notification` facade. We have to add this to our welcome Blade:

```blade
<a href="/?notification=true">Notify</a>
```

Save that. Why didn't this? Oh, because I didn't save the routes file. Save the routes file. Okay, or maybe I have to restart this. Let's try the notification here and yeah, it still doesn't work. But to make it work, we just have to say `Notification::new()` – right here. Okay, let's say title and message, and hopefully this works now. Save, and it's still not working. Okay, it's working now – I just had a setting on my computer which I had to turn on. If you go to your notifications, at least for a Mac, I had to turn on the setting here which allowed notifications when the screen is being shared, and also make sure you have it enabled for Electron, which is right here – you can see it is enabled. So now if I hit "Notify", there's the notification right there. Cool!

---

## Application Menus and Menu Bar

Now let's take a look at menus here. You saw in the default `NativeAppServiceProvider` there were some defaults. In `NativeAppServiceProvider` we had some defaults; you can see we have the app menu – so that's this right here. Let's focus this: you can see it has the name of the application which is "Laravel" by default. You can change that in the app name in `.env`. Let's actually do that here: let's say `APP_NAME=NativePHP App`, save, it should restart – and it's showing the notification again because we're on that route, I think we have to restart this. Okay, there is the new title, you can see it here in the app menu.

What else do we have here? We have a custom sub-menu named "About", and you can see it's just linking to the Beyond Code page and Simon's website here. You can see that right here – again, I have to focus this: "About" → "Beyond Code" and "Simon Hemp". We also have a custom view menu which allows us to toggle full screen, there's a separator, and there's also a link to the Laravel website.

There are a few other native menus we can make use of. If we go back to the docs here, let's go to "Application Menu" and you can see predefined menus here: we have the application menu, edit, view, window. How about we just get rid of everything here for now and start from scratch? So what do we have if we remove everything? Open up `NativeAppServiceProvider` and we just have this here – actually I guess it does register all the default ones if you don't define anything. So again, if we just want the native app menu, we can say `Menu::new()->appMenu()->register()`. Let's uncomment this, let's say `register()`, okay and we just have one. We can add what else was there – edit menu, I believe. Actually, before I do that, the edit menu usually has copy and paste; right now we cannot copy and paste using those global shortcuts. I'm trying to copy this, trying to paste it here, you'll see it doesn't work. But once we add the edit menu, which does have copy and paste, that should work. So `Menu::new()->appMenu()->editMenu()->register();` – save that, reloads, there's the edit menu, there's copy, paste, cut, and everything else, and now we should be able to copy this and paste it.

What else is there? View and window – again some defaults provided for us. So we can say `viewMenu()` and `windowMenu()` and those should be added for us. Check out the menu – there we go. Again some defaults here. Like I said at the beginning of the video, we can now reload manually or force reload with these common shortcuts – we'll do `Command+R` and `Command+Shift+R` – so Vite doesn't reload, you can do it manually once you have the view menu in place.

I don't think you can add to these menus – for example, if you wanted to add a custom menu item within the view menu, I don't think there is currently an option for that. So you would have to register it manually. So you would remove this and create your own view menu. Again, you can do that using what you see here. So let's do that: let's grab this, let's put it next to the window menu. Let me just clean this up. Now we have this about menu after window, and it has these two links. We also have the option for a label – what's the API for that? Custom sub-menus, yeah, just `label`. Let's grab that, put that after our links: `label('My Label')`. That should be fine. Okay, there it is. I believe there's an option for something similar to a label but you can emit your own event. Let's take a look at that: we already saw links, you can add a separator – I think I showed that already, but let's add one in between here. Okay, there should be a separator now before my label.

What's the other one I wanted to show you? Event-based menu items. Again, similar to labels but you can trigger your own event. I believe you can also add global shortcuts here. So let me grab that, paste that in. Let me just close the sidebar for now. This should be the same as my label but it should trigger this "my-event". How about we create that? Let me use the Vite window here – stop that, let's say:

```bash
php artisan make:event MyEvent
```

Okay, that was created. Back to our code, let me just import this. Let me save this – we should have that within our menu now. Oops, we have to restart Vite. And now I should be able to reload here with `Command+R`. Let's check out the menu here: we have "About" → "Trigger My Event". So now this should trigger `MyEvent`, but we have no listener on it yet, so nothing happens. But let's go ahead and make that work.

Let's go into our `EventServiceProvider`. Usually you put it within this `listen` array and define a listener class, but you can do it within the `boot` method as well and just provide a function. That's what we'll do here:

```php
use App\Events\MyEvent;
use Native\Laravel\Facades\Window;

public function boot(): void
{
    parent::boot();

    \Event::listen(MyEvent::class, function ($event) {
        Window::open('event-window')
            ->width(400)
            ->height(300)
            ->route('about')
            ->showDevTools(false);
    });
}
```

Make sure to import `Window`. Save that, and let's see if that works. So if I go here, "About" → "Trigger My Event" – and it does open that window.

You can also associate a shortcut with this menu item. Again, back to the docs, there are shortcuts somewhere down here – or hotkeys they call it. So for the last argument, we can say the shortcut here. You can see the list of what you can use in there, but for now this is fine. Let's put this within our `NativeAppServiceProvider` right here. So for the last argument here is the hotkey as a string – in this case it's `'Command+Shift+D'` and that should bring up our new window. Let me save that, back here, check it out – it does show here on the right. So `Command+Shift+D` – let's try that out – and it does open our window. Cool!

Now let's take a look at the menu bar. You can create menu bar applications with NativePHP as well. The way I think of it, there are two types of desktop applications: ones where you have a window opened and you work with your application in there – for example, apps like Slack, Discord, WhatsApp, or Spotify – these apps are always open and you switch to them when you need it. But there are also menu bar applications which are more lightweight and live in your menu bar. For example, Laravel Herd where you have quick access to change your PHP settings, or my favorite menu bar applications – this weather app I have just shows the weather, and also this calendar app which shows a simple calendar. So again, these apps live in your menu bar and provide quick access when you need it. So I think I'll do another video on menu bar applications, but let me show you it working here. It's pretty straightforward: let's go into our service provider, let's say:

```php
use Native\Laravel\Facades\MenuBar;

MenuBar::create()
    ->width(300)
    ->height(300)
    ->route('home')
    ->showDockIcon(false);
```

Make sure to import `MenuBar`. Just like our normal windows, we can provide a route here as well – any route name, but I'll just stick to our home route. So we should be able to see this within our menu bar. Let me save this. Okay, there's our normal app, but if we look in our menu bar, you can see we have this NativePHP icon which you can customize as well, and here is our normal app again. You can do whatever you want in here and provide the user with functionality in a menu bar app instead of a window.

---

## Database and Settings Management

Now let's take a look at databases. NativePHP allows you to use SQLite as a database for your application. Just keep in mind that we're in the context of an Electron app, so this database will only be local for this client.

How about we create a button here which creates a user – because there's already a default `User` model – and how about we show all of them within here as well? So let's go to our welcome Blade and add that. We'll add another div here, and how about one more here, and we'll say:

```blade
@forelse($users as $user)
    <div>{{ $user->name }}</div>
@empty
    <div>No users found.</div>
@endforelse
```

Okay, so that should display "No users found" for now. And of course we have an error because we have not passed in our users from our routes file. So let's do that – for welcome, let's just pass `$users = User::all()`. Let's make sure to import `User`:

```php
use App\Models\User;

Route::get('/', function () {
    $users = User::all();
    return view('welcome', compact('users'));
});
```

Save that – "No such table users" – so we might have to restart our app here. Let's go ahead and do that. Okay, it's still not working, and you can see this error here: "Skipping database migration while in development." That didn't happen when I was trying it earlier – it just worked. But there is this command here, let's try running:

```bash
php artisan native:migrate
```

So we'll stop this, let's try running that. Okay, so that used SQLite and that should have migrated our tables. Let's try that one more time. Okay, so now it did work – we see "No users found". Now let's create a button to add a user – or a random user. So let's do that again, right within our welcome Blade. Let's do it above here:

```blade
<div>
    <form action="/user" method="POST">
        @csrf
        <button type="submit">Create User</button>
    </form>
</div>
```

Save that. Okay, back to our routes file, it's `/user` – it's a POST request. Let's add that right here:

```php
Route::post('/user', function () {
    $user = User::factory()->create();

    Notification::new()
        ->title('User Created')
        ->message('A new user has been created.')
        ->show();

    return back();
});
```

Return back, and how about we add a notification as well as a success message? We'll grab that, paste that in here, save that. Let's say "User Created" and let's just say details about user here. Okay, let's save that and hopefully everything works. Let's create our user – and you can see it is adding, and there is our notification. Cool!

So again, just keep in mind this is a database that's local to this client specifically, and not your entire application. For that, you would have another typical Laravel application on the server which provides API endpoints for you to interact with – or for any client to interact with, whether it's a desktop app like we have here or, for example, a mobile app.

---

## Settings Persistence

Now let's take a look at how we can persist settings. Like I showed you earlier, we want to have the option for a light or dark theme. You can use the database for this, but if you take a look at the documentation, it says if you're only storing small amounts of data, then you should consider storing files instead. So you can make use of Laravel's `Storage` facade to read and write from, say, a JSON file. I actually did that initially, but I rewatched Marcel's talk and there is a `Settings` facade that makes this much easier to do. Under the hood, it's just reading and writing to a JSON file, and that's not currently in the documentation. So let's take a look at how we can do that.

First, let's create a page that has our settings. Let me just go to our – or let me open the sidebar first – let's go to our about Blade and let's make a new page here. Let's duplicate this one, let's say `settings.blade.php`. I'm not using layouts here – you definitely should – but this should be enough to get the point across, and in the final code I'll make sure to refactor everything to make use of layouts. So this will be your settings page:

```blade
@extends('layouts.app') <!-- we'll assume a layout later -->
@section('content')
<div>
    <h1>Settings</h1>
    <form action="/settings" method="POST">
        @csrf
        <label>
            <input type="radio" name="theme" value="light" {{ $theme === 'light' ? 'checked' : '' }}> Light
        </label>
        <label>
            <input type="radio" name="theme" value="dark" {{ $theme === 'dark' ? 'checked' : '' }}> Dark
        </label>
        <button type="submit">Save</button>
    </form>
</div>
@endsection
```

We have to add this to our main layout as well – or sorry, our welcome Blade / home page. So this will be this: let's move this down here, let's say "Settings" and link to `/settings`. Save that. You have to add that to our routes file. So I'll add that down here – I'm going to use a callback because we might need some added functionality here. So I'll say:

```php
Route::get('/settings', function () {
    $theme = Settings::get('theme', 'light');
    return view('settings', compact('theme'));
})->name('settings');
```

We also need a POST route to handle the form submission:

```php
Route::post('/settings', function (Request $request) {
    $theme = $request->input('theme');
    Settings::set('theme', $theme);
    return redirect()->route('home');
})->name('settings.update');
```

Make sure to import `Request` and `Settings` facade:

```php
use Illuminate\Http\Request;
use Native\Laravel\Facades\Settings;
```

Now let's make sure it goes to that page. Okay, and let's go back to our settings. I pasted in this form here – again, basic form that just has two options for light or dark theme. It's posting to this endpoint here – let me change that to `/settings` – so we have to create that route as well. Let me save this, let's go back to our routes file, let's create that. So let's say `Route::post('/settings', ...)` – it does take in the request, so it's either going to be light or dark, and the request variable is `theme`. You should do some validation in here, but I'm going to skip that for this demo.

We can make use of the `Settings` facade: `Settings::set('theme', $theme)` – again, it's just setting or getting values from a JSON file. So we say `Settings::set('theme', $request->theme)` and then we can return back to the home page: `return redirect()->route('home')`.

Let me save this. I'm not going to submit the form at least for now – let's go back to the home page and let's just echo out `Settings::get('theme')`. By default it should be `null` because it hasn't been set yet. So let's go back to welcome Blade and right here let's just echo out `Settings::get('theme', 'light')` – for the second param you can provide a default if it can't find anything. So we'll do that instead: say `light` – if this key does not exist in the JSON, then go ahead and just provide `'light'`. Save that, in our welcome Blade let's just echo out that theme variable that we're passing through – and again we haven't set this yet, we haven't submitted the form, but it's not going to find that key so it should show "light" here. Let me save this and it's showing "dark" – and that's because I think it's making use of the same file I used for the demo app. So right now it is set to dark, and I'm not exactly sure where this file lives on my computer, but hopefully it should change when we go to the settings. Let's set it to light, save that, and you can see it "light" now. So it does update correctly.

We can make this more dynamic and make sure the correct one is checked here. So let's go back to our settings Blade and we can use the `checked` directive – you can see right here I am just hardcoding "light" as the default, but we can use the `@checked` directive. I'm just going to paste it in here and check it if the theme is either light or if it's `null` – and actually I don't think we need `is_null` because we'll pass in 'light' if it's null. We can do the same for the other option for dark theme. So we can do that here, and there should be `dark`, and we have to pass in `$theme` to this view as well. Actually we can't use the `Route::view` we used earlier here – where is it? Right here we have to use a callback. So let's get rid of this – this is a GET request, this is settings – you don't need this, don't need this – we just have to return the view and pass in a theme. You'll probably want this variable across all your views, so you would use something like a view composer to do that, but for now I'll just do it manually:

```php
Route::get('/settings', function () {
    $theme = Settings::get('theme', 'light');
    return view('settings', compact('theme'));
})->name('settings');
```

Save that, and now it's "light". But if I change it to dark, save, it's dark here, if I go back here that should work – it's not working because I did not save – and you can see it moved to dark here. So again, dark → dark, light → save light – and it does work. Cool.

Now we need a few lines of CSS to actually change it to a dark mode or a dark theme. Again, I didn't use layouts here, so I'll just do it for the default welcome Blade, but I'll make sure to use layouts in the final code. How about we add `class="dark"` on this, and how about we add a style in here:

```css
body.dark {
    background: #222;
    color: white;
}
body.dark a {
    color: lightblue;
}
```

Does that change it to dark mode? It should be on the home page – save this, home page – and it does. How about we change the link color as well? So let me just grab this: `body.dark a { color: lightblue; }`. Okay, so once we have this `dark` on the body it should be dark mode, but if not it's just standard light mode. So again, we're already passing the theme variable right here, so we can just make use of that within our class. So let's get rid of this actually, let's just leave it there and we'll use it here as well:

```blade
<body class="{{ $theme === 'dark' ? 'dark' : '' }}">
```

Save that, right now it's light mode, but if I were to switch it to dark, save, it does switch to dark mode. And again, this setting should persist even if I were to stop the app and run it again – and you can see it's still dark mode here.

---

## Building the Example App (Reddit API)

Okay, now we can start working on the example app I showed you at the beginning of this video, where we pull from the Reddit API and show a bunch of posts. If you're not familiar with the Reddit API, if you just go to any subreddit – I'm here at `/r/rarepuppers` for cute dog pics – if you just add `.json` to the end, you'll get all of this information in JSON format. So let's grab this and how about we make a new route for this endpoint. So we'll make a new menu item for Reddit. I'll put it right here, let's say "Reddit":

```blade
<a href="/reddit">Reddit</a>
```

Save that, back to our routes file, and we'll do it down here:

```php
Route::get('/reddit', function () {
    $response = Http::get('https://www.reddit.com/r/rarepuppers.json');
    $posts = $response->json()['data']['children'] ?? [];
    return view('index', compact('posts'));
})->name('reddit');
```

Make sure to import `Http` facade: `use Illuminate\Support\Facades\Http;`.

Now, let's create the `index.blade.php` view. I am going to install Tailwind, or at least just to see the end result. So I'll just paste that in within the head:

```blade
<script src="https://cdn.tailwindcss.com"></script>
```

We should now have Tailwind. Let me just make sure here – underline, Tailwind, okay. Let's go to Reddit here, and it looks like it does work. So again, we just want an image here for the thumbnail and the title. So say:

```blade
<div class="space-y-4">
    @foreach($posts as $post)
        <div class="flex items-center">
            <img src="{{ $post['data']['thumbnail'] }}" class="rounded-full w-12 h-12" alt="thumbnail">
            <div class="ml-2">
                <a href="/posts/{{ $post['data']['id'] }}" class="font-semibold">{{ $post['data']['title'] }}</a>
                <div class="flex space-x-4 text-sm text-gray-500">
                    <span>{{ $post['data']['ups'] }} upvotes</span>
                    <span>{{ $post['data']['num_comments'] }} comments</span>
                </div>
            </div>
        </div>
    @endforeach
</div>
```

Let's see how this looks – okay, that looks decent. And if I passed in the posts correctly, we should be able to loop over this and I'll fill in the dynamic data. So for now, let's save that, and it looks like it is pulling the posts correctly. We have to fill out the image – I'm just going to paste that in here. So let's just `$post['data']['thumbnail']` as an array? Actually it's a string. The title is in here, and actually it should be a link because it should link to the single post page. So let me change this to an anchor tag – it should go to `/posts/{id}` and the ID is `$post['data']['id']`. Again, just take a look at all of the fields from the JSON API. For the title it should be `$post['data']['title']`. For the upvotes we have `$post['data']['ups']`, and for the comments it should be `$post['data']['num_comments']`. Hopefully I did that correctly. Save, and let me just say `space-y-4` class – but we are getting our posts from the Reddit API.

The single post view should be the same – I am just going to start pasting things in because this video is getting quite long. So I'll just paste in the route for getting a single post:

```php
Route::get('/posts/{id}', function ($id) {
    $response = Http::get("https://www.reddit.com/r/rarepuppers/comments/{$id}/.json");
    $data = $response->json();
    $post = $data[0]['data']['children'][0]['data'] ?? null;

    if (! $post) {
        abort(404);
    }

    Notification::new()
        ->title('Post Loaded')
        ->message("You are viewing: {$post['title']}")
        ->show();

    return view('show', compact('post'));
})->name('posts.show');
```

I also displayed a notification just so you can see some native functionality working as well. We have to create this `show` view. Let me bring back the sidebar, duplicate our `index.blade.php` to `show.blade.php`, get rid of everything in here – we don't need a foreach, we don't need a `space-y` actually we can leave that in – and I'll just paste in what I have here. Hide the sidebar again. So again, we're just showing our title and the actual image:

```blade
<div class="p-4">
    <h1 class="text-2xl font-bold">{{ $post['title'] }}</h1>
    <img src="{{ $post['url'] }}" alt="{{ $post['title'] }}" class="mt-4 max-w-full">
</div>
```

Save that, and this image might not always work because sometimes it might be a video or a gallery, but it should work for most of them. So if I did that correctly, let's go ahead and try opening up one of these posts here – and you can see we do have the larger image showing here. We can go back home – again, if I have layouts the dark theme should persist, and I'll make sure to do that in the final code. One more post here – it looks like it does work, and you do see the notification come up as well. Cool!

So there you have it, guys – a look at using NativePHP to build native desktop applications using Laravel and its surrounding ecosystem. Again, at the time of this recording, it is currently in Alpha, but you can see it is functional and you can make working applications with it. Like I said earlier, this project is being actively developed with new versions coming out very quickly, so be sure to check it out and maybe you can be part of its development and growth in the future.
