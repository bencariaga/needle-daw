# By Traversy Media

Hey, what's going on, guys? So my initial plan was to create a Laravel crash course about an hour, hour and a half, but I ended up doing a project that took a lot more time than that, so this will be a free four-hour course slash project. We're going to be building a job listing application from scratch using Laravel 9 and MySQL.

Laravel is a PHP framework; it's honestly one of, if not my favorite framework. It just includes so much and makes it easy to do just about anything. We will stop and look at things outside of the scope of the project that we'll be building, just so I can kind of show you how things work.

Now I know that these days it's all about quick content—you know, YouTube shorts and TikTok and so on. That's definitely not my style. So when you watch something like this, I would suggest that you sit down in a quiet place and code along with me and actually build something and immerse yourself into learning. This might take you a week, it might take you a month or even longer, and that's absolutely fine. If you get stuck, just stop and search Google, search Stack Overflow, find answers in the comments. Just don't give up. This project will give you a really great foundation in PHP and Laravel web development.

I'll give you a quick demo of the final project, and then we'll go ahead and get started. I hope you guys enjoy.

[Music]

This Laravel crash course is sponsored by Linode. Linode is one of the most reputable cloud companies and can be used for almost any type of project. Many cloud hosting companies can get really expensive really quick, and one of the great things about Linode is their monthly caps, which keeps your bill predictable. For example, the base plan is three cents per hour with a monthly cap of twenty dollars, so you don't end up racking up all these unexpected charges. Their control panel makes it easy to deploy and manage your projects. You have complete freedom to install anything you want; you can customize your production environment and also get 24/7 email and phone support. So if you want to try Linode absolutely free, I'm giving out a link with a $60-day credit. You can visit linode.com/traversy or click the link in the description.

Alright, so I just want to give you a quick demo of the project. It's called LaraGigs. It's basically a place to post Laravel gigs or jobs listings, whatever you want to call them. As you can see, we have registration and login, so user authentication will be implementing this after, and all of our forms have validation. Then we have this hero image which will just be our hero area where it just takes us to the register page. We can filter listings as well. So basically, we have tags that we can add, and if I click on one of these like "View", then it's going to show me all the listings that have the "View" tag. Then we have a filter search here or an input where we can search for whatever we want. We'll say like "Senior", and then anything that has "Senior" in either the title, the description, or the tags is going to show up here.

We're also going to implement pagination as you can see here, which is pretty easy with Laravel. The theme that you're looking at, like the design, I have that in the GitHub repo. So here you'll see LaraGigs theme—this is all the HTML files. At some points, we're going to just grab some of the HTML from here and bring it over. We're using Tailwind, so it's just classes; there's no custom CSS or anything like that.

Now as far as the single listings, if I click on this, you'll see the image. Actually, let's use a better example because we will be creating what's called a factory that will allow us to seed listings. So all of these with the weird names, we simply run a command and it puts those in our database just for development. But let's look at this listing here. So we have an image, we have the position, we have the company name, the tags, the location, the description, and then you also enter the contact email for this button and the website or application URL for this button here. So that's a single listing.

Now if I go to Post a Job, I have to log in because you do have to be authenticated in order to post listings. So I do that; I'll see this "You are logged in" which will disappear—we're going to be using something called Alpine.js to do that to have that interactive type functionality. And then up here you'll see it says "Welcome" and then our name. We have a "Manage Listings". If I click on that, it shows us all of our gigs or listings, and from here we can edit them. We have file upload as well, and if we go back, we can also delete.

Alright, so let's just create a post now that I'm logged in. We'll call this "Test Test Listing", we'll say "Laravel Developer" and location, contact email, URL, let's just do "<http://acme.com>", and then we have these tags which are comma-separated values, and then a logo. So I'll just grab the Acme logo and then description—we'll just say the job description—and click "Create Gig". We get a message up here: "Listing created successfully". And you can see our new listing. If I go to my Manage Listings page, you'll see that down here I can edit it and I can also delete it.

