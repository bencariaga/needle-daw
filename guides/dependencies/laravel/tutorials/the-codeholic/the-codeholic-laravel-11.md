# By The Codeholic (Laravel 11)

## Introduction to the Crash Course

This 1-hour crash course is the perfect starting point if you have decent knowledge in object‑oriented programming and PHP and want to dive into Laravel. During this course we will learn the most important concepts of Laravel and build a small personal Notes application where we can register, verify our email address, log in, create, read, update, or delete our personal notes from the database. During this course you will get familiar with Laravel's file and folder structure, learn how to change its configuration, how to define routes, how to generate models and migrations, how to define factories and create seed data in the database, how to generate controllers, how to implement CRUD operations, how to define routes and views, how to create components, how to add registration and login to your existing Laravel applications, how to validate the data and save in the database, how to use sessions to show success notifications to the users, how to use CSRF tokens to securely submit the data on the server.

Hello everyone, my name is Zura and I'm the coder on this channel. I share my 12+ years of experience working as a professional software developer. At the moment I'm also working on the complete Laravel course which will be multiple hours long including big project, quizzes, challenges, lessons in written form alongside with the video content with several more benefits. Whenever the course is ready I will announce it here on YouTube, so if you don't want to miss that you should consider subscribing and enable notifications. When you are watching this in the future maybe the course is already released, so check the video description. Without further ado, let's jump into this crash course.

---

## Setting Up the Development Environment and Dependencies

Before we jump into the course, let's talk about a few dependencies and how to set up the working environment. First of all, we need PHP working on your operating system. For this I recommend XAMPP, which is a package and contains MariaDB, PHP, and Apache. We don't need MySQL or MariaDB, we don't need Apache, we only need PHP, and this is a good choice. We also need Composer, which is PHP package manager. Make sure you have Composer command globally available in the terminal. We're going to also need Node.js and npm because Laravel uses Vite, and we're going to use Vite as well.

I also recommend to download and set up Git and Git Bash because Git Bash is much more intelligent terminal than CMD or PowerShell, and I'm going to use Git Bash to create the project. For this particular course I'm going to develop on VS Code. Sometimes I use VS Code for PHP, sometimes I use PHPStorm, but for this specific course I want my working environment to be as close to your working environment as possible. That's why I decided to develop this on VS Code so that you can follow with me exactly as I'm doing. Probably you are also using VS Code and you'll be just close to my environment and you can easily debug the issues.

I'm going to also mention several extensions which I'm using in VS Code and make sure you have these extensions now because sometimes things might not work on your machine like it's working on mine. So we're going to have first of all the following PHP extensions – this is my favorite extension on VS Code for PHP. We're going to also install Laravel Blade formatter, Laravel Blade Snippets, Laravel Extra Intellisense. We're going to install Laravel goto view. And we're going to install Auto Rename Tag, Highlight Matching Tag, IntelliSense for CSS class names in HTML, and Tailwind CSS Intellisense. Make sure you have everything installed what I just mentioned and then we can create the Laravel project.

Now let's install the Laravel project and I'm going to execute the following command in the terminal:

```bash
composer create-project laravel/laravel laravel-11-crash-course
```

Here I'm providing the local folder name inside which I'm going to create my Laravel project – I'm going to call this `laravel-11-crash-course`. Let's hit the enter on this. While Laravel is being installed, let me tell you how you can deploy your Laravel projects on production environment. In this course we're going to learn the most basic things of Laravel, create a simple project and implement registration and login, but if you are interested to deploy your Laravel projects on production environment and assign a custom domain to it, I do have separate dedicated videos on these topics. I have a video how you can deploy Laravel on shared hosting as well as on VPS hosting, how you can do the deployment with manual steps or how to automate your deployment through GitHub Actions and CI/CD pipelines so that whenever you push something on the main branch that's going to be deployed on production.

My choice of hosting provider is Hostinger. Let's check how the Laravel installation goes. Okay, it is downloading packages and progressing. I have been personally using Hostinger services for past three years and have been extremely happy with their services – they provide shared hosting, VPS hosting, cloud hosting, and even email hosting. Their prices are very affordable and servers are pretty fast.

Let's go back to the Laravel installation. Okay it finished and now let's open it using VS Code. Now let's collapse the left side and I'm going to open a new terminal and I'm going to execute the following command:

```bash
php artisan serve
```

This will start PHP's built-in server and we will be able to browse the application in the browser. Let's hit the enter and here we see that the application now is running on `localhost:8000`. Now let's open the browser and I'm going to reload the page and we're going to see Laravel 11's default welcome page. So this is how looks like Laravel 11's default welcome page, which in my opinion is looking great.

Now let's open VS Code again. I'm going to open one more terminal and we're going to install npm packages by executing:

```bash
npm install
```

Hostinger shared hosting services start at $2.99 per month and that includes free domain, free unlimited SSL certificates, unlimited number of databases, and there are a lot more than this. Go to the website `hostinger.com/zura` and explore your desired hosting service type and if you decide to grab it, use the coupon code `ZURATC` which will give you extra 10% off on already discounted price.

Now let's go back to our project and see if `npm install` finished. `npm install` was successfully completed and now we're going to execute:

```bash
npm run dev
```

Right now we just spin up the new Vite server, which listens for the asset changes such as CSS or JavaScript and will update our web application based on the new changes. We are going to modify CSS at the later section of this course and we will need this Vite server running in order our CSS changes to be reflected on the website.

---

## Laravel 11 File and Folder Structure

Now let's explore Laravel 11's file and folder structure. There are several key folders in a Laravel 11 project inside which we're going to do most of our work. One of them is the `app` folder. `app` folder contains right now three main folders: `HTTP`, `Models`, and `Providers` – this is how it comes by default on the installation. But if we execute certain Artisan commands it's going to create more folders and more files inside the `app` folder. That's going to be one of the most important folders inside which we're going to do most of our work. Inside `HTTP` we have `Controllers` and inside `Controllers` we have only a single controller. Inside `Models` we have only `User` model. Inside `Providers` we have only `AppServiceProvider`. But again as I mentioned after running certain commands we are going to create more files and folders inside the `app` folder.

Inside `bootstrap` we have two main files: `app.php` and `providers.php`. `app.php` is responsible to create the application, configure routing, configure the middleware, exception handling, and return that application instance, and that returned application is going to be used in other files. `providers.php` is just an array which returns the service providers defined in our project.

Inside `config` we have all the configuration files necessary for all the services that are available in Laravel such as database, cache, authentication, application, and so on. We are going to talk more about configuration in later sessions.

