# By ThePrimeagen

## Introduction

All right, so I literally know nothing about Laravel. I think the only thing I've ever done was a small amount with TJ where I wrote PHP 4.5—or no, 5.4—and TJ wrote the Laravel side. So I don't know how modules work; I still used `require_once`. Like, I know nothing about PHP; this is real. So we're going to do it. Okay, I'm going to really do it. I'm going to learn Laravel. I'm going to learn how however these imports work, which I actually don't have any idea how these imports work. We're going to figure out all the stuff, and we're going to enjoy all of it. So I don't know what any of this stuff is.

So I kind of want to build Chirper with Livewire. I assume we want Livewire—that's probably the thing I want to do. Deploying and conclusion, okay. So introduction: PHP framework for web, Artisan welcomes you to the Laravel Bootcamp. This guide will walk through building a modern Laravel application from scratch. To explore the framework, we'll build a micro‑blogging platform called Chirper. Okay, hell yeah brother, I love it. I don't know what micro‑blogging is or something called Chirper—I literally have no idea what that could possibly be.

Choose Your Own Adventure: Blade, Livewire, or JavaScript? Laravel is incredibly flexible, allowing you—I almost made the whole "touch your toes" joke but I just decided not to because that would be just so Blade.

Blade is a simple yet powerful templating engine that is included with Laravel. Your HTML will be rendered server‑side, making it a breeze to include dynamic content from your database. We'll also be using Tailwind CSS to make it look great. If you're not sure where to start, we think Blade is the most straightforward. You can always come back and build Chirper again using Livewire or JavaScript. Okay, so maybe we should just start with Blade. Let's just start with what they suggest to be the first place you start with.

---

## Installing Laravel

Installing Laravel—which I have not done any Laravel‑ling. Okay, if you have installed... I got to do that. I think I don't—I'm not sure if I have done that. Download for Windows—um, how do I do it for Linux? "One‑click PHP development environment, zero dependency, zero headaches"—do they have one for Mac OS? Do they have one that's—I what? Why is it download for Windows or for Mac OS? I don't want to damage—get the damage out of here. I don't even know what the damage is, to tell you the truth. Okay, so I guess we're not going to use that. So whatever that is—you already have this? Oh, I already have this. Well hell yeah brother. What did I get? Is that because I downloaded that whole `dev` and `run PHP` thing? So this gives me PHP—where does it put it? Oh, I see that—okay, PHP, Composer, and Laravel have been installed successfully into your—let's see. Please restart your terminal or run this—oh, I got a new thing to update my path. I don't want to do that. I'm not a big fan of updating my path like that.

All right, hold on. What is this one? Bash examples—all right, `local/bin`—what is Herd Light? I don't know what Herd Light is. PHP, any scan—okay, so this must be this stuff. Okay, so I don't like that they put something in `profile`. I don't really know what to do that sneakily up.

So I guess what I should probably be doing is taking—let's go like this, let's move profile—I want to just call it like a PHP profile, right? Because I don't really want that right there, you know what I mean? And then I want to go to my little `zshrc` profile and then they want me to source that—source PHP profile, right, brother? I don't want them to get into my stuff like that. So I should be able to go like this: `dev` on `run PHP`—there we go, we'll redownload it, go through the whole thing. Right, are you on a Mac? No, so I'm going to just go through the whole thing because I want it to all work. "You could not automatically update your path"—please, okay, good. I don't want you to update my path, that's the thing. Okay, good.

So now that I have that, I should be able to `hash -r` and I should be able to call PHP. Does Laravel have something? How about `composer`? I don't see composer. I thought that that would work because I thought I did a little—oh no, it didn't because I didn't actually—okay, I know what happened here. I didn't go like this: `pwd`—Dev and got to get everything out there, and then here I'll close that down and reopen it. So now I should have `composer`, right? Yeah, there we go, we got `composer` now. Perfect, awesome.

Okay, so I think we're there. I think we're doing good. Okay, so I need to go like this:

```bash
composer create-project laravel/laravel chirper
```

I wonder what that means. Okay, well here I'm going to go to my personal and I'm just going to go like that. So I don't know what that's doing—40 packages, okay. Wait, hold on, we have a user table. Where was this created? What was—database SQLite—hey, I know SQLite! I love that they've chosen SQLite—that makes me feel really good, you know what I mean?

Let's go into—I guess, what do we call it? Oh, it's called Chirper—is that where the name comes from? Oh, okay, yeah, yeah, yeah.

We don't have—go please. Okay, so I'm probably going to want to go like this: install PHP—I probably want to install PHP tree‑sitter—I don't really have that for good highlighting. Let's go like this: `ts install`—let's also do maybe `phpdoc`—that seems like a good plan—`phpdoc`—yeah. And then let's go to Mason and look for PHP—is there something easy—coding standard? What's like the PHP intellisense? What is the—oh, Blade tree‑sitter too. Okay, okay. Oh, `ts install blade`—I don't—let's see intellisense—intellisense—okay, okay, okay. So I'm going to install that bad boy—let's install intellisense—there we go—nice `npm install intellisense`—nice. I love that when you `npm install` a PHP package. Now, I personally probably would have gone with `composer install`—to me that seems like you're using your own stuff, you know, dogfooding. Blade formatter—maybe—is there a formatter? I'm not even sure how to do formatters.

Okay, so this isn't too bad, by the way. I know there was some talk on Twitter that to start an app, there's just a huge amount of files that are used by PHP or by Laravel to start a basic project, and everybody kind of was dunking on it. Do you guys remember that? Are you ready for me to absolutely destroy that argument with a single counter‑argument? So obviously there's a lot of this—look at this—there's a lot of stuff that goes on here when you start a new—I'll just pick the most popular JavaScript framework meta‑framework Next. First off, you get like 360 Node.js packages, which greatly outweighs anything that you see here—it's just hidden behind a folder called `node_modules`, so you feel like it doesn't count. Anyways, on top of that, this comes with authentication and your own user table; you use Clerk.js—this just gives you Clerk.js for free. Everything that you use and download and extend your project with—because it doesn't come with it—this thing already came with it. So when I hear that, I just think there's a bunch of yapping and that's it. I want you to stop doing that.