Now go ahead and log out—we get our flash message. So the functionality is pretty simple overall, but this is going to give you a really great foundation into building Laravel projects where you'll learn how to do authentication, CRUD functionality, filtering, pagination, creating database seeders, and all that. We will be using MySQL for our database, but if you don't want to install MySQL and get that set up, you could use something like SQLite, so it's up to you. Again, we're going to kind of take things slow and really learn how things work, so hopefully you guys enjoy this, and let's get started.

---

Alright guys, so the very first thing we need to do is get set up so we can run Laravel on our local machine. You need a development environment. Now this is one of the tough things about making Laravel tutorials because I'm someone that always likes to start from absolute scratch, and it's tough to do that with Laravel because there's so many different ways to get set up, and it can be different if you're on Windows or on Mac. So it can be tough. What I'm using is something called Laravel Valet, which is a development environment for macOS minimalists. It basically just allows you to declare a certain directory as your projects directory for your Laravel projects, and then you get a local domain like `whatever.test` and that will be your Laravel site or your local site. But again, it's only for Mac—you can't use it on Windows.

For Windows, what I usually recommend for beginners is XAMPP (or WAMP). This gives you Apache (which is a web server), PHP, MySQL (which we will be using in this course), and phpMyAdmin. It's one installation and it gives you a complete environment, and it's great on Windows. On Mac I usually run into issues—I mean it could just be me, I don't know—but I usually wouldn't suggest it for Mac users. But again, for Windows it's pretty good.

Now I do have a gist—I have links to gists in the description. I have one to get set up with Valet on a Mac, so it just takes you through the steps: install Homebrew, install PHP, you need to install Composer and then Valet, then the Laravel installer, and then you can simply run `laravel new` and then your project name. I also have a gist for XAMPP, and this is for Windows and Mac: install XAMPP, install Composer, and then you need to set up what's called a virtual host, and you do that in specific files for both Mac and Windows.

Alright, I mean it's up to you on what you want to use. There's also a project called Homestead, which is actually a Vagrant box—so it's a virtual machine—it includes all this different software. This is a really good option once you really know what you're doing, but I don't think it's good for beginners. So if you're just getting started with Laravel and Apache and Nginx servers and all that, I wouldn't really suggest Homestead, but it's up to you. And then I also have a link in the description to this MySQL cheat sheet because we will be dealing with a MySQL database later on. And if you use XAMPP then you get that MySQL installed with the software suite.

Alright, so for me, I'm going to go ahead and get started. I'm just in my `sites` directory here and I have Valet already installed, and I don't think I have the Laravel installer set up, so I'm going to just run:

```bash
composer global require laravel/installer
```

Actually I think I did have it installed. Alright, so now I should be able to just run:

```bash
laravel new lara-gigs
```

That's going to get me set up here. I'm just going to go back to the gist for Valet. I ran that. Now since I'm using Valet, I want to run `valet park` and that will then give me a local domain of `lara-gigs.test` because I called the project `lara-gigs`. And then I should be all set. Valet is really great but unfortunately it's only for Mac.

So let's run `valet park`. Okay, and now let's see `ls sites` and I have this `lara-gigs` folder. I should now be able to close all this up. Alright, so I should be able to go to `http://lara-gigs.test` and there we go. I have my Laravel project set up. I want to open up my text editor in that `lara-gigs` folder, so let's `cd` into `lara-gigs` and I'm going to run `code .` and that's going to open up VS Code, and you can see I have all my Laravel files and folders on the side here.