In the `database` folder we have three main folders: `factories`, `migrations`, and `seeders`, and we have the `database.sqlite` file if you choose to use SQLite as your choice of database for Laravel projects. It's going to create the following file when you execute migrations, so that contains all the data – all that single file is the whole database.

Inside `factories` we have one factory for each model and the purpose of the factory is to define the structure of each field whenever we generate the seed data – how that seed data should be generated. In this case the name is a fake name, email is fake email, and so on.

Inside `migrations` we have all the migration files and we're going to even create more migration files right here. Inside `seeders` we're going to have all the seeders and we have only one seeder by default – the `DatabaseSeeder`. You can put all your seeding into a single file or you can create more seeders right here.

Inside `public` we have the `index.php` which is the entry script. That `index.php` is responsible to take the request and do all the necessary steps. It imports this `autoload.php`, it imports that `bootstrap/app.php` which is the application, and it calls `handleRequest()`. That `public` folder is the single web‑accessible folder in our project. Everything whatever you put in the `public` folder can be accessed through the browser, so you should be careful – don't put any sensitive information in the `public` folder.

The second mostly used folder by us is going to be `resources`. The first is `app` and second is going to be `resources`, and we're going to work mostly inside these two folders. That contains CSS, JavaScript, and it contains views, and that views will be all the HTML associated to routes. Right now we have only one view.

Inside `routes` we're going to have all the routes for console commands as well as for the browser.

Inside `storage` we're going to have generated files and inside `app` folder we're going to have files generated by our application – by our code whatever we write – and the `framework` and `logs` is going to contain the files which will be generated by framework. For example inside `framework` we have sessions, cache, cached views, and so on, and inside `logs` we have all the log files.

Inside `tests` there are only tests and we are not going to write any tests in this course. The `vendor` obviously contains all the third‑party packages.

Inside `.env` we have all the configuration options like the name, the database credentials, the session configuration, the email, and so on. `.env.example` is just an example file. If you scroll down below, this `artisan` is a file which contains the command‑line interface. We're going to talk more about Artisan in the next lessons but this is very similar to `public/index.php` – it includes this `autoload`, it creates the application and calls `handleCommand()`. That's a very useful file and we're going to need that a lot.

Then obviously these are clear and `phpunit.xml` is for unit tests, and we have this `vite.config.js` which is the configuration file for Vite server.

---

## Artisan Command Overview and Configuration

Now let's do an Artisan overview. I'm going to bring up the terminal, open a new terminal, and I'm going to type:

```bash
php artisan list
```

Let's expand this and have a look. It gives us all the available list of commands that are available in Artisan, and these commands are also grouped by its own category. For example we can see all the queue‑related commands right here. If we scroll up we can see all the `make` commands right here. We see event commands, DB commands, and so on. Just feel free to pause and have a look or just type `php artisan list` in your terminal and you're going to see all the available Artisan commands. We're going to use many such type of commands during this course such as `make` – for example `make:controller` or `make:model`, etc.

Now let's talk about configuration in Laravel 11. When you expand the `config` folder, you're going to see the default configuration files for different services such as for application, caching, authentication, and so on. These configuration files might not be all that is available in Laravel 11. To publish more configuration files we just need to open Terminal. I'm going to open a new terminal and we're going to execute:

```bash
php artisan config:publish
```

When we hit the enter, Artisan will ask us which configuration file we would like to publish. If you pay attention, `broadcasting` for example is a file which doesn't exist by default in Laravel 11's `config` folder. So you just need to provide the configuration file name to publish a new configuration file. Or for example if you decide that you want to delete a specific configuration file – for example `app` – then you can republish that configuration file.

I'm going to also mention that if you don't need those configuration files and if the default values in those configuration files are absolutely okay for you, you can feel free to delete all of them and they exist in `vendor`, they exist in Laravel core, and the default values will be taken from the Laravel core. Or for example if you only need one configuration option – let's say that you only need `app.name` to customize – feel free to delete every other configuration option from that file and Laravel will merge all the default options with those ones you just modified. So the whole thing in Laravel ecosystem goes to a way that whatever you don't need in your project you can delete, whether this is going to be a file or configuration option, because the default values exist and those default values will be taken from the Laravel core.

If you know exactly which configuration file you want to publish, you can provide that configuration file name exactly right here. For example I can provide `broadcasting` right here. I'm going to hit the enter and it's going to publish the `broadcasting.php` configuration file, which will be now available right here.

---

## Defining Routes and Creating a Controller

Now let's open `web.php` from `routes` folder. So this is the main file from the `routes` folder which contains which should contain all the routings in our browser. At the moment we have only one route on `/` – it's going to render this `welcome` view. But where is this `welcome` view? All the views are located under `resources/views` and right here we see this `welcome.blade.php`. Whenever rendering a view we don't need to provide this `.blade.php` – we just provide the view name and Laravel will resolve the following file.

Let's open this `welcome.blade.php` and we're going to see it's a very standard HTML and we have some PHP and Blade related things. For example here we are outputting the application's current language and down below we have some directives which we're going to talk more about later. But what I'm going to do is just delete everything from here and inside `h1` probably just write "welcome". Whenever I save this reload we see this "welcome". And if I inspect this right now and just check a page source, we just see `h1` – we don't see the stock type HTML or anything like this. So let me undo this.

Now I'm going to do the following: I'm going to create now a new controller and render this `welcome` blade from that controller. Instead of this closure function I'm going to pass a controller and its action. For this let me bring up the terminal and I'm going to execute the following command:

```bash
php artisan make:controller WelcomeController
```

