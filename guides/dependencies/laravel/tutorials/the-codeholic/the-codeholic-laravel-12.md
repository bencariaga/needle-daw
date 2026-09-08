# By The Codeholic (Laravel 12)

## Introduction to the Crash Course

I recently released a Laravel for beginners course on my website, the codeholic.com. That course contains 37 modules, 24+ hours of content, more than 300 well-prepared, well-edited HD videos, written lessons, quizzes, challenges, deployment on a custom domain on a VPS server with GitHub Actions, a certificate of completion, and a lot more.

Today, I took the first 19 modules of my premium course, combined them into a single video, and am offering this to you for free on my YouTube channel. The only thing I ask is that you like, subscribe, and provide a nice comment. The video has time codes for pretty much every lesson, so if you want to skip around, you can do that.

I have one very important and big announcement to make in this introduction section, so please don't skip that section and watch it till the end.

I tried to make the course very beginner-friendly, so I did not use any extra JS or CSS frameworks during this course. Even the HTML CSS template which I created exclusively for this course is a pure HTML, CSS, and JavaScript template—no extra frameworks there. We will just work with Laravel and Blade templates, and of course, the database and a lot of other things.

I plan to update the course from time to time, trying to make this literally the best Laravel for beginners course out there. For this, I need your feedback. Whether you're watching this on my YouTube channel or on my website, the codeholic.com, if you have anything in your mind, you can write it under the comment section down below, and I will do my best to read every comment and react accordingly.

If you are enrolled in this course, you can provide your feedback on the Discord group as well. The course also has 400 pages of written notes for pretty much every lesson. From time to time, as I update my course, I will update those written notes as well.

On the course page or on my website, you can find the newsletter subscription if you want to get the course updates, PDF updates, or releases about new courses. Please subscribe to the newsletter. I promise you won't be spammed. You will only be notified with meaningful and useful information.

Before we jump into the course, two more things I want to mention. First, I'm right now working on one of the most exciting projects I have ever built, and this is going to be available on my YouTube channel for free—a Laravel React e-commerce website. That course will use the latest Laravel version, React with Inertia version 2 and server-side rendering, Spatie roles and permissions package, multiple vendors, online payments, and a lot of comprehensive e-commerce features such as product variants, dynamic fields, coupon codes and discounts, watch list, reviews, and a lot more.

Follow me on X or Twitter because I share updates regarding this course from time to time. Also, don't forget to subscribe to be the first one to be notified when the course is released.

Now, here's the exciting news. I wanted to give a chance to every student who wants to enroll in my courses but cannot afford them. So this is what I decided: in every video, I'm going to generate 100% coupon codes for all the products that I have right now created on my website. Right now, there are three products:

1. Laravel course for beginners (what I'm talking about right now)
2. The offline written notes for this Laravel course for beginners (a 400-page PDF file)
3. Laravel Vue.js e-commerce website

As soon as you find the coupon code, you can use that coupon code to purchase all three of my products. In this specific video, there are two such coupon codes. The location of these coupon codes is absolutely random. This is an 11-hour tutorial. Somewhere in this tutorial, there are two coupon codes using which you can purchase all three products that I have right now available.

In order to find the coupon code, you need to watch the video or skim the video, find the location, and as soon as you find the coupon code, you can use it. You can just go through the checkout process on my website, put the coupon code there, and purchase for free. You can enroll for free. It's a 100% coupon code. I want to highlight that.

But also, send me a DM on X. Please let me know once you find the coupon code because I want to announce this as soon as somebody finds it on my Twitter account. I want to let everyone know that the coupon codes are already found for this specific video. For this, please follow me on Twitter as well and send me a DM if you find the coupon code.

If you're the lucky one to find it, I'm very happy for you. This happens on almost all the videos I release from now on. In every upcoming video, there will be at least one coupon code. One is going to be the minimum, but today, because this is a special video for me, I decided to put two coupon codes.

Now, enjoy the video.

---

## Course Project Overview

Welcome to my Laravel course for absolute beginners. In this course, we will learn all the fundamental topics of Laravel and build a fully functional car-selling website where you can browse cars for sale, filter by multiple criteria such as make, model, release year, price, car type, and so on.

You can see a car details page with multiple images, a detailed description, and features of the car. In case you are interested in buying a specific car, you can view the owner's full phone number.

If you want to sell your own car, you can sign up or log in with email and password, or with social auth such as Google or Facebook. You can add your own car, upload images, and publish it on the website.

At the end of the course, I will also teach you how to host the project on a custom domain in a production environment. Just type in your browser `grabacar.xyz` and see the final version of the project.

At the end of each module, you will also find quizzes and challenges to test your skills. The course also includes written notes for almost all the topics explained in the video content.

This course also has a three-hour testing section. We're going to get familiar with writing tests in Laravel and write all the necessary and useful tests for our project.

By the end of this course, you will be able to confidently build Laravel projects with this complexity and host them on a custom domain. The course also comes with a 30-day money-back guarantee. If you don't like it, we will refund your money.

---

## Prerequisites

Hello everyone, my name is Zura, also known as The Codeholic. I have taught hundreds of thousands of students what PHP is and how they can create full-stack applications with PHP and Laravel. I'm super excited to be your mentor in this course, and let's get started.

This course is the perfect course for everyone. Whether you have zero experience with Laravel or you know your way around and want to take your Laravel skills to the next level, since Laravel is built on PHP, it's important that you have a solid grasp of PHP and object-oriented programming. Don't worry, you don't need to be an expert—just comfortable enough to understand the basics.

You also need a good handle on HTML and CSS since they are essential parts of building websites. Knowing how to structure a page with HTML and style it with CSS is all you need.

Lastly, we will be working with databases a lot—reading, writing, inserting, and updating data. Having a basic understanding of SQL databases will help a lot. You should know what tables, columns, primary keys, foreign keys, and data types are, along with how to run queries, write joins, and perform basic insert, update, and delete operations. Again, no need to be an expert. Just the basics will be enough.

---

## Project Demo

Now, let's have a look at the full demo of the project we are going to build in this course. You can also check this on your own computer. Just type in the browser `grabacar.xyz`. This is already deployed on a production environment.

When you open the homepage, you're going to see:

- A hero slider
- A search section
- Latest added cars

In this hero section, we see two main slides. One is for potential buyers, and the second is for potential sellers.

This search form is just a basic search form. We can search by:

- Maker
- Model
- State
- City
- Type
- Year range
- Price range
- Fuel type

When we click on search, this opens a dedicated search page. On the left side, we have even more search criteria.

On the homepage, we see 30 latest added cars. We can see:

- Each car's primary image
- Its location
- Its year
- Maker
- Model
- Price
- Type
- Fuel type

When we click on a car, it opens the car details page. Here, we see all the images of this car, and we can activate the image by clicking on the thumbnail or navigate through the images using arrows.

On the right side, we see:

- The price
- All the details about this car
- Seller information (who is selling that specific car)
- That this seller has 26 total cars open for selling

We also have the phone number. If you as a potential buyer are interested in buying this specific car, you can contact this buyer on this phone number. However, the phone number is not fully visible. This is done on purpose—we don't want the phone to always be fully visible because search engines will crawl our website, grab the phone number, and use it for spamming purposes.

Instead, if you are interested in seeing the full phone number, you can click on the "Show Phone" button. This makes an Ajax request to the server, gets the full phone number, and displays it here.

We also have a detailed description of the car, car specifications, and all the features the car supports.

If we scroll to the top, we see a heart icon. This is to add the car to your watch list, your favorite cars. Right now, I am not authenticated, and if I click this watch list, I get the following message: "Please authenticate first to add cars to the watch list."

Let's test everything from the seller's perspective. I'm going to click on "Sign Up." Here we have a very basic form with:

- Name
- Email
- Phone
- Password

We also have the possibility to sign up with Google and Facebook. Let's sign up with Google. I'm going to choose the account using which I want to sign up. I am actually already signed up, and it opens the "Add New Car" page because I'm already authenticated.

Let's open the homepage. I'm going to scroll down below and add a car to my favorite cars. I get the message "Car was added to watch list."

Now, here I have my profile section. I can see my personal details like:

- Name
- Email
- Phone

I can change the password. The email is disabled because I am authenticated as a Google user, and I cannot change my email if I'm authenticated as a Google user. If you are authenticated as a regular user with email and password, you can change your email.

Let's check "My Cars" section. At the moment, my user doesn't have any cars. I can click here to add a new one. But I'm interested in "My Favorite Cars" section, inside which I have only one car at the moment.

Let me go ahead and add a few more cars. Now, let's click on "My Favorite Cars," and I see all three cars. The latest added car is at the top of the list. I'm not interested in one, so I remove it. I can reload the page, and it's gone. If I have a lot of cars added to my favorite cars list, then I will see pagination here.

Now let me try to authenticate with a different user which has cars inside "My Cars" section, and we can try to add a new car from there. I'm going to log out and click on "Login."

Welcome back, Elva Graham. Now let's check "My Cars" section. I have a lot of cars here, and I also see pagination. Let me try to add a new car. Click here. I'm going to choose:

- Lexus RX
- Car type
- Price
- VIN code (must be exactly 17 characters)
- Mileage
- Fuel type
- Location
- Address
- Phone number
- Features the car has

I'll take a couple of features, not all of them. I'll provide some description. If we want to publish the car and make it available for selling, we provide the publish date here. We can also provide the publish date in the future, and then the car will be visible on the website in the future but not now. If we just want to create cars but not publish them, you can leave this publish date empty. Right now, I want the car to be displayed on the website, so I'm going to choose today as the publish date.

Before I click "Submit," let's add images as well. Click "Submit." The car was added, and we see this new car. We can click on the homepage, scroll down below, and we see the new car has been added.

Now let's try to edit this car. I'm going to click on "My Cars." We can click on "Edit." We can change anything we want. However, if we want to manage images for a specific car, we cannot do this from this screen. We can click here, or we can click "Images" from here in the "My Cars" page.

I'm going to click on "Images." Here, we have a couple of options. We can delete the images we don't want. Let's say I don't want this image. I'm going to tick this under the "Delete" column and click "Update Images." That image was actually deleted.

I can also change the ordering. Let's say I want this image to be the first one. I'm going to give it position 1 and give this position 3. Click "Update Images"—that was updated. Now this is the first one. If I check the homepage, we're going to see that this image is now the first image, the thumbnail image of the car.

Let's go back to images. If we decide that we want to add more images to that car, we can click here, choose a few more, and click "Add Images." Now, we have more images on this car. Let's go to the homepage, click on the car, and we see all the images that we added for that specific car.

---

## Deployment and Hosting

Before we dive deep into Laravel, I want to talk to you about something super important—deployment. Now, I know for many developers this seems like something they can put off for a later stage, but trust me, learning how to deploy your project on a production environment and make it accessible to the world is a game-changer.

Imagine this: you have worked very hard, created a cool application with some cool and nice features, and you want to put this project in your portfolio and demonstrate it to everyone. How are you going to do this? Of course, you can write text descriptions. You can also put some screenshots of the application in the portfolio. But wouldn't it be even better if you just deploy the project and put a demo link of the project in your portfolio?

Having a demo link of your project is such a powerful tool. Now it's not just your words about the project—it's a real, actual functioning application that anyone can see. When I personally look for projects to use for my personal purposes, I always look for projects which have demo links because one thing is what they say about the project and how the screenshots look, but the other thing is how it actually works when you get your hands on the project.

Deploying the project on your own custom domain gives it a professional look and touch as well. It shows that you can take the project from start to finish and make it accessible to anyone, anywhere. And this is exactly what we are going to do in this course.

We will be using GitHub Actions for the project deployment, which means less hassle for you. Once we set the project up, your updates will be deployed immediately. It's like magic.

Now, speaking about hosting and deployment, I personally use Hostinger, and they have been great so far. I have been using their services for the past 3 or 4 years, and I'm very happy and confident that I can recommend it to you as well.

Alongside the great advantages of Hostinger, one of the greatest advantages I personally like is that I have a single space from which I can:

- Purchase domains
- Purchase shared hosting
- Purchase VPS hosting
- Purchase cloud hosting
- Manage DNS settings
- Purchase business emails for my website

In my case, this is going to be `info@grabacar.xyz` or `support@grabacar.xyz`, or both at the same time. Hostinger also provides DDoS protection with Cloudflare. From their panel, I don't have to switch back and forth between multiple accounts—one for domain, second for hosting, third for DDoS protection or DNS management. Everything is in a single place, which is pretty cool for me and saves a lot of time.

Shared hosting is great for small projects. If the projects don't need any big customizations, I can use shared hosting for a very low price, which includes:

- Domain
- SSL certificates
- Databases
- 100 website support
- And a lot more

I do have YouTube videos where I deploy my Laravel projects on shared hosting, and I can tell you that this is not bad practice. But you should always keep in mind that shared hosting has shared resources with others, so that's good for small projects but not for big ones.

For medium to large-size projects, I generally grab a VPS server, and this is what I recommend. It comes with the latest pre-installed Laravel application and sets up everything—the Nginx server, the MySQL databases, the cloud panel to manage everything on your server. Simply, I can replace the existing pre-installed application with mine.

For this project, we're going to get a VPS server and purchase the domain for as low as $2 all inside Hostinger. They have all the tools you need to set the project up very easily, and I will show you a step-by-step guide on how you can make your Laravel project up and running on their platform.

For this course, I partnered up with Hostinger, and they were kind enough to provide me with the VPS server on which I'm going to host my project. They also provided a special link and discount coupon code for the students of this course or for pretty much anyone who wants to learn Laravel.

Go to the following URL: `hostinger.com/learnlaravel`. Grab the VPS hosting you want, and during checkout, use the coupon code `LEARNLARAVEL` to get an extra 10% off.

By the end of this course, you will not only know how to create fully working Laravel applications but also how to deploy them on a custom domain in a production environment, making them accessible to the world—which is an awesome skill to have and will boost your confidence as well.

---

## What is Laravel?

Laravel, hands down, is the most popular PHP framework out there, used for almost everything starting from simple websites to APIs, CRM, e-commerce systems, and just about any kind of web application you can think of.

It was created by Taylor Otwell in 2011 and is now developed and maintained by an amazing team of passionate web developers.

Laravel is all about clean and elegant syntax. It provides a lot of tools to make building modern and robust web applications easier and more enjoyable.

### Benefits of Laravel

Laravel offers tons of benefits, so let's take a look at a few of these standout features:

- Quick and simple to get started with, but powerful enough to handle complex applications
- Security is built-in with features like XSS protection and protection against SQL injection
- Delivers high performance right out of the box
- Routing system is super flexible and powerful
- Eloquent ORM makes working with databases a breeze
- Clean, simple, and elegant syntax
- Follows the MVC architecture for better structure and organization
- Built-in support for testing
- Authentication and authorization are already baked into the framework
- Caching is made easy for better performance
- Excellent error and exception handling
- Blade templating engine helps you build dynamic front-ends effortlessly
- Task scheduling is seamless, making automated tasks a breeze
- Robust queue system for managing heavy background jobs
- Multilingual support
- Maintenance and updates are super easy
- Keeps costs low while providing tons of value
- Huge Laravel community and ecosystem

These are just a few benefits of using Laravel. The more time you spend in Laravel, the better you will understand how powerful the framework is.

---

## Local Development Environment Setup

If you are here on this course willing to learn Laravel, I assume that you already have some experience in PHP and quite probably have a PHP working environment set up locally.

Here are the two major options in terms of Laravel working environment setup:

### Option 1: Laravel Herd

If you are on Windows or Mac, you can set up your Laravel working environment using Laravel Herd. I've heard it's a single program which combines:

- PHP
- Nginx web server
- Node.js
- Composer

If you buy the pro version of this package, it's going to include:

- MySQL
- Redis
- Few other useful services

### Option 2: XAMPP

The second option to set up your PHP working environment is called XAMPP. XAMPP is a package which contains:

- PHP
- Apache web server
- MySQL
- Few other services

If you choose XAMPP as your PHP environment, you have to install Composer and Node.js separately, which is a disadvantage compared to Herd. Another disadvantage of XAMPP is that at the moment it doesn't have the latest version of PHP supported. In the future, this might change, but Laravel Herd already supports PHP 8.3.

However, the advantage of XAMPP is that it supports MySQL and comes with phpMyAdmin as well. In the case of Herd, MySQL is in the pro version, so you cannot get it for free.

You can choose whichever you want—Herd or XAMPP. If you are on Linux, you might install PHP, Apache or Nginx, and MySQL as separate packages. But we will not need MySQL, Nginx, or Apache locally installed for this course, as we are going to use SQLite as the database and we are going to start the project with PHP's built-in server.

My choice for this course is going to be Laravel Herd just because it has the latest version of PHP 8.3 at the moment.

### PHP Configuration for Herd

In the case of Laravel Herd, before you install your Laravel project, we should make one change in `php.ini`. We are going to open the folder inside which the `php.ini` file is located. In my case, this is located in my home directory under `config/herd/bin/php/` and the version of PHP in this folder. There is a `php.ini` file located, and we're going to open this using any editor you want.

We're going to find the `variables_order` text and remove `E`, changing `EGPCS` into just `GPCS`. We can close this file. Then we're going to open any terminal and execute:

```bash
herd restart
```

To take the changes of `php.ini`.

### IDEs for Laravel Development

Speaking about the editor/IDE for Laravel, there are two major players: PhpStorm and VS Code.

PhpStorm is a paid product but is the best choice in my personal opinion for PHP. It has integrated all the tools you need for Laravel or PHP development. It has a 30-day free trial as well, so I really recommend trying it.

VS Code is free and open-source, but you need to install a couple of extensions to make it convenient for Laravel development:

1. **PHP All-in-One extension** - Contains all the basic things you need for PHP such as syntax highlighting, autocompletion, formatting, and so on
2. **Laravel Blade Snippets**
3. **Laravel Go to View**
4. **Laravel Extra Intellisense**
5. **Laravel Blade Formatter**

These extensions, in my opinion, are the most basic extensions you need to install in VS Code to make it convenient to work with Laravel.

---

## Creating a New Laravel Project

There are several ways to create Laravel projects locally:

### Method 1: Using Composer

```bash
composer create-project laravel/laravel your-project-name
```

### Method 2: Using Laravel Installer

First, install the Laravel installer globally:

```bash
composer global require laravel/installer
```

Then create a new project:

```bash
laravel new your-project-name
```

### Method 3: Using Laravel Herd GUI

If we go into the "Sites" section, we have a plus button. When we click on this, we have three options:

- No starter kit
- Laravel Breeze
- Jetstream

We can choose whichever we want. We're going to click "Next," provide our project name, choose the testing framework, choose the target location, and click "Next." It will start creating the project locally, and once done, we'll have an up and running Laravel project.

### Creating Our Project

I'm going to create a Laravel project using the terminal. Navigate to the desktop folder:

```bash
cd ~/Desktop
laravel new laravel-course
```

On the first question, I'm going to hit "Enter" to choose the default one (no starter kit), and hit "Enter" again. It asks which database we want to use, and I'm going to leave the default as SQLite.

Now, navigate into the project and open it in your IDE/editor:

```bash
cd laravel-course
```

Open the project in your editor and start the development server:

```bash
php artisan serve
```

Now, open `http://127.0.0.1:8000` in your browser, and you'll see the Laravel application up and running.

---

## Artisan Commands

In Laravel, `artisan` is a command-line tool that helps you to perform various tasks related to your web application, such as:

- Generating code
- Managing migrations
- Clearing cache
- And more

### Basic Artisan Commands

```bash
php artisan about
```

This gives you all information about our project, such as:

- Application name
- Laravel version
- PHP version
- Information about caches and drivers

### How Artisan Works

There is a file in our project called `artisan` (without any extension), but it's actually a PHP file. It uses classes to pass the arguments in our console, loads all the autoload files from the `vendor` folder, creates the Laravel application, and calls the `handleCommand` method.

### Listing Available Commands

To get a list of all available commands:

```bash
php artisan list
```

You'll see dozens of commands grouped by categories such as `cache`, `db`, `event`, or `make`.

### Listing Commands in a Specific Group

For example, to get all commands inside the `make` namespace:

```bash
php artisan make:help
```

### Getting Help for a Specific Command

For example, to get information for the `make:controller` command:

```bash
php artisan make:controller --help
```

This shows:

- The description of the command
- The usage
- Arguments
- All the additional options with their description

So whenever you have a question about how a specific command works in artisan, you can always execute:

```bash
php artisan [command] --help
```

### Challenge 1

Execute an artisan command which will give you a list of all the available commands in the `queue` namespace.

**Solution:**

```bash
php artisan queue:help
```

### Challenge 2

Execute an artisan command which will give you all the information about the `migrate:refresh` command.

**Solution:**

```bash
php artisan migrate:refresh --help
```

---

## Laravel Directory Structure

There are several key folders in your Laravel application inside which you are going to do most of your work:

### `app/` Folder

Contains:

- `Http/` - Controllers, middleware, and requests
- `Models/` - Eloquent models
- `Providers/` - Service providers

You can also create new folders manually inside the `app` folder (e.g., `Enums`) and they will be autoloaded. When you execute specific artisan commands such as `php artisan make:job`, it will create the `Jobs` folder for you inside the `app` folder.

### `bootstrap/` Folder

Contains two main files:

- `app.php` - One of the most important files where we can configure middleware, routing, exceptions, and other useful things around our application
- `providers.php` - Contains a single provider; you can add more providers inside this array

### `config/` Folder

Contains the major configuration files. If you don't plan to modify these configuration files, you can delete them. Or if you want to create new configuration files, you can also create them either manually or by executing a specific artisan command.

### `database/` Folder

Contains:

- `factories/` - Model factories for testing
- `migrations/` - Database migrations
- `seeders/` - Database seeders

This will also contain the `database.sqlite` file if your database driver is set to SQLite. In our case, we are using SQLite as our database, so we see `database.sqlite` here—this is the main database file for our project.

### `public/` Folder

This is the single web-accessible folder. `index.php` here is the entry script, and the request starts from this `index.php`. Every file or folder available inside the `public` folder is going to be accessible through the browser.

### `resources/` Folder

Contains:

- `css/` - CSS files
- `js/` - JavaScript files
- `views/` - Blade template files

### `routes/` Folder

Contains the main routes for our application:

- `web.php` - Web-based routes
- `console.php` - Console-based routes
- `api.php` - API routes

### `storage/` Folder

Contains all the generated files:

- `app/` - Uploaded files by the user
- `framework/` - Files generated by the Laravel framework itself (cache, sessions, testing, views)
- `logs/` - All the log files generated by Laravel

### `tests/` Folder

Contains all the available tests.

### `vendor/` Folder

Contains all the third-party packages.

### Root Directory Files

- `.editorconfig` - Necessary for IDE/editor
- `.env` - Contains most of the configuration options around our application
- `.env.example` - A sample file that should never be committed to your git repository with sensitive data
- `.gitattributes` and `.gitignore` - Git-related files
- `artisan` - The artisan CLI tool
- `composer.json` and `composer.lock` - Composer-related files
- `package.json` - NPM dependencies
- `phpunit.xml` - PHPUnit test configuration
- `README.md` - Project documentation
- `vite.config.js` - Configuration file for Vite server

---

## Creating Your First Route

Now let's create a new route. Whenever we access `/about` URL in our application, we want to see some text or information about our project.

Open `routes/web.php` and create a new route for `/about`:

```php
<?php

use Illuminate\Support\Facades\Route;

Route::get('/about', function () {
    return view('about');
});
```

Now, create the view file `resources/views/about.blade.php`:

```blade
<h1>Hello, welcome to my Laravel course</h1>
<p>Some Lorem Ipsum text here.</p>
```

Now, access `/about` in your browser, and you'll see the content.

---

## Laravel Request Lifecycle

In a Laravel application, the request lifecycle works as follows:

1. The request starts on `public/index.php`
2. `index.php` includes `vendor/autoload.php`
3. It creates the application in `bootstrap/app.php`
4. The application loads configuration files and initiates service providers
5. Service providers prepare and configure the application
6. The request is passed to the router
7. The router finds the corresponding function to execute
8. Optionally, middleware might be registered on the route
9. The controller sends the response back to the user
10. If middleware is registered, the response will be passed to middleware first and then returned to the user

---

## Environment Configuration

Most of the configuration options regarding Laravel are available in the `.env` file. Here you can change:

- Application name
- Application timezone
- Language
- Database credentials
- Session driver
- Redis client information
- SMTP details
- AWS configuration

There are even more configuration keys available that are not by default in the `.env` file. If you want to customize configuration options which are not available in the `.env` file, you can find the configuration files under the `config/` folder. If you don't plan to modify these configuration files, feel free to delete them—the default files exist in the `vendor` folder in Laravel's core and will be used from there.

For example, in `config/app.php`, we have the application name which is taken from the `.env` file:

```php
'name' => env('APP_NAME', 'Laravel'),
```

In `config/database.php`, we have the migration table name:

```php
'migrations' => 'migrations',
```

### Publishing Configuration Files

Besides the configuration files that are available by default in the `config` folder, there are other configuration files which are not available by default but can be published and modified.

To publish new configuration files:

```bash
php artisan config:publish
```

This gives you a list of configuration files you want to publish. For example, `broadcasting` and `cors` are not available in the config folder by default.

To publish a specific configuration file:

```bash
php artisan config:publish broadcasting
```

---

## Debugging Functions in Laravel

Laravel provides several useful debugging functions:

### `dump()` Function

Prints every information about the given variable in a nicely formatted way:

```php
<?php

Route::get('/about', function () {
    $person = [
        'name' => 'John',
        'email' => 'john@example.com'
    ];
    dump($person);
    return view('about');
});
```

### `dd()` Function (Dump and Die)

Prints the variable and stops code execution:

```php
<?php

Route::get('/about', function () {
    $person = [
        'name' => 'John',
        'email' => 'john@example.com'
    ];
    dd($person);
    return view('about');
});
```

---

## Route Methods

There are six request methods available in Laravel:

- `GET` - Get information
- `POST` - Create information
- `PUT` - Update information
- `PATCH` - Update information (partial)
- `DELETE` - Delete information
- `OPTIONS` - Get more information about a specific route

### Defining Routes for Multiple Methods

```php
<?php

Route::match(['get', 'post'], '/', function () {
    // This route listens to both GET and POST methods
});

Route::any('/', function () {
    // This route matches all request methods
});
```

### Redirect Routes

```php
<?php

Route::redirect('/here', '/there');
Route::redirect('/here', '/there', 301); // With custom status code
Route::permanentRedirect('/here', '/there'); // Same as 301
```

### View Routes

```php
<?php

Route::view('/contact', 'contact');
Route::view('/contact', 'contact', ['phone' => '123-456-7890']);
```

---

## Route Parameters

### Required Parameters

```php
<?php

Route::get('/product/{id}', function ($id) {
    return "Product ID equals: $id";
});
```

### Multiple Parameters

```php
<?php

Route::get('/{lang}/product/{id}/review/{reviewId}', function ($lang, $id, $reviewId) {
    return "Language: $lang, Product ID: $id, Review ID: $reviewId";
});
```

### Optional Parameters

```php
<?php

Route::get('/product/{category?}', function ($category = null) {
    return "Product for category: $category";
});
```

### Route Parameter Validation

Using the `where` method to add validation constraints:

```php
<?php

// Only numeric IDs
Route::get('/product/{id}', function ($id) {
    return "Product ID: $id";
})->where('id', '[0-9]+');

// Only alpha characters
Route::get('/user/{username}', function ($username) {
    return "Username: $username";
})->where('username', '[A-Za-z]+');

// Alpha-numeric
Route::get('/user/{username}', function ($username) {
    return "Username: $username";
})->where('username', '[A-Za-z0-9]+');
```

### Multiple Parameters with Validation

```php
<?php

Route::get('/{lang}/product/{id}', function ($lang, $id) {
    return "Language: $lang, ID: $id";
})->where([
    'lang' => '[A-Za-z]{2}',
    'id' => '[0-9]{4,}'
]);
```

### Custom Regex Validation

```php
<?php

Route::get('/user/{username}', function ($username) {
    return "Username: $username";
})->where('username', '[a-z]+'); // Only lowercase letters
```

### Allowing Slash Characters

```php
<?php

Route::get('/search/{query}', function ($query) {
    return "Search: $query";
})->where('query', '.*');
```

---

## Route Names

Assigning names to routes allows you to generate URLs without hardcoding them:

```php
<?php

Route::get('/about', function () {
    return view('about');
})->name('about');
```

### Generating URLs by Route Name

```php
<?php

$aboutUrl = route('about'); // '/about'
```

### Routes with Parameters and Names

```php
<?php

Route::get('/product/{lang}/{id}', function ($lang, $id) {
    // ...
})->name('product.view');

// Generate URL
$productUrl = route('product.view', ['lang' => 'en', 'id' => 1]);
```

### Redirecting Using Route Names

```php
<?php

Route::get('/current-user', function () {
    return redirect()->route('profile');
});

Route::get('/user/profile', function () {
    // ...
})->name('profile');
```

---

## Route Groups

### Prefix Groups

```php
<?php

Route::prefix('admin')->group(function () {
    Route::get('/users', function () {
        // Matches /admin/users
    });
});
```

### Name Prefix Groups

```php
<?php

Route::name('admin.')->group(function () {
    Route::get('/users', function () {
        // ...
    })->name('users');
    // Route name: admin.users
});
```

---

## Fallback Routes

When a route is not matched, Laravel shows a 404 error. You can define a fallback route for every unmatched route:

```php
<?php

Route::fallback(function () {
    return 'Fallback: Route not found';
});
```

---

## Listing Routes

```bash
# List all routes
php artisan route:list

# Display middleware for each route
php artisan route:list -v

# Only show routes defined by us
php artisan route:list --except-vendor

# Only show vendor routes
php artisan route:list --only-vendor

# Show API routes
php artisan route:list --path=api
```

### Route Caching

In production, it's recommended to cache routes for better performance:

```bash
# Cache routes
php artisan route:cache

# Clear route cache
php artisan route:clear
```

---

### Challenge: Sum Route

Create a route which accepts two route parameters (both must be numbers), calculates the sum, and prints it.

**Solution:**

```php
<?php

Route::get('/sum/{a}/{b}', function ($a, $b) {
    return $a + $b;
})->where([
    'a' => '[0-9]+',
    'b' => '[0-9]+'
]);
```

---

## Controllers

A controller is a class associated with one or more routes and is responsible for handling requests for those routes. Controllers help group similar routes together.

### Creating a Controller

```bash
php artisan make:controller CarController
```

### Basic Controller

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CarController extends Controller
{
    public function index()
    {
        return 'Index method from CarController';
    }
}
```

### Associating Controller with Route

```php
<?php

use App\Http\Controllers\CarController;

Route::get('/car', [CarController::class, 'index']);
```

### Controller Grouping

```php
<?php

use App\Http\Controllers\CarController;

Route::controller(CarController::class)->group(function () {
    Route::get('/car', 'index');
    Route::get('/my-cars', 'myCars');
});
```

---

## Single Action Controllers

Single action controllers are associated with only one route.

### Creating a Single Action Controller

```bash
php artisan make:controller ShowCarController --invokable
```

### Single Action Controller Implementation

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowCarController extends Controller
{
    public function __invoke(Request $request)
    {
        return 'Invoked from single action controller';
    }
}
```

### Associating Single Action Controller with Route

```php
<?php

use App\Http\Controllers\ShowCarController;

Route::get('/car', ShowCarController::class);
```

---

## Resource Controllers

Resource controllers provide a convenient way to handle typical CRUD operations for a resource such as a database table.

### Creating a Resource Controller

```bash
php artisan make:controller ProductController --resource
```

### Resource Controller Methods

| Method    | Route                      | Name               | Purpose                           |
| --------- | -------------------------- | ------------------ | --------------------------------- |
| `index`   | `GET /products`            | `products.index`   | Show a list of resources          |
| `create`  | `GET /products/create`     | `products.create`  | Show form for creating a resource |
| `store`   | `POST /products`           | `products.store`   | Create a resource                 |
| `show`    | `GET /products/{id}`       | `products.show`    | Show a specific resource          |
| `edit`    | `GET /products/{id}/edit`  | `products.edit`    | Show form for editing a resource  |
| `update`  | `PUT/PATCH /products/{id}` | `products.update`  | Update a resource                 |
| `destroy` | `DELETE /products/{id}`    | `products.destroy` | Delete a resource                 |

### Defining Resource Routes

```php
<?php

use App\Http\Controllers\ProductController;

Route::resource('products', ProductController::class);
```

### Excluding Specific Methods

```php
<?php

Route::resource('products', ProductController::class)->except(['destroy']);
```

### Including Only Specific Methods

```php
<?php

Route::resource('products', ProductController::class)->only(['index', 'show']);
```

### API Resource Routes

API resource routes exclude `create` and `edit` methods:

```php
<?php

Route::apiResource('products', ProductController::class);
```

### Creating API Resource Controllers

```bash
php artisan make:controller CarController --api
```

### Multiple API Resources

```php
<?php

Route::apiResources([
    'cars' => CarController::class,
    'products' => ProductController::class
]);
```

---

### Challenge: Math Controller

Generate a controller with two methods (`sum` and `subtract`). Define routes `/sum` and `/subtract` which will be associated with the controller's corresponding methods. Both methods will accept two arguments, and both arguments should be numbers.

**Solution:**

Create the controller:

```bash
php artisan make:controller MathController
```

Controller implementation:

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MathController extends Controller
{
    public function sum($a, $b)
    {
        return $a + $b;
    }

    public function subtract($a, $b)
    {
        return $a - $b;
    }
}
```

Routes:

```php
<?php

use App\Http\Controllers\MathController;

Route::get('/sum/{a}/{b}', [MathController::class, 'sum'])->where(['a' => '[0-9]+', 'b' => '[0-9]+']);
Route::get('/subtract/{a}/{b}', [MathController::class, 'subtract'])->where(['a' => '[0-9]+', 'b' => '[0-9]+']);
```

---

## Home Controller Setup

Let's create the controller for our home page:

```bash
php artisan make:controller HomeController
```

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index()
    {
        return view('home.index');
    }
}
```

Routes:

```php
<?php

use App\Http\Controllers\HomeController;

Route::get('/', [HomeController::class, 'index'])->name('home');
```

---

## Views

Views are files responsible for presentation logic in your Laravel applications and are stored under `resources/views`. Typically, views are in Blade format.

### Creating Views

```bash
php artisan make:view index
```

### View with Subfolder

```bash
php artisan make:view home.index
```

### Rendering Views

```php
<?php

// Using the view helper
return view('home.index');

// Using the View facade
use Illuminate\Support\Facades\View;
return View::make('home.index');
```

### Checking if a View Exists

```php
<?php

if (View::exists('home.index')) {
    // View exists
}
```

---

## Passing Data to Views

### Method 1: Associative Array

```php
<?php

return view('home.index', [
    'name' => 'Zura',
    'surname' => 'The Codeholic'
]);
```

### Method 2: Using `with()` Method

```php
<?php

return view('home.index')
    ->with('name', 'Zura')
    ->with('surname', 'The Codeholic');
```

### Accessing Data in Blade

```blade
<p>My name is {{ $name }} {{ $surname }}</p>
```

### Global Shared Data

In `AppServiceProvider`:

```php
<?php

namespace App\Providers;

use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function boot()
    {
        View::share('year', date('Y'));
    }
}
```

Now `$year` is available in every Blade file.

---

### Challenge: Hello Controller and View

Create a `HelloController` with a `welcome` method. Create a `welcome` view using artisan and put it in the `hello` subfolder. From the `welcome` method, render the `welcome` view you just created. Pass your name and surname to the view and output them in the Blade file. Define the route `/hello` so that when you access it, it will output your name and surname.

**Solution:**

Create the controller:

```bash
php artisan make:controller HelloController
```

Create the view:

```bash
php artisan make:view hello.welcome
```

Controller:

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HelloController extends Controller
{
    public function welcome()
    {
        return view('hello.welcome', [
            'name' => 'Zura',
            'surname' => 'The Codeholic'
        ]);
    }
}
```

View (`resources/views/hello/welcome.blade.php`):

```blade
<h1>{{ $name }} {{ $surname }}</h1>
```

Route:

```php
<?php

use App\Http\Controllers\HelloController;

Route::get('/hello', [HelloController::class, 'welcome']);
```

---

## Blade Templating Engine

### Printing Data

Double curly braces are used to output data:

```blade
<p>{{ $name }}</p>
```

### Using Functions

```blade
<p>{{ date('Y') }}</p>
<p>{{ strtoupper($name . ' ' . $surname) }}</p>
```

### Using Classes

```blade
<p>{{ Illuminate\Support\Str::after('Hello World', 'Hello ') }}</p>
```

### Constants

```blade
<p>{{ PHP_VERSION }}</p>
```

### Unescaped Output

To output unescaped HTML, use `{!! !!}`:

```blade
@php
    $job = '<b>Developer</b>';
@endphp

<p>{!! $job !!}</p>
```

### Preventing Blade from Processing

Use `@` to prevent Blade from processing an expression:

```blade
<p>@{{ name }}</p> <!-- Outputs: {{ name }} -->
```

### Verbatim Directives

Use `@verbatim` to prevent Blade from processing a block of content:

```blade
@verbatim
    <div>
        {{ name }}
        {{ age }}
        @if($condition)
            // ...
        @endif
    </div>
@endverbatim
```

### JSON Output

```blade
@php
    $hobbies = ['tennis', 'fishing'];
@endphp

<script>
    const hobbies = @json($hobbies);
</script>
```

---

## Blade Directives

Blade directives are special keywords prefixed with `@` used to simplify common tasks like template inheritance, conditional rendering, and iteration of data.

### Comments

```blade
{{-- This is a Blade comment (not visible in HTML source) --}}

<!-- This is an HTML comment (visible in HTML source) -->
```

### Conditional Directives

#### `@if`, `@elseif`, `@else`

```blade
@if(count($cars) > 1)
    <p>There is more than one car</p>
@elseif(count($cars) == 1)
    <p>There is exactly one car</p>
@else
    <p>There are no cars</p>
@endif
```

#### `@unless`

The opposite of `@if`:

```blade
@unless($condition)
    <p>This will be displayed if condition is false</p>
@endunless
```

#### `@isset` and `@empty`

```blade
@isset($cars)
    <p>Cars variable is set</p>
@endisset

@empty($cars)
    <p>Cars variable is empty</p>
@endempty
```

#### `@auth` and `@guest`

```blade
@auth
    <p>User is authenticated</p>
@endauth

@guest
    <p>User is not authenticated</p>
@endguest
```

#### `@switch`

```blade
@switch($country)
    @case('GE')
        <p>Georgia</p>
        @break
    @case('US')
        <p>United States</p>
        @break
    @case('UK')
        <p>United Kingdom</p>
        @break
    @default
        <p>Unknown country</p>
@endswitch
```

### Loop Directives

#### `@for`

```blade
@for($i = 0; $i < 10; $i++)
    <p>The current value is {{ $i }}</p>
@endfor
```

#### `@foreach`

```blade
@foreach($hobbies as $hobby)
    <p>{{ $hobby }}</p>
@endforeach
```

#### `@forelse` (with `@empty`)

```blade
@forelse($cars as $car)
    <p>{{ $car->model }}</p>
@empty
    <p>There are no cars</p>
@endforelse
```

#### `@while`

```blade
@while($condition)
    <p>Looping...</p>
@endwhile
```

### Loop Variables

Inside loops, a special `$loop` variable is available:

```blade
@foreach($hobbies as $hobby)
    <p>
        Index: {{ $loop->index }}<br>
        Iteration: {{ $loop->iteration }}<br>
        Remaining: {{ $loop->remaining }}<br>
        Count: {{ $loop->count }}<br>
        First: {{ $loop->first ? 'Yes' : 'No' }}<br>
        Last: {{ $loop->last ? 'Yes' : 'No' }}<br>
        Even: {{ $loop->even ? 'Yes' : 'No' }}<br>
        Odd: {{ $loop->odd ? 'Yes' : 'No' }}<br>
        Depth: {{ $loop->depth }}<br>
    </p>
@endforeach
```

### `@continue` and `@break`

```blade
@foreach($numbers as $number)
    @continue($number == 2)
    @break($number == 4)
    <p>{{ $number }}</p>
@endforeach
```

### Conditional Classes and Styles

```blade
<div @class([
    'my-css-class', // Always applied
    'georgia' => $country == 'GE'
])>
    Lorem Ipsum
</div>

<div @style([
    'color: green', // Always applied
    'background-color: red' => $country == 'GE'
])>
    Lorem Ipsum
</div>
```

---

## Including Sub-Views

### `@include`

```blade
@include('shared.button', ['color' => 'yellow', 'text' => 'Submit'])
```

### `@includeIf`

```blade
@includeIf('shared.search-form')
```

### `@includeWhen`

```blade
@includeWhen($searchKeyword, 'shared.search-results', ['keyword' => $searchKeyword])
```

### `@includeUnless`

```blade
@includeUnless($searchKeyword, 'shared.search-results', ['keyword' => $searchKeyword])
```

### `@includeFirst`

```blade
@includeFirst(['admin.button', 'button'], ['color' => 'yellow', 'text' => 'Submit'])
```

### `@each`

```blade
@each('car.view', $cars, 'car', 'car.empty')
```

---

## Raw PHP in Blade

### Using PHP Tags

```blade
<?php
    $name = 'Zura';
    echo $name;
?>
```

### Using `@php` Directive

```blade
@php
    $name = 'Zura';
    echo $name;
@endphp
```

### Using `@use` Directive

```blade
@use('Illuminate\Support\Str')
```

---

### Challenge: Alert Component

Create a sub-view `alert.blade.php` which will take two variables (`message` and `color`) and use them in the Blade file. Use the `@style` directive to add color to the alert element. Include that view in another Blade file and pass these two variables.

**Solution:**

Create the view:

```bash
php artisan make:view shared.alert
```

Alert component (`resources/views/shared/alert.blade.php`):

```blade
<div @style(['background-color: ' . $color])>
    {{ $message }}
</div>
```

Include the component:

```blade
@include('shared.alert', ['message' => 'Your account was created', 'color' => 'green'])
@include('shared.alert', ['message' => 'Something went wrong', 'color' => 'red'])
```

---

## Layouts

### Creating Layout Files

```bash
php artisan make:view layouts.app
php artisan make:view layouts.clean
```

### Basic Layout Structure

`resources/views/layouts/app.blade.php`:

```blade
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title') - {{ config('app.name') }}</title>
    <link rel="stylesheet" href="/css/app.css">
</head>
<body class="@yield('body-class')">
    @include('layouts.partials.header')

    <main>
        @yield('content')
    </main>

    @include('layouts.partials.footer')

    <script src="/js/app.js"></script>
</body>
</html>
```

### Using a Layout

`resources/views/home/index.blade.php`:

```blade
@extends('layouts.app')

@section('title', 'Home Page')
@section('body-class', 'page-home')

@section('content')
    <h1>Homepage content goes here</h1>
@endsection
```

### Sections with Default Content

```blade
@yield('footer-links')

{{-- Or with default content --}}
@section('footer-links')
    <a href="#">Link 1</a>
    <a href="#">Link 2</a>
@endsection
```

### Checking if a Section Exists

```blade
@hasSection('footer-links')
    <footer>
        @yield('footer-links')
    </footer>
@endif
```

### Checking if a Section is Missing

```blade
@sectionMissing('navigation')
    <p>Default navigation</p>
@endif
```

### Appending to Sections

```blade
@section('footer-links')
    @parent
    <a href="#">Link 3</a>
    <a href="#">Link 4</a>
@endsection
```

---

## Component Slots

### Default Slot

Component (`resources/views/components/card.blade.php`):

```blade
<div class="card">
    {{ $slot }}
</div>
```

Using the component:

```blade
<x-card>
    Card content one
</x-card>
```

### Named Slots

Component (`resources/views/components/card.blade.php`):

```blade
<div class="card">
    <div class="card-header">
        {{ $title }}
    </div>
    <div class="card-body">
        {{ $slot }}
    </div>
    <div class="card-footer">
        {{ $footer }}
    </div>
</div>
```

Using the component:

```blade
<x-card>
    <x-slot name="title">Card Title</x-slot>
    Card content
    <x-slot name="footer">Card Footer</x-slot>
</x-card>
```

### Checking if Slot is Empty

```blade
<div class="card">
    @if($slot->isEmpty())
        <p>Please provide some content</p>
    @else
        {{ $slot }}
    @endif
</div>
```

---

## Class-Based Components

### Creating a Class-Based Component

```bash
php artisan make:component SearchForm
```

This creates:

- `app/View/Components/SearchForm.php`
- `resources/views/components/search-form.blade.php`

### Component Class

```php
<?php

namespace App\View\Components;

use Illuminate\View\Component;

class SearchForm extends Component
{
    public string $action;
    public string $method;

    public function __construct(string $action = '/search', string $method = 'GET')
    {
        $this->action = $action;
        $this->method = $method;
    }

    public function render()
    {
        return view('components.search-form');
    }

    public function test()
    {
        return 'Hello from test method';
    }
}
```

### Component View

`resources/views/components/search-form.blade.php`:

```blade
<form action="{{ $action }}" method="{{ $method }}">
    <!-- Form content -->
</form>
```

### Using the Component

```blade
<x-search-form action="/search" method="GET" />
```

### Public Properties in Components

Any public property or method defined in the component class is automatically available as a variable in the Blade file.

---

## Anonymous Components

Anonymous components are Blade files located in the `resources/views/components` folder.

### Creating Anonymous Components

```bash
php artisan make:component card --view
```

### Using Anonymous Components

```blade
<x-card color="red" bg-color="blue">
    Content
</x-card>
```

### Props in Anonymous Components

```blade
@props(['color', 'bgColor' => 'white'])

<div class="card text-{{ $color }} bg-{{ $bgColor }}">
    {{ $slot }}
</div>
```

### Attribute Bag

The `$attributes` variable contains all attributes not defined in `@props`:

```blade
@props(['color', 'bgColor' => 'white'])

<div {{ $attributes->class(["card text-$color bg-$bgColor"]) }}>
    {{ $slot }}
</div>
```

### Merging Attributes

```blade
@props(['color', 'bgColor' => 'white'])

<div {{ $attributes->class(["card text-$color bg-$bgColor"])->merge(['lang' => 'en']) }}>
    {{ $slot }}
</div>
```

### Nested Anonymous Components

Components can be nested in subfolders:

```blade
<x-admin.card>
    <!-- Content -->
</x-admin.card>
```

---

## Inline Components

Inline components don't have an associated Blade file; HTML is returned directly from the `render()` method.

### Creating an Inline Component

```bash
php artisan make:component TestComponent --inline
```

### Inline Component Class

```php
<?php

namespace App\View\Components;

use Illuminate\View\Component;

class TestComponent extends Component
{
    public function render()
    {
        return <<<'blade'
            <div {{ $attributes->class(['card']) }}>
                {{ $slot }}
            </div>
        blade;
    }
}
```

### Using Inline Components

```blade
<x-test-component class="my-class">
    Lorem Ipsum
</x-test-component>
```

### Reserved Keywords

The following keywords cannot be defined as public properties or method names within components:

- `data`
- `render`
- `resolveView`
- `shouldRender`
- `withName`
- `withAttributes`

---

## Component Layouts

Let's refactor our layout to use components.

### Creating Layout Components

```bash
php artisan make:component AppLayout
php artisan make:component BaseLayout
```

### Base Layout Component

`app/View/Components/BaseLayout.php`:

```php
<?php

namespace App\View\Components;

use Illuminate\View\Component;

class BaseLayout extends Component
{
    public string $title;
    public string $bodyClass;

    public function __construct(string $title = '', string $bodyClass = '')
    {
        $this->title = $title;
        $this->bodyClass = $bodyClass;
    }

    public function render()
    {
        return view('layouts.base');
    }
}
```

`resources/views/layouts/base.blade.php`:

```blade
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ $title }} - {{ config('app.name') }}</title>
    <link rel="stylesheet" href="/css/app.css">