Alright, so regardless of how you get set up, just get Laravel running on your local machine, open up your text editor (it doesn't have to be VS Code), and we should be good to go.

Now if you're coming from a minimalistic framework like Node.js Express or Python Flask or something like that, this is going to be pretty overwhelming—there's a lot of files and folders here. But the reason for that is because Laravel is very full-featured; there's a lot to it. Obviously there's going to be a lot of stuff. Now there's a lot here that you don't actually need to understand at the moment—at this time when you're getting started—so I will focus on the things you do need to know. In some cases, I'm going to kind of take the long way to do something just so you can understand what's going on, understand the big picture.

For instance, when we get to models, I'm not going to just go right into using Artisan (which is a command line tool) to generate our model (Eloquent model, which is an ORM—don't let these words scare you; I'm going to get into what they are later). What I'm going to do is manually create a model first so you can see how we can add methods to it and then bring it into the controller or to the route, however we're doing it. So in some areas you might be like, "Well, why are we doing it this way? This takes forever." It's just to get you to learn the bigger picture and what's going on kind of under the hood.

Alright, so I just wanted to mention that just in case at any time you guys feel like this isn't something that I just want to breeze through and you don't know what the hell's going on—you're just typing in commands and things just happen. I want to kind of dig in a little bit.

Alright, so we're going to start off. First of all, what we're seeing here is a view. Laravel has views, and I'm going to get to those a little later after we look at routing. But the views are located in this `resources/views` folder, and you can see there's one view here and it's a Blade template. Blade is a template engine that Laravel uses; it's great, it really cleans things up. We'll be really digging into it. But you can see it's called `welcome.blade.php`. Every Blade template is going to have this `.blade.php` extension. If we want to change something—like let's just search for "documentation" because that's what we have right here—and if I change that to "docs", save it, and reload, you're going to see that that changes here.

Now this welcome view is going to get completely blown away, so don't really worry about this just yet. But I want to start with routing. If we go into `routes`, you can see there's a couple files here. This `web.php` is what we're going to be working in for the most part when it comes to routes, because this is where we load all of our views or controllers (which we're going to get to later on). If you're creating an API—like a back-end JSON API—then you would probably be using this `api.php`, and I'll show you a little bit how that works. But this is not—we're not creating an API. I actually do have a complete Laravel 8 API project where we use Sanctum, which is an authentication library; I do have that on my channel if you're interested.

So let's take a look at the one route we have here. We have this `Route` class which is being brought in up here. A lot of times you're going to see these `Illuminate` namespaces—these are just the namespaces that Laravel uses. If you want to see exactly what this `Route` is, in VS Code you can just hold Control or Command and click on it, and it'll actually take you to that class. If you want to learn more about it, this is a class called `Route`; it extends this facade. You're not expected to know what any of this stuff does or what it is; it's all there to help you.

That class is being brought in, and we can use this `Route` class to call a method called `get`. I'm assuming that you have some basic knowledge of HTTP—GET requests, POST, PUT, DELETE, etc. So we can use any HTTP method here. In this case we're handling a GET request. `Route::get()` takes in two things: the first is the endpoint that we want to listen for—in this case it's just the root (`/`)—and then it takes in a closure (which is just a function). If you have used Express.js before, this is pretty similar to how you would deal with that. You can actually pass in a request and response object here as well. But basically we're just saying: a GET request to `/`, we're going to return the view of `welcome`—so that's the welcome view I just showed you in `resources/views/welcome.blade.php`. We just don't put the `.blade.php`; we just put the name. So that's how you can load a view.

Now it doesn't have to load a view; you can do a lot of things from a route. So I'm just going to create a new one. Let's say:

```php
Route::get('/hello', function () {
    return 'Hello World';
});
```