I'm creating a new controller – I'm going to call this `WelcomeController` and I'm going to hit the enter. Now the output tells me that under `app/Http/Controllers` `WelcomeController` was created. I can hit Control on my keyboard and mouse and it's going to open this `WelcomeController` which is an empty class – it extends the base `Controller`. I'm going to define now a public function, let's call this function `welcome`, and then from here I'm going to return the result of the `view()` helper and I'm going to render `welcome`. So I'm rendering the same view as it is written right here.

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class WelcomeController extends Controller
{
    public function welcome()
    {
        return view('welcome');
    }
}
```

Now I'm going to remove this closure and I'm going to replace this with:

```php
Route::get('/', [WelcomeController::class, 'welcome'])->name('welcome');
```

I'm providing the controller class and the method name – methods are also called actions. Each route can optionally have a name, but it's very good practice to associate a name on every route. I'm going to call this `welcome`. Now I save this and reload the page and we see the exact same welcome page.

---

## Generating Eloquent Models and Migrations

Now I'm going to generate an Eloquent model and its related migration. Let's bring up the terminal and execute:

```bash
php artisan make:model Note -m
```

I'm giving the name to the model – I'm going to call this `Note` – and I'm providing the `-m` flag which indicates that I want to generate a migration file as well. As soon as I hit the enter I see two files generated: `app/Models/Note.php` and a new migration file in `database/migrations`. First let's open this `Note.php` and have a look – it's nothing complicated – this class extends the Eloquent model and it has a `factory` method.

Now let's open this migration file and have a look. Based on the model name the following migration was generated and here we see this `notes` table. So the following migration is going to create the `notes` table and the table will have `id` and it's going to have timestamps columns right there. Whenever I click control and mouse right here we follow, we see two columns: `created_at` and `updated_at`. So this `timestamps()` method basically adds two columns to the database table – `created_at` and `updated_at`.

We're going to add two more columns right here. First I'm going to provide `longText` for the note content itself – that's going to be the long content of the note. Then I'm going to provide a foreign ID column `user_id` and that needs to be constrained on `users` table. Basically using this line I'm telling Laravel to create the `user_id` column which will be a foreign ID to `users` table's primary key – which will be `id` in this case.

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notes', function (Blueprint $table) {
            $table->id();
            $table->longText('note');
            $table->foreignId('user_id')->constrained();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notes');
    }
};
```

Except that `longText` and `foreignId` there are many more methods like we can provide `integer`, we can add `boolean` columns, we can do even much more. We can provide `string` where the first argument is the column name and the second argument is the length of the column, and so on. Let me revert this into `longText`.

Once we have this migration ready we can bring up the terminal again and execute:

```bash
php artisan migrate
```

This will apply this new migration – it's going to apply basically all unapplied migrations to the database. And now we have this `notes` table created in the database. If I try to execute `php artisan migrate` we see that "Nothing to migrate".

---

## Creating Factories and Seeders

Now I'm going to create a factory and write the code in the seeder to create seed data in the database. First of all, let's execute:

```bash
php artisan make:factory NoteFactory --model=Note
```

I'm calling my factory `NoteFactory` and I'm also providing `--model=Note` which tells Laravel that the `Note` model is the model for the `NoteFactory`. I'm going to hit the enter – the `NoteFactory` was created. I'm going to Control+click on this – it's going to open this and now we're going to adjust this `definition()`. So I'm going to define that the `note` is going to be fake text but with some real text – not Lorem Ipsum but some real text – and I'm going to provide the length of this real text. So every time whenever we want to create a new note, it's going to generate a new fake real text. And the `user_id` is going to be at the moment hardcoded as `1`.

```php
<?php

namespace Database\Factories;

use App\Models\Note;
use Illuminate\Database\Eloquent\Factories\Factory;

class NoteFactory extends Factory
{
    protected $model = Note::class;

    public function definition(): array
    {
        return [
            'note' => $this->faker->realText(200),
            'user_id' => 1,
        ];
    }
}
```

Now let's open `database/seeders/DatabaseSeeder.php` and here is code which creates a single user in the database. Now I'm going to do two things to this user: first I'm going to provide the `id` to be always `1`, and then I'm going to provide `password` here as well and I'm going to use `bcrypt()` right now to encrypt the password in the database. So let's just provide some very secure and random password – don't tell anyone please.

After this I'm going to generate 100 random content notes in the database. For this I'm going to use `Note::factory()` and make sure that `App\Models\Note` is imported at the top. `Note::factory()->count(100)->create()`.

```php
<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Note;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'id' => 1,
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
        ]);

        Note::factory()->count(100)->create();
    }
}
```

Then we need to apply this seeder to create the seed data. There are a couple of ways to apply the seeder. First is to directly apply this only seed command:

```bash
php artisan db:seed
```

This will execute this `DatabaseSeeder`'s `run()` method and it's going to create the user and 100 notes in the database. There is another way to execute the seeder alongside with the migration – more specifically, if we want to apply some migrations alongside with the seeder we can do:

```bash
php artisan migrate --seed
```

So it will apply all unapplied migrations plus it's going to execute this `db:seed` command. And there's another one to first roll back all the migrations:

```bash
php artisan migrate:refresh --seed
```

This is going to roll back, then reapply, and then it's going to execute the seeder. We can do any of these three – they have different meanings – you should know which one you're going to use. In our specific case all of them will do the same thing. So if you just do this it's going to just roll back the migrations, reapply them, and then it's going to seed the database. So at the end of the day we have one user and 100 random notes in the database.

Now we have the database schema already, we have some seed data, now we're going to start working on working with this data. For this we need a Note controller. I'm going to bring up the terminal and execute:

```bash
php artisan make:controller NoteController --resource --model=Note
```

I'm specifying the `--resource` flag which indicates that I want this controller to serve as a resource controller for my Note object, and we're going to provide `--model=Note` as well. As soon as I hit the enter it creates this `NoteController`. Let's open this and have a look. The `NoteController` has the following seven methods: `index()` to display all the notes, `create()` to display the form to create a new note, `store()` to create a new note, `show()` to show a specific note, `edit()` to show the form to update one note, `update()` to update a note, and `destroy()` to delete the note. Pay attention that in some of the methods like in `destroy`, `update`, `edit`, and `show` we're accepting an instance of the `Note` model – which we just generated. We're going to talk more about this but at the moment let's do the following: from `index`, `create`, `show`, and `edit` I'm going to use multi‑cursor functionality and I'm going to return just the name of the method so that we can see which method is being called.

So we have the controller ready. Now let's open `web.php` and we need to define corresponding routes for these actions. First let's import `NoteController` – we need that right here. Then let's start defining routes:

```php
use App\Http\Controllers\NoteController;

Route::get('/note', [NoteController::class, 'index'])->name('note.index');
Route::get('/note/create', [NoteController::class, 'create'])->name('note.create');
Route::post('/note', [NoteController::class, 'store'])->name('note.store');
Route::get('/note/{note}', [NoteController::class, 'show'])->name('note.show');
Route::get('/note/{note}/edit', [NoteController::class, 'edit'])->name('note.edit');
Route::put('/note/{note}', [NoteController::class, 'update'])->name('note.update');
Route::delete('/note/{note}', [NoteController::class, 'destroy'])->name('note.destroy');
```