Anyways, let's keep on going.

### Checking PHP Version and Starting the Server

Okay, so you'll need a supported version of PHP before continuing. What is my PHP version? What is PHP up to these days? I got 8.4.1—is that good? I think that's good for simplicity.

`composer create-project` command will automatically create a new SQLite database, by the way. I love SQLite—I know SQLite. At `database/database.sqlite` to store your application's data. After the project has been created, Laravel or start Laravel's local development server using `php artisan serve`. Okay, so I do `php artisan serve`—cool, I got it.

Once you've started the Artisan development server, your application will be accessible at `localhost:8000`. Oh, nice—well look at that, that looks beautiful. Okay, we got some documentation, we got some news, a vibrant ecosystem, we got Laracasts. Okay, cool—good start. This is a good start.

Okay, so let's keep on going with this Chirper business. Hey, we got some chirps to do. Good answer.

### Laravel Sail (Optional)

"What is a vibrant ecosystem?"—not really sure, I think it means it has bright colors.

If you do not have PHP installed locally, you may develop your application using Laravel Sail—a lightweight command‑line interface for interacting with Laravel's default Docker deployment environment, which is compatible with all operating systems. Before we get started, make sure to install Docker for your operating system. For each alternative installation method, check out the full installation guide. So I don't know if I even have Docker currently—I'm not even sure if I've even tried—oh, I have Docker—okay, never mind, that was confusing.

The easiest way to install Laravel is using the Laravel build service, which will download and create a fresh Laravel application for you. Launch a terminal and run the following command: well, I don't want to do that because we already have—I want to start from the beginning. Skip all this—no, I'm not going to skip all this, I'm just going to keep reading. I'm going to read documentation from top to bottom, from left to right, and just do the whole dang thing.

By default, the installer will pre‑configure Laravel with a number of useful services for your applications, including MySQL database server—give me that SQLite. If you wish to use MySQL instead of SQLite, you may use a custom Sail service if needed.

After a project has been created, you can navigate to the application's directory—can Sail it up, we can Sail it up. When developing applications using Sail, you may execute Artisan, npm, and Composer commands via the Sail CLI instead of invoking them directly. Interesting, that kind of seems like a strange way to go about things, but okay.

Once the application's Docker containers have started, you should run your application's—okay, we don't need to do anything with that one.

### Installing Laravel Breeze

All right, installing Laravel Breeze—what's Laravel Breeze? What is this? Next, we'll give your application a head start by installing Laravel Breeze—a minimal, simple implementation of all Laravel's authentication features. Oh, I love authentication! I love authentication—including login, registration, password reset, email verification, and password confirmation. Once installed, you are welcome to customize the components to suit your needs. Laravel Breeze offers several options for your view layer, including Blade templates or Vue/React with Inertia. For this tutorial, we'll be using Blade. I like this.

Open a new terminal in your Chirper project directory and install your chosen stack. Okay, so we want to do:

```bash
composer require laravel/breeze
```

So Laravel must be the home—like the name of the owner of these packages—and then slash and then the next thing is the name of the actual package you're installing. Okay, look at that—see, we're gaining knowledge—knowledge gained. There we go, I like it.

Then:

```bash
php artisan breeze:install blade
```

Now Blade is the HTML stuff, right? I'm pretty sure that's what it is. Watch you single‑handedly boost the usage of PHP—that'd be awesome. I like PHP; I built my first business on PHP. The reason why I worked at Netflix for 10 and a half years is because I programmed PHP—I want you to think about that for a second.

Blade is "we have JSX at home"—well, okay, I'm not sure if I like JSX. I'm still not sure how I feel about things. Breeze will install and configure your front end—the thing is, I probably do like JSX, it's just that I've been scarred from React, but I think Solid could save me from my hate of that whole environment.

Okay, so I did this one. I don't really understand the difference between `composer` and `php artisan` yet—like, I don't understand these two yet, but I have them boxed up. We did use `php artisan` to do something twice now, and I don't know why versus `composer`. We'll just pretend like I understand.

Breeze will install and configure your front‑end dependencies for you, so we just need to start a Vite development server to automatically recompile our CSS and refresh the browser when we make changes to our Blade template:

```bash
npm run dev
```

Okay, is that different than this? So do we go `npm run dev` also—so does that mean I now have two things? Port 5173—is that okay? Laravel's local development server powered by PHP's built‑in web server—Laravel say lightweight. Yep, your application's app URL is just `localhost`—really just `localhost`—oh gosh, it's so bright. Oh, it's so bright—why would you lie to me like that? Right into my face. So app URL must be something else, right? Oh my gosh, my eyeballs are actually bleeding. Wow, that hurt.

All right, did this change at all now that we have—oh, it did change—we are now in light theme. Oh look, login and register—wow, we got new items in here. Interesting—is that from Laravel? This is what stack and shift configuration looks like? Is this what it is? Well, let's keep on going.

If you refresh your new Laravel application in the browser, you should see a Register link at the top right—follow that to see the registration form provided by Breeze. Okay, cool, awesome—well that seems really easy. That seems shockingly easy.

Let's create an account: name: "The Primagen", email: `primagen@gmail.com`, password: `ASDFASDF` (don't save that). Register—hell yeah brother, I'm logged in! I'm logged in—light mode kind of hurting the eyeballs, kind of emotionally bruising me right now, but that's fine. We're in.

---

## Models, Migrations, and Controllers

So now let's start creating some chirps. You're now ready to start building your application. Let's allow users to post short messages called chirps. I like this—dude, this is kind of like—I bet you if you made a real website that allowed you to do chirps, it's like a billion‑dollar idea.

Models, migrations, and controllers—I know all those words! I know all of those words.

To allow users to post chirps, we will need to create models, migrations, and controllers. Let's explore each of these concepts a little deeper. I like this.

### What are Models?

So this is Eloquent—this is the feature that Taylor developed that everybody hated and now everybody loves. Should I read a little bit about Eloquent before moving on? Yeah, let's read a little bit about this before going on, just so I have like a good idea of what's going on. I feel like this is a really great way of doing things where you start here—you know what you're about to do, let's get some depth going on here, and then we'll come back to this.