</head>
<body @class(['page' => $bodyClass])>
    {{ $slot }}
    <script src="/js/app.js"></script>
</body>
</html>
```

### App Layout Component

`resources/views/layouts/app.blade.php`:

```blade
@props(['title' => ''])

<x-base-layout :title="$title">
    <x-layouts.header />

    <main>
        {{ $slot }}
    </main>

    <x-layouts.footer />
</x-base-layout>
```

### Using the Layout

`resources/views/home/index.blade.php`:

```blade
<x-app-layout title="Home Page">
    <div class="home-slider">
        <!-- Content -->
    </div>
</x-app-layout>
```

---

### Challenge: Guest Layout

Create a `GuestLayout` component which will be used for login and signup pages.

**Solution:**

```bash
php artisan make:component GuestLayout
```

`app/View/Components/GuestLayout.php`:

```php
<?php

namespace App\View\Components;

use Illuminate\View\Component;

class GuestLayout extends Component
{
    public string $title;
    public string $bodyClass;

    public function __construct(string $title = '', string $bodyClass = '')
    {
        $this->title = $title;
        $this->bodyClass = $bodyClass;
    }

    public function render()
    {
        return view('layouts.guest');
    }
}
```

`resources/views/layouts/guest.blade.php`:

```blade
@props(['title' => '', 'bodyClass' => ''])