Now let's save this and have a look in the browser. If we access `/note` we see "index". If we try to access `/note/create` we see "create". If we try to access `/note/1` we see "show". Let me talk more about what is this – so this `{note}` is a route parameter, this will be converted into a variable and passed into the controller. In the `show` method we expect a `Note` instance (via route model binding). However we can change this and call it `$id` for example and then we can simply print that `$id` as well. But Laravel provides this route model binding functionality which means that the system will automatically try to find a note based on the following ID and then resolve this function passing the instance of that model. So in this case we already have this `$note` which is an instance of the `Note` model – which is pretty awesome.

Now I want to tell you that there is a shorthand of doing this – instead of these seven lines of code we can do this in a single line. Basically in Laravel we can use `Route::resource()`:

```php
Route::resource('note', NoteController::class);
```

This single line generates these seven routes with these corresponding route names. So we can comment the previous lines and now this is going to work in the same way like `index`, `create`, etc.

---

## Creating Views and Layouts

We have the controller ready, we have data in the database, now let's create the views for rendering the content. We have four main actions which require views: `index`, `create`, `show`, and `edit`. We're going to generate those views under `resources/views` but I'm going to generate them into a single folder and I'm going to call the folder `note`. It's a common practice to create a new folder and put all the views associated to a specific resource in that folder. I'm going to generate this through Artisan. So let's bring up the terminal and execute:

```bash
php artisan make:view note.index
```

Whenever I introduce a dot right here, this means that it should put that `index` view inside the `note` folder. So I hit the enter and look at this – `resources/views/note/index.blade.php` was created. Now the second view is `note.create`, third view is `note.edit`, and we're going to have `note.show` as well. So four views are generated, all of them can be found right under `views/note`. Let me quickly write some texts inside so `edit`, etc.

Now let's open `NoteController` and I'm going to render these views. So right here in `index`, `create`, `show`, and `edit` I'm going to use again multi‑cursor functionality and use `view()` and pass the view name but we're going to also pass the folder name – so now whenever I type `note.show`, `note.edit`, etc., it's going to resolve those views.

```php
public function index()
{
    return view('note.index');
}

public function create()
{
    return view('note.create');
}

public function show(Note $note)
{
    return view('note.show', compact('note'));
}

public function edit(Note $note)
{
    return view('note.edit', compact('note'));
}
```

Now I'm going to save this and let's have a look. Reload – now this is "index" inside `h1`, this is "create" inside `h1` as well. We can check the page source as well – as you can see this is very basic HTML, it doesn't have layout, it doesn't have doctype HTML, head, body, etc. The same thing happens on every route what we have just described. We need a layout – we can obviously put this doctype HTML right here and here, but we're going to have repeated code. We want a single file which is going to be the layout file and use that in other Blade files.

Now let's define a layout. I'm going to do this under `views` and inside `views` I'm going to create a new folder called `components` and inside `components` I'm going to create `layout.blade.php`. So Laravel has a separate section of UI components and whenever we put a Blade file inside `components` that can be used slightly differently inside Blade files. For example, because we put `layout.blade.php` inside `components`, now we can use that layout file in the following way: `<x-layout>` – the `x-` prefix means that we are trying to get the component which has the name `layout`. This is exactly what we have right here.

Our `layout.blade.php` is actually empty – so let me copy some content from the `welcome.blade.php`. I'm going to copy everything inside `layout.blade.php` but I'm going to modify that. Let's scroll up – I'm going to remove these styles and I'm going to remove everything from the `body`. So this is my layout, but we need to render the actual Blade view content – we need to specify this inside the layout. I want this to be rendered inside the `body` and there's a special variable for this to output all kind of variables inside Blade we're going to use `{{ }}`. So inside double curly braces we're going to output the variables and the special variable for the view content is called `$slot`. So this is the place where I want the view content to be output.

```blade
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Notes</title>
</head>
<body>
    {{ $slot }}
</body>
</html>
```

Now let's open `index.blade.php` for example and I'm going to change this `div` into `<x-layout>`. Using this now tells Laravel that there is a component called `layout` – let's use this. Whatever is the child of this `<x-layout>` is going to be pushed into this `$slot` variable and output right here.

```blade
<x-layout>
    <h1>Index</h1>
</x-layout>
```

Now if we just open `index` right here we're going to see the following HTML and right here is the actual content. If we try to access `/note/create` it still renders the following HTML – so let's go into `create.blade.php` and change this into `<x-layout>` and we have this. Let's do the same for `edit` and `show` as well. And just like this we have defined a layout and we are using it now in every Blade file for our resource.

---

## Fetching Data and Displaying with Pagination

Now we have routes defined, we have database and content in the database, we have views created, and now let's select the content from the database and pass that into views and render them inside views.

Let's start with the `index` first. I'm going to create a variable `$notes`, then I'm going to use the `App\Models\Note` model and I'm going to execute a query method on this which will return the instance of the query builder which has a lot of methods – and I'm going to apply `orderBy` – for example I want to order all the notes by `created_at` in descending order. If I simply call `get()` right here it's going to give me all the available notes from the database. Let's leave `get()` right now and I'm going to `dd()` all these notes – `dd()` is a helper function which prints the variable and dies right here, so it doesn't continue actually.

Now let's open this index and reload and we're going to see that the variable we are printing is an instance of Eloquent collection – this one – and it has 100 items inside its array and all of them is an instance of `App\Models\Note` and we can expand each model and have a look at more details.

What I want is to implement also pagination. So instead of getting all 100, I'm going to call `paginate()` right here. By default the pagination has 15 as a default value but we can provide 10 or whatever number you want. I'm going to actually leave this as 15 because I'm going to show three columns and five rows totally of my notes. And now I have this `$notes` – if I print this previously this is an Eloquent collection. If I reload this page now this is a `LengthAwarePaginator` – so this is actually an instance of paginator which has how many items we have on per page, here are all the items we see 15 items totally, and we see the pagination links on each page and we have the total number of items and what's the last page and it has even more information internally.

Now we're going to take these notes and pass it into `note.index` and use it to pass some variables to the view. We're going to pass the second argument into the `view()` which should be an array. Inside this array the key will be the variable name inside the Blade file and the value will be what we are going to pass there. I'm passing `'notes' => $notes` so I'm passing the following variable which should be created as a `$notes` variable inside this `note.index` as well. We can even use `compact()` function for this, but I generally prefer to write this as an associative array.

```php
public function index()
{
    $notes = Note::query()->orderBy('created_at', 'desc')->paginate(15);
    return view('note.index', ['notes' => $notes]);
}
```