This is how I like learning, by the way—I like to learn by going through everything and just trying to understand it.

All right, so Laravel includes Eloquent, an object‑relational mapper (ORM)—oh, is that what ORM stands for? I've written my own ORM at one point, brother. Do you know George Hotz? I mean, I know of George Hotz. That makes it enjoyable to interact with your database. When using Eloquent, each database table has a corresponding model that is used to interact with the table. In addition to retrieving records from the database table, Eloquent models allow you to insert, update, and delete records from the table as well. Okay, that seems pretty good. I like where this is going.

Before getting started, let's make sure we have configured a database connection with your application—we'll do that later. I'm not too worried about that; I just want to read and see what it is.

If you're new to Laravel, feel free to jump into the Laravel Bootcamp—the Laravel Bootcamp will walk you through building your first Laravel application using Eloquent. It's a great way to get a tour of everything that Laravel and Eloquent have to offer. Oh, maybe okay, so maybe I should just start there first. Okay, we can start there first—it's telling me to start there first. Let's start there first.

### Migrations

Migrations allow you to easily create and modify the tables in your database. They ensure that the same database structure exists everywhere that your application runs. Okay, cool—migrations. I've also tried to write my own migration system—it was very hard, but it worked out.

### Controllers

Controllers are responsible for processing requests made to your application and returning a response. I also did this—wow, this is just like how I wrote it when I did PHP way back in the day. This is cool.

Almost every feature you build will involve all of these pieces working together in harmony—very eloquent of you.

To the `php artisan make:model` command can create them all for you at once. Okay, let's create the model, migration, and resource controller for our chirps with the following command:

```bash
php artisan make:model Chirp -mcr
```

Okay, so this must mean `-mcr` must mean model, migration, and controller, right? I assume that's what it means. So apparently they're saying that you can also go like this and go `help`—let's see what do we got here—create a new Eloquent model class—`make:model`—OK, name of the model, generate a migration, seeder, factory, policy, resource controller, and form request classes for the model. Controller creates a new controller for the model. A factory—oh, there's a factory for my model—I can get a factory. `-m` for migration—oh, what's `-r` then? Resource—indicates that the controller should generate a resource controller. Oh, okay, that seems fun. Oh, there's tests—we're not going to test that. I would hate testing—testing seems stupid. What a good call—screw that.

So we're going to make a model—it goes into `app/Models`. Migrations go to `database/migrations`—creates `chirps` table. Oh, I bet you this is actually—I bet you all this does is grabs the database connection and then effectively just inserts or `CREATE TABLE` whatever. Let's see what do we get here—yeah, so just does a `Schema::create('chirps', function (Blueprint $table) { ... })`. I don't even know what that means. And why is there `Illuminate` at the top? Why is the Illuminati at the top? That's okay—so I don't understand this—I do not understand the Illuminati and why they're at the top. That is not okay.

I think a migration file looks better in Rails so far—versus Illuminati, not really sure.

All right, this command will create three files for you—one timestamp. Oh, the timestamps—how they organize which migrations run first—very cool. So they must have some hidden table called like `migrations` which is probably this timestamp right here—that's my guess—and that's how they know if they need to run more migrations. How much do you want to bet that's the case? Yeah, bingo—yep, I bet you that's how they do it.

All right, `app/Http/Controllers/ChirpController.php`—the HTTP controller that will take incoming requests and return responses. Nice. Okay, cool, so there's obviously some sort of router at the top of all this that knows how to route things to specific areas. And I wonder what the return requirements are.

### Routing

We'll also need to create URLs for our controllers. We can do this by adding routes, which are managed by the `routes/` directory of your project. Okay, so they do file‑based routing—file‑based routing is kind of interesting until you need some sort of semantics on top of it. One thing I've always kind of hated generally speaking about file‑based routing is that eventually you need something more than just one route goes to one resource type location, and then you end up with this weird thing where people have these routes where the file names are like some sort of filename and it looks like this, right? Or it does something strange like this—that just always ends up being annoying. It is dumb.

Not in Laravel—okay, awesome. Oh, very cool.

Because we're using a resource controller, we can use a single `Route::resource` statement to define all the routes following a conventional URL structure. To start with, we're going to enable two routes: `index`—the route that displays our form and a listing of chirps—and `store`—a route that will be used for saving new chirps. We're also going to place these routes behind two middleware—oh God, middleware—I love middleware! The `auth` middleware ensures that only logged‑in users can access the route—oh, I like that—and `verified` middleware will be used to decide whether to enable email verification.

All right, so let's look at this—where is this? This is `routes/web.php`. All right, so this does look good. The real question is: do I create that? Oh, wait, wait, wait—what? Chirper is not a git directory? Oh my gosh, I didn't know.

I shouldn't do that—`git status`, `git ignore`—I assume this is the correct one. Let's see—we don't do anything in `node_modules`, nothing in `public`, no `storage` keys, nothing in `vendor`, `.env`, `Homestead.yaml`, okay—yeah, yeah, yeah, yeah, yeah—okay, that all seems fine. By the way, what the heck's Fleet or VS Code or IDEA? Wait, actually what is Nova? All right, `git add .`, `git commit -m "Batman"`—and there we go.

All right, so do we have a `web.php`? We do have a `web.php`. So what do we have here? Let's see—we have `use App\Http\Controllers\ProfileController;`—I still don't understand this, but `App\Http\Controllers`—okay, so that's this. Looking at this, other than this thing being a capital 'A' and the other one being a lower‑case 'a', the rest seems to make sense. So there must be something called `ProfileController` under `App`—okay, yeah, yeah, okay. And then there's also `Illuminate`, which I don't even see where `Illuminate` is—so I don't understand this global Illuminati thing. It's very scary.

All right, anyway, so we have the following: we have a `Route::get` for `/` and `/dashboard`, and then we have middleware for `auth` and `verified`. And then we do this whole `Route::view`—which must be the current directory—yeah, that must be the current directory, and this does authentication. Okay, and then `Route::view` must be like—and then of course the dot—this must be joining two strings together—it just looks like it's actually doing a dot access, which is a little bit confusing to me, but I think that's what it does. I can't remember.