<x-base-layout :title="$title" :body-class="$bodyClass">
    <main>
        <div class="logo">
            <!-- Logo content -->
        </div>

        {{ $slot }}

        <div>
            <x-google-button />
            <x-fb-button />
        </div>

        {{ $footerLink ?? '' }}
    </main>
</x-base-layout>
```

Login page:

```blade
<x-guest-layout title="Login" body-class="page-login">
    <h1>Login</h1>

    <form>
        <!-- Login form -->
    </form>

    <x-slot name="footerLink">
        <a href="{{ route('signup') }}">Don't have an account? Click here to create one</a>
    </x-slot>
</x-guest-layout>
```

Signup page:

```blade
<x-guest-layout title="Sign Up" body-class="page-signup">
    <h1>Sign Up</h1>

    <form>
        <!-- Signup form -->
    </form>

    <x-slot name="footerLink">
        <a href="{{ route('login') }}">Already have an account? Click here to login</a>
    </x-slot>
</x-guest-layout>
```

---

### Challenge: Car Item Component

Create a new component `CarItemComponent` and use it inside the loop to render car items.

**Solution:**

```bash
php artisan make:component car-item --view
```

`resources/views/components/car-item.blade.php`:

```blade
@props(['car'])

<div class="car-item">
    <img src="{{ $car->primary_image->image_path }}" alt="{{ $car->maker->name }} {{ $car->model->name }}">
    <h3>{{ $car->maker->name }} {{ $car->model->name }}</h3>
    <p>{{ $car->year }} | {{ $car->price }}</p>
    <p>{{ $car->city->name }}</p>
    <p>{{ $car->car_type->name }} | {{ $car->fuel_type->name }}</p>