While we are in the controller we need to pass additional information – so I'm going to scroll down below on the `show` method and I'm going to pass `$note` right here, and on `edit` as well. So let's use this multi‑cursor and I'm going to pass `$note` variable in these two places.

Now this is awesome. Let's go into `index.blade.php` of our notes and we have to work on this file. I want to focus more on Laravel functionality and not spend time on HTML and CSS, so I'm just going to copy and paste this very basic HTML markup – a very basic HTML. We have this `div`, we have this "Add New Note" button, we have the container for the notes, and inside there we have a single note which should be iterated for each note. That should be iterated. You can just go ahead and type this – pause right now and go ahead and type this – or you can get the following template from the GitHub repository.

Now what I'm going to do is just to iterate over the notes what we passed from here and we're going to render each individual note. In Blade we have directives – we have a lot of directives for `if`, `else`, `switch`, `case`, `session`, and for everything. So in this case I'm going to use a `foreach` directive. Every directive in Blade starts with `@` symbol and here the auto‑completion gives me all the available directives – you can see that there's a lot. So in this specific case I'm going to use `@foreach` directive and I'm going to pass `$notes as $note`. This `foreach` loop is very similar to how you would write in vanilla PHP. So we're iterating our notes, creating a loop variable `$note`, and then I can use that `$note` variable to render some content. So let's use it right here – instead of this hardcoded Lorem Ipsum I'm going to actually render the note's `note` column. So this `$note` is an instance of `App\Models\Note` but the note itself has `note` column which we gave when we defined the migration. I want to output that column information.

```blade
@foreach($notes as $note)
    <div class="note-card">
        <p>{{ Str::words($note->note, 30) }}</p>
        <!-- view, edit, delete buttons -->
    </div>
@endforeach
```

Now I save this and have a look in the browser – reload the page and let's zoom out slightly. Here are notes – this is the first note, we see view, edit, and delete; this is the second note, this is the third note, and we see 15 notes totally. So we have a lot of content which I'm going to reduce – I'm going to zoom in also – to reduce the content I'm going to use `Str` helper class in Laravel and `words()` method. That `words()` method accepts two arguments: first is the content and second is how many words do I want to take. I want to take 30 words out of this content. So if I save this and reload the page we're going to see that the content for each note is now shrinked – we are taking only 30 words for each note.

The links we see right here – "New Note", "View", "Edit" – those links are just broken because they have `#` everywhere. To make this working we need to – we have two ways basically. One option is to link this to `/note/create` like this, and whenever we click on "New Note" it's going to open this note create, but this is not the perfect solution in Laravel. So it's always good practice to generate your routes based on the route names and this is in my opinion the main purpose why you should give names to every route. So in our case I'm going to use `route()` and here we need to provide the route name that's going to be `note.create`.

```blade
<a href="{{ route('note.create') }}">New Note</a>
```

Now if I save this and reload the page, whenever I click this "New Note" it's going to open the following URL. In the same way we're going to generate links for view and for edit. However, view and edit routes require variables. If we open `web.php` we can see that `show` (which is the same as view) and `edit` both require the ID of the note we want to see. So from here when we use `note.show` we need to pass the note ID or we can even pass the entire note object and Laravel will resolve this based on the primary key of the model. So here we can pass the `$note` and here we need to change this into `edit` and pass the `$note` also.

```blade
<a href="{{ route('note.show', $note) }}">View</a>
<a href="{{ route('note.edit', $note) }}">Edit</a>
```

Now we save this, go back into note listing, click on "View" – it's going to open the view for the specific note. Click on "Edit" – it's going to open the edit page of that specific note.

---

## Adding CSS with Vite and Tailwind

Now I want to apply some CSS styles to the following notes because you agree this doesn't look great. Let's open this code and I'm going to open `resources/css/app.css` – this is the file inside which we're going to put the CSS. I'm going to copy and paste my CSS – this is very basic CSS, you don't need to type this because it's long – you can find the link of the CSS in the description of the video or in the project repository and you can grab that and put this in the project.

But whenever we put this, it is not included automatically – so we have to make sure that this CSS file is included and is included properly as well. If we open `layout.blade.php` we see that basically no CSS files are included – these are the fonts which were copied from the welcome page, so I think we're going to remove this. But no CSS file is included – how to make this working? In order the CSS file to be included, it needs to be actually inside this `public` folder – the only files that can be included inside this `layout.blade.php` should be inside the `public` folder, it needs to be web‑accessible, and the only folder which is web‑accessible is this `public` folder. So one option would be to copy this `app.css` into `public` and then we will be able to access in the following way `/app.css`, but this is not going to be ideal – this is not how we should do this. This is the case where Vite server is coming and we're going to use Vite to properly include this CSS file right here. So we're going to use `@vite` directive and we're going to pass right here an array and specify which files I want to be included.

Let's first check `vite.config.js` – this file has two input files: `resources/css/app.css` and `resources/js/app.js`. So these are the files which are input for Vite. We can just copy them and put them right here:

```blade
@vite(['resources/css/app.css', 'resources/js/app.js'])
```

As soon as we do this, now these files are included using Vite. Just make sure that the Vite server is up and running right here. Now let's go in the browser, reload it, and voilà – we see the following output. I'm going to zoom out slightly – now here we see all these tiles. Let's also see page source – here we have this Vite client and we have the following CSS – so this is our CSS, it is coming from the Vite server. Vite is actually serving this file as well as this file and the CSS as well as the JavaScript are included from the Vite server.

But if you want to build your application on production, I'm going to stop this right now using `Ctrl+C`. If you want to build your application on production you need to build those asset files – for this we're going to execute:

```bash
npm run build
```

When we hit enter, it's going to generate the following files under `public/build`. So now those files are web‑accessible – we can see them under `public/build/assets`. You can put this on your server and they will be served. Now if we check and reload in the browser we're going to see that they are coming from the Laravel server from `build/assets` – they are not coming anymore from the Vite server which is actually correct because we have the built version. But as soon as we execute `npm run dev` then the Vite server starts running, we reload the page and they are coming from the Vite server. During development I recommend to have this Vite server up and running and you should only execute `npm run build` if you want to put the project on production.

---

## Completing the CRUD Operations – Create, Update, Delete

This is our `note.create` file. Now let's define proper HTML for create, show, or edit. I have this very basic HTML prepared for each of these files – I'm just going to copy and paste again. You can pause right here and type this – this is not too much HTML – if you also don't want to spend time on this, you can grab this from the repository. Very basic HTML: page title, basic form with action, method `POST`, class, textarea, and buttons.