Anyways, let's go back to this thing and see what they've done. They want us to add a new `ChirpController` in. So let's see if we got some `use App\Http\Controllers\ChirpController;`—I don't get any autocomplete here, so I don't know if that's me being bad or something else being bad. I do have a `ChirpController` which has a bunch of nothing in it—cool. And I also have a `Models/Chirp` which has nothing in it. Okay.

It's you being bad—it's me being bad. Even though I did—I thought I had intellisense here—let's just try quitting `vim` and reopening `vim`—that's a classic—it just works. The motion clicked last night after two months—best feeling ever. It does feel really good.

Okay, so we need to add the route:

```php
use App\Http\Controllers\ChirpController;

Route::resource('chirps', ChirpController::class)->only(['index', 'store']);
```

And we also need to apply middleware:

```php
Route::resource('chirps', ChirpController::class)
    ->only(['index', 'store'])
    ->middleware(['auth', 'verified']);
```

Now, `store` is a POST, but `index` is a GET—confusing. Let's just try typing it ourselves: `Route::resource` and inside of it it's going to be `'chirps'`—can I use double quotes? I feel really uncomfortable with single quotes. And then we're going to do our `ChirpController::class`, and then from there I think there was some other stuff I need to do—`only(['index', 'store'])`. And then we're going to do some more of this—`middleware`—that makes sense. Yep, we're going to do a middleware which requires it to be authenticated and it requires it to be verified—meaning I've done email verification—which also makes sense. And the little semicolon at the end—that seems right.

`Route::resource` knows—which is a GET—which is a POST? Weird, that seems hard, but `store` must be something that is a POST operation. Okay, well give me that—so `store`—oh, there it is right there—so I wonder if it calls this function—I wonder if `store` calls that function but `index`—oh gosh—display a listing of the resource—well there it is right there—`index` and `store`. Okay, wow, okay—there we go. That feels good—I feel like I understand that.

All right, so we have our chirps and so now we can do `GET /chirps` to `ChirpController@index` and `POST /chirps` to `ChirpController@store`. Interesting. There's that bright screen again—I really got to fix that.

So if I go to `/chirps` there's nothing there—okay.

Why does my mouse feel laggy? Why am I lagging? What's going on with this? I open up Firefox once and it's like my whole system sucks. Where is this all going? Do I have something—why is Firefox using so many units of energy? What is Firefox doing? Why do I need that much CPU? Firefox—well here, let me go like this—I guess I'm just going to download Chrome for a second because this is kind of crazy. Can we all agree that that seems a little intense? Okay, well I guess I do have this video playing—maybe because I was having that video playing, it would use—okay, we're up to—okay, that is a lot of energy. Did that drop it? It did in fact not drop it. I figured that that would drop it but it didn't. Crazy.

Oh, I did the thing again—it's so bright! Oh, why is it so bright? Download Chrome—why is Chrome not download? Why is it going to `google.com`? How is this a thing? How is Chrome going here? Just let me download Chrome for a second! Okay, there you go—downloaded it—awesome. So then I can just do `sudo dpkg -i google-chrome-stable_current_amd64.deb`—you know what I'm talking about. Everybody—Chrome stable—yeah, let's do it. The password is `123`—yeah, yeah, yeah, yeah, yeah.

Okay, so I should just be able to go like this—Google Chrome—now here I'm going to close this for a quick second, just because it's probably going to make me log in and stuff. Hold on one second—make Google my default browser—I don't know if I actually wanted to do that, and I definitely don't want to send my usage and statistics to Google because Google's kind of the devil. I don't know if you know this, but there's like this competition that Google is in with Satan to see who can be Satan better, and it just kind of seems like Google's attempting to win that competition. That seems like a strange competition to begin with—they're just like, "Hey brother, of course calling the devil brother—of course"—classic behavior.

All right, hold on—give me just one second. I gotta get—I gotta do like two things—hold on, I'm logging in—I have so many logins—just hold on—there we go. All right, everything's feeling a lot better all of a sudden. Yeah, yeah—Firefox is still running somehow—not really sure how that's possible—`kill -9` Firefox—not really sure how that's possible. Pretty sure I killed you, yet here we are. All right, okay, that was weird.

Anyway, okay, so we're looking pretty good—we got those things taken care of.

---

## Testing Routes and Controllers

All right, so let's look at this one. Let's test our route and controller by returning a test message from the `index` method of our new `ChirpController` class:

```php
public function index()
{
    return 'Hello World';
}
```

But then we actually want to render a Blade view. We'll update the `index` method to return a view:

```php
public function index()
{
    return view('chirps.index');
}
```

And then we need to create the view `resources/views/chirps/index.blade.php`.

Okay, so I'm going to go like this instead of doing that—I guess I want to do a view—`view('chirps.index')`. Undefined? Oh, `view` is a helper—it's not `HTTP`. Okay, there we go.

So I did that—one word of advice: yeah, I'm a junior developer—I needed to fart, but turns out it wasn't a fart, it was a shart. Now the whole place smells like shart—what would you do in this situation? P.S. I work from home. Dude, I'd lean in honestly—I'd keep letting them fly, tell you the truth. Don't let anybody tell you what to do—don't let anybody tell you how to live your life, okay buddy?

All right, so I got to go `chirps/index.blade.php`—let's go. I don't want to have to write that all in.

All right, so let's look at this. Apparently I don't have PHP highlighting—give me the meat—I thought I had PHP in here—why aren't you displaying? Give me the meat. Let's go.

Thank you very much, Digital Fizz, for the six gifted subs—due to the Valor and bonus—and thank you, Sleepiest, for the six gifted subs. YouTube rocks—well hey, thank you very much friend. Sardo, appreciate that.