</div>
```

`resources/views/home/index.blade.php`:

```blade
@forelse($cars as $car)
    <x-car-item :car="$car" />
@empty
    <p>No cars available</p>
@endforelse
```

---

## Setting Up the Project Pages

Let's set up the main pages for our project.

### Creating Car Controller

```bash
php artisan make:controller CarController --resource
```

### Implementing Controller Methods

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CarController extends Controller
{
    public function index()
    {
        return view('car.index');
    }

    public function create()
    {
        return view('car.create');
    }

    public function store(Request $request)
    {
        // Store car
    }

    public function show($id)
    {
        return view('car.show');
    }

    public function edit($id)
    {
        return view('car.edit');
    }

    public function update(Request $request, $id)
    {
        // Update car
    }

    public function destroy($id)
    {
        // Delete car
    }

    public function search(Request $request)
    {
        return view('car.search');
    }
}
```

### Creating Views in Bulk

```bash
php artisan make:view car.index
php artisan make:view car.show
php artisan make:view car.edit
php artisan make:view car.create
php artisan make:view car.search
```

### Defining Routes

```php
<?php

use App\Http\Controllers\CarController;

// Note: Search route must be defined before the resource route
Route::get('/car/search', [CarController::class, 'search'])->name('car.search');
Route::resource('car', CarController::class);
```

### Updating Navigation Links

In `resources/views/layouts/partials/header.blade.php`:

```blade
<a href="{{ route('car.create') }}">Add New</a>
<a href="{{ route('signup') }}">Sign Up</a>
<a href="{{ route('login') }}">Login</a>
```

In `resources/views/components/car-item.blade.php`:

```blade
<a href="{{ route('car.show', $car->id) }}">
    <!-- Car content -->
</a>
```

---

## Database Fundamentals

Laravel makes it super easy to work with different databases using raw SQL, the query builder, or the Eloquent ORM.

### Supported Databases

Laravel directly supports five databases:

- MariaDB 10.3 and above
- MySQL 5.7 and above
- PostgreSQL 10.0 and above
- SQLite 3.35 and above
- SQL Server 2017 and above

### Database Configuration

All configuration for the database happens in `config/database.php`:

```php
'default' => env('DB_CONNECTION', 'sqlite'),
```

### Environment Configuration File

In the `.env` file:

```env
DB_CONNECTION=sqlite
# DB_DATABASE=database/database.sqlite
```

For MySQL:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=root
DB_PASSWORD=password
```

### Database URL Connection

```env
DATABASE_URL=mysql://root:password@127.0.0.1:3306/laravel
```

---

## Database Schema

Our project database schema includes the following tables:

### Users Table

| Column              | Type      | Description                  |
| ------------------- | --------- | ---------------------------- |
| `id`                | bigint    | Primary key                  |
| `name`              | string    | User's name                  |
| `email`             | string    | User's email (unique)        |
| `email_verified_at` | timestamp | Email verification timestamp |
| `password`          | string    | Hashed password              |
| `phone`             | string    | Phone number (nullable)      |
| `google_id`         | string    | Google OAuth ID (nullable)   |
| `facebook_id`       | string    | Facebook OAuth ID (nullable) |
| `remember_token`    | string    | Remember token               |
| `created_at`        | timestamp | Creation timestamp           |
| `updated_at`        | timestamp | Update timestamp             |

### Car Types Table

| Column | Type   | Description   |
| ------ | ------ | ------------- |
| `id`   | bigint | Primary key   |
| `name` | string | Car type name |

### Fuel Types Table

| Column | Type   | Description    |
| ------ | ------ | -------------- |
| `id`   | bigint | Primary key    |
| `name` | string | Fuel type name |

### Makers Table

| Column | Type   | Description |
| ------ | ------ | ----------- |
| `id`   | bigint | Primary key |
| `name` | string | Maker name  |

### Models Table

| Column     | Type   | Description           |
| ---------- | ------ | --------------------- |
| `id`       | bigint | Primary key           |
| `name`     | string | Model name            |
| `maker_id` | bigint | Foreign key to makers |

### States Table

| Column | Type   | Description |
| ------ | ------ | ----------- |
| `id`   | bigint | Primary key |
| `name` | string | State name  |

### Cities Table

| Column     | Type   | Description           |
| ---------- | ------ | --------------------- |
| `id`       | bigint | Primary key           |
| `name`     | string | City name             |
| `state_id` | bigint | Foreign key to states |

### Cars Table

| Column         | Type      | Description               |
| -------------- | --------- | ------------------------- |
| `id`           | bigint    | Primary key               |
| `maker_id`     | bigint    | Foreign key to makers     |
| `model_id`     | bigint    | Foreign key to models     |
| `year`         | integer   | Car year                  |
| `price`        | integer   | Car price                 |
| `vin`          | string    | VIN code                  |
| `mileage`      | integer   | Car mileage               |
| `car_type_id`  | bigint    | Foreign key to car types  |
| `fuel_type_id` | bigint    | Foreign key to fuel types |
| `user_id`      | bigint    | Foreign key to users      |
| `city_id`      | bigint    | Foreign key to cities     |
| `address`      | string    | Car address               |
| `phone`        | string    | Contact phone             |
| `description`  | text      | Car description           |
| `published_at` | timestamp | Publication timestamp     |
| `created_at`   | timestamp | Creation timestamp        |
| `updated_at`   | timestamp | Update timestamp          |
| `deleted_at`   | timestamp | Soft delete timestamp     |

### Car Features Table

| Column                   | Type    | Description                      |
| ------------------------ | ------- | -------------------------------- |
| `car_id`                 | bigint  | Primary key, foreign key to cars |
| `abs`                    | boolean | Anti-lock braking system         |
| `air_conditioning`       | boolean | Air conditioning                 |
| `power_windows`          | boolean | Power windows                    |
| `power_door_locks`       | boolean | Power door locks                 |
| `cruise_control`         | boolean | Cruise control                   |
| `bluetooth_connectivity` | boolean | Bluetooth connectivity           |
| `remote_start`           | boolean | Remote start                     |
| `gps_navigation`         | boolean | GPS navigation                   |
| `heated_seats`           | boolean | Heated seats                     |
| `climate_control`        | boolean | Climate control                  |
| `rear_parking_sensors`   | boolean | Rear parking sensors             |
| `leather_seats`          | boolean | Leather seats                    |

### Car Images Table

| Column       | Type    | Description         |
| ------------ | ------- | ------------------- |
| `id`         | bigint  | Primary key         |
| `car_id`     | bigint  | Foreign key to cars |
| `image_path` | string  | Image path          |
| `position`   | integer | Image position      |

### Favorite Cars Table

| Column    | Type   | Description          |
| --------- | ------ | -------------------- |
| `car_id`  | bigint | Foreign key to cars  |
| `user_id` | bigint | Foreign key to users |

---

## Migrations

Migrations are a way to manage and version control your database schema.

### Creating Migrations

```bash
# Create a new migration
php artisan make:migration create_car_types_table