Now let's also get this code for `show` – I'm going to put this right here again – container, we have this note header, we are displaying right here "Note" and I'm going to display right here the note's `created_at` as well, then we have the edit and delete buttons, and this is the place where the actual note should be displayed. Lastly we're going to have this `edit.blade.php` – I'm just going to paste right here – it's very similar to the `create.blade.php` – we have this edit title, we have this form with `POST`, we have this textarea and this is the content which should be updated, and we have these note buttons.

Since we have this basic HTML now let's make this live and let's actually output the correct things right here. For example, whenever we submit this form it needs to go to the proper controller action – proper route – and the route needs to be `note.store`. So this is the route name which needs to be executed when we submit this.

```blade
<form action="{{ route('note.store') }}" method="POST">
    @csrf
    <textarea name="note">...</textarea>
    <button type="submit">Save Note</button>
    <a href="{{ route('note.index') }}">Cancel</a>
</form>
```

Now let's go into `show.blade.php` – this is the place where the note data needs to be output. Inside double curly braces we can use `$note->created_at` – this is the date column – and we can output that. On the edit we can use `route('note.edit', $note)` and we're going to pass as an argument the entire note object or the note ID, and right here we're going to output `$note->note`. In the index we are outputting only first 30 words of the note, but here on the show we're going to output the entire content of this note.

Let's go in the `edit.blade.php` – right here in this place we're going to output the note itself – that's going to be `$note->note` right here. Whenever we hit the cancel we can go into `note.index` and on the action we're going to execute `route('note.update', $note)` and we're going to provide the note object here as well.

```blade
<form action="{{ route('note.update', $note) }}" method="POST">
    @csrf
    @method('PUT')
    <textarea name="note">{{ $note->note }}</textarea>
    <button type="submit">Update</button>
    <a href="{{ route('note.index') }}">Cancel</a>
</form>
```

Now let's have a look in the browser – this is create new note – we can type our content right here. When we click on "Cancel" we go back into note list. Whenever I click on "View" the following view file is opened – we can zoom out slightly – we see the note date, we see these two buttons, and this is actually the view of the note. We click "Edit" – we are redirected to the edit page where we can change our note and we're going to implement later to hit the submit button and update that.

Now let's implement creating a new note. Let's go again in the `create.blade.php` and we have almost everything ready – just one thing is missing and that thing is the CSRF token. First of all, let me show you what it's going to look like if we don't have CSRF token. So let's open `NoteController`, find the `store` method and we're going to implement the backend side. So we're going to take the `$request` and we're going to call `validate()` on this request. The `validate()` accepts an associative array – the key inside this associative array needs to be the input name – and our input is called `note` right here – so we're going to pass `note` right here. Then we're going to provide the validation rules – the `note` needs to be `required` and it needs to be also `string`. Once the validation is finished it's going to return the validated data – this is going to be that data. We're going to take the data and pass it into `Note::create()` function. Once the note is created it's going to return this note model instance, and this will be already created note in the database. Then we are going to redirect the user to some route – for example `note.show` – and we're going to pass the just created note right here. And I want to additionally provide a message – to be "Note was created". What is this message? This message is a session message which we're going to take out and use that in the layout file. But I'm going to mention one additional thing right here – first, when the note is created, the note requires `user_id` as well. So inside `$data` for `user_id` key I'm going to push at the moment hardcoded `1`, but later we're going to implement to take that from the currently authenticated user. But even this is not going to work because whenever we pass that associative array into the note, the note needs to know what fields it needs to take from that associative array – what columns needs to be filled from that associative array. For this there is a protected `$fillable` array which does exactly what I just described. So we're going to provide right here `'note'` and `'user_id'` – which means that whenever we pass associative array inside the `create()` function, it's going to take `note` and `user_id` from them. And just like this, whenever this code is executed the note is going to be created.

```php
// In Note model
protected $fillable = ['note', 'user_id'];

// In store method
public function store(Request $request)
{
    $data = $request->validate([
        'note' => ['required', 'string']
    ]);
    $data['user_id'] = 1;
    $note = Note::create($data);
    return redirect()->route('note.show', $note)->with('message', 'Note was created');
}
```

Now let's take care of displaying this message. I'm going to open `layout.blade.php` and right here above the `$slot` – above where page content is displayed – I am going to use `@session` directive. `@session('message')` – we're going to pass the session message name right here – and we're going to have `@endsession`. Inside there we are going to generate a `div` – let's give it class `success-message` – and inside the `div` I'm going to use `session()` function to output the actual message. That message will be whatever we pass from here.

```blade
@session('message')
    <div class="success-message">{{ session('message') }}</div>
@endsession
```

Now if I go in the create, reload this, type something – "test content" – and hit the submit button, we see "Page Expired" and that happens because of the CSRF token. We need to go into `create.blade.php` and we need to add the CSRF token – `@csrf`. CSRF is a cross‑site request forgery methodology to prevent submission of forms from somebody else's website to your website – that's why we need this CSRF token. Now if I go back, reload, type "test note", hit the submit button – the test note was created, "Note was created" message was also displayed, and if we go back now into note list we're going to see this test note right here.

Now let's take care of the note update. We click "Edit" right here, we change something, and we want whenever we submit it to be updated. Let's go into `edit.blade.php` and I'm going to close everything else. Here we have almost everything ready except two things: first we have to provide CSRF token right here as well, and second is that the update is handled through the method `PUT` – if we open `web.php` and see the routes we defined previously like this one, for example `PUT` request is necessary to update a specific note. But we are sending `POST` request – this is not going to work. However in Laravel there exists a directive called `@method` and whatever we provide right here – for example in this case we're going to provide `PUT` – this will override the method `POST` right here and Laravel will have a look at this if this is `PUT`, then this route will be matched and `NoteController::update()` will be executed.

Now it's time to open `NoteController::update()` and implement this part. Actually I'm going to copy everything from `store`, put this in the `update`, and adjust a few things. So we're going to still validate the data, get the note – we don't want to put the `user_id` right here because we never change the `user_id` of the note. However instead of `Note::create()` we're going to call on the existing note `update()` – we're going to pass the entire `$data` – and then once this is updated we're going to redirect to `note.show` and the message "Note was updated".

```php
public function update(Request $request, Note $note)
{
    $data = $request->validate([
        'note' => ['required', 'string']
    ]);
    $note->update($data);
    return redirect()->route('note.show', $note)->with('message', 'Note was updated');
}
```

Now I save this, let's provide some text – "updated" – and hit the submit button – and we see "Note was updated" and the message right here tells the same thing.