Okay, that's kind of there. All right, oh look at this method—`POST` action route `chirps.store`. Okay, okay, we got `@csrf` and `@method('POST')`—I don't really know what any of these things are. I've never heard of an `@csrf` or `@method`—so this is kind of a new thing for me. I don't really know—`x-primary-button`—I'm not really sure what that is. We got a `@section`—okay, but we're surfing brother, we're surfing hard right now.

Blade components—yeah, yeah, we're getting there—let's just go one thing at a time.

Admins timed me out—hey, it's okay. French Sardo, do not say sorry—never say sorry. French Sardo, rule number one of the internet: never say sorry. Never—never say sorry. That's it.

Refresh the page and your browser will see a new form rendered. Oh, really? Okay, that's because we got this thing right here. Okay, so that's because we do this, which will give us a message text area in which we can do this whole like `name="message" placeholder="What's on your mind?"`—oh yeah, you want to hear something funny? When I was creating my startup called "Viewer", we had the catchphrase "It's what's happening" and we hated it so much. And now Twitter—if you look up Twitter on Google, I believe it says "It's what's happening"—boom. Think about that for a second—that's kind of funny. I did that like 12 years ago and it was like "that's not a good phrase"—it's not a good phrase. "It's what's happening"—it's just not a good phrase.

All right, so I don't know anything about what's actually happening here, so we're just going to move on. This looks like Tailwind—rock on—we got some Tailwind and then everything else I don't know what's happening. So let's go back here.

Let's see this—oh, it's so bright—oh, it's so bright. I want to make a dark mode for this—how do I enable dark mode? Isn't there some sort of Tailwind config? Is there like a `darkMode`? Theme, font family—can we do something with Tailwind dark mode? Oh my gosh—hey, thank you for the two community subs, Fox. Appreciate that. Oh my gosh—oh, it's continuing to be so bright.

I farted—it was a wet one. Thank you, thank you for telling me this—this is what I needed in my life—was for everyone to say that dark mode selector if you want to support dark mode toggling. I don't just want it to happen—is there just like a—does it just—is there just a—is there just like a thing? Customizing—okay, you know what? I don't even care—we're just going to deal with it. I'm just going to live with it. I'm sure we'll change it at some point.

All right, that's it—refresh page—I do see that and then we have this Chirp button. And how is that Chirp button created? It's called `__('Chirp')`—what is this? I don't know what this means—what is a double underscore? It's called as a function with the word Chirp—is that supposed to be like some sort of string interpolation? i18n—oh, okay, it's a translation function. Who runs the translations for Chirp? Hey, Catman Dev—thank you, Cat Devman—thank you very much—Merry Christmas, hey Merry Christmas you fool. And Wampy appreciate the Twitch Prime.

Oh, I knew that it's just this thing—I don't know what that is—i18n—oh okay. Anyways, awesome. You know what I'm gonna do? I'm gonna go like this—let's go—um—let's throw—oh gosh—let's go like that and then I think in this thing you can actually control it with `dark:`—dark—apparently my system has light theme as its default—there we go—that looks way better—now I don't feel so nearly as bruised as I just did. There we go. You can add the `selector` when at the top and confirm—oh that's cool brother. I've seen you say this like 900 times—don't worry, I get it—we're just not doing it. I want to make it so that my website does it—does that make sense? I want it so that we do it via the CSS—we don't do it via the system stuff.

---

## Adding Navigation and Creating Chirps

Let's take a moment and add a link to our navigation menu provided by Breeze. Update the navigation Blade PHP component provided by Breeze to add a menu item for desktop screens. From this point forward, we make changes to our Blade templates and they will be automatically refreshed in the browser whenever Vite development—we already have that.

Let's take a moment to add a link in the navigation menu. I like that—provided by Breeze. So I guess there is just Dashboard which I don't know what Dashboard is—I really don't.

Anonymous gifter—thank you for the Tier 1 gifted sub to Coderwoman7—Coderwoman7—is that really sound like Code Girl 007? I'm just saying—the similarity is getting a little too ominous for me. Rafael, thank you very much.

All right, so if we do this one—update your `navigation.blade.php` component to provide a Breeze menu item. Okay, so let's do that—`navigation.blade.php`—and there's that whole like not highlighting anything again—I'm not sure why that's not highlighting anything, but that's fine.

All right, so where do we have this navigation? What are they saying? I bet you it has the word Dashboard right here—so this looks like `application-logo`, `nav-link`—so we have our Dashboard link right here. So we have this `x-nav-link` which I still don't know what all these `x-`'s mean—these `x-`'s are confusing. So we're going to do this one: `:href="route('chirps.index')"`—okay, so `chirps.index` renders the Blade `chirps/index` page. And so everything is called `chirps.index` and that's because `ChirpController@index` right here—that's somehow automatically hooked up. So when I do `route('chirps.index')`, that must be the same thing as doing `chirps/index.blade.php`. So if I had to say `chirps.foo` there must be a template called `chirps/foo.blade.php`—that's what I'm thinking.

That is from the routes, not the view—so you're saying the `web.php`—yes—`chirps.index` which is `index` from the controller `ChirpController`—it's going to be this thing which then calls `view('chirps.index')` which then goes to `resources/views/chirps/index.blade.php`—that's what happens. I'm pretty sure—I'm kind of catching this.

Oh my gosh—the double gunshot just got me right there. So we do the exact same thing—so we do this whole `route('chirps.index')`—so that must be a create string of some sort—there's something about that and I don't quite understand it, but that must be what it means.

Okay, `navigation`—I almost said "vagination"—and then do `chirps.index`—yeah, that's what we did. And `route` is—let's see—`chirps.index`—my guess is—what is this? `chirps.index`. Thank you, Code Girl—and hey, quit abusing it.

Ah, there's chirps—hey, that's where I'm at. Let's see what it did—let's see what we did here. I really need highlighting—this is very annoying.

Okay, so it gets the `active` pseudo‑class if the current request route is `chirps.index`. And obviously `route()` must take a magical amount of—translate whatever—however `views/chirps/index.blade.php` gets translated into HTML template or whatever it is into a route some sort of URL—it then takes that and this function right here does the translation layer.