# Creating migration with table name convention
php artisan make:migration create_car_types_table
```

### Migration Structure

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('car_types', function (Blueprint $table) {
            $table->id();
            $table->string('name', 45);
            $table->timestamps(); // created_at and updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('car_types');
    }
};
```

### Creating Tables Without Timestamps

```php
<?php

public function up(): void
{
    Schema::create('car_types', function (Blueprint $table) {
        $table->id();
        $table->string('name', 45);
        // No timestamps
    });
}
```

### Foreign Keys

```php
<?php

public function up(): void
{
    Schema::create('models', function (Blueprint $table) {
        $table->id();
        $table->string('name', 45);
        $table->foreignId('maker_id')->constrained('makers');
    });
}
```

### Custom Columns

```php
<?php

public function up(): void
{
    Schema::create('cars', function (Blueprint $table) {
        $table->id();
        $table->foreignId('maker_id')->constrained('makers');
        $table->foreignId('model_id')->constrained('models');
        $table->integer('year');
        $table->integer('price');
        $table->string('vin', 255);
        $table->integer('mileage');
        $table->foreignId('car_type_id')->constrained('car_types');
        $table->foreignId('fuel_type_id')->constrained('fuel_types');
        $table->foreignId('user_id')->constrained('users');
        $table->foreignId('city_id')->constrained('cities');
        $table->string('address', 255);
        $table->string('phone', 45);
        $table->longText('description')->nullable();
        $table->timestamp('published_at')->nullable();
        $table->timestamps();
        $table->softDeletes();
    });
}
```

### Running Migrations

```bash
# Run all pending migrations
php artisan migrate

# Check migration status
php artisan migrate:status

# Roll back the last batch
php artisan migrate:rollback

# Roll back all migrations and re-run them
php artisan migrate:refresh

# Drop all tables and re-run migrations
php artisan migrate:fresh

# Reset all migrations (roll back all)
php artisan migrate:reset

# Pretend to run migrations (shows SQL)
php artisan migrate --pretend
```

### Fresh Install Migration

The default Laravel installation includes migrations for:

- `users` table
- `password_reset_tokens` table
- `sessions` table
- `cache` table
- `cache_locks` table
- `jobs` table
- `job_batches` table
- `failed_jobs` table

---

### Challenge: Car Images and Favorite Cars Migrations

Create migrations for the `car_images` and `favorite_cars` tables.

**Solution:**

```bash
php artisan make:migration create_car_images_table
php artisan make:migration create_favorite_cars_table
```

`create_car_images_table`:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('car_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('car_id')->constrained('cars');
            $table->string('image_path', 255);
            $table->integer('position');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('car_images');
    }
};
```

`create_favorite_cars_table`:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('favorite_cars', function (Blueprint $table) {
            $table->foreignId('car_id')->constrained('cars');
            $table->foreignId('user_id')->constrained('users');
            $table->primary(['car_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('favorite_cars');
    }
};
```

---

## Eloquent Models

Eloquent ORM is Laravel's built-in library that allows developers to interact with databases using PHP objects rather than writing raw SQL queries.

### Creating Models

```bash
php artisan make:model Car
php artisan make:model FuelType
php artisan make:model Maker
php artisan make:model Model
php artisan make:model State
php artisan make:model City
php artisan make:model CarFeature
php artisan make:model CarImage
```

### Model Class

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    // The table associated with the model
    protected $table = 'cars';

    // The primary key
    protected $primaryKey = 'id';

    // Disable timestamps
    public $timestamps = true;

    // Customize timestamps columns
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';

    // The attributes that are mass assignable
    protected $fillable = [
        'maker_id', 'model_id', 'year', 'price', 'vin', 'mileage',
        'car_type_id', 'fuel_type_id', 'user_id', 'city_id',
        'address', 'phone', 'description', 'published_at'
    ];

    // The attributes that are not mass assignable
    protected $guarded = [];

    // The attributes that should be cast
    protected $casts = [
        'published_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
```

### Route Model Binding

```php
<?php

public function show(Car $car)
{
    return view('car.show', compact('car'));
}
```

### Soft Deletes

```php
<?php

use Illuminate\Database\Eloquent\SoftDeletes;

class Car extends Model
{
    use SoftDeletes;

    protected $dates = ['deleted_at'];
}
```

### Disabling Timestamps

For tables without `created_at` and `updated_at` columns:

```php
<?php

class FuelType extends Model
{
    public $timestamps = false;
}
```

### Setting Primary Key

For tables with a custom primary key:

```php
<?php

class CarFeature extends Model
{
    protected $primaryKey = 'car_id';
    public $incrementing = false;
}
```

---

## Basic Eloquent Operations

### Creating Records

```php
<?php

// Using new instance and save
$car = new Car();
$car->maker_id = 1;
$car->model_id = 1;
// ... set other attributes
$car->save();

// Using create
$carData = [
    'maker_id' => 1,
    'model_id' => 1,
    // ... other attributes
];
$car = Car::create($carData);

// Using new and fill
$car = new Car();
$car->fill($carData);
$car->save();

// Using constructor
$car = new Car($carData);
$car->save();
```

### Reading Records

```php
<?php

// Get all records
$cars = Car::all();

// Get records with conditions
$cars = Car::where('published_at', '!=', null)->get();

// Get first record matching condition
$car = Car::where('published_at', '!=', null)->first();

// Find by ID
$car = Car::find(1);

// Order by
$cars = Car::orderBy('published_at', 'desc')->get();

// Limit results
$cars = Car::limit(10)->get();

// Combination of conditions
$cars = Car::where('published_at', '!=', null)
    ->where('user_id', 1)
    ->orderBy('published_at', 'desc')
    ->limit(5)
    ->get();
```

### Updating Records

```php
<?php

// Find and update
$car = Car::find(1);
$car->price = 15000;
$car->save();

// Update using updateOrCreate
$car = Car::updateOrCreate(
    ['vin' => '9999', 'price' => 20000],
    ['price' => 25000]
);

// Mass update
Car::where('published_at', null)
    ->where('user_id', 1)
    ->update(['published_at' => now()]);
```

### Deleting Records

```php
<?php

// Soft delete (if using SoftDeletes)
$car = Car::find(1);
$car->delete();

// Force delete (permanent)
$car->forceDelete();

// Delete by ID
Car::destroy(1);
Car::destroy([2, 3]);

// Delete with conditions
Car::where('year', '<', 2020)->delete();

// Truncate (permanent deletion of all records)
Car::truncate();
```

### Working with Soft Deleted Records

```php
<?php

// Include soft deleted records
$cars = Car::withTrashed()->get();

// Only soft deleted records
$cars = Car::onlyTrashed()->get();

// Restore soft deleted record
$car = Car::onlyTrashed()->find(1);
$car->restore();
```

---

## Fillable vs Guarded

For security reasons, Eloquent doesn't allow mass assignment by default.

### Fillable (Whitelist)

```php
<?php

class Car extends Model
{
    protected $fillable = [
        'maker_id', 'model_id', 'year', 'price', 'vin', 'mileage',
        'car_type_id', 'fuel_type_id', 'user_id', 'city_id',
        'address', 'phone', 'description', 'published_at'
    ];
}
```

### Guarded (Blacklist)

```php
<?php

class Car extends Model
{
    protected $guarded = ['user_id'];
}
```

### Allowing Mass Assignment

```php
<?php

class Car extends Model
{
    protected $guarded = [];
}
```

---

### Challenge: Eloquent Queries

1. Retrieve all car records where the price is greater than 20,000.
2. Fetch the maker details where the maker name is "Toyota".
3. Insert a new fuel type with the name "Electric".
4. Update the price of the car with ID 1 to 15,000.
5. Delete all car records where the year is before 2020.

**Solution:**

```php
<?php

// 1. Cars with price > 20,000
$cars = Car::where('price', '>', 20000)->get();

// 2. Maker with name "Toyota"
$maker = Maker::where('name', 'Toyota')->first();

// 3. Insert new fuel type
FuelType::create(['name' => 'Electric']);

// 4. Update car price
Car::where('id', 1)->update(['price' => 15000]);

// 5. Delete cars before 2020
Car::where('year', '<', 2020)->delete();
```

---

## Eloquent Relationships

### One-to-One Relationships

```php
<?php

// Car → CarFeature
public function features()
{
    return $this->hasOne(CarFeature::class);
}

// Car → Primary Image
public function primaryImage()
{
    return $this->hasOne(CarImage::class)->oldestOfMany('position');
}

// CarFeature → Car
public function car()
{
    return $this->belongsTo(Car::class);
}
```

### One-to-Many Relationships

```php
<?php

// Car → Images
public function images()
{
    return $this->hasMany(CarImage::class);
}

// CarImage → Car
public function car()
{
    return $this->belongsTo(Car::class);
}
```

### Many-to-One (Inverse) Relationships

```php
<?php

// Car → Maker
public function maker()
{
    return $this->belongsTo(Maker::class);
}

// Car → Model
public function model()
{
    return $this->belongsTo(Model::class);
}

// Car → FuelType
public function fuelType()
{
    return $this->belongsTo(FuelType::class);
}

// Car → CarType
public function carType()
{
    return $this->belongsTo(CarType::class);
}

// Car → City
public function city()
{
    return $this->belongsTo(City::class);
}

// Car → User (Owner)
public function owner()
{
    return $this->belongsTo(User::class, 'user_id');
}
```

### Many-to-Many Relationships

```php
<?php

// Car → Users (favorited by)
public function favoredUsers()
{
    return $this->belongsToMany(User::class, 'favorite_cars', 'car_id', 'user_id');
}

// User → Cars (favorites)
public function favoriteCars()
{
    return $this->belongsToMany(Car::class, 'favorite_cars', 'user_id', 'car_id');
}
```

### Has-Many Relationships (Inverse)

```php
<?php

// CarType → Cars
public function cars()
{
    return $this->hasMany(Car::class);
}

// City → Cars
public function cars()
{
    return $this->hasMany(Car::class);
}

// FuelType → Cars
public function cars()
{
    return $this->hasMany(Car::class);
}

// Maker → Cars
public function cars()
{
    return $this->hasMany(Car::class);
}

// Maker → Models
public function models()
{
    return $this->hasMany(Model::class);
}

// State → Cities
public function cities()
{
    return $this->hasMany(City::class);
}

// State → Cars
public function cars()
{
    return $this->hasMany(Car::class);
}

// User → Cars
public function cars()
{
    return $this->hasMany(Car::class);
}
```

### Using Relationships

```php
<?php

// Accessing related data
$car = Car::find(1);
$features = $car->features;
$primaryImage = $car->primaryImage;
$images = $car->images;
$maker = $car->maker;

// Creating related data
$car = Car::find(1);
$feature = new CarFeature(['abs' => true, 'air_conditioning' => true]);
$car->features()->save($feature);

// Or using create
$car->features()->create(['abs' => true, 'air_conditioning' => true]);

// Creating multiple related records
$car = Car::find(1);
$image1 = new CarImage(['image_path' => 'path1.jpg', 'position' => 1]);
$image2 = new CarImage(['image_path' => 'path2.jpg', 'position' => 2]);
$car->images()->saveMany([$image1, $image2]);

// Or using createMany
$car->images()->createMany([
    ['image_path' => 'path1.jpg', 'position' => 1],
    ['image_path' => 'path2.jpg', 'position' => 2]
]);

// Many-to-many: Attach
$user = User::find(1);
$user->favoriteCars()->attach([1, 2]);

// Many-to-many: Sync
$user->favoriteCars()->sync([3]); // Removes all and adds only car 3

// Many-to-many: Detach
$user->favoriteCars()->detach([1, 2]); // Removes specific cars
$user->favoriteCars()->detach(); // Removes all
```

---

## Factories

Factories are tools to generate fake data for models.

### Creating Factories

```bash
php artisan make:factory CarTypeFactory
php artisan make:factory FuelTypeFactory
php artisan make:factory MakerFactory
php artisan make:factory ModelFactory
php artisan make:factory StateFactory
php artisan make:factory CityFactory
php artisan make:factory CarFactory
php artisan make:factory CarFeatureFactory
php artisan make:factory CarImageFactory
```

### Factory Definitions

`database/factories/CarFactory.php`:

```php
<?php

namespace Database\Factories;

use App\Models\Car;
use App\Models\Maker;
use App\Models\Model;
use App\Models\CarType;
use App\Models\FuelType;
use App\Models\User;
use App\Models\City;
use Illuminate\Database\Eloquent\Factories\Factory;

class CarFactory extends Factory
{
    protected $model = Car::class;

    public function definition()
    {
        $maker = Maker::inRandomOrder()->first();
        $model = Model::where('maker_id', $maker->id)->inRandomOrder()->first();

        return [
            'maker_id' => $maker->id,
            'model_id' => $model->id,
            'year' => $this->faker->year,
            'price' => $this->faker->randomFloat(2, 5, 100) * 1000,
            'vin' => strtoupper($this->faker->regexify('[A-Z0-9]{17}')),
            'mileage' => $this->faker->randomFloat(2, 5, 500) * 1000,
            'car_type_id' => CarType::inRandomOrder()->first()->id,
            'fuel_type_id' => FuelType::inRandomOrder()->first()->id,
            'user_id' => User::inRandomOrder()->first()->id,
            'city_id' => City::inRandomOrder()->first()->id,
            'address' => $this->faker->address,
            'phone' => $this->faker->phoneNumber,
            'description' => $this->faker->text(2000),
            'published_at' => $this->faker->optional(0.9)->dateTimeBetween('-1 month', '+1 day'),
        ];
    }
}
```

### Using Factories

```php
<?php

// Create a single record
$maker = Maker::factory()->create();

// Create multiple records
$makers = Maker::factory()->count(10)->create();

// Create without persisting to database
$maker = Maker::factory()->make();

// Override attributes
$maker = Maker::factory()->create(['name' => 'Lexus']);

// Sequence
Maker::factory()
    ->count(10)
    ->sequence(
        ['name' => 'Zura'],
        ['name' => 'John']
    )
    ->create();

// Closure for dynamic values
Maker::factory()
    ->count(10)
    ->state(function ($attributes) {
        return [
            'name' => 'Name ' . $attributes['id']
        ];
    })
    ->create();
```

### Factory States

```php
<?php

class UserFactory extends Factory
{
    public function unverified()
    {
        return $this->state(function (array $attributes) {
            return [
                'email_verified_at' => null,
            ];
        });
    }
}

// Usage
User::factory()->unverified()->create();
```

### Relationships with Factories

```php
<?php

// Create maker with models
Maker::factory()
    ->hasModels(5)
    ->create();

// Create model with maker
Model::factory()
    ->forMaker()
    ->create();

// Create user with favorite cars
User::factory()
    ->hasAttached(
        Car::factory()->count(5),
        [],
        'favoriteCars'
    )
    ->create();
```

---

## Seeders

Seeders are used to populate the database with test data.

### Creating Seeders

```bash
php artisan make:seeder UserSeeder
```

### Seeder Class

```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run()
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
    }
}
```

### Running Seeders

```bash
php artisan db:seed
php artisan db:seed --class=UserSeeder
php artisan migrate --seed
php artisan migrate:refresh --seed
php artisan migrate:fresh --seed
```

### Database Seeder

```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        $this->call([
            UserSeeder::class,
            CarTypeSeeder::class,
            FuelTypeSeeder::class,
            // ...
        ]);
    }
}
```

### Complex Seeding with Factories

```php
<?php