Now we're going to handle note delete as well. We have two places where this delete button is displayed: one is right here and second is in the note listing. Let's open VS Code and go into first `index.blade.php` and `show.blade.php` – these are the two files. Inside `index.blade.php` right here we have this pattern, so whenever we want to delete something based on the routes, delete request needs to be sent to the following route. So we are going to replace this button with a form which has proper route – the route needs to be `note.destroy`, but we're going to provide also right here the `$note` which needs to be destroyed. We're going to also provide method right here to be `POST` because we're modifying something, but we are going to provide right here two directives: one is going to be for `@csrf` and second is going to be for `@method('DELETE')`. And then I'm going to put this button right here. So this is all what you need.

```blade
<form action="{{ route('note.destroy', $note) }}" method="POST">
    @csrf
    @method('DELETE')
    <button type="submit">Delete</button>
</form>
```

Now I'm going to get this form and put this in the `show.blade.php` in that place. Let's open `NoteController`, scroll down below and implement this part: on the note I am going to call `delete()` and then I'm going to redirect the user to some route – in this case let's redirect into `note.index` – we don't want this variable here with message "Note was deleted".

```php
public function destroy(Note $note)
{
    $note->delete();
    return redirect()->route('note.index')->with('message', 'Note was deleted');
}
```

Now I save this. Whenever I click "Delete" right here I'm redirected into index page where the message "Note was deleted" – if I click "Delete" right here then this will become the first note. So we have the listing, we display 15 items, but we don't display these pagination links – which is super easy to display in Laravel. Let's go in the `index.blade.php` and let's put this right here – maybe after notes. So this `$notes` variable is an instance of `LengthAwarePaginator` and it can be iterated, but it also has different methods – on `$notes` I'm going to call `links()` which will generate all the pagination links and information that is necessary.

```blade
<div class="mt-6">
    {{ $notes->links() }}
</div>
```

Once I save this and reload the page, if I scroll down below we see "Previous" and "Next", we see some sort of summary of the pagination, and we also see huge left arrow button and huge right arrow button – so those are very unstyled and looking ugly, but this is because Laravel's pagination component by default is looking for Tailwind CSS classes to properly be styled. We're going to add the Tailwind CSS later when we implement the registration and login. But right now this is ugly but it's going to work – so if I click on "Next" we see that it opens the second page – if I scroll down below we're going to see that now we are on the second page. I'm going to click on "6" and it's going to go to the 6th page – and just like this the pagination is actually working.

---

## Adding Authentication with Laravel Breeze

Now let's add login and registration into our application with email verification as well. For this we're going to use Breeze – Laravel Breeze is a starter kit package for setting up the login and registration into your project with profile management and password recovery as well. It's a super useful package – I use it almost all the time whenever I want to implement login and registration in my application.

Before we install Laravel Breeze, make sure you back up these two files: `resources/css/app.css` and `web.php` where all your routes are located – because those two files will be updated after installing Laravel Breeze and if you don't have them backed up, you're going to lose the content right there. So make sure you back this up in a secure place because we need to recover this after we install Laravel Breeze.

To install it we're going to execute:

```bash
composer require laravel/breeze --dev
```

This installs it as a dev dependency. The package was installed and now we're going to execute:

```bash
php artisan breeze:install
```

This command asks a couple of questions – which Breeze stack we want to install – and I'm going to choose the first one which is `blade` – hit the enter. Whether we want to enable the dark mode or not – I'm just going to type `no` here. Which testing framework do you prefer? I'm just going to hit the enter because I'm not going to write any test at the moment.

The install command finished successfully. Now let's have a look in the browser how it looks like – our routes are not working anymore because as I mentioned, if we open `web.php` all our routes are gone – we don't have note‑related routes right here. We're going to recover them soon – I hope you saved that as I mentioned you needed to save that.

Now let's go into `User.php` and I'm going to do one more thing. So at the moment if I try to go to `/dashboard` or if I try to go on `/login` – maybe let's just go to this `/welcome` – so we see this "Login" and "Register" right here. Whenever we register we are automatically verified at the moment. In order email verification to be sent – for email verification basically we need to implement the following interface from the `User` class. So here is `MustVerifyEmail` – let me uncomment this and that `User` implements `MustVerifyEmail`.

```php
use Illuminate\Contracts\Auth\MustVerifyEmail;

class User extends Authenticatable implements MustVerifyEmail
{
    // ...
}
```

Now if we try to register it sends the email verification, but where is that email received? Those emails are saved under `storage/logs/laravel.log` because based on the `.env` the mailer is set on `log` – so for local development all the emails are sent into the log file. We can find this at the very bottom – somewhere right here – or we can clear this entire log file. We can click this "Resend Verification Email" and then we're going to find this as a very first thing – "Verify Email Address" – this is the subject. Scroll down below – this is the actual link. I'm going to hit Control and click on this link – it's going to open in the background and look at this – so we have been verified and we see the dashboard page right now. Let's close this and reload this and we will be authenticated here as well.

Now let's try to recover `web.php` but first of all let's explore what's going on right here. This is pretty obvious – it doesn't need any explanation. So on `/dashboard` it is rendering this `dashboard` view, but here's the middleware as well – the name is `auth`, but what is middleware? Middleware is a special class that sits in between the user's request and the actual action – the controller or the closure function – and the purpose of the middleware is to either block the request and don't reach to the destination or even modify the returned response. So in this specific case there are two middlewares attached to this `/dashboard` and they are checked one by one: first the `auth` middleware is checked – it is checking if the user is authenticated on the website. If the user is authenticated, then the second middleware `verified` will be checked – if the user's email is actually verified. If one of them is not satisfied then we will not be able to access the dashboard page. Right here the middleware group is created and the user needs to be authenticated in order to be able to access the profile page. So this is all good.

Now we need to recover and maybe slightly adjust a few things right here. So I'm going to delete that part, I'm going to also delete this dashboard part, and I'm going to create a route group with middleware `auth` and `verified`, then I'm going to execute a group passing a function and inside here I'm going to paste all my routes which I backed up – and make sure that the `NoteController` is imported right here. So now this means that I need to be authenticated and verified in order to be able to access all the note routes.

```php
Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('note', NoteController::class);
});
```

So if I right now try to go into `/note` – this lists all the notes – this tiles are lost which we need to recover next, but you see that the "New Note" is right here, view, edit, delete – all the buttons are right here and the styles are completely gone – also Tailwind CSS resets all the styles. But if we check the HTML markup we're going to see the same type of structure what we had before.