Now if we go to `/hello`, we should just see our "Hello World". You can directly return a string or number or anything like that, but there is a response helper that we could use. So we can wrap this in `response()`—which takes in the content (in our case just a string) and also the status, which by default is 200 (HTTP status 200 means everything's okay). You can also add headers.

Let's run that. We can wrap "Hello World" with HTML tags directly, and if we look in the network tab, we'll see the request. If we look at the headers, we see it's a GET request with a 200 response, and the content type is `text/html`. If we want to set a 404, we can do that, and reload we get a status of 404. But we'll make it 200. Now if I want to add some headers, I can do:

```php
return response('Hello World', 200)->header('Content-Type', 'text/plain')->header('Foo', 'Bar');
```

And we'll see the custom headers.

Alright, let's look at wildcards. A lot of times you'll need to pass in an ID or something like that. For example, you might have `/post/{id}`. So I'm going to create another route:

```php
Route::get('/post/{id}', function ($id) {
    return response('Post ' . $id);
});
```

Now if we go to `/post/10`, it outputs "Post 10". We can also add constraints on this using `where`:

```php
Route::get('/post/{id}', function ($id) {
    return response('Post ' . $id);
})->where('id', '[0-9]+');
```

Now only numbers will match.

When it comes to debugging and showing values, there are some helper methods. One is `dd()`—"die and dump". For example, `dd($id)` will stop everything and show you the value. There's also `ddd()`—"die dump and debug"—which gives you more information like the request, cookies, session, etc. So `dd` and `ddd` are very helpful functions for debugging.

Now, sometimes we have query strings like `/search?name=brad&city=boston`. We can get these values through the request. So let's create a route:

```php
Route::get('/search', function (Request $request) {
    return $request->name . ' ' . $request->city;
});
```

We need to import the `Request` class (Illuminate\Http\Request). With a VS Code extension like PHP Namespace Resolver, we can right-click and import the class.

Now we have the request object, and we can access query parameters with `$request->name` or `$request->query('name')`.

I also want to show you the `api.php` file. If you're building an API, you would use that. For example:

```php
Route::get('/posts', function () {
    return response()->json([
        ['title' => 'Post One'],
        ['title' => 'Post Two']
    ]);
});
```

Since this is in `api.php`, the route is prefixed with `/api`, so we can go to `/api/posts` and get JSON.

Alright, we've spent enough time on basic routing. Now let's get started on our application. I'm going to take it slow and do things the long way.

We have a view: `resources/views/welcome.blade.php`. I'm going to clear everything out and just put an `<h1>` with "Listings" for now. I'll rename the file to `listings.php` (not a Blade template yet). Then in our routes, we can return the view of `listings`. To pass data to the view, we can pass a second argument as an array:

```php
Route::get('/', function () {
    return view('listings', [
        'heading' => 'Latest Listings',
        'listings' => [
            [
                'id' => 1,
                'title' => 'Listing One',
                'description' => 'Lorem ipsum dolor sit amet...'
            ],
            [
                'id' => 2,
                'title' => 'Listing Two',
                'description' => 'Lorem ipsum...'
            ]
        ]
    ]);
});
```

In `listings.php`, we can output the heading with `<?php echo $heading; ?>`, and loop through the listings:

```php
<?php foreach($listings as $listing) : ?>
    <h2><?php echo $listing['title']; ?></h2>
    <p><?php echo $listing['description']; ?></p>
<?php endforeach; ?>
```

Now I want to change this to a Blade view. I'll rename `listings.php` to `listings.blade.php`. With Blade, we can use cleaner syntax. For example, instead of `<?php echo $heading; ?>`, we can use `{{ $heading }}`. For loops, we have the `@foreach` directive:

```blade
@foreach($listings as $listing)
    <h2>{{ $listing['title'] }}</h2>
    <p>{{ $listing['description'] }}</p>
@endforeach
```

We also have conditionals like `@if`, `@unless`, etc. For example, if there are no listings, we can show a message:

```blade
@unless(count($listings) == 0)
    @foreach($listings as $listing)
        <h2>{{ $listing['title'] }}</h2>
        <p>{{ $listing['description'] }}</p>
    @endforeach
@else
    <p>No listings found</p>
@endunless
```

Now, the data is hard-coded in the route. Eventually it will come from a model. We'll use Eloquent, an ORM (Object-Relational Mapper). To create a model, we could use `php artisan make:model Listing`, but I want to manually create one first.

In the `app/Models` folder (there's already a `User` model), I'll create `Listing.php`:

```php
<?php

namespace App\Models;

class Listing
{
    public static function all()
    {
        return [
            [
                'id' => 1,
                'title' => 'Listing One',
                'description' => 'Lorem ipsum...'
            ],
            // ...
        ];
    }

    public static function find($id)
    {
        $listings = self::all();
        foreach ($listings as $listing) {
            if ($listing['id'] == $id) {
                return $listing;
            }
        }
    }
}
```

Then in the route, we can use `Listing::all()` and `Listing::find($id)`.

But we'll later replace this with an Eloquent model. For now, we have a basic understanding.

Now, let's set up the database. I'm going to use MySQL. If you're using XAMPP, you already have it. On Mac, you can install via Homebrew with `brew install mysql`. I'll create a database called `laragigs`. I'll log in as root and create a user:

```sql
CREATE USER 'brad'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'brad'@'localhost';
FLUSH PRIVILEGES;
```

Then create the database: `CREATE DATABASE laragigs;`. Then update the `.env` file with the database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laragigs
DB_USERNAME=brad
DB_PASSWORD=password
```

Now, Laravel has migrations. There are already some migrations for users, password resets, etc. We need to create a migration for listings. We can generate one with:

```bash
php artisan make:migration create_listings_table
```

In the migration file, we add columns:

```php
Schema::create('listings', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->string('tags');
    $table->string('company');
    $table->string('location');
    $table->string('email');
    $table->string('website');
    $table->longText('description');
    $table->timestamps();
});
```

Then run `php artisan migrate` to create the tables.

Now we need to seed some dummy data. Laravel has seeders and factories. We have a `UserFactory` already. Let's create a `ListingFactory` with `php artisan make:factory ListingFactory`. In the factory, we can define fake data using Faker:

```php
public function definition()
{
    return [
        'title' => $this->faker->sentence(),
        'tags' => 'laravel, api, backend',
        'company' => $this->faker->company(),
        'email' => $this->faker->companyEmail(),
        'website' => $this->faker->url(),
        'location' => $this->faker->city(),
        'description' => $this->faker->paragraph(5),
    ];
}
```

Then in the `DatabaseSeeder`, we can use the factory:

```php
\App\Models\Listing::factory(6)->create();
```

We can also create a few users with the `UserFactory`.

To refresh and seed the database, run:

```bash
php artisan migrate:refresh --seed
```

Now we have data. Our route using `Listing::all()` will need to be changed to use the Eloquent model. So we delete the manual model and generate a proper one with `php artisan make:model Listing`. The Eloquent model will automatically have methods like `all()`, `find()`, etc.

Now we can use route model binding in our routes. Instead of:

```php
Route::get('/listings/{id}', function ($id) {
    $listing = Listing::find($id);
    return view('listing', ['listing' => $listing]);
});
```

We can do:

```php
Route::get('/listings/{listing}', function (Listing $listing) {
    return view('listing', ['listing' => $listing]);
});
```

This automatically handles 404 if the listing doesn't exist.

Now let's build the layout. We'll create a `layout.blade.php` file in `resources/views` with a basic structure:

```blade
<!DOCTYPE html>
<html>
<head>
    <title>LaraGigs</title>
    <!-- Tailwind CSS CDN -->
</head>
<body>
    <header>
        <!-- Navigation -->
    </header>
    <main>
        @yield('content')
    </main>
    <footer>
        <!-- Footer -->
    </footer>
</body>
</html>
```

In our views (e.g., `listings.blade.php`), we can extend the layout:

```blade
@extends('layout')

@section('content')
    <!-- Page content -->
@endsection
```

Alternatively, we can make the layout a Blade component. We'll move `layout.blade.php` to `components/layout.blade.php` and use `<x-layout>` in our views.

Now we have the theme HTML from the GitHub repo. We'll copy the relevant parts into our views, using Tailwind classes. We'll also create components for reusability, e.g., `ListingCard`, `Tags`, `Card`, etc.

Blade components are great. For example, a `Card` component:

```blade
<!-- resources/views/components/card.blade.php -->
<div {{ $attributes->merge(['class' => 'bg-gray-100 border border-gray-200 rounded p-6']) }}>
    {{ $slot }}
</div>
```

Then we can use `<x-card>` and pass in classes.

Now, let's handle the tags. We'll create a component `ListingTags` that takes a comma-separated string, converts it to an array using `explode()`, and loops through it to display each tag as a link with a query parameter.

In the controller, we'll add a scope filter to filter listings by tag. We'll create a scope method in the Listing model:

```php
public function scopeFilter($query, array $filters)
{
    if ($filters['tag'] ?? false) {
        $query->where('tags', 'like', '%' . $filters['tag'] . '%');
    }

    if ($filters['search'] ?? false) {
        $query->where('title', 'like', '%' . $filters['search'] . '%')
            ->orWhere('description', 'like', '%' . $filters['search'] . '%')
            ->orWhere('tags', 'like', '%' . $filters['search'] . '%');
    }
}
```

Then in the controller's `index` method, we can apply this filter:

```php
$listings = Listing::latest()->filter(request(['tag', 'search']))->paginate(6);
```

This is very clean.

We also install Clockwork for debugging queries.

Now, let's implement the CRUD operations.

We need routes for create, store, edit, update, and destroy. We'll follow the resourceful naming conventions. We'll create a `ListingController` with methods: `index`, `show`, `create`, `store`, `edit`, `update`, `destroy`.

For the create form, we'll use the same card component and we'll have validation. In the store method, we use `request()->validate()` with rules. We also need to handle file uploads. We'll store the logo image in `storage/app/public/logos` and create a symbolic link with `php artisan storage:link`. We'll add a `logo` column to the `listings` table.

For flash messages, we can use `session()->flash()` or on the redirect with `->with('message', 'Listing created successfully')`. In the layout, we'll display the flash message using a Blade component that uses Alpine.js to auto-dismiss after a few seconds.

We also need pagination. In the controller, change `get()` to `paginate(6)`. In the view, we can render links with `{{ $listings->links() }}`. Laravel's pagination uses Tailwind by default.

Now, let's handle authentication. Laravel provides a `User` model and migrations. We'll create a `UserController` with methods for registration, login, and logout. We'll have routes for `/register`, `/login`, `/logout`, and `/users/authenticate` (POST).

In the registration, we validate `name`, `email`, `password` with `confirmed` rule, and then we use `bcrypt()` to hash the password. We then create the user and log them in with `auth()->login($user)`.

For login, we use `auth()->attempt($credentials)` and regenerate the session.

We'll protect routes with middleware. Use `auth` middleware to restrict access to create, edit, update, delete, and manage listings. Use `guest` middleware for register and login to prevent logged-in users from accessing those pages.

Now, we need to associate listings with users. Add a `user_id` foreign key to the `listings` table. Create a relationship: a listing belongs to a user (`belongsTo`), and a user has many listings (`hasMany`). In the store method, we set `user_id` to `auth()->id()`.

We'll also create a "Manage Listings" page that shows only the listings belonging to the logged-in user. We'll add authorization checks: before updating or deleting a listing, verify that the logged-in user is the owner. If not, abort with 403.

We'll also update the navigation links: show welcome message and "Manage Listings" if authenticated, otherwise show register and login links. We'll also include a logout form.

Now, we need to ensure that only authenticated users can post jobs, and we'll protect routes accordingly.

That's pretty much the project. We've built a complete job listing application with authentication, CRUD, file uploads, filtering, pagination, and relationships.

I hope you guys enjoyed this and learned a lot. Congratulations on finishing the app. I'll be doing a deployment video soon with Linode, so stay tuned.

Thanks guys, and I'll see you later.