public function run()
{
    // Create car types
    CarType::factory()
        ->sequence(
            ['name' => 'Sedan'],
            ['name' => 'Hatchback'],
            ['name' => 'SUV'],
            ['name' => 'Truck'],
            ['name' => 'Van'],
            ['name' => 'Coupe'],
            ['name' => 'Convertible'],
            ['name' => 'Wagon'],
            ['name' => 'Crossover']
        )
        ->count(9)
        ->create();

    // Create fuel types
    FuelType::factory()
        ->sequence(
            ['name' => 'Gasoline'],
            ['name' => 'Diesel'],
            ['name' => 'Electric'],
            ['name' => 'Hybrid']
        )
        ->create();

    // Create states with cities
    $statesWithCities = [
        'California' => ['Los Angeles', 'San Francisco', 'San Diego'],
        'New York' => ['New York City', 'Buffalo', 'Rochester'],
        // ...
    ];

    foreach ($statesWithCities as $stateName => $cities) {
        State::factory()
            ->has(
                City::factory()
                    ->count(count($cities))
                    ->sequence(...array_map(fn($city) => ['name' => $city], $cities))
            )
            ->create(['name' => $stateName]);
    }

    // Create makers with models
    $makersWithModels = [
        'Toyota' => ['Camry', 'Corolla', 'Prius'],
        'Honda' => ['Accord', 'Civic', 'Pilot'],
        // ...
    ];

    foreach ($makersWithModels as $makerName => $models) {
        Maker::factory()
            ->has(
                Model::factory()
                    ->count(count($models))
                    ->sequence(...array_map(fn($model) => ['name' => $model], $models))
            )
            ->create(['name' => $makerName]);
    }

    // Create users and cars
    User::factory()->count(3)->create();

    User::factory()
        ->count(2)
        ->hasAttached(
            Car::factory()
                ->count(50)
                ->has(
                    CarImage::factory()
                        ->count(5)
                        ->sequence(
                            ['position' => 1],
                            ['position' => 2],
                            ['position' => 3],
                            ['position' => 4],
                            ['position' => 5]
                        ),
                    'images'
                )
                ->has(CarFeature::factory(), 'features'),
            [],
            'favoriteCars'
        )
        ->create();
}
```

---

## Querying Data

### Basic Querying

```php
<?php

// Using DB facade (raw SQL)
$cars = DB::table('cars')->get();

// Using Eloquent model
$cars = Car::all();

// Using query builder
$cars = Car::query()
    ->where('published_at', '<=', now())
    ->orderBy('published_at', 'desc')
    ->limit(30)
    ->get();
```

### Aggregates

```php
<?php

// Count
$count = Car::count();
$count = Car::where('price', '>', 20000)->count();

// Min, Max, Avg
$minPrice = Car::where('published_at', '<=', now())->min('price');
$maxPrice = Car::where('published_at', '<=', now())->max('price');
$avgPrice = Car::where('published_at', '<=', now())->avg('price');

// Sum
$totalPrice = Car::sum('price');

// Exists
$exists = Car::where('price', '>', 20000)->exists();
$doesntExist = Car::where('price', '>', 20000)->doesntExist();
```

### Selecting Certain Columns

```php
<?php

$cars = Car::select('id', 'maker_id', 'model_id', 'price')->get();

// With alias
$cars = Car::select('id', 'price as car_price')->get();

// Add select
$cars = Car::select('id', 'vin')
    ->addSelect('price as car_price')
    ->addSelect('mileage')
    ->get();
```

### Distinct Records

```php
<?php

$makers = Car::distinct()->select('maker_id')->get();
```

### Limiting and Offsetting

```php
<?php

// Using limit and offset
$cars = Car::limit(10)->offset(5)->get();

// Using take and skip
$cars = Car::take(10)->skip(5)->get();
```

### Ordering

```php
<?php

// Basic order
$cars = Car::orderBy('price', 'desc')->get();

// Multiple order columns
$cars = Car::orderBy('price', 'desc')
    ->orderBy('year', 'desc')
    ->get();

// Latest and oldest
$cars = Car::latest()->get();
$cars = Car::latest('published_at')->get();
$cars = Car::oldest()->get();

// Random order
$cars = Car::inRandomOrder()->get();
```

### Grouping

```php
<?php

$imageCounts = CarImage::select('car_id', DB::raw('count(*) as image_count'))
    ->groupBy('car_id')
    ->get();
```

### Plucking Values

```php
<?php

// Plain array of values
$prices = Car::orderBy('price', 'desc')->pluck('price')->toArray();

// Associative array (key => value)
$prices = Car::orderBy('price', 'desc')->pluck('price', 'id')->toArray();
```

### Value

```php
<?php

$highestPrice = Car::orderBy('price', 'desc')->value('price');
```

---

## Advanced WHERE Clauses

### Basic WHERE Clauses

```php
<?php

// Multiple where clauses
$cars = Car::where('price', '>', 20000)
    ->where('year', '>', 2015)
    ->get();

// Array of where clauses
$cars = Car::where([
    ['price', '>', 20000],
    ['year', '>', 2015]
])->get();
```

### OR WHERE Clauses

```php
<?php

$cars = Car::where('year', '<', 1970)
    ->orWhere('year', '>', 2022)
    ->get();
```

### WHERE NOT

```php
<?php

$cars = Car::whereNot('mileage', '>', 100000)->get();
```

### WHERE ANY / WHERE ALL

```php
<?php

// Any column contains the value
$cars = Car::whereAny(['address', 'description'], 'LIKE', '%York%')->get();

// All columns contain the value
$cars = Car::whereAll(['address', 'description'], 'LIKE', '%York%')->get();
```

### WHERE BETWEEN

```php
<?php

$cars = Car::whereBetween('year', [2000, 2020])->get();
$cars = Car::whereNotBetween('year', [2000, 2020])->get();
```

### WHERE NULL

```php
<?php

// Not published
$cars = Car::whereNull('published_at')->get();

// Published
$cars = Car::whereNotNull('published_at')->get();
```

### WHERE IN

```php
<?php

$cars = Car::whereIn('maker_id', [1, 2])->get();
$cars = Car::whereNotIn('maker_id', [1, 2])->get();