Now I'm going to copy this CSS and open `app.css` file from `resources` and these are Tailwind CSS components – we're going to put this after that. I'm just going to save this and reload the page – it does not seem to be working. If that doesn't work, probably something is wrong with the Vite server – we're going to open the second terminal and as I guessed the Vite server is actually killed when we install new packages – in this case Breeze installed Tailwind CSS and that simply broke the Vite server. We're going to execute `npm run dev` and once we do this and the Vite server is up and running, we reload the page and we are going to see our styles are actually back.

---

## Final Adjustments and Security Checks

The last thing what I'm going to do right here is that I'm going to change the layout of my notes to the layout what is for the dashboard. Well actually I have deleted right now the dashboard route and we don't see the dashboard route layout, but the dashboard view is there right here – the dashboard view is using `<x-app-layout>` – `<x-app-layout>` is the component located under `views/layouts/app.blade.php`. This is the layout what is used inside the dashboard. What we can do is just open this note for example `index.blade.php` and instead of `<x-layout>` change this into `<x-app-layout>`, and let's do the same thing for `create`, for `edit`, and for `show` as well.

Once we do this, we go back into notes, reload the page, and now we are going to see something – first of all we see an error: "Route dashboard is not defined", which is something expected – the route with name `dashboard` is used in multiple places in Laravel Breeze and because we completely deleted that route from here, now we have the following error. So what we are going to do is just define that route – so I'm going to do the following: route – let's do actually redirect – so when on `/` we're going to redirect into `/note` and I'm going to give this also a name called `dashboard`. So this means that the `/` now is `dashboard` – whenever the Laravel Breeze code tries to redirect to the `dashboard`, it's going to redirect into `/` and on `/` it's going to redirect into `/note` – so we are probably doing a double redirect but this is a quick hack so that we are always – the dashboard is right now our note application.

```php
Route::redirect('/', '/note')->name('dashboard');
```

If I log out for example and try to log in with my account then I'm redirected to the dashboard page which is right now `note`. The currently authenticated user is Zura and Zura actually doesn't have any notes at all – and Zura should not be seeing these notes right here – okay, and why does this happen? Because actually we don't filter notes based on the currently authenticated user. So let's close all the files and I'm going to open `NoteController` and if we scroll up right here we need to add the `where` condition to filter notes by the currently authenticated user – where `user_id` is `auth()->id()`. And using this approach we will be able to filter notes by the currently authenticated user.

```php
public function index()
{
    $notes = Note::where('user_id', auth()->id())
                ->orderBy('created_at', 'desc')
                ->paginate(15);
    return view('note.index', ['notes' => $notes]);
}
```

If I scroll down below we need to make some changes right here in the `store` as well – we are assigning the hardcoded `1` right here – we're going to use `auth()->id()` as well. But in this case I'm going to use the `$request->user()->id` – just showing to you that you can do the same thing in different ways.

```php
$data['user_id'] = $request->user()->id;
```

We save that, now we reload this page and we don't see any notes because Zora doesn't have any notes at all. Now I'm just going to try to create a new test note, hit submit – what just happened? Test note – get on submit – okay we were redirected right here. Let's go into `/note` and we see these two test notes. Why the second one was created? Probably it was a kind of double‑click on the submit button – anyway not a big deal.

One very important thing – right now I have two notes: one has ID 103 and this one has 102, but there exists a note which has ID 1 and whenever I click on this I'm able to see this note which has ID 1 which belongs to somebody else – and I should not be able to see that. We need to restrict this from this `show` – to restrict this we're going to add an `if` statement right here – if `$note->user_id` does not equal to `auth()->id()` – we are going to call `abort(403)` – which means that I'm going to show a forbidden error. Now if I reload this I see "Forbidden" – so this means that if the note doesn't belong to me then I should not be able to see that. And we need this `if` statement when about to view the note, to update it, or during update, or even during delete – we need that security check in every place.

```php
public function show(Note $note)
{
    if ($note->user_id !== auth()->id()) {
        abort(403);
    }
    return view('note.show', compact('note'));
}
```

We should add similar checks in `edit`, `update`, and `destroy`.

Now let's add final touches on our project. We're going to change this "Dashboard" into "Notes" and let's add a little bit of CSS pings and so on. So let's open the layout – which is the app layout – `resources/views/layouts/app.blade.php` – we can actually delete this `layout.blade.php` – we don't need this anymore. We need this `app.blade.php` and right here we have a navigation blade which contains that "Dashboard" – right here, here, and here – those are route names. And for instead of "Dashboard" we're going to use `route('note.index')` – right here we're going to use "Notes" as a text. If you scroll down below I think we have a second navigation which is for responsive and here we see this "Dashboard" – `note.index` and "Notes" right here. I'm going to save this and now we see "Notes" right here.

Now let's add this small padding – I'm going to open `index.blade.php` and let's add `py-2` for example – save this and we have this padding. If I click on "View" we're going to open `show.blade.php` and first of all let's give this `h1` text – `text-3xl` and maybe `py-4` to create some vertical padding – this is more like it. When we click on "Edit" we need to go into `edit.blade.php` and we need to give this `text-3xl` and `py-4` – so here we go.

Let's check the pagination side – I scroll down below – actually I'm going to log in with a second user who has more items – this is "test" – let's login. If I scroll down below here's the pagination and we probably need to give it some sort of `div` with `py-6` maybe and put this pagination inside there – and the pagination obviously works and now this is styled using Tailwind CSS and that's why it looks nice.

The last thing what I'm going to explain is that to customize this forbidden error message – so if the test user is trying to access the note 103 which belongs to user Zura, he sees this "Forbidden" which we can easily customize. For this we need to create a new file under `views` – inside `views` let's create an `errors` folder and inside `errors` folder we're going to create the file with the corresponding status code – in this case `403.blade.php`. Inside there we can use `<x-app-layout>` and then maybe inside `h1` we can write "Forbidden". Once this file is created, if we just reload we're going to see this our own custom error message – obviously you need to define something which is more nice and more descriptive than this.

This is the end of the course and I hope you learned something new. Please let me know in the comment section what you think. If you like the video, hit the like button. If you want to see more Laravel related content, courses, or projects, hit the Subscribe button. Liking the video and subscribing is the best support, but if you want to do even more, you can check my website `thecodool.com` and consider buying my premium course or maybe even consider becoming a patron. Check the videos what you see on the screen right now for more Laravel related content. Thanks for your time and I will see you in the next video.