Okay, I'm here learning. Odin weekend hackathon—seems fun. Yeah, dude, I actually wanted to do the weekend hackathon—I just wish I would have known and I wish Ginger Bill would not have done this at this time right now. I really wish Odin would not have done that during this time of the year. Hakata Baby—appreciate the 200 bits just because—it's like families in town—I'm going to be done at noon.

Hey, Kapal Crash—thank you for the Tier 1—I appreciate PHP. What madness drove you here? Prime right.

Okay, also for mobile screens—oh, we do want mobile screens—that's true. We do want mobile screens. Okay, oh yeah, I forgot this is i18n—chirps is i18n double underscore—i18n—which one's this one for mobile screens? `pt-2`—okay, responsive menu—yeah, we can do that. I really need to figure out why that's not giving me that beautifulness, but whatever—that's fine.

---

## Saving Chirps

Saving chirps—okay, this is looking good—now we're getting into the meat, baby. Our form has been configured to POST messages to the `chirps.store` route that we created earlier. Let's update our `store` method on our `ChirpController` class to validate the data and create a new chirp. We can do that.

We're going to do our `store` request and we're going to do a redirect response—so we're going to hit him with that 303, right? Because 303 does a redirect but no, no, no, no—we're going to do a 302 because we want to redirect with a GET. Yeah, that's what's happening right here.

Let's implement it:

```php
public function store(Request $request)
{
    $validated = $request->validate([
        'message' => 'required|string|max:255',
    ]);

    $request->user()->chirps()->create($validated);

    return redirect()->route('chirps.index');
}
```

Okay, so we got this public `store` function right here. So we're going to do a request and we're going to do a redirect response. And I assume that must mean we have to—yep, okay. So I did that. And that is in my `ChirpController`—I'm going to add that right here. All right, so that means I should be able to go like this and do `redirect()->route('chirps.index')`—and the route is determined because of `web.php`.

We'll add that here—and that is because this thing determines all the available routes—so `chirps.index` determines that it's right here, which is actually this view. I think I understand it—`chirps.index` is the same thing as `chirps.index`.

So `store` we're going to do like a validation: `$validated = $request->validate([...])`—we have our own language here—does this autocomplete? I'm curious if this autocompletes—`validated` equals—it was `request->validate` and then an array of rules—an associative array. Yes, that's right. And in here I give it the rules. Now does this thing autocomplete? `required`—so it doesn't autocomplete, which is too bad—that'd be sweet if it autocompleted because I don't know all these rules. So it has to be `required`, it has to be a `string`, and it has to be `max:255`—whoopsies, what was the max again? The max was 255. Is there a `min`? I bet you there's like a `min` as well—how much do you want to bet there's a `min`? Okay, cool—so we do have that one.

Then we do `$request->user()->chirps()->create($validated);`—so we're going to call `create` on the validated—oh, okay. So we're going to `$request->user()`—the current user's chirps—and then we're going to call `create` on that relationship. I must not be having good whatever—this is all right. So `validated`—let's look at what `create` looks like currently—`create` takes nothing. So my assumption is that when I call this, it's actually going to end up calling `create` on the model at some point—that's my guess. I don't know yet.

And then we're going to do a `redirect()->route('chirps.index')`—we got to go back to the original route. There we go. So I assume that's about what they wanted—yeah, we're going to redirect to the route.

We're using Laravel's powerful validation feature to ensure that the user provides a message and that it won't exceed the 255 character limit of the database column we'll be creating. Oh, I like it. We're then creating a record that will belong to the logged‑in user by leveraging a `chirps` relationship—we will define that relationship soon.

Yeah, okay, I figure. Finally, we can return a redirect response to send the user back to the `chirps.index` route.

### Creating the Relationship

You may have noticed that in the previous step we called the `chirps` method on `user`—we need to create this method on the `User` model to define the relationship.

Let's add that to `app/Models/User.php`:

```php
use Illuminate\Database\Eloquent\Relations\HasMany;

public function chirps(): HasMany
{
    return $this->hasMany(Chirp::class);
}
```

And in `app/Models/Chirp.php`, we need the inverse `belongsTo`:

```php
use Illuminate\Database\Eloquent\Relations\BelongsTo;

public function user(): BelongsTo
{
    return $this->belongsTo(User::class);
}
```

Now, passing all the data from a request to your model can be risky—imagine you have a page where a user can edit their profile. If you were to pass the entire request to the model, then a user could edit any column they like, such as an `is_admin` column. This is called a mass‑assignment vulnerability—I've heard of this; I think I've done that. Laravel protects you from accidentally doing this by blocking mass assignment by default.

Mass assignment is very convenient though, as it prevents you from having to assign each attribute one by one. We can enable mass assignment for safe attributes by making them `fillable`—just like your mother.

Let's add a `$fillable` property to our `Chirp` model to enable mass assignment for the `message` attribute:

```php
protected $fillable = [
    'message',
];
```

Okay, cool—I like that. I could get behind that—again, just like your mother. All right, there we go.

---

## Migrations and Database

Updating the migration—during the creation of the application, Laravel already applied the default migrations that are included in the `database/migrations` directory. You may inspect the current database structure by using `php artisan db:show` and `php artisan db:table`. Let's check that out:

```bash
php artisan db:show
```

Oh, gosh, I did that wrong—it's `php artisan db:show`—okay, SQLite connection—nice—database—yeah, we got that one database `database.sqlite`—nice. Tables—we have nine tables—holy moly. Table—by the way, this is very convenient—users—all right, so we can do this one—so we can do the users—there's eight columns: `id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`—index primary and users email unique. So we got the migrations.

The only thing we're missing is the extra columns in our database to store the relationship between chirp and its user and the message itself. Remember the database migration we created earlier—it's time to open it up and add some extra columns. Oh, we got to hand‑roll these ones ourselves—I was wondering if it just does like it.

Let's open the migration file for the `chirps` table and add:

```php
Schema::create('chirps', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->cascadeOnDelete();
    $table->string('message');
    $table->timestamps();
});
```

Now we need to run the migration. But haven't we already run our migrations? Maybe we haven't run the migration yet—it was just created but we haven't run it. How much do you want to bet that's the case? We haven't migrated the database since we added the migration. Okay, anyways:

```bash
php artisan migrate
```

There we go—so now it's done this. So I bet you if we went back here and did `db:show` and went to `migrations` table, it has three columns: `id`, `migration`, `batch`—somewhere in here I bet you this is happening. Can we do like—oh, do I even have SQLite on here? I don't even have SQLite on here—do I?

Each database migration will only run once. To make additional changes to the table, you need to create another migration. During development, you may wish to update an undeployed migration and rebuild your database from scratch using `php artisan migrate:fresh`—oh, cool, okay. So that like just—I wonder how that works.

### Testing the Chirp Creation

Now we're ready to send chirps using the form we just created—we won't be able to see the result yet because we haven't displayed existing chirps on the page.

Let's try chirping: "Hello Twitch!"—that's probably longer than 255? Let's chirp it—okay, that did not work—"field is required"—nice. Chirp that one—"field is required"—she chirped on my Laravel until I Breezed—did I do it correct? I think I did it right—I think I'm pretty much like a cool kid now.

Working with Laravel—watching Prime playing with Laravel—yeah, on God, for real, for real. Absolutely.

So we've done that.

### Using Artisan Tinker

It's a great time to learn about Artisan Tinker—a REPL (Read‑Eval‑Print Loop) that can execute arbitrary PHP code. Nice! So we can do this:

```bash
php artisan tinker
```

Then:

```php
>>> App\Models\Chirp::all();
```

Oh, hey, awesome—she chirped on my Laravel until I Breezed—I think I did this right—I'm pretty sure I did this right. Okay, cool. Hey, don't take my user ID by the way—can you guys not memorize my user ID/chirp ID? I think that's going to get me.

You may exit this—oh, actually, you know what—can I check out other models this way? Can I go `App\Models\Migrations`? No, migrations are not models—they have a table but not a model. Perfect.

---

## Displaying Chirps

Let's start showing some chirps. In the previous step we added the ability to create chirps—now we're ready to display them. I'm ready.

Retrieving the chirps—let's update the `index` method of our `ChirpController` class to pass chirps from every user to the index page:

```php
public function index()
{
    $chirps = Chirp::with('user')->latest()->get();

    return view('chirps.index', compact('chirps'));
}
```

I think I see what's happening here—I think I see it. We need to go to our `ChirpController` and when we do our `index`, we need to do our `Chirp::with('user')->latest()->get()`. That will get all the chirps and eager‑load the user relationship, ordering by latest first.

Call to an undefined relationship `user` on model—oops, boo—what did I do? I went too fast—we haven't used Eloquent's `with` method to eager load every chirp's associated user. We've also used the `latest` scope to return records in reverse chronological order.

We haven't connected—we have not connected.

We've instructed Laravel to return the `user` relationship so that we can display the name of the chirp's author, but the chirp's `user` relationship hasn't been defined yet. To fix this, let's add a new `belongsTo` relationship to the `Chirp` model:

```php
public function user(): BelongsTo
{
    return $this->belongsTo(User::class);
}
```

I got that autocomplete—nice. Interesting, because that means our `User` model has a reference to `Chirp` and our `Chirp` has a reference to `User`. I've never liked that feeling—just generally speaking, when this happens it makes me feel uncomfortable. But I guess if models are at the package level and not file‑level modules, and all modules within the same package can see each other, then it's not a big deal.

This relationship is the inverse of the `hasMany` relationship we created. Don't we have to create some sort of foreign key? Well, we already added `user_id` in the migration, so it's fine.

Next, let's update our `chirps/index.blade.php` view to display the chirps. We'll loop over the `$chirps` and display each one:

```blade
@foreach ($chirps as $chirp)
    <div>
        <p>{{ $chirp->message }}</p>
        <small>by {{ $chirp->user->name }}</small>
    </div>
@endforeach
```

I'm definitely not typing any of that—yeah, yeah, yeah. So we have a `@foreach` over `$chirps` as `$chirp`—and for each one we display the message and the user's name.

Is he learning Laravel to get a job? I am—I cannot spend my time with you degenerates any longer—it's time for me to get a job.

Have you seen Laravel Debugbar? You'll have your mind blown—I haven't got there, TJ—you can't distract me. We're going through one at a time.

---

## Editing Chirps

Now we're going to allow some editing of chirps. First, we need to update our routes to allow for edit and update:

```php
Route::resource('chirps', ChirpController::class)
    ->only(['index', 'store', 'edit', 'update'])
    ->middleware(['auth', 'verified']);
```

Now `edit` is a GET to show the form, and `update` is a PUT/PATCH to actually update. How does it know to do that? There must be something in the controller that maps to these methods—and indeed, the resource controller has an `edit` and `update` method.

Linking to the edit page—we'll use the dropdown component that comes with Breeze—what a breeze, dude. She's Laravel right now—which will only display to the chirp author. We'll also display an indication if a chirp has been edited by comparing the `created_at` date with its `updated_at` date.

In the view, we can do:

```blade
@unless ($chirp->created_at == $chirp->updated_at)
    <small>edited</small>
@endunless
```

I hate `unless` because there was like a "repeat until"—I hate "repeat until" because I hate when `not`s are inside of a word. I'd rather just have `if ($chirp->created_at != $chirp->updated_at)`. But okay.

Now we create the edit form in `resources/views/chirps/edit.blade.php`—similar to the create form but with `@method('PATCH')` and pre‑filled message.

### Updating the Controller

In the `edit` method, we return the view with the chirp:

```php
public function edit(Chirp $chirp)
{
    $this->authorize('update', $chirp);

    return view('chirps.edit', compact('chirp'));
}
```

In the `update` method:

```php
public function update(Request $request, Chirp $chirp)
{
    $this->authorize('update', $chirp);

    $validated = $request->validate([
        'message' => 'required|string|max:255',
    ]);

    $chirp->update($validated);

    return redirect()->route('chirps.index');
}
```

We need to add a policy to authorize updates. Let's create a policy:

```bash
php artisan make:policy ChirpPolicy --model=Chirp
```

In the policy's `update` method:

```php
public function update(User $user, Chirp $chirp)
{
    return $chirp->user_id === $user->id;
}
```

And then we register the policy in `AuthServiceProvider` (or Laravel auto‑discovers it if we use `--model`). We also need to use the `authorize` method in the controller as above.

Testing it out—go ahead, let's edit some chirps. Boom—oh look, it even says "edited"—cool. That happened at 4:59 PM—apparently we are on UTC time. Actually, UTC minus one for some reason—but the new Twitter is looking good—thank you, it's called Chirper.

---

## Deleting Chirps

Sometimes no amount of editing can fix a message—it's true. Let's delete some chirps. We'll add a `destroy` method to the controller:

```php
public function destroy(Chirp $chirp)
{
    $this->authorize('delete', $chirp);

    $chirp->delete();

    return redirect()->route('chirps.index');
}
```

And we'll add a delete button in the view, using a form with `@method('DELETE')`. We also need to add `delete` to the policy—we can just reuse the same logic:

```php
public function delete(User $user, Chirp $chirp)
{
    return $chirp->user_id === $user->id;
}
```

In the dropdown menu, we add a delete link. Updating the view—we just copy what they give.

Testing it out—"Pineapple belongs on every pizza"—I mean, wow—what a thing to delete when it's objectively wrong. Hi YouTube—now that is probably more wrong—delete. All right, this is looking actually pretty good.

---

## Notifications and Events

Let's take Chirper to the next level by sending email notifications when a new chirp is created. Laravel provides support for sending notifications across a variety of delivery channels, including email, SMS, Slack, and more. Notifications may also be stored in a database so they may be displayed in your web interface.

Artisan can once again do all the hard work for us:

```bash
php artisan make:notification NewChirp
```

This will create a new notification class at `app/Notifications/NewChirp.php`. Let's customize it to accept a `Chirp` instance and to include the author's name and a snippet of the message.

```php
use App\Models\Chirp;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class NewChirp extends Notification
{
    public function __construct(public Chirp $chirp)
    {
        //
    }

    public function via($notifiable)
    {
        return ['mail'];
    }

    public function toMail($notifiable)
    {
        return (new MailMessage)
            ->line('New chirp from ' . $this->chirp->user->name)
            ->line($this->chirp->message)
            ->action('View Chirp', route('chirps.index'))
            ->line('Thank you for using our application!');
    }
}
```

We could send the notification directly from the `store` method, but that would slow down the request. Instead, we'll dispatch an event that we can listen for and process in a background queue.

Let's create an event:

```bash
php artisan make:event ChirpCreated
```

This will create `app/Events/ChirpCreated.php`. Update it to accept a `Chirp`:

```php
public function __construct(public Chirp $chirp)
{
    //
}
```

Now in the `store` method, after creating the chirp, we dispatch the event:

```php
event(new ChirpCreated($chirp));
```

But actually, Laravel can automatically dispatch events when a model is created using the `$dispatchesEvents` property or model observers. In the tutorial, they use the `created` model event. We can do that by adding to the `Chirp` model:

```php
protected $dispatchesEvents = [
    'created' => ChirpCreated::class,
];
```

Now we need a listener that will send the notification. Create a listener:

```bash
php artisan make:listener SendChirpCreatedNotifications --event=ChirpCreated
```

In the listener's `handle` method, we'll send the notification to all users except the author:

```php
public function handle(ChirpCreated $event)
{
    $users = User::where('id', '!=', $event->chirp->user_id)->cursor();

    foreach ($users as $user) {
        $user->notify(new NewChirp($event->chirp));
    }
}
```

We mark the listener as `ShouldQueue` to run it asynchronously:

```php
use Illuminate\Contracts\Queue\ShouldQueue;

class SendChirpCreatedNotifications implements ShouldQueue
{
    // ...
}
```

Then we need to run the queue worker:

```bash
php artisan queue:work
```

We've used a database cursor to avoid loading every user into memory at once. Also, you may use local email testing tools like Mailpit or configure Laravel to write mail to a log file by setting `MAIL_MAILER=log` in your `.env` file.

We've configured notifications not to send to the chirp author, so be sure to register at least two user accounts and post a chirp—but I'm not going to do that—that sounds like way too much effort.

---

## Deployment

Now let's switch gears and look at how we can deploy our new Laravel application. Laravel can be deployed to any modern PHP hosting environment that meets Laravel's modest server requirements. However, configuring and managing a web server and database server takes our attention away from building applications and delivering value to our users. That's why Laravel has built Forge and Vapor.

Laravel Forge can create servers on various infrastructure providers such as DigitalOcean, Linode, AWS, and more. In addition, Forge installs and manages all the tools needed to build robust Laravel applications, such as Nginx, MySQL, Redis, Memcached, BeanStalk, and more.

Laravel Vapor is a serverless deployment platform for Laravel, powered by AWS Lambda. Launch your Laravel infrastructure on Vapor and fall in love with the scalable simplicity of serverless.

Both are fantastic options, but today we're going with Forge for simplicity, choice of providers, and for being budget‑friendly on smaller applications. You can always move to Vapor later if you want the scalability of serverless.

Sign up for a free trial with Laravel Forge and then pick your server provider—AWS, Linode, DigitalOcean, Vultr, Hetzner, or a custom VPS server. Not sure who to pick? We recommend DigitalOcean for their generous credit, great user interface, and excellent features.

This actually feels like an ad read—did I just ad read? I'm gonna need Laravel to give me like 10 grand for that. Okay, yeah, I know it's kind of expensive—or Linode or DigitalOcean—think about that one, you sneaky son‑of‑a‑b.

Connecting to the source control—I'm not going to do this on stream because this is how I accidentally get all my stuff leaked forever and ever on the internet. This, my friends, is how you do forever leaking. Yep, you just read an ad—I just read an ad for sure.

But no, we're not leaking—we're not leaking.

So Thor and I are about to do our little thing—so what I'm going to do is I'm going to use my PP and I'm going to store it correctly in the toilet, and then I'm going to go and I'm going to come back and I'm going to get a hold of Thor and we're going to do a hack and stash. Yeah.