// Using subquery
$users = User::whereNotNull('google_id')->select('id');
$cars = Car::whereIn('user_id', $users)->get();
```

### WHERE DATE / MONTH / DAY / YEAR / TIME

```php
<?php

$cars = Car::whereDate('published_at', '2024-07-12')->get();
$cars = Car::whereMonth('published_at', '07')->get();
$cars = Car::whereDay('published_at', '01')->get();
$cars = Car::whereYear('published_at', '2023')->get();
$cars = Car::whereTime('published_at', '10:30:00')->get();
```

### WHERE COLUMN

```php
<?php

// Records where created_at equals updated_at
$records = Car::whereColumn('created_at', 'updated_at')->get();

// Records where updated_at is greater than created_at
$records = Car::whereColumn('updated_at', '>', 'created_at')->get();
```

### WHERE EXISTS

```php
<?php

$cars = Car::whereExists(function ($query) {
    $query->select(DB::raw(1))
        ->from('car_images')
        ->whereColumn('car_images.car_id', 'cars.id');
})->get();
```

### Logical Grouping

```php
<?php

$cars = Car::where('year', '>', 2010)
    ->where(function ($query) {
        $query->where('price', '>', 10000)
            ->orWhere('price', '<', 5000);
    })
    ->get();
```

### Subqueries

```php
<?php

// Subquery in WHERE
$cars = Car::where('price', '<', function ($query) {
    $query->select(DB::raw('AVG(price)'))->from('cars');
})->get();

// Subquery in SELECT
$cars = Car::select('id', 'price', function ($query) {
    $query->select('name')
        ->from('car_types')
        ->whereColumn('car_types.id', 'cars.car_type_id')
        ->limit(1);
})->get();
```

### Full Text Search

```php
<?php

// MySQL/PostgreSQL only (requires fulltext index)
$cars = Car::whereFullText('description', 'BMW')->get();
```

---

## Eager Loading

### The N+1 Problem

Without eager loading:

```php
<?php

// 1 query for cars
$cars = Car::limit(5)->get();

// 5 additional queries for city (N+1 problem)
foreach ($cars as $car) {
    echo $car->city->name;
}
```

### Solving with Eager Loading

```php
<?php

// Using with() method
$cars = Car::with('city')->limit(5)->get();

// Multiple relations
$cars = Car::with(['city', 'carType'])->get();

// Nested relations
$cars = Car::with('city.state')->get();

// Array syntax
$cars = Car::with([
    'city',
    'city.state',
    'carType',
    'fuelType'
])->get();
```

### Default Eager Loading

```php
<?php

class Car extends Model
{
    protected $with = ['city', 'carType', 'fuelType'];
}
```

### Constraining Eager Loading

```php
<?php

$cars = Car::with(['images' => function ($query) {
    $query->where('position', 1);
}])->get();
```

### Lazy Eager Loading

```php
<?php

$cars = Car::all();
$cars->load('city');
$cars->load(['city', 'carType']);
```

---

## Joins

### Basic Join

```php
<?php

$cars = Car::join('cities', 'cities.id', '=', 'cars.city_id')
    ->where('cities.state_id', 1)
    ->get();
```

### Multiple Joins

```php
<?php

$cars = Car::join('cities', 'cities.id', '=', 'cars.city_id')
    ->join('car_types', 'car_types.id', '=', 'cars.car_type_id')
    ->where('cities.state_id', 1)
    ->where('car_types.name', 'Sedan')
    ->get();
```

### Selecting Specific Columns

```php
<?php

$cars = Car::join('cities', 'cities.id', '=', 'cars.city_id')
    ->select('cars.*', 'cities.name as city_name')
    ->get();
```

### Left Join and Right Join

```php
<?php

// Left join
$cars = Car::leftJoin('cities', 'cities.id', '=', 'cars.city_id')->get();

// Right join
$cars = Car::rightJoin('cities', 'cities.id', '=', 'cars.city_id')->get();
```

### Advanced Join with Closure

```php
<?php

$cars = Car::join('car_images', function ($join) {
    $join->on('cars.id', '=', 'car_images.car_id')
        ->where('car_images.position', 1);
})->get();
```

---

## Debugging Queries

```php
<?php

// Dump SQL and parameters
$query = Car::where('price', '>', 20000);
dump($query->toSql(), $query->getBindings());

// Dump and die
dd($query->toSql(), $query->getBindings());

// Dump raw SQL (with parameters replaced)
$query = Car::where('price', '>', 20000);
dump($query->toRawSql());

// Dump raw SQL and die
dd($query->toRawSql());
```

---

## Pagination

### Using Paginate

```php
<?php

$cars = Car::where('published_at', '<=', now())
    ->orderBy('published_at', 'desc')
    ->paginate(15);
```

### Using Simple Paginate

```php
<?php

$cars = Car::where('published_at', '<=', now())
    ->orderBy('published_at', 'desc')
    ->simplePaginate(15);
```

### Displaying Pagination in Blade

```blade
{{ $cars->links() }}

{{-- Or with custom view --}}
{{ $cars->links('pagination') }}
```

### Pagination Information

```blade
<p>
    Showing {{ $cars->firstItem() }} to {{ $cars->lastItem() }} 
    of {{ $cars->total() }} results
</p>
```

### Customizing Pagination

```bash
php artisan vendor:publish --tag=laravel-pagination
```

### Pagination Methods

```php
<?php

// Set custom path
$cars->withPath('/user/cars');

// Append query parameters
$cars->appends(['sort' => 'price']);

// Preserve all query parameters
$cars->withQueryString();

// Add fragment
$cars->fragment('cars');
```

---

## Requests

### Accessing Request Data

```php
<?php

use Illuminate\Http\Request;

public function index(Request $request)
{
    // Using dependency injection
    $request->path(); // current path
    $request->url(); // full URL without query parameters
    $request->fullUrl(); // full URL with query parameters
    $request->method(); // HTTP method
    $request->isMethod('post'); // Check if method is POST
    $request->input('name'); // Get input value
    $request->query('page'); // Get query parameter
    $request->all(); // Get all input data
    $request->only(['name', 'email']); // Get only specific fields
    $request->except(['password']); // Get all except specific fields

    // Using request helper
    request()->path();
    request()->input('name');
}

// Route parameters
public function show(Request $request, Car $car)
{
    // ...
}
```

### Checking Request Type

```php
<?php

$request->is('admin/*'); // Check if URL matches pattern
$request->routeIs('admin.*'); // Check if route name matches pattern
$request->expectsJson(); // Check if expects JSON response
$request->ajax(); // Check if AJAX request
```

### Accessing Headers

```php
<?php

$contentType = $request->header('Content-Type');
$bearerToken = $request->bearerToken();
$ip = $request->ip();
$userAgent = $request->userAgent();
```

### Customizing URL

```php
<?php

// Add query parameters
$url = $request->fullUrlWithQuery(['sort' => 'price']);

// Remove query parameters
$url = $request->fullUrlWithoutQuery(['sort']);

// Host information
$host = $request->host();
$httpHost = $request->httpHost();
$schemeAndHost = $request->schemeAndHttpHost();
```

---

## Responses

### Returning Strings

```php
<?php

return 'Hello World';
```

### Returning Arrays (JSON)

```php
<?php

return ['name' => 'Zura', 'email' => 'zura@example.com'];
```

### Returning Models (JSON)

```php
<?php

return Car::all();
return Car::find(1);
```

### Using Response Helper

```php
<?php

// With status code
return response('Hello World', 200);

// With headers
return response('Hello World', 200)
    ->header('Content-Type', 'text/plain');

// JSON response
return response()->json(['name' => 'Zura']);

// View response
return response()->view('home.index', ['name' => 'Zura']);

// With headers array
return response('Hello World', 200)
    ->withHeaders([
        'Content-Type' => 'application/json',
        'X-Custom-Header' => 'Custom Value'
    ]);
```

---

## Redirects

### Basic Redirects

```php
<?php

// Redirect to URL
return redirect('/car/create');

// Redirect to route
return redirect()->route('car.create');

// Redirect to route with parameters
return redirect()->route('car.show', ['car' => 1]);

// Redirect to route with model
$car = Car::find(1);
return redirect()->route('car.show', ['car' => $car]);

// Redirect to external URL
return redirect()->away('https://google.com');

// Redirect back
return back();
```

### Named Routes

```php
<?php

// Create named routes
Route::get('/signup', [SignupController::class, 'create'])->name('signup');
Route::get('/login', [LoginController::class, 'create'])->name('login');

// Redirect to named routes
return redirect()->route('signup');
return redirect()->route('login');
```

---

## Final Implementation

### Homepage Controller

```php
<?php

public function index()
{
    $cars = Car::with(['primaryImage', 'city', 'carType', 'fuelType', 'maker', 'model'])
        ->where('published_at', '<=', now())
        ->orderBy('published_at', 'desc')
        ->limit(30)
        ->get();

    return view('home.index', compact('cars'));
}
```

### Search Page Controller

```php
<?php

public function search(Request $request)
{
    $query = Car::with(['primaryImage', 'city', 'carType', 'fuelType', 'maker', 'model'])
        ->where('published_at', '<=', now());

    if ($request->filled('maker')) {
        $query->where('maker_id', $request->maker);
    }

    if ($request->filled('model')) {
        $query->where('model_id', $request->model);
    }

    // ... other search filters

    $cars = $query->orderBy('published_at', 'desc')
        ->paginate(15)
        ->withQueryString();

    return view('car.search', compact('cars'));
}
```

### Car Details Page

```php
<?php

public function show(Car $car)
{
    $car->load(['images', 'features', 'owner', 'maker', 'model', 'carType', 'fuelType', 'city']);
    return view('car.show', compact('car'));
}
```

### My Cars Page

```php
<?php

public function index()
{
    $user = User::find(1); // Replace with authenticated user
    $cars = $user->cars()
        ->with(['primaryImage', 'maker', 'model'])
        ->orderBy('created_at', 'desc')
        ->paginate(15);

    return view('car.index', compact('cars'));
}
```

### Watch List Page

```php
<?php

public function watchList()
{
    $user = User::find(1); // Replace with authenticated user
    $cars = $user->favoriteCars()
        ->with(['primaryImage', 'city', 'carType', 'fuelType', 'maker', 'model'])
        ->orderBy('created_at', 'desc')
        ->paginate(15);

    return view('car.watch-list', compact('cars'));
}
```

### Car Item Component

```blade
@props(['car', 'isInWatchList' => false])

<div class="car-item">
    <a href="{{ route('car.show', $car) }}">
        <img src="{{ $car->primaryImage?->image_path }}" 
             alt="{{ $car->maker->name }} {{ $car->model->name }}">
    </a>
    
    <div class="car-info">
        <h3>{{ $car->maker->name }} {{ $car->model->name }}</h3>
        <p>{{ $car->year }} | ${{ number_format($car->price) }}</p>
        <p>{{ $car->city->name }}</p>
        <p>{{ $car->carType->name }} | {{ $car->fuelType->name }}</p>
    </div>
    
    <button class="btn-heart {{ $isInWatchList ? 'text-primary' : '' }}">
        @if($isInWatchList)
            <svg>...filled heart...</svg>
        @else
            <svg>...empty heart...</svg>
        @endif
    </button>
</div>
```

---

This concludes the Laravel for Beginners course content. For the complete course with quizzes, written lessons, testing section, deployment section, and certification, please visit codeholic.com.
